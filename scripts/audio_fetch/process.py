#!/usr/bin/env python3
"""Process raw CC0 stadium & match recordings into public/audio/*.mp3 per audio-spec/BRIEF.md."""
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
    arr = np.frombuffer(p.stdout, dtype=np.float32).reshape(-1, 2).T.copy()
    return arr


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
    """Measure integrated loudness (LUFS) and true peak (dBTP) via ffmpeg ebur128."""
    p = subprocess.run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
        stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True,
    )
    # Parse Summary section at end of stderr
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


def highpass(x: np.ndarray, cutoff_hz: float, sr: int = SR) -> np.ndarray:
    if cutoff_hz <= 0:
        return x
    sos = ss.butter(2, cutoff_hz / (sr / 2.0), btype="high", output="sos")
    return ss.sosfiltfilt(sos, x, axis=1).astype(np.float32)


def apply_fades(x: np.ndarray, fi_s: float, fo_s: float, sr: int = SR, out_power: float = 1.6) -> np.ndarray:
    out = x.copy()
    n = out.shape[1]
    fi = min(n // 2, max(0, int(round(fi_s * sr))))
    fo = min(n // 2, max(0, int(round(fo_s * sr))))
    if fi > 0:
        out[:, :fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    if fo > 0:
        out[:, n - fo:] *= (np.linspace(1.0, 0.0, fo, dtype=np.float32) ** out_power)
    return out


def normalize_and_export(audio: np.ndarray, out_mp3: str, target_lufs: float, max_tp: float = -1.5, loop_safe: bool = False):
    """Iteratively calibrate exact gain so encoded MP3 hits target_lufs and true peak <= max_tp."""
    os.makedirs(os.path.dirname(out_mp3), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav_p = os.path.join(tmp, "work.wav")
        x = audio.copy()
        # Initial RMS rough scaling so first ebur128 measurement is never gated out
        rms = float(np.sqrt(np.mean(x ** 2)) + 1e-9)
        x *= (10.0 ** ((target_lufs + 2.0) / 20.0)) / rms

        # Soft peak limit helper (keeps true peak safely below -1.0 dBTP without harsh clipping)
        ceil_lin = 10.0 ** (max_tp / 20.0)

        for it in range(6):
            # Apply smooth soft-limiter only to peaks above ceil_lin
            pk = float(np.max(np.abs(x)) + 1e-12)
            if pk > ceil_lin:
                over = np.maximum(0.0, np.abs(x) - ceil_lin * 0.80)
                x = np.sign(x) * np.minimum(
                    ceil_lin,
                    np.minimum(np.abs(x), ceil_lin * 0.80) + np.tanh(over / (ceil_lin * 0.30)) * (ceil_lin * 0.20)
                )
            write_wav(wav_p, x)
            # Use ffmpeg alimiter right before MP3 encoding to guarantee true peak <= -1.0 dBTP
            lim_str = f"alimiter=limit={ceil_lin:.4f}:attack=0.5:release=25:level=disabled"
            encode_mp3(wav_p, out_mp3, extra_af=lim_str)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)

            if i_lufs <= -65.0:
                break
            err = target_lufs - i_lufs
            if abs(err) < 0.35 and tp_db <= -1.1:
                break
            step_db = float(np.clip(err, -10.0, 10.0))
            if tp_db > -1.1 and step_db > 0:
                # Peak is hitting ceiling while LUFS is still slightly low: lower ceiling slightly after pushing body
                pass
            x *= 10.0 ** (step_db / 20.0)

        return measure_ebur128(out_mp3)


def make_bed():
    """36.0s seamless crossfade stadium crowd murmur loop (-26 LUFS)."""
    x = decode_stereo_f32(os.path.join(RAW_DIR, "fs_381368.mp3"))
    x = highpass(x, 40.0)
    dur = 36.0
    xfade = 3.0
    n = int(dur * SR)
    xf = int(xfade * SR)
    # Pick start t0 in [5s..45s] that minimizes RMS jump across the loop seam (first 0.2s vs last 0.2s)
    best_diff = 999.0
    best_body = None
    win = int(0.2 * SR)
    w = np.linspace(0.0, 1.0, xf, dtype=np.float32)
    for t0 in np.arange(6.0, 45.0, 1.0):
        i0 = int(t0 * SR)
        if i0 + n + xf >= x.shape[1]:
            break
        body = x[:, i0:i0 + n].copy()
        tail = x[:, i0 + n:i0 + n + xf].copy()
        body[:, :xf] = body[:, :xf] * np.sqrt(w) + tail * np.sqrt(1.0 - w)
        r0 = float(np.sqrt(np.mean(body[:, :win] ** 2) + 1e-12))
        r1 = float(np.sqrt(np.mean(body[:, -win:] ** 2) + 1e-12))
        diff = abs(20.0 * np.log10(r1 / r0))
        if diff < best_diff:
            best_diff = diff
            best_body = body
    return best_body


def make_slow_sfx():
    """Synthesize cinematic low slow-motion entry 'ドゥン' (0.75s, allowed by BRIEF §2)."""
    dur = 0.75
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float64) / SR
    # Smooth pitch drop 108 Hz -> 36 Hz ("ドゥン")
    f0 = 36.0 + 72.0 * np.exp(-t / 0.14)
    ph = 2.0 * np.pi * np.cumsum(f0) / SR
    sub = np.sin(ph) * np.exp(-t / 0.28)
    harm2 = 0.32 * np.sin(2.0 * ph + 0.3) * np.exp(-t / 0.15)
    harm3 = 0.12 * np.sin(3.0 * ph) * np.exp(-t / 0.08)
    # Soft muted attack punch (low-passed noise burst)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n) * np.exp(-t / 0.028)
    sos = ss.butter(2, 260.0 / (SR / 2.0), btype="low", output="sos")
    punch = ss.sosfilt(sos, noise) * 0.45
    mono = (sub + harm2 + harm3 + punch).astype(np.float32)
    # Subtle stereo width via 1.5ms Haas micro-delay on subtle harmonic layer
    d = int(0.0015 * SR)
    L = mono.copy()
    R = mono.copy()
    R[d:] = 0.92 * mono[d:] + 0.08 * mono[:-d]
    stereo = np.stack([L, R])
    stereo = apply_fades(stereo, 0.008, 0.22, out_power=2.0)
    return stereo


# Specification of all 12 output MP3 files per audio-spec/BRIEF.md §2
SPECS = [
    {"out": "bed.mp3",           "kind": "bed",   "lufs": -26.0, "max_tp": -2.0},
    {"out": "swell.mp3",         "src": "fs_763884.mp3", "t0": 0.85,  "t1": 3.15,  "hp": 45,  "fi": 0.06,  "fo": 0.25, "lufs": -16.0},
    {"out": "ooh.mp3",           "src": "fs_763875.mp3", "t0": 0.48,  "t1": 2.68,  "hp": 45,  "fi": 0.03,  "fo": 0.30, "lufs": -16.0},
    {"out": "groan.mp3",         "src": "fs_619007.mp3", "t0": 0.37,  "t1": 1.97,  "hp": 45,  "fi": 0.02,  "fo": 0.25, "lufs": -16.0},
    {"out": "roar.mp3",          "src": "fs_829453.mp3", "t0": 34.00, "t1": 40.20, "hp": 40,  "fi": 0.08,  "fo": 1.40, "lufs": -15.5},
    {"out": "cheer_b.mp3",       "src": "fs_397434.mp3", "t0": 0.60,  "t1": 4.90,  "hp": 45,  "fi": 0.06,  "fo": 0.90, "lufs": -16.0},
    {"out": "kick.mp3",          "src": "fs_813402.mp3", "t0": 0.58,  "t1": 0.98,  "hp": 30,  "fi": 0.002, "fo": 0.08, "lufs": -17.0, "max_tp": -2.2},
    {"out": "kick_soft.mp3",     "src": "fs_555042.mp3", "t0": 0.02,  "t1": 0.42,  "hp": 35,  "fi": 0.002, "fo": 0.08, "lufs": -17.2, "max_tp": -2.2},
    {"out": "post.mp3",          "src": "fs_406490.mp3", "t0": 0.00,  "t1": 0.82,  "hp": 50,  "fi": 0.002, "fo": 0.16, "lufs": -16.0},
    {"out": "whistle_short.mp3", "src": "fs_538422.mp3", "t0": 0.00,  "t1": 0.44,  "hp": 250, "fi": 0.005, "fo": 0.06, "lufs": -16.0},
    {"out": "whistle_long.mp3",  "src": "fs_817398.mp3", "t0": 0.00,  "t1": 1.48,  "hp": 250, "fi": 0.008, "fo": 0.12, "lufs": -16.0},
    {"out": "slow.mp3",          "kind": "slow",  "lufs": -16.0, "max_tp": -1.5},
]


def process_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    # Remove unused legacy synthesized cheer_s.mp3 if present
    legacy = os.path.join(OUT_DIR, "cheer_s.mp3")
    if os.path.exists(legacy):
        os.remove(legacy)
        print("Removed unused synthesized legacy file: public/audio/cheer_s.mp3")

    total_bytes = 0
    for sp in SPECS:
        out_p = os.path.join(OUT_DIR, sp["out"])
        if sp.get("kind") == "bed":
            audio = make_bed()
        elif sp.get("kind") == "slow":
            audio = make_slow_sfx()
        else:
            raw_p = os.path.join(RAW_DIR, sp["src"])
            if not os.path.exists(raw_p):
                raise FileNotFoundError(f"Missing raw file {raw_p}. Run scripts/audio_fetch/fetch.py first.")
            x = decode_stereo_f32(raw_p)
            i0 = int(round(sp["t0"] * SR))
            i1 = min(x.shape[1], int(round(sp["t1"] * SR)))
            audio = x[:, i0:i1].copy()
            audio = highpass(audio, sp.get("hp", 40))
            audio = apply_fades(audio, sp.get("fi", 0.01), sp.get("fo", 0.15))

        i_lufs, tp_db, dur = normalize_and_export(
            audio, out_p, target_lufs=sp["lufs"], max_tp=sp.get("max_tp", -1.4)
        )
        sz = os.path.getsize(out_p)
        total_bytes += sz
        print(f"{sp['out']:18s} | dur={dur:5.2f}s | {sz/1024:6.1f} KB | I={i_lufs:6.1f} LUFS | TP={tp_db:5.1f} dBTP")

    print(f"\nTotal: {len(SPECS)} files, {total_bytes/1024:.1f} KB ({total_bytes/1024/1024:.2f} MB / 1.50 MB limit)")


if __name__ == "__main__":
    process_all()
