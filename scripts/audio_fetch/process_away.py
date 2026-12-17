#!/usr/bin/env python3
"""Generate away-section crowd MP3s (Plan A: YleArkisto CC BY 4.0, Plan B: Millerntor CC0 1.0)
into public/audio/away_*.mp3 and public/audio/away_*_b.mp3 per audio-spec/BRIEF3.md.

Strictly NEVER modifies any existing public/audio/*.mp3 files.

Processing rules (BRIEF3.md §1–§3):
- Format: MP3, 44.1 kHz, MONO, 96 kbps CBR (<= 0.8 MB per 4-file set)
- Distance shaping allowed ONLY on away files:
  * Air absorption high-frequency roll-off (> 4 kHz attenuated via LP + gentle high-shelf)
  * Short outdoor stadium reflection IR (0.55s–0.65s, inside 0.3–0.8s) with 18 ms pre-delay
  * Plan B additionally trims proximity low-end (180 Hz HPF) & dips upper vocal presence (~2.2 kHz)
    so the 29,546-crowd recording reads as a smaller, distant few-thousand away section
- NO compressor, NO limiter — pure scalar gain calibrated via ffmpeg ebur128 (peak <= -1.5 dBTP)
- Seamless equal-power crossfade loops for away_bed / away_bed_b (0.2s seam diff <= 1.0 dB)
"""
import os
import re
import shutil
import subprocess
import tempfile
import wave
import numpy as np
import scipy.signal as ss

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
RAW_DIR = os.path.join(HERE, "raw")
OUT_DIR = os.path.join(ROOT, "public", "audio")

SR = 44100
BITRATE = "96k"


def get_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


FFMPEG = get_ffmpeg()


