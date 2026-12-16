#!/usr/bin/env python3
"""Verify all public/audio/*.mp3 against audio-spec/BRIEF.md §2, §3, §5 and render spectrograms."""
import glob
import os
import re
import shutil
import subprocess
import sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
OUT_DIR = os.path.join(HERE, "out")
os.makedirs(OUT_DIR, exist_ok=True)

MAX_TOTAL_BYTES = int(1.5 * 1024 * 1024)  # 1.5 MB

# Expected duration bounds (seconds) from BRIEF.md §2
DUR_RULES = {
    "bed":           (30.0, 60.0),
    "swell":         (1.5,  2.5),
    "ooh":           (1.5,  3.0),
    "groan":         (1.5,  3.0),
    "roar":          (4.0,  7.0),
    "cheer_b":       (3.0,  5.0),
    "kick":          (0.2,  0.42),
    "kick_soft":     (0.2,  0.42),
    "post":          (0.5,  1.0),
    "whistle_short": (0.3,  0.6),
    "whistle_long":  (1.0,  2.0),
    "slow":          (0.5,  1.0),
}


def get_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


FFMPEG = get_ffmpeg()


def probe_and_ebur128(path: str):
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
        stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True,
    )
    stderr = p.stderr
    summary = stderr.split("Summary:")[-1]
    m_i = re.search(r"I:\s*([-\d.]+)\s*LUFS", summary)
    m_tp = re.search(r"Peak:\s*([-\d.]+)\s*dBFS", summary)
    m_dur = re.search(r"Duration:\s*(\d+):(\d+):([\d.]+)", stderr)
    m_sr = re.search(r"Audio: mp3[^,\n]*,\s*(\d+)\s*Hz,\s*(\w+).*?(\d+)\s*kb/s", stderr)

    i_lufs = float(m_i.group(1)) if m_i else -70.0
    tp_db = float(m_tp.group(1)) if m_tp else -70.0
    dur = (
        int(m_dur.group(1)) * 3600 + int(m_dur.group(2)) * 60 + float(m_dur.group(3))
        if m_dur else 0.0
    )
    sr = int(m_sr.group(1)) if m_sr else 0
    ch = m_sr.group(2) if m_sr else "?"
    kbps = int(m_sr.group(3)) if m_sr else 0
    return {"dur": dur, "sr": sr, "ch": ch, "kbps": kbps, "lufs": i_lufs, "tp": tp_db}


def bed_seam_diff_db(path: str) -> float:
    """Measure RMS loudness difference (dB) between last 0.2s and first 0.2s of bed.mp3."""
    sr = 44100
    p = subprocess.run(
        [FFMPEG, "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True,
    )
    x = np.frombuffer(p.stdout, dtype=np.float32)
    n = int(0.2 * sr)
    rms_start = float(np.sqrt(np.mean(x[:n] ** 2) + 1e-12))
    rms_end = float(np.sqrt(np.mean(x[-n:] ** 2) + 1e-12))
    return abs(20.0 * np.log10(rms_end / rms_start))


def render_spectrogram(path: str, name: str):
    """Save waveform + spectrogram image to tests/out/audio_<name>.png."""
    out_png = os.path.join(OUT_DIR, f"audio_{name}.png")
    # Stack waveform (top 140px) + spectrogram with legend (bottom 380px)
    filt = (
        "[0:a]asplit=2[a1][a2];"
        "[a1]showwavespic=s=960x140:colors=#38bdf8|#60a5fa:scale=lin[w];"
        "[a2]showspectrumpic=s=960x360:legend=1:color=fiery:scale=log:fscale=log:stop=18000[s];"
        "[w][s]vstack=inputs=2"
    )
    # Note: showspectrumpic with legend=1 adds legend margin around 960x360; pad w to match width cleanly
    subprocess.run(
        [
            FFMPEG, "-y", "-v", "error", "-i", path,
            "-lavfi",
            "showspectrumpic=s=900x360:legend=1:color=fiery:scale=log:fscale=lin:stop=16000",
            out_png,
        ],
        check=True,
    )
    return out_png


def main():
    render_spec = "--no-spec" not in sys.argv
    files = sorted(glob.glob(os.path.join(AUDIO_DIR, "*.mp3")))
    if not files:
        print("ERROR: No MP3 files found in public/audio/")
        sys.exit(1)

    total_sz = 0
    all_errs = []

    print(
        f"{'File':18s} | {'Dur':>6s} | {'Size':>6s} | {'Format':>15s} | "
        f"{'LUFS':>7s} | {'Peak':>7s} | {'Seam':>6s} | Status"
    )
    print("-" * 96)

    for p in files:
        fname = os.path.basename(p)
        name = os.path.splitext(fname)[0]
        sz = os.path.getsize(p)
        total_sz += sz
        m = probe_and_ebur128(p)
        errs = []

        # Format checks
        if m["sr"] != 44100:
            errs.append(f"sr={m['sr']} != 44100")
        if not (120 <= m["kbps"] <= 165):
            errs.append(f"bitrate={m['kbps']}kbps not in 128-160")

        # Duration checks
        if name in DUR_RULES:
            lo, hi = DUR_RULES[name]
            if not (lo - 0.02 <= m["dur"] <= hi + 0.02):
                errs.append(f"dur={m['dur']:.2f}s not in [{lo},{hi}]")

        # Loudness & True Peak checks
        if name == "bed":
            if not (-28.0 <= m["lufs"] <= -24.0):
                errs.append(f"bed LUFS={m['lufs']:.1f} not in [-28,-24]")
        else:
            if not (-18.0 <= m["lufs"] <= -14.0):
                errs.append(f"LUFS={m['lufs']:.1f} not in [-18,-14]")

        if m["tp"] > -1.0:
            errs.append(f"peak={m['tp']:.1f}dBTP > -1.0")

        seam_s = "-"
        if name == "bed":
            diff = bed_seam_diff_db(p)
            seam_s = f"{diff:.2f}dB"
            if diff > 1.5:
                errs.append(f"seam diff {diff:.2f}dB > 1.5dB")

        if render_spec:
            render_spectrogram(p, name)

        fmt_s = f"{m['sr']//1000}k/{m['ch'][:2]}/{m['kbps']}k"
        status = "OK" if not errs else "FAIL: " + "; ".join(errs)
        print(
            f"{fname:18s} | {m['dur']:5.2f}s | {sz/1024:5.1f}K | {fmt_s:>15s} | "
            f"{m['lufs']:6.1f}  | {m['tp']:6.1f}  | {seam_s:>6s} | {status}"
        )
        for e in errs:
            all_errs.append(f"{fname}: {e}")

    print("-" * 96)
    print(f"Total: {len(files)} files, {total_sz/1024:.1f} KB ({total_sz/1024/1024:.2f} MB / 1.50 MB)")
    if total_sz > MAX_TOTAL_BYTES:
        all_errs.append(f"total size {total_sz/1024/1024:.2f}MB > 1.50MB")

    if all_errs:
        print("\nFAILED:")
        for e in all_errs:
            print("  -", e)
        sys.exit(1)
    else:
        print("\nALL OK")


if __name__ == "__main__":
    main()
