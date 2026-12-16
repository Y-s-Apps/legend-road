# 開発用：試合エンジンの記録（tests/match_sim.mjs trace）を上から見た図にして並べる（ゲームの画面ではない。動きを目で確かめるためだけ）
# python3 tests/dev/match_draw.py trace.json 出力.png [開始秒] [間隔秒] [枚数]
import json, sys, math
import cairocffi as cairo
src, out = sys.argv[1], sys.argv[2]
t0 = float(sys.argv[3]) if len(sys.argv) > 3 else 0
dt = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
n = int(sys.argv[5]) if len(sys.argv) > 5 else 24
D = json.load(open(src)); tr = D['trace']
S = 3.2; PW, PH = 68 * S + 16, 105 * S + 34; cols = 6; rows = (n + cols - 1) // cols
surf = cairo.ImageSurface(cairo.FORMAT_RGB24, int(PW * cols), int(PH * rows)); c = cairo.Context(surf)
c.set_source_rgb(0.06, 0.08, 0.1); c.paint()
col = [(0.95, 0.25, 0.3), (0.3, 0.6, 1.0)]
def frame_at(t):
    best = None
    for f in tr:
        if f['t'] >= t: return f
        best = f
    return best
for i in range(n):
    f = frame_at(t0 + i * dt)
    if not f: break
    ox, oy = (i % cols) * PW + 8, (i // cols) * PH + 26
    X = lambda x: ox + (x + 34) * S; Y = lambda z: oy + (z + 52.5) * S
    c.set_source_rgb(0.12, 0.35, 0.18); c.rectangle(ox, oy, 68 * S, 105 * S); c.fill()
    c.set_source_rgba(1, 1, 1, 0.6); c.set_line_width(1)
    c.rectangle(ox, oy, 68 * S, 105 * S); c.stroke(); c.move_to(ox, Y(0)); c.line_to(ox + 68 * S, Y(0)); c.stroke()
    c.arc(X(0), Y(0), 9.15 * S, 0, 2 * math.pi); c.stroke()
    for sz in (-1, 1):
        c.rectangle(X(-20.16), Y(sz * 52.5) - (16.5 * S if sz > 0 else 0), 40.32 * S, 16.5 * S); c.stroke()
        c.set_source_rgb(1, 1, 1); c.rectangle(X(-3.66), Y(sz * 52.5) - (2 if sz < 0 else 0), 7.32 * S, 2); c.fill(); c.set_source_rgba(1, 1, 1, 0.6)
    for ti, team in enumerate(f['p']):
        for (x, z, num, st, task, g) in team:
            r = 5 if g != 'GK' else 6
            c.set_source_rgb(*col[ti]) if g != 'GK' else c.set_source_rgb(*(0.95, 0.8, 0.2) if ti == 0 else (0.6, 0.9, 0.5))
            c.arc(X(x), Y(z), r, 0, 2 * math.pi); c.fill()
            c.set_source_rgb(1, 1, 1); c.set_font_size(7); c.move_to(X(x) - 4, Y(z) + 2.5); c.show_text(str(num))
            if st in ('k', 's', 'd', 'f'): c.set_source_rgb(1, 1, 0); c.set_font_size(7); c.move_to(X(x) + 5, Y(z) - 4); c.show_text(st)
    bx, by, bz = f['b']
    c.set_source_rgb(0, 0, 0); c.arc(X(bx) + by * 1.2, Y(bz) + by * 1.2, 2.4, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(1, 1, 1); c.arc(X(bx), Y(bz), 2.8 + by * 0.6, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(1, 1, 1); c.set_font_size(11); c.move_to(ox, oy - 8); c.show_text(f"{f['t']:.1f}s  {f['c']:.0f}'  {f['ph']}  {f['o'] or ''}")
surf.write_to_png(out)
print(out)
