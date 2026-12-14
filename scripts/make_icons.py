# アプリのアイコンを作る（python3 scripts/make_icons.py）
# 夜のスタジアムの濃紺に、奥へ伸びるライムのピッチラインとボール
import math, os
import cairocffi as cairo

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'icons')
os.makedirs(OUT, exist_ok=True)

def draw(size, safe=1.0, rounded=True, path=None):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    c = cairo.Context(s)
    c.scale(size / 1024, size / 1024)
    # 地（角丸は any 用。maskable と apple-touch-icon は四角いまま塗る）
    if rounded:
        r = 220
        c.new_sub_path(); c.arc(1024 - r, r, r, -math.pi / 2, 0); c.arc(1024 - r, 1024 - r, r, 0, math.pi / 2)
        c.arc(r, 1024 - r, r, math.pi / 2, math.pi); c.arc(r, r, r, math.pi, 3 * math.pi / 2); c.close_path(); c.clip()
    g = cairo.RadialGradient(512, 300, 40, 512, 420, 820)
    g.add_color_stop_rgb(0, 0.16, 0.25, 0.43); g.add_color_stop_rgb(0.45, 0.06, 0.10, 0.19); g.add_color_stop_rgb(1, 0.027, 0.043, 0.078)
    c.set_source(g); c.paint()
    # 中身は safe の範囲に収める（maskable は 0.62 程度）
    c.translate(512, 512); c.scale(safe, safe); c.translate(-512, -512)
    # 照明の光
    for x in (210, 814):
        lg = cairo.RadialGradient(x, 250, 0, x, 250, 190)
        lg.add_color_stop_rgba(0, 1, 1, 1, 0.55); lg.add_color_stop_rgba(1, 0.85, 0.9, 1, 0)
        c.set_source(lg); c.arc(x, 250, 190, 0, 2 * math.pi); c.fill()
    # 奥へすぼまるピッチ
    hx, hy = 512, 360
    yb = 512 + 512 / safe  # 縮めたときもピッチが下端まで届くように延ばす
    ex = lambda x0, x1: x0 + (x1 - x0) * (yb - hy) / (1024 - hy)
    c.move_to(hx - 90, hy); c.line_to(hx + 90, hy); c.line_to(ex(hx + 90, 980), yb); c.line_to(ex(hx - 90, 44), yb); c.close_path()
    pg = cairo.LinearGradient(0, hy, 0, 1024); pg.add_color_stop_rgb(0, 0.10, 0.36, 0.20); pg.add_color_stop_rgb(1, 0.14, 0.50, 0.27)
    c.set_source(pg); c.fill()
    # サイドライン（ライム）とセンターの道
    c.set_source_rgb(0.784, 1.0, 0.18); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.set_line_width(34); c.move_to(hx - 90, hy); c.line_to(ex(hx - 90, 110), yb); c.stroke()
    c.move_to(hx + 90, hy); c.line_to(ex(hx + 90, 914), yb); c.stroke()
    c.set_source_rgba(1, 1, 1, 0.85)
    for i in range(4):
        t0, t1 = 0.12 + i * 0.22, 0.12 + i * 0.22 + 0.1
        y0, y1 = hy + (1024 - hy) * t0 ** 1.4, hy + (1024 - hy) * t1 ** 1.4
        c.set_line_width(10 + 26 * t1); c.move_to(hx, y0); c.line_to(hx, y1); c.stroke()
    # ボール
    bx, by, br = 512, 700, 120
    c.set_source_rgba(0, 0, 0, 0.35); c.save(); c.translate(bx + 18, by + br + 14); c.scale(1, 0.28); c.arc(0, 0, br * 0.95, 0, 2 * math.pi); c.restore(); c.fill()
    c.set_source_rgb(0.98, 0.98, 0.98); c.arc(bx, by, br, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(0.10, 0.11, 0.14)
    def pent(x, y, r, rot):
        for k in range(5):
            a = rot + k * 2 * math.pi / 5
            (c.move_to if k == 0 else c.line_to)(x + r * math.cos(a), y + r * math.sin(a))
        c.close_path(); c.fill()
    pent(bx, by, 40, -math.pi / 2)
    for k in range(5):
        a = -math.pi / 2 + k * 2 * math.pi / 5
        c.save(); c.arc(bx, by, br, 0, 2 * math.pi); c.clip(); pent(bx + 108 * math.cos(a), by + 108 * math.sin(a), 38, a + math.pi / 5); c.restore()
    c.set_source_rgba(0, 0, 0, 0.15); c.set_line_width(6); c.arc(bx, by, br, 0, 2 * math.pi); c.stroke()
    s.write_to_png(path)

draw(512, 1.0, True, os.path.join(OUT, 'icon-512.png'))
draw(192, 1.0, True, os.path.join(OUT, 'icon-192.png'))
draw(64, 1.0, True, os.path.join(OUT, 'favicon-64.png'))
draw(512, 0.72, False, os.path.join(OUT, 'maskable-512.png'))
draw(180, 1.0, False, os.path.join(OUT, 'apple-touch-icon.png'))
print('icons ->', sorted(os.listdir(OUT)))
