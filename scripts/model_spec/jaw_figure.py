# あごの図：python3 scripts/model_spec/jaw_figure.py player.glb 出力.png ["見出し"]
# 左：真ん中で縦に切った横顔（くちびる → くぼみ → あご先 → あごの下 → のど）と、目安の点
# 右：前から見た輪郭の横幅（耳より下）。えら（あごの角）が、すぐ下の首より外へ張り出しているか
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import read_glb, accessor
import cairocffi as cairo

JP = 'Noto Sans CJK JP'
BG, INK, SUB, NOW, AIM, BAD = (0.07, 0.10, 0.16), (0.93, 0.95, 0.98), (0.62, 0.68, 0.78), (1.0, 0.55, 0.24), (0.71, 0.95, 0.23), (1.0, 0.33, 0.38)
# 目安（v1.2）。横顔は x=0 の z、横幅は z −0.03〜+0.05 の |x|
PROFILE = [(1.715, -0.097, '眉の骨'), (1.698, -0.090, '鼻のつけ根'), (1.660, -0.113, '鼻先'), (1.647, -0.097, '鼻の下'), (1.633, -0.096, '上くちびる'),
           (1.617, -0.096, '下くちびる'), (1.603, -0.089, 'くぼみ'), (1.587, -0.093, 'あご先'), (1.573, -0.084, 'あごの下の角'), (1.566, -0.068, ''), (1.556, -0.050, 'のど')]
WIDTH = [(1.64, 0.064), (1.62, 0.061), (1.605, 0.059), (1.59, 0.054), (1.575, 0.050), (1.555, 0.052), (1.53, 0.058), (1.505, 0.072)]

def load(path):
    g, b = read_glb(path)
    m = next(m for m in g['meshes'] if m.get('name') == 'body'); pr = m['primitives'][0]
    P = [tuple(p) for p in accessor(g, b, pr['attributes']['POSITION'])]; I = accessor(g, b, pr['indices'])
    return P, [(I[k], I[k + 1], I[k + 2]) for k in range(0, len(I), 3)]

def cut(P, T, axis, val):
    out = []
    for t in T:
        q = [P[k] for k in t]; pts = []
        for a, c in ((q[0], q[1]), (q[1], q[2]), (q[2], q[0])):
            if (a[axis] - val) * (c[axis] - val) < 0:
                s = (val - a[axis]) / (c[axis] - a[axis]); pts.append(tuple(a[i] + (c[i] - a[i]) * s for i in range(3)))
        if len(pts) == 2: out.append(pts)
    return out

def main():
    a = sys.argv[1:]; path, out = a[0], a[1]; title = a[2] if len(a) > 2 else 'いま'
    P, T = load(path)
    W, H = 1500, 960
    srf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); g = cairo.Context(srf); g.set_source_rgb(*BG); g.paint()
    def text(s, x, y, size, col=INK, bold=False, align='left'):
        g.select_font_face(JP, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); g.set_font_size(size)
        ew = g.text_extents(s)[2]; g.set_source_rgb(*col); g.move_to(x - (ew if align == 'right' else ew / 2 if align == 'center' else 0), y); g.show_text(s)
    text('あごの形（橙＝' + title + '、ライム＝目安）', 40, 56, 30, bold=True)
    text('「あごがなく、口から首までまっすぐに見える」の原因：あご先の前のくぼみがない／えらが首より外へ張り出していない', 40, 94, 19, SUB)
    Y0, Y1, S = 1.50, 1.73, 3200
    # 左：横顔（左が顔）
    ox, base = 360, 170 + (Y1 - Y0) * S
    sx = lambda z: ox + (z + 0.06) * S * 1.0
    sy = lambda y: base - (y - Y0) * S
    g.set_source_rgba(1, 1, 1, 0.04); g.rectangle(40, 120, 690, 800); g.fill()
    text('横顔（体の真ん中で縦に切った線）', 60, 150, 20, bold=True)
    for y in (1.50, 1.55, 1.60, 1.65, 1.70):
        g.set_source_rgba(1, 1, 1, 0.08); g.set_line_width(1); g.move_to(60, sy(y)); g.line_to(710, sy(y)); g.stroke(); text(f'{y:.2f}m', 64, sy(y) - 4, 13, SUB)
    for p, q in cut(P, T, 0, 0.0007):
        if Y0 <= p[1] <= Y1 and Y0 <= q[1] <= Y1 and p[2] < 0.0 and q[2] < 0.0:
            g.set_source_rgb(*NOW); g.set_line_width(3.2); g.set_line_cap(cairo.LINE_CAP_ROUND); g.move_to(sx(p[2]), sy(p[1])); g.line_to(sx(q[2]), sy(q[1])); g.stroke()
    g.set_source_rgb(*AIM); g.set_line_width(2); g.set_dash([6, 5])
    for i, (y, z, _) in enumerate(PROFILE):
        (g.move_to if i == 0 else g.line_to)(sx(z), sy(y))
    g.stroke(); g.set_dash([])
    for y, z, lab in PROFILE:
        g.set_source_rgb(*AIM); g.arc(sx(z), sy(y), 5, 0, 7); g.fill()
        if lab: text(lab, sx(z) - 12, sy(y) + 6, 15, AIM, align='right')
    # 右：前から見た横幅
    ox2 = 1060; sxw = lambda w: ox2 + w * S * 1.15
    g.set_source_rgba(1, 1, 1, 0.04); g.rectangle(770, 120, 690, 800); g.fill()
    text('前から見た輪郭の横幅（耳より下）', 790, 150, 20, bold=True)
    for y in (1.55, 1.60, 1.65):
        g.set_source_rgba(1, 1, 1, 0.08); g.set_line_width(1); g.move_to(790, sy(y)); g.line_to(1440, sy(y)); g.stroke()
    g.set_source_rgba(1, 1, 1, 0.18); g.move_to(ox2, sy(Y0)); g.line_to(ox2, sy(1.66)); g.stroke(); text('体の真ん中', ox2, sy(Y0) + 22, 14, SUB, align='center')
    now = []
    for k in range(0, 42):
        y = 1.515 + k * 0.003
        c = [abs(p[0]) for seg in cut(P, T, 1, y) for p in seg if abs(p[0]) < 0.085 and -0.03 <= p[2] <= 0.05]
        if c: now.append((y, max(c)))
    for side in (-1, 1):
        g.set_source_rgb(*NOW); g.set_line_width(3.2)
        for i, (y, w) in enumerate(now): (g.move_to if i == 0 else g.line_to)(ox2 + side * (sxw(w) - ox2), sy(y))
        g.stroke()
        g.set_source_rgb(*AIM); g.set_line_width(2); g.set_dash([6, 5])
        for i, (y, w) in enumerate(WIDTH): (g.move_to if i == 0 else g.line_to)(ox2 + side * (sxw(w) - ox2), sy(y))
        g.stroke(); g.set_dash([])
    text('えら', sxw(0.059) + 14, sy(1.605) + 6, 15, AIM)
    text('あごの下で細く', sxw(0.050) + 14, sy(1.575) + 6, 15, AIM)
    text('付け根で太く', sxw(0.072) + 14, sy(1.505) + 6, 15, AIM)
    srf.write_to_png(out); print(out)

if __name__ == '__main__':
    main()
