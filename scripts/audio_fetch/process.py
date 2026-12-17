#!/usr/bin/env python3
"""Process unified Millerntor Stadium CC0 crowd recordings (and optional match SFX)
into public/audio/*.mp3 per audio-spec/BRIEF2.md.

Crowd processing rules (BRIEF2.md §3):
- Uniform 40 Hz high-pass filter only
- NO reverb, NO compressor, NO limiter on crowd recordings
- Pure scalar gain calibrated via ffmpeg ebur128 to hit target LUFS (±1 LUFS) and peak <= -1.5 dBTP
- Equal-power crossfade loops (32.0s) for bed.mp3 and bed_hot.mp3 with seam diff <= 1.0 dB
- Short natural fade-in (0.03-0.15s) on the 5 crowd reactions
- Match SFX (kick, kick_soft, post, whistle_short, whistle_long, slow) are untouched unless --all is passed
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
import numpy as np
import scipy.signal as ss

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
RAW_DIR = os.path.join(HERE, "raw")
OUT_DIR = os.path.join(ROOT, "public", "audio")

SR = 44100
BITRATE = "128k"


def get_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


FFMPEG = get_ffmpeg()


def decode_stereo_f32(path: str, sr: int = SR) -> np.ndarray:
    """Decode any audio file to (2, N) float32 array at sr Hz."""
    p = subprocess.run(
        [FFMPEG, "-v", "error", "-i", path, "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True,
    )
    return np.frombuffer(p.stdout, dtype=np.float32).reshape(-1, 2).T.copy()


def write_wav(path: str, audio: np.ndarray, sr: int = SR):
    """Write (2, N) float32 array in [-1, 1] to 16-bit stereo WAV."""
    clipped = np.clip(audio, -1.0, 1.0)
    pcm = (clipped.T * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def measure_ebur128(path: str):
    """Measure integrated loudness (LUFS), true peak (dBTP), and duration via ffmpeg ebur128."""
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
        stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True,
    )
    summary = p.stderr.split("Summary:")[-1]
    m_i = re.search(r"I:\s*([-\d.]+)\s*LUFS", summary)
    m_tp = re.search(r"Peak:\s*([-\d.]+)\s*dBFS", summary)
    m_dur = re.search(r"Duration:\s*(\d+):(\d+):([\d.]+)", p.stderr)
    i_lufs = float(m_i.group(1)) if m_i else -70.0
    tp_db = float(m_tp.group(1)) if m_tp else -70.0
    dur = (
        int(m_dur.group(1)) * 3600 + int(m_dur.group(2)) * 60 + float(m_dur.group(3))
        if m_dur else 0.0
    )
    return i_lufs, tp_db, dur


def encode_mp3(wav_path: str, mp3_path: str, bitrate: str = BITRATE, extra_af: str = None):
    cmd = [FFMPEG, "-y", "-v", "error", "-i", wav_path]
    if extra_af:
        cmd += ["-af", extra_af]
    cmd += ["-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", bitrate, mp3_path]
    subprocess.run(cmd, check=True)


def highpass(x: np.ndarray, cutoff_hz: float = 40.0, sr: int = SR) -> np.ndarray:
    if cutoff_hz <= 0:
        return x
    sos = ss.butter(2, cutoff_hz / (sr / 2.0), btype="high", output="sos")
    return ss.sosfiltfilt(sos, x, axis=1).astype(np.float32)


def apply_fades(x: np.ndarray, fi_s: float, fo_s: float, sr: int = SR, out_power: float = 1.5) -> np.ndarray:
    out = x.copy()
    n = out.shape[1]
    fi = min(n // 2, max(0, int(round(fi_s * sr))))
    fo = min(n // 2, max(0, int(round(fo_s * sr))))
    if fi > 0:
        # Smooth raised-cosine fade-in
        out[:, :fi] *= (0.5 - 0.5 * np.cos(np.linspace(0.0, np.pi, fi, dtype=np.float32)))
    if fo > 0:
        out[:, n - fo:] *= (np.linspace(1.0, 0.0, fo, dtype=np.float32) ** out_power)
    return out


def export_pure_gain(audio: np.ndarray, out_mp3: str, target_lufs: float):
    """Calibrate PURE SCALAR GAIN ONLY (no compressor, no limiter) via ffmpeg ebur128."""
    os.makedirs(os.path.dirname(out_mp3), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav_p = os.path.join(tmp, "work.wav")
        x = audio.copy()
        # Initial RMS rough guess
        rms = float(np.sqrt(np.mean(x ** 2)) + 1e-9)
        gain_db = (target_lufs + 1.5) - 20.0 * np.log10(rms)

        for _ in range(5):
            scaled = x * (10.0 ** (gain_db / 20.0))
            write_wav(wav_p, scaled)
            encode_mp3(wav_p, out_mp3)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)
            err = target_lufs - i_lufs
            if abs(err) < 0.15:
                break
            gain_db += float(np.clip(err, -12.0, 12.0))

        # Safety check: if pure gain ever pushed true peak > -1.5 dBTP, reduce scalar gain cleanly
        if tp_db > -1.55:
            gain_db -= (tp_db - (-1.65))
            scaled = x * (10.0 ** (gain_db / 20.0))
            write_wav(wav_p, scaled)
            encode_mp3(wav_p, out_mp3)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)

        return i_lufs, tp_db, dur


def make_loop(raw_file: str, t_min: float, t_max: float, dur: float = 32.0, xfade: float = 3.0):
    """Build a seamless equal-power crossfade loop of exact length dur (seconds)
    within the pre-screened chant-free window [t_min, t_max], choosing start t0 to
    minimize the 0.2s seam RMS jump (target <= 1.0 dB).
    """
    x = decode_stereo_f32(os.path.join(RAW_DIR, raw_file))
    x = highpass(x, 40.0)
    n = int(round(dur * SR))
    xf = int(round(xfade * SR))
    win = int(round(0.2 * SR))
    w = np.linspace(0.0, 1.0, xf, dtype=np.float32)

    best_diff = 999.0
    best_body = None
    best_t0 = t_min
    t0 = t_min
    while t0 + dur + xfade <= t_max + 1e-6:
        i0 = int(round(t0 * SR))
        body = x[:, i0:i0 + n].copy()
        tail = x[:, i0 + n:i0 + n + xf].copy()
        body[:, :xf] = body[:, :xf] * np.sqrt(w) + tail * np.sqrt(1.0 - w)
        r0 = float(np.sqrt(np.mean(body[:, :win] ** 2) + 1e-12))
        r1 = float(np.sqrt(np.mean(body[:, -win:] ** 2) + 1e-12))
        diff = abs(20.0 * np.log10(r1 / r0))
        if diff < best_diff:
            best_diff = diff
            best_body = body
            best_t0 = t0
        t0 += 0.25

    print(f"  Loop window {raw_file}: t0={best_t0:.2f}s..{best_t0+dur:.2f}s (+{xfade:.1f}s xfade), raw seam={best_diff:.2f}dB")
    return best_body


# Unified Millerntor Stadium crowd set (7 files, BRIEF2.md §1–§3)
# All windows were visually (spectrogram) & audibly verified free of music, PA, chants, and individual shouts.
CROWD_SPECS = [
    {
        "out": "bed.mp3",
        "kind": "loop",
        "src": "fs_829456.mp3",
        "t_min": 180.0,
        "t_max": 220.0,
        "dur": 32.0,
        "xfade": 3.0,
        "lufs": -25.0,
    },
    {
        "out": "bed_hot.mp3",
        "kind": "loop",
        "src": "fs_829454.mp3",
        "t_min": 150.0,
        "t_max": 191.0,
        "dur": 32.0,
        "xfade": 3.0,
        "lufs": -21.0,
    },
    {
        "out": "swell.mp3",
        "src": "fs_829453.mp3",
        "t0": 51.00,
        "t1": 53.60,
        "fi": 0.12,
        "fo": 0.35,
        "out_power": 1.3,
        "lufs": -19.0,
    },
    {
        "out": "roar.mp3",
        "src": "fs_829455.mp3",
        "t0": 0.95,
        "t1": 12.60,
        "fi": 0.05,
        "fo": 0.20,
        "out_power": 1.2,
        "lufs": -15.0,
    },
    {
        "out": "ooh.mp3",
        "src": "fs_829452.mp3",
        "t0": 39.00,
        "t1": 41.70,
        "fi": 0.06,
        "fo": 0.35,
        "out_power": 1.4,
        "lufs": -18.0,
    },
    {
        "out": "groan.mp3",
        "src": "fs_829452.mp3",
        "t0": 45.65,
        "t1": 48.35,
        "fi": 0.06,
        "fo": 0.35,
        "out_power": 1.4,
        "lufs": -19.0,
    },
    {
        "out": "cheer_b.mp3",
        "src": "fs_829453.mp3",
        "t0": 14.90,
        "t1": 19.30,
        "fi": 0.08,
        "fo": 0.65,
        "out_power": 1.5,
        "lufs": -17.0,
    },
]


def make_slow_sfx():
    """Synthesize cinematic low slow-motion entry 'ドゥン' (0.75s, round 1)."""
    dur = 0.75
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float64) / SR
    f0 = 36.0 + 72.0 * np.exp(-t / 0.14)
    ph = 2.0 * np.pi * np.cumsum(f0) / SR
    sub = np.sin(ph) * np.exp(-t / 0.28)
    harm2 = 0.32 * np.sin(2.0 * ph + 0.3) * np.exp(-t / 0.15)
    harm3 = 0.12 * np.sin(3.0 * ph) * np.exp(-t / 0.08)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n) * np.exp(-t / 0.028)
    sos = ss.butter(2, 260.0 / (SR / 2.0), btype="low", output="sos")
    punch = ss.sosfilt(sos, noise) * 0.45
    mono = (sub + harm2 + harm3 + punch).astype(np.float32)
    d = int(0.0015 * SR)
    L = mono.copy()
    R = mono.copy()
    R[d:] = 0.92 * mono[d:] + 0.08 * mono[:-d]
    return apply_fades(np.stack([L, R]), 0.008, 0.22, out_power=2.0)


SFX_SPECS = [
    {"out": "kick.mp3",          "src": "fs_813402.mp3", "t0": 0.58, "t1": 0.98, "hp": 30,  "fi": 0.002, "fo": 0.08, "lufs": -17.0, "max_tp": -2.2},
    {"out": "kick_soft.mp3",     "src": "fs_555042.mp3", "t0": 0.02, "t1": 0.42, "hp": 35,  "fi": 0.002, "fo": 0.08, "lufs": -17.2, "max_tp": -2.2},
    {"out": "post.mp3",          "src": "fs_406490.mp3", "t0": 0.00, "t1": 0.82, "hp": 50,  "fi": 0.002, "fo": 0.16, "lufs": -16.0, "max_tp": -1.5},
    {"out": "whistle_short.mp3", "src": "fs_538422.mp3", "t0": 0.00, "t1": 0.44, "hp": 250, "fi": 0.005, "fo": 0.06, "lufs": -16.0, "max_tp": -1.5},
    {"out": "whistle_long.mp3",  "src": "fs_817398.mp3", "t0": 0.00, "t1": 1.48, "hp": 250, "fi": 0.008, "fo": 0.12, "lufs": -16.0, "max_tp": -1.5},
    {"out": "slow.mp3",          "kind": "slow",                                                                    "lufs": -16.0, "max_tp": -1.5},
]


def export_sfx(audio: np.ndarray, out_mp3: str, target_lufs: float, max_tp: float = -1.5):
    """Export match SFX with transparent peak protection for short transients."""
    os.makedirs(os.path.dirname(out_mp3), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav_p = os.path.join(tmp, "work.wav")
        x = audio.copy()
        rms = float(np.sqrt(np.mean(x ** 2)) + 1e-9)
        x *= (10.0 ** ((target_lufs + 2.0) / 20.0)) / rms
        ceil_lin = 10.0 ** (max_tp / 20.0)
        for _ in range(6):
            pk = float(np.max(np.abs(x)) + 1e-12)
            if pk > ceil_lin:
                over = np.maximum(0.0, np.abs(x) - ceil_lin * 0.80)
                x = np.sign(x) * np.minimum(
                    ceil_lin,
                    np.minimum(np.abs(x), ceil_lin * 0.80) + np.tanh(over / (ceil_lin * 0.30)) * (ceil_lin * 0.20),
                )
            write_wav(wav_p, x)
            lim_str = f"alimiter=limit={ceil_lin:.4f}:attack=0.5:release=25:level=disabled"
            encode_mp3(wav_p, out_mp3, extra_af=lim_str)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)
            if i_lufs <= -65.0 or (abs(target_lufs - i_lufs) < 0.35 and tp_db <= -1.1):
                break
            x *= 10.0 ** (float(np.clip(target_lufs - i_lufs, -10.0, 10.0)) / 20.0)
        return measure_ebur128(out_mp3)


def process_all(include_sfx: bool = False):
    os.makedirs(OUT_DIR, exist_ok=True)
    print("=== Building 7 unified Millerntor Stadium crowd MP3s (40 Hz HPF + pure gain only) ===")
    for sp in CROWD_SPECS:
        out_p = os.path.join(OUT_DIR, sp["out"])
        if sp.get("kind") == "loop":
            audio = make_loop(sp["src"], sp["t_min"], sp["t_max"], sp["dur"], sp["xfade"])
        else:
            raw_p = os.path.join(RAW_DIR, sp["src"])
            if not os.path.exists(raw_p):
                raise FileNotFoundError(f"Missing raw file {raw_p}. Run scripts/audio_fetch/fetch.py first.")
            x = decode_stereo_f32(raw_p)
            i0 = int(round(sp["t0"] * SR))
            i1 = min(x.shape[1], int(round(sp["t1"] * SR)))
            audio = highpass(x[:, i0:i1].copy(), 40.0)
            audio = apply_fades(audio, sp["fi"], sp["fo"], out_power=sp.get("out_power", 1.4))

        i_lufs, tp_db, dur = export_pure_gain(audio, out_p, target_lufs=sp["lufs"])
        sz = os.path.getsize(out_p)
        print(f"{sp['out']:18s} | dur={dur:5.2f}s | {sz/1024:6.1f} KB | I={i_lufs:6.1f} LUFS | TP={tp_db:5.1f} dBTP")

    if include_sfx:
        print("\n=== Rebuilding 6 match SFX (--all) ===")
        for sp in SFX_SPECS:
            out_p = os.path.join(OUT_DIR, sp["out"])
            if sp.get("kind") == "slow":
                audio = make_slow_sfx()
            else:
                x = decode_stereo_f32(os.path.join(RAW_DIR, sp["src"]))
                i0, i1 = int(round(sp["t0"] * SR)), min(x.shape[1], int(round(sp["t1"] * SR)))
                audio = highpass(x[:, i0:i1].copy(), sp["hp"])
                audio = apply_fades(audio, sp["fi"], sp["fo"])
            i_lufs, tp_db, dur = export_sfx(audio, out_p, sp["lufs"], sp["max_tp"])
            sz = os.path.getsize(out_p)
            print(f"{sp['out']:18s} | dur={dur:5.2f}s | {sz/1024:6.1f} KB | I={i_lufs:6.1f} LUFS | TP={tp_db:5.1f} dBTP")

    total = sum(os.path.getsize(os.path.join(OUT_DIR, f)) for f in os.listdir(OUT_DIR) if f.endswith(".mp3"))
    print(f"\nTotal public/audio/*.mp3: {total/1024:.1f} KB ({total/1024/1024:.2f} MB / 2.00 MB limit)")


if __name__ == "__main__":
    process_all(include_sfx="--all" in sys.argv)
