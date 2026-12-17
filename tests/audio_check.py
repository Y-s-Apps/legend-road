#!/usr/bin/env python3
"""Verify all public/audio/*.mp3 against BRIEF2.md & BRIEF3.md, and render spectrograms."""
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

MAX_BASE_BYTES = int(2.0 * 1024 * 1024)       # 2.0 MB for existing 14 files (BRIEF2.md §3)
MAX_AWAY_SET_BYTES = int(0.8 * 1024 * 1024)   # 0.8 MB per 4-file away set (BRIEF3.md §1)

# Expected duration bounds (seconds), LUFS bounds, channel mode, bitrate bounds
RULES = {
    # Unified Millerntor Stadium crowd set (±1.0 LUFS, peak <= -1.5 dBTP, stereo 128kbps)
    "bed":           {"dur": (31.8, 32.2), "lufs": (-26.0, -24.0), "tp": -1.5, "loop": True,  "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "bed_hot":       {"dur": (31.8, 32.2), "lufs": (-22.0, -20.0), "tp": -1.5, "loop": True,  "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "swell":         {"dur": (1.5,  3.0),  "lufs": (-20.0, -18.0), "tp": -1.5,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "roar":          {"dur": (8.0,  14.0), "lufs": (-16.0, -14.0), "tp": -1.5,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "ooh":           {"dur": (1.5,  3.0),  "lufs": (-19.0, -17.0), "tp": -1.5,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "groan":         {"dur": (1.5,  3.0),  "lufs": (-20.0, -18.0), "tp": -1.5,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "cheer_b":       {"dur": (3.0,  5.0),  "lufs": (-18.0, -16.0), "tp": -1.5,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    # ゆうてぃーが J1 の観客席で撮った録音から作った層（scripts/audio_user/make_cheer_j.py）。bed_hot と同じ大きさのループ
    "cheer_j":       {"dur": (19.8, 20.3), "lufs": (-22.0, -20.0), "tp": -1.5, "loop": True,  "ch": "stereo", "kbps": (120, 165), "group": "base"},
    # Unchanged match SFX from round 1
    "kick":          {"dur": (0.2,  0.42), "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "kick_soft":     {"dur": (0.2,  0.42), "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "post":          {"dur": (0.5,  1.0),  "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "whistle_short": {"dur": (0.3,  0.6),  "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "whistle_long":  {"dur": (1.0,  2.0),  "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    "slow":          {"dur": (0.5,  1.0),  "lufs": (-18.0, -14.0), "tp": -1.0,                "ch": "stereo", "kbps": (120, 165), "group": "base"},
    # Away section crowd — Plan A (smaller crowd, YleArkisto CC BY 4.0, mono 96kbps, BRIEF3.md §1)
    "away_bed":      {"dur": (24.0, 32.0), "lufs": (-32.0, -30.0), "tp": -1.5, "loop": True,  "ch": "mono",   "kbps": (88,  104), "group": "away_a"},
    "away_roar":     {"dur": (6.0,  10.0), "lufs": (-23.0, -21.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_a"},
    "away_ooh":      {"dur": (1.5,  3.0),  "lufs": (-27.0, -25.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_a"},
    "away_cheer":    {"dur": (3.0,  5.0),  "lufs": (-26.0, -24.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_a"},
    # Away section crowd — Plan B (Millerntor CC0 1.0 + distance shaping, mono 96kbps, BRIEF3.md §2 B)
    "away_bed_b":    {"dur": (24.0, 32.0), "lufs": (-32.0, -30.0), "tp": -1.5, "loop": True,  "ch": "mono",   "kbps": (88,  104), "group": "away_b"},
    "away_roar_b":   {"dur": (6.0,  10.0), "lufs": (-23.0, -21.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_b"},
    "away_ooh_b":    {"dur": (1.5,  3.0),  "lufs": (-27.0, -25.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_b"},
    "away_cheer_b":  {"dur": (3.0,  5.0),  "lufs": (-26.0, -24.0), "tp": -1.5,                "ch": "mono",   "kbps": (88,  104), "group": "away_b"},
}


def get_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


FFMPEG = get_ffmpeg()


def probe_and_ebur128(path: str, ss_start: float = None):
    cmd = [FFMPEG, "-hide_banner", "-nostats"]
    if ss_start is not None:
        cmd += ["-ss", f"{ss_start:.3f}"]
    cmd += ["-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"]
    p = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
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


def loop_seam_diff_db(path: str) -> float:
    """Measure RMS loudness difference (dB) between last 0.2s and first 0.2s."""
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
    out_png = os.path.join(OUT_DIR, f"audio_{name}.png")
    subprocess.run(
        [
            FFMPEG, "-y", "-v", "error", "-i", path,
            "-lavfi",
            "showspectrumpic=s=900x360:legend=1:color=fiery:scale=log:fscale=lin:stop=12000",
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
    group_sz = {"base": 0, "away_a": 0, "away_b": 0}
    all_errs = []
    measured = {}

    print(
        f"{'File':18s} | {'Dur':>6s} | {'Size':>6s} | {'Format':>13s} | "
        f"{'LUFS':>6s} | {'Peak':>6s} | {'Seam':>6s} | Status"
    )
    print("-" * 96)

    for p in files:
        fname = os.path.basename(p)
        name = os.path.splitext(fname)[0]
        sz = os.path.getsize(p)
        total_sz += sz
        m = probe_and_ebur128(p)
        measured[name] = (p, m)
        errs = []

        rule = RULES.get(name)
        exp_ch = rule["ch"] if rule else "stereo"
        klo, khi = rule["kbps"] if rule else (120, 165)
        if rule:
            group_sz[rule["group"]] += sz

        if m["sr"] != 44100:
            errs.append(f"sr={m['sr']} != 44100")
        if m["ch"] != exp_ch:
            errs.append(f"ch={m['ch']} != {exp_ch}")
        if not (klo <= m["kbps"] <= khi):
            errs.append(f"bitrate={m['kbps']}kbps not in [{klo},{khi}]")

        if rule:
            dlo, dhi = rule["dur"]
            if not (dlo - 0.02 <= m["dur"] <= dhi + 0.02):
                errs.append(f"dur={m['dur']:.2f}s not in [{dlo},{dhi}]")
            llo, lhi = rule["lufs"]
            if not (llo <= m["lufs"] <= lhi):
                errs.append(f"LUFS={m['lufs']:.1f} not in [{llo},{lhi}]")
            if m["tp"] > rule["tp"]:
                errs.append(f"peak={m['tp']:.1f}dBTP > {rule['tp']}")

        seam_s = "-"
        if rule and rule.get("loop"):
            diff = loop_seam_diff_db(p)
            seam_s = f"{diff:.2f}dB"
            if diff > 1.0:
                errs.append(f"loop seam diff {diff:.2f}dB > 1.0dB")

        if render_spec:
            render_spectrogram(p, name)

        fmt_s = f"{m['sr']//1000}k/{m['ch'][:2]}/{m['kbps']}k"
        status = "OK" if not errs else "FAIL: " + "; ".join(errs)
        print(
            f"{fname:18s} | {m['dur']:5.2f}s | {sz/1024:5.1f}K | {fmt_s:>13s} | "
            f"{m['lufs']:6.1f} | {m['tp']:6.1f} | {seam_s:>6s} | {status}"
        )
        for e in errs:
            all_errs.append(f"{fname}: {e}")

    # Extra check per BRIEF2.md §5.1: roar.mp3 last 2.0s loudness vs bed_hot.mp3 (±3.0 dB)
    if "roar" in measured and "bed_hot" in measured:
        roar_p, roar_m = measured["roar"]
        _, hot_m = measured["bed_hot"]
        tail_m = probe_and_ebur128(roar_p, ss_start=max(0.0, roar_m["dur"] - 2.0))
        tail_diff = tail_m["lufs"] - hot_m["lufs"]
        ok_tail = abs(tail_diff) <= 3.0
        print("-" * 96)
        print(
            f"Roar tail check: last 2.0s = {tail_m['lufs']:.1f} LUFS vs bed_hot = {hot_m['lufs']:.1f} LUFS "
            f"(diff = {tail_diff:+.1f} dB, limit ±3.0 dB) -> {'OK' if ok_tail else 'FAIL'}"
        )
        if not ok_tail:
            all_errs.append(f"roar last 2s ({tail_m['lufs']:.1f}) vs bed_hot ({hot_m['lufs']:.1f}) diff {tail_diff:+.1f} dB > ±3.0 dB")

    print("-" * 96)
    print(f"Base (14 files):   {group_sz['base']/1024:6.1f} KB ({group_sz['base']/1024/1024:.2f} MB / 2.00 MB)")
    print(f"Away A (4 files):  {group_sz['away_a']/1024:6.1f} KB ({group_sz['away_a']/1024/1024:.2f} MB / 0.80 MB)")
    print(f"Away B (4 files):  {group_sz['away_b']/1024:6.1f} KB ({group_sz['away_b']/1024/1024:.2f} MB / 0.80 MB)")
    print(f"Total ({len(files)} files): {total_sz/1024:6.1f} KB ({total_sz/1024/1024:.2f} MB)")
    if group_sz["base"] > MAX_BASE_BYTES:
        all_errs.append(f"base 14 files size {group_sz['base']/1024/1024:.2f}MB > 2.00MB")
    if group_sz["away_a"] > MAX_AWAY_SET_BYTES:
        all_errs.append(f"away A size {group_sz['away_a']/1024/1024:.2f}MB > 0.80MB")
    if group_sz["away_b"] > MAX_AWAY_SET_BYTES:
        all_errs.append(f"away B size {group_sz['away_b']/1024/1024:.2f}MB > 0.80MB")

    # Ensure all expected files exist
    missing = [k for k in RULES if k not in measured]
    if missing:
        all_errs.append(f"missing files: {missing}")

    if all_errs:
        print("\nFAILED:")
        for e in all_errs:
            print("  -", e)
        sys.exit(1)
    else:
        print("\nALL OK")


if __name__ == "__main__":
    main()
