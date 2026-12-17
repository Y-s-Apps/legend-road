#!/usr/bin/env python3
"""ゆうてぃーが観客席で撮った録音から、ゴールのあとに重ねる「Jリーグの観客の声」の層 public/audio/cheer_j.mp3 を作る。

  python3 scripts/audio_user/make_cheer_j.py [元の録音]   （既定は scripts/audio_user/raw/goal_nissan.wav。raw/ は .gitignore）

元の録音：J1 の試合のゴールのあと（6.3 秒・モノラル・スマホ）。2026-12-17 にゆうてぃーが持ってきたもの。権利はゆうてぃー（自分で撮った）。
作り方（2026-12-17 に「B」として聞き比べて決めたもの）：
  1. 110Hz より下を切る（スマホを持つ手・近くの人の低い音）
  2. 盛り上がりの山（はじめの 1.6 秒）を除いた、落ち着いて手拍子まじりの部分だけ使う
  3. 1.2〜1.8 秒の切れ端に切って、左右べつべつに並べ直す（同じ 6 秒のくり返しに聞こえない・モノラルを左右に広げる）。
     つなぎ目は 0.35 秒、等しいパワーで重ねる（小さくならない）
  4. 20 秒にして、終わりを始まりへ重ねてループにする
  5. 大きさを bed_hot と同じ −21 LUFS に（ピークは −1.5 dB まで）
"""
import os, subprocess, sys, json
import numpy as np
from scipy import signal

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'raw', 'goal_nissan.wav')
OUT = os.path.join(ROOT, 'public', 'audio', 'cheer_j.mp3')
SR, LEN, XF, START, TARGET = 44100, 20.0, 0.35, 1.6, -21.0

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def lufs(y):
    p = subprocess.run(['ffmpeg', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       input=y.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    I = float(p.split('I:')[-1].split('LUFS')[0]); tp = float(p.split('Peak:')[-1].split('dBFS')[0])
    return I, tp

x = load(SRC)
b, a = signal.butter(4, 110 / (SR / 2), 'high'); x = signal.filtfilt(b, a, x)
src = x[int(START * SR):]
xf = int(XF * SR); fin = np.sin(np.linspace(0, np.pi / 2, xf))   # 等しいパワー（sin と cos）

def texture(seed):
    r = np.random.default_rng(seed); n = int((LEN + XF) * SR); out = np.zeros(n + 2 * SR); pos = 0
    while pos < n:
        L = int(r.uniform(1.2, 1.8) * SR); st = int(r.integers(0, len(src) - L - 1)); g = src[st:st + L].copy()
        g[:xf] *= fin; g[-xf:] *= fin[::-1]; out[pos:pos + L] += g; pos += L - xf
    out = out[:n]
    # ループ：最後の XF 秒を、はじめの XF 秒へ等しいパワーで重ねる
    loop = out[:int(LEN * SR)].copy(); tail = out[int(LEN * SR):int(LEN * SR) + xf]
    loop[:xf] = loop[:xf] * fin + tail * fin[::-1]
    return loop

y = np.stack([texture(1), texture(2)], 1)
I, tp = lufs(y); y *= 10 ** ((TARGET - I) / 20)
I2, tp2 = lufs(y)
if tp2 > -1.5: y *= 10 ** ((-1.5 - tp2) / 20)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', OUT],
               input=np.clip(y, -1, 1).astype(np.float32).tobytes(), check=True)
I3, tp3 = lufs(y)
print(f'{os.path.relpath(OUT, ROOT)}：{LEN:.0f} 秒、{I3:.1f} LUFS、ピーク {tp3:.1f} dB、{os.path.getsize(OUT) / 1024:.0f} KB')