def decode_stereo_f32(path: str, sr: int = SR) -> np.ndarray:
    """Decode audio file to (2, N) float32 array at sr Hz."""
    p = subprocess.run(
        [FFMPEG, "-v", "error", "-i", path, "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True,
    )
    return np.frombuffer(p.stdout, dtype=np.float32).reshape(-1, 2).T.copy()


def write_wav_mono(path: str, audio: np.ndarray, sr: int = SR):
    """Write 1D float32 mono array in [-1, 1] to 16-bit mono WAV."""
    clipped = np.clip(audio, -1.0, 1.0)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def encode_mp3_mono(wav_path: str, mp3_path: str, bitrate: str = BITRATE):
    subprocess.run(
        [FFMPEG, "-y", "-v", "error", "-i", wav_path,
         "-ar", str(SR), "-ac", "1", "-c:a", "libmp3lame", "-b:a", bitrate, mp3_path],
        check=True,
    )


def measure_ebur128(path: str):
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


def biquad_peaking(fc: float, q: float, gain_db: float, sr: int = SR):
    """Standard RBJ audio EQ peaking filter (b, a)."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2.0 * np.pi * fc / sr
    alpha = np.sin(w0) / (2.0 * q)
    b0 = 1.0 + alpha * A
    b1 = -2.0 * np.cos(w0)
    b2 = 1.0 - alpha * A
    a0 = 1.0 + alpha / A
    a1 = -2.0 * np.cos(w0)
    a2 = 1.0 - alpha / A
    return np.array([b0 / a0, b1 / a0, b2 / a0]), np.array([1.0, a1 / a0, a2 / a0])


def biquad_highshelf(fc: float, slope: float, gain_db: float, sr: int = SR):
    """Standard RBJ high-shelf filter (b, a)."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2.0 * np.pi * fc / sr
    cos_w0 = np.cos(w0)
    sin_w0 = np.sin(w0)
    alpha = sin_w0 / 2.0 * np.sqrt((A + 1.0 / A) * (1.0 / slope - 1.0) + 2.0)
    sqA = np.sqrt(A)
    b0 = A * ((A + 1.0) + (A - 1.0) * cos_w0 + 2.0 * sqA * alpha)
    b1 = -2.0 * A * ((A - 1.0) + (A + 1.0) * cos_w0)
    b2 = A * ((A + 1.0) + (A - 1.0) * cos_w0 - 2.0 * sqA * alpha)
    a0 = (A + 1.0) - (A - 1.0) * cos_w0 + 2.0 * sqA * alpha
    a1 = 2.0 * ((A - 1.0) - (A + 1.0) * cos_w0)
    a2 = (A + 1.0) - (A - 1.0) * cos_w0 - 2.0 * sqA * alpha
    return np.array([b0 / a0, b1 / a0, b2 / a0]), np.array([1.0, a1 / a0, a2 / a0])


def make_stadium_ir(rt60_s: float = 0.55, predelay_ms: float = 18.0, seed: int = 101, sr: int = SR) -> np.ndarray:
    """Synthesize a clean, diffuse outdoor stadium stand reflection IR (0.3–0.8s).

    Models roof canopy + opposite stand bounce with pre-delay and air-damped highs,
    without metallic comb ringing.
    """
    n_pre = int(round(predelay_ms * 1e-3 * sr))
    n_tail = int(round(rt60_s * 1.15 * sr))
    rng = np.random.default_rng(seed)

    # Smooth diffuse noise tail with exponential RT60 decay
    t = np.arange(n_tail, dtype=np.float64) / sr
    tau = rt60_s / 6.907755  # -60 dB at rt60_s
    env = (1.0 - np.exp(-t / 0.012)) * np.exp(-t / tau)
    tail = rng.standard_normal(n_tail) * env

    # Add subtle early outdoor stadium canopy / opposite-stand reflection clusters
    for delay_ms, amp in [(28.0, 0.32), (52.0, 0.24), (86.0, 0.17), (132.0, 0.11)]:
        idx = int(round(delay_ms * 1e-3 * sr))
        if idx + 120 < n_tail:
            burst = rng.standard_normal(120) * np.hanning(120)
            tail[idx:idx + 120] += burst * amp

    # Dampen highs in reflections (air + stadium concrete absorption)
    sos_lp = ss.butter(2, 2600.0 / (sr / 2.0), btype="low", output="sos")
    sos_hp = ss.butter(2, 160.0 / (sr / 2.0), btype="high", output="sos")
    tail = ss.sosfilt(sos_lp, tail)
    tail = ss.sosfilt(sos_hp, tail)
    tail /= (np.sqrt(np.sum(tail ** 2)) + 1e-12)

    ir = np.zeros(n_pre + n_tail, dtype=np.float32)
    ir[n_pre:] = tail.astype(np.float32)
    return ir


def shape_away_distance(mono: np.ndarray, profile: str = "A", sr: int = SR) -> np.ndarray:
    """Apply outdoor distant-section EQ + short stadium reflection (BRIEF3.md §1 & §2)."""
    x = mono.astype(np.float64)

    if profile == "A":
        # Plan A (smaller crowd outdoor broadcast recording):
        # Moderate air absorption (>4 kHz) + gentle 0.55s stadium reflection
        sos_hp = ss.butter(2, 130.0 / (sr / 2.0), btype="high", output="sos")
        x = ss.sosfiltfilt(sos_hp, x)
        b_hs, a_hs = biquad_highshelf(2800.0, 0.75, -3.5, sr)
        x = ss.lfilter(b_hs, a_hs, x)
        sos_lp = ss.butter(2, 4200.0 / (sr / 2.0), btype="low", output="sos")
        x = ss.sosfiltfilt(sos_lp, x)
        ir = make_stadium_ir(rt60_s=0.52, predelay_ms=18.0, seed=101, sr=sr)
        wet = ss.fftconvolve(x, ir, mode="full")[:len(x)]
        out = 0.65 * x + 0.35 * wet
    elif profile == "B":
        # Plan B (Millerntor 29k pack -> smaller distant few-thousand away corner):
        # Stronger low cut (180 Hz) to remove close-crowd chest boom,
        # dip upper vocal density (~2.2 kHz), air absorption LP (3.6 kHz),
        # and slightly higher reflection ratio (0.65s RT60, 20 ms pre-delay).
        sos_hp = ss.butter(2, 180.0 / (sr / 2.0), btype="high", output="sos")
        x = ss.sosfiltfilt(sos_hp, x)
        b_pk, a_pk = biquad_peaking(2200.0, 1.0, -3.5, sr)
        x = ss.lfilter(b_pk, a_pk, x)
        b_hs, a_hs = biquad_highshelf(2400.0, 0.75, -4.5, sr)
        x = ss.lfilter(b_hs, a_hs, x)
        sos_lp = ss.butter(2, 3600.0 / (sr / 2.0), btype="low", output="sos")
        x = ss.sosfiltfilt(sos_lp, x)
        ir = make_stadium_ir(rt60_s=0.65, predelay_ms=20.0, seed=202, sr=sr)
        wet = ss.fftconvolve(x, ir, mode="full")[:len(x)]
        out = 0.54 * x + 0.46 * wet
    else:
        raise ValueError(f"Unknown profile {profile}")

    return out.astype(np.float32)


def apply_fades_mono(x: np.ndarray, fi_s: float, fo_s: float, sr: int = SR, out_power: float = 1.4) -> np.ndarray:
    out = x.copy()
    n = len(out)
    fi = min(n // 2, max(0, int(round(fi_s * sr))))
    fo = min(n // 2, max(0, int(round(fo_s * sr))))
    if fi > 0:
        out[:fi] *= (0.5 - 0.5 * np.cos(np.linspace(0.0, np.pi, fi, dtype=np.float32)))
    if fo > 0:
        out[n - fo:] *= (np.linspace(1.0, 0.0, fo, dtype=np.float32) ** out_power)
    return out


def export_pure_gain_mono(audio: np.ndarray, out_mp3: str, target_lufs: float):
    """Calibrate PURE SCALAR GAIN ONLY (no compressor, no limiter) via ffmpeg ebur128."""
    os.makedirs(os.path.dirname(out_mp3), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav_p = os.path.join(tmp, "work.wav")
        x = audio.copy()
        rms = float(np.sqrt(np.mean(x ** 2)) + 1e-9)
        gain_db = (target_lufs + 1.5) - 20.0 * np.log10(rms)

        for _ in range(6):
            scaled = x * (10.0 ** (gain_db / 20.0))
            write_wav_mono(wav_p, scaled)
            encode_mp3_mono(wav_p, out_mp3)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)
            err = target_lufs - i_lufs
            if abs(err) < 0.15:
                break
            gain_db += float(np.clip(err, -12.0, 12.0))

        if tp_db > -1.55:
            gain_db -= (tp_db - (-1.65))
            scaled = x * (10.0 ** (gain_db / 20.0))
            write_wav_mono(wav_p, scaled)
            encode_mp3_mono(wav_p, out_mp3)
            i_lufs, tp_db, dur = measure_ebur128(out_mp3)

        return i_lufs, tp_db, dur


def to_mono(st: np.ndarray, profile: str) -> np.ndarray:
    if profile == "B":
        # Weighted L/R slightly narrows the 29k stereo field without comb-filtering
        return (0.70 * st[0] + 0.30 * st[1]).astype(np.float32)
    return (0.5 * (st[0] + st[1])).astype(np.float32)


def make_away_loop(raw_file: str, t_min: float, t_max: float, dur: float, xfade: float, profile: str):
    """Apply away distance shaping to the screened window first, then find the optimal
    equal-power crossfade loop of exact length dur with 0.2s seam diff <= 1.0 dB.
    """
    st = decode_stereo_f32(os.path.join(RAW_DIR, raw_file))
    mono = to_mono(st, profile)
    # Process with 1.5s pre-roll so reflection tail is settled before t_min
    pre = min(t_min, 1.5)
    s0 = int(round((t_min - pre) * SR))
    s1 = min(len(mono), int(round((t_max + 0.5) * SR)))
    shaped = shape_away_distance(mono[s0:s1], profile=profile)
    # Trim off pre-roll
    offset = int(round(pre * SR))
    buf = shaped[offset:]

    n = int(round(dur * SR))
    xf = int(round(xfade * SR))
    win = int(round(0.2 * SR))
    w = np.linspace(0.0, 1.0, xf, dtype=np.float32)

    best_diff = 999.0
    best_body = None
    best_t0 = t_min
    rel = 0.0
    max_rel = (len(buf) - n - xf) / SR
    while rel <= max_rel + 1e-6:
        i0 = int(round(rel * SR))
        body = buf[i0:i0 + n].copy()
        tail = buf[i0 + n:i0 + n + xf].copy()
        body[:xf] = body[:xf] * np.sqrt(w) + tail * np.sqrt(1.0 - w)
        r0 = float(np.sqrt(np.mean(body[:win] ** 2) + 1e-12))
        r1 = float(np.sqrt(np.mean(body[-win:] ** 2) + 1e-12))
        diff = abs(20.0 * np.log10(r1 / r0))
        if diff < best_diff:
            best_diff = diff
            best_body = body
            best_t0 = t_min + rel
        rel += 0.25

    print(f"  Loop [{profile}] {raw_file}: t0={best_t0:.2f}s..{best_t0+dur:.2f}s (+{xfade:.1f}s xfade), raw seam={best_diff:.2f}dB")
    return best_body


def make_away_oneshot(raw_file: str, t0: float, t1: float, fi: float, fo: float, out_power: float, profile: str):
    """Extract reaction window, apply away distance shaping (with short tail allowance), and fade."""
    st = decode_stereo_f32(os.path.join(RAW_DIR, raw_file))
    mono = to_mono(st, profile)
    i0 = int(round(t0 * SR))
    i1 = min(len(mono), int(round(t1 * SR)))
    seg = mono[i0:i1].copy()
    # Apply gentle fades BEFORE reverb so reverb rings naturally on the fade-out,
    # then clean final fade-out to zero at the clip boundary.
    seg = apply_fades_mono(seg, fi_s=fi, fo_s=fo * 0.6, out_power=out_power)
    shaped = shape_away_distance(seg, profile=profile)
    shaped = apply_fades_mono(shaped, fi_s=min(fi, 0.04), fo_s=fo, out_power=out_power)
    return shaped


# All windows visually (spectrogram) AND audibly verified free of songs, chants,
# recognizable club/player calls, PA music, announcements, referee whistles, and single shouts.
AWAY_SPECS = [
    # --- Plan A: Smaller outdoor sports crowd (YleArkisto, CC BY 4.0) ---
    {
        "out": "away_bed.mp3",
        "profile": "A",
        "kind": "loop",
        "src": "fs_316719.mp3",
        "t_min": 25.0,
        "t_max": 58.5,
        "dur": 28.0,
        "xfade": 3.0,
        "lufs": -31.0,
    },
    {
        "out": "away_roar.mp3",
        "profile": "A",
        "src": "fs_316717.mp3",
        "t0": 19.35,
        "t1": 28.55,
        "fi": 0.05,
        "fo": 1.40,
        "out_power": 1.4,
        "lufs": -22.0,
    },
    {
        "out": "away_ooh.mp3",
        "profile": "A",
        "src": "fs_361690.mp3",
        "t0": 54.10,
        "t1": 56.70,
        "fi": 0.05,
        "fo": 0.40,
        "out_power": 1.4,
        "lufs": -26.0,
    },
    {
        "out": "away_cheer.mp3",
        "profile": "A",
        "src": "fs_316719.mp3",
        "t0": 14.40,
        "t1": 18.60,
        "fi": 0.07,
        "fo": 0.65,
        "out_power": 1.4,
        "lufs": -25.0,
    },
    # --- Plan B: Same Millerntor pack (itmightgetloud, CC0 1.0), unused takes + distance shaping ---
    {
        "out": "away_bed_b.mp3",
        "profile": "B",
        "kind": "loop",
        "src": "fs_829456.mp3",
        "t_min": 213.0,
        "t_max": 241.5,
        "dur": 25.0,
        "xfade": 2.5,
        "lufs": -31.0,
    },
    {
        "out": "away_roar_b.mp3",
        "profile": "B",
        "src": "fs_829455.mp3",
        "t0": 59.45,
        "t1": 67.15,
        "fi": 0.06,
        "fo": 0.90,
        "out_power": 1.3,
        "lufs": -22.0,
    },
    {
        "out": "away_ooh_b.mp3",
        "profile": "B",
        "src": "fs_829452.mp3",
        "t0": 16.70,
        "t1": 19.30,
        "fi": 0.06,
        "fo": 0.40,
        "out_power": 1.4,
        "lufs": -26.0,
    },
    {
        "out": "away_cheer_b.mp3",
        "profile": "B",
        "src": "fs_829453.mp3",
        "t0": 7.30,
        "t1": 11.50,
        "fi": 0.06,
        "fo": 0.65,
        "out_power": 1.4,
        "lufs": -25.0,
    },
]


def process_away():
    os.makedirs(OUT_DIR, exist_ok=True)
    print("=== Building Away Section Crowd MP3s (Plan A + Plan B, 44.1kHz mono 96kbps) ===")
    totals = {"A": 0, "B": 0}
    for sp in AWAY_SPECS:
        raw_p = os.path.join(RAW_DIR, sp["src"])
        if not os.path.exists(raw_p):
            raise FileNotFoundError(f"Missing raw file {raw_p}. Run scripts/audio_fetch/fetch.py first.")
        out_p = os.path.join(OUT_DIR, sp["out"])
        if sp.get("kind") == "loop":
            audio = make_away_loop(sp["src"], sp["t_min"], sp["t_max"], sp["dur"], sp["xfade"], sp["profile"])
        else:
            audio = make_away_oneshot(sp["src"], sp["t0"], sp["t1"], sp["fi"], sp["fo"], sp.get("out_power", 1.4), sp["profile"])

        i_lufs, tp_db, dur = export_pure_gain_mono(audio, out_p, target_lufs=sp["lufs"])
        sz = os.path.getsize(out_p)
        totals[sp["profile"]] += sz
        print(f"{sp['out']:18s} | [{sp['profile']}] dur={dur:5.2f}s | {sz/1024:6.1f} KB | I={i_lufs:6.1f} LUFS | TP={tp_db:5.1f} dBTP")

    for k in ("A", "B"):
        print(f"Plan {k} total (4 files): {totals[k]/1024:.1f} KB ({totals[k]/1024/1024:.2f} MB / 0.80 MB limit)")


if __name__ == "__main__":
    process_away()
