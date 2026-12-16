# 開発用：試合エンジンの記録を、上から見た動画にする（ゲームの画面ではない。AI の動きを目で確かめるためだけ）
# python3 tests/dev/match_video.py trace.json 出力.mp4 開始秒 長さ秒
import json, sys, math, subprocess, os, tempfile
import cairocffi as cairo
src, out = sys.argv[1], sys.argv[2]
t0 = float(sys.argv[3]) if len(sys.argv) > 3 else 0
dur = float(sys.argv[4]) if len(sys.argv) > 4 else 30
D = json.load(open(src)); tr = [f for f in D['trace'] if t0 <= f['t'] <= t0 + dur]
names = D.get('teams', ['', ''])
S = 7; W, H = int(68 * S + 40), int(105 * S + 90)
W += W % 2; H += H % 2
col = [(0.92, 0.26, 0.3), (0.3, 0.6, 1.0)]
evs = [e for e in D['events'] if t0 <= e['t'] <= t0 + dur and e['type'] in ('goal', 'shot', 'save', 'tackle', 'foul', 'offside', 'beat', 'yellow', 'restart')]
tmp = tempfile.mkdtemp()
for i, f in enumerate(tr):
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); c = cairo.Context(surf)
    c.select_font_face('Noto Sans CJK JP', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    c.set_source_rgb(0.05, 0.07, 0.1); c.paint()
    ox, oy = 20, 60
    X = lambda x: ox + (x + 34) * S; Y = lambda z: oy + (z + 52.5) * S
    c.set_source_rgb(0.13, 0.36, 0.19); c.rectangle(ox, oy, 68 * S, 105 * S); c.fill()
    c.set_source_rgba(1, 1, 1, 0.65); c.set_line_width(1.5)
    c.rectangle(ox, oy, 68 * S, 105 * S); c.stroke(); c.move_to(ox, Y(0)); c.line_to(ox + 68 * S, Y(0)); c.stroke()
    c.arc(X(0), Y(0), 9.15 * S, 0, 2 * math.pi); c.stroke()
    for sz in (-1, 1):
        c.rectangle(X(-20.16), Y(sz * 52.5) - (16.5 * S if sz > 0 else 0), 40.32 * S, 16.5 * S); c.stroke()
        c.rectangle(X(-9.16), Y(sz * 52.5) - (5.5 * S if sz > 0 else 0), 18.32 * S, 5.5 * S); c.stroke()
        c.set_source_rgb(1, 1, 1); c.rectangle(X(-3.66), Y(sz * 52.5) - (4 if sz < 0 else 0), 7.32 * S, 4); c.fill(); c.set_source_rgba(1, 1, 1, 0.65)
    for ti, team in enumerate(f['p']):
        for (x, z, num, st, task, g) in team:
            c.set_source_rgb(*col[ti]) if g != 'GK' else c.set_source_rgb(*((0.95, 0.8, 0.2) if ti == 0 else (0.55, 0.9, 0.5)))
            c.arc(X(x), Y(z), 9, 0, 2 * math.pi); c.fill()
            c.set_source_rgb(1, 1, 1); c.set_font_size(10); c.move_to(X(x) - 6, Y(z) + 3.5); c.show_text(str(num))
    bx, by, bz = f['b']
    c.set_source_rgba(0, 0, 0, 0.5); c.arc(X(bx) + by * 3, Y(bz) + by * 3, 3.5, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(1, 1, 1); c.arc(X(bx), Y(bz), 4 + by * 1.2, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(1, 1, 1); c.set_font_size(18)
    c.move_to(20, 28); c.show_text(f"{names[0]}（赤・上へ攻める）  対  {names[1]}（青・下へ攻める）")
    c.set_font_size(15); c.move_to(20, 50); c.show_text(f"{f['c']:.0f}分   " + {'play': '', 'dead': 'ボールが止まっている', 'half': 'ハーフタイム', 'end': '試合終了'}.get(f['ph'], ''))
    recent = [e for e in evs if f['t'] - 1.6 <= e['t'] <= f['t']]
    if recent:
        e = recent[-1]; txt = {'goal': 'ゴール！', 'shot': 'シュート', 'save': 'セーブ', 'tackle': 'タックル', 'foul': 'ファウル', 'offside': 'オフサイド', 'beat': '1対1で抜いた', 'yellow': '警告', 'restart': {'kickoff': 'キックオフ', 'throw': 'スローイン', 'goalkick': 'ゴールキック', 'corner': 'コーナーキック', 'fk': 'フリーキック', 'penalty': 'PK'}.get(e.get('kind'), '')}[e['type']]
        c.set_source_rgb(0.8, 1, 0.2); c.set_font_size(20); c.move_to(W - 200, 50); c.show_text(txt)
    surf.write_to_png(os.path.join(tmp, f'f{i:05d}.png'))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '10', '-i', os.path.join(tmp, 'f%05d.png'), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', out], check=True)
print(out, len(tr), 'frames')
