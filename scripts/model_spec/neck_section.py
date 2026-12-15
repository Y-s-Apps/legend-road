# 首と頭の断面図：python3 scripts/model_spec/neck_section.py 左.glb 右.glb 出力.png ["左の見出し" "右の見出し"]
# 体（body）を真ん中で縦に切った横の断面と、耳の位置で切った前からの断面を描く。
# 部品（つながった面のかたまり）ごとに色を分ける：顔の部品＝橙、首の部品＝水色、同じ1つの面なら＝ライム、耳・鼻など＝灰色
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import read_glb, accessor
import cairocffi as cairo

JP = 'Noto Sans CJK JP'
BG, INK, SUB = (0.07, 0.10, 0.16), (0.93, 0.95, 0.98), (0.62, 0.68, 0.78)
FACE, NECK, ONE, OTHER, BAD = (1.0, 0.55, 0.24), (0.24, 0.77, 1.0), (0.71, 0.95, 0.23), (0.55, 0.58, 0.64), (1.0, 0.33, 0.38)

def load(path):
    g, b = read_glb(path)
    m = next(m for m in g['meshes'] if m.get('name') == 'body')
    P, T = [], []
    for pr in m['primitives']:
        base = len(P); P += [tuple(p) for p in accessor(g, b, pr['attributes']['POSITION'])]
        ind = accessor(g, b, pr['indices']) if 'indices' in pr else list(range(len(P) - base))
        T += [(base + ind[k], base + ind[k + 1], base + ind[k + 2]) for k in range(0, len(ind) - 2, 3)]
    key, wid = {}, []
    for p in P: wid.append(key.setdefault(tuple(round(c, 4) for c in p), len(key)))
    par = list(range(len(key)))
    def root(a):
        while par[a] != a: par[a] = par[par[a]]; a = par[a]
        return a
    for t in T:
        w = [wid[k] for k in t]
        for a, c in ((w[0], w[1]), (w[1], w[2])):
            ra, rc = root(a), root(c)
            if ra != rc: par[ra] = rc
    comp = [root(wid[i]) for i in range(len(P))]
    near = lambda x, y, z: min(range(len(P)), key=lambda i: (P[i][0] - x) ** 2 + (P[i][1] - y) ** 2 + (P[i][2] - z) ** 2)
    cf, cn = comp[near(0, 1.70, -0.10)], comp[near(0, 1.515, -0.06)]
    hy = [P[i][1] for i in range(len(P)) if comp[i] == cf]
    ny = [P[i][1] for i in range(len(P)) if comp[i] == cn and abs(P[i][0]) < 0.09 and P[i][1] > 1.45]
    info = {'one': cf == cn, 'into': (max(ny) - min(hy)) if cf != cn else 0, 'headBottom': min(hy), 'neckTop': max(ny)}
    return P, T, comp, cf, cn, info

def section(P, T, comp, axis, val, box):
    # 三角形を平面で切った線分。box＝(y0, y1) の高さだけ
    segs = []
    for t in T:
        q = [P[k] for k in t]; pts = []
        for a, c in ((q[0], q[1]), (q[1], q[2]), (q[2], q[0])):
            if (a[axis] - val) * (c[axis] - val) < 0:
                s = (val - a[axis]) / (c[axis] - a[axis]); pts.append(tuple(a[i] + (c[i] - a[i]) * s for i in range(3)))
        if len(pts) == 2 and all(box[0] <= p[1] <= box[1] for p in pts): segs.append((pts[0], pts[1], comp[t[0]]))
    return segs

def main():
    a = sys.argv[1:]
    left, right, out = a[0], a[1], a[2]
    titles = a[3:5] if len(a) >= 5 else ['いま', 'こうしてほしい']
    models = [load(left), load(right)]
    W, H = 1500, 900
    srf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); g = cairo.Context(srf)
    g.set_source_rgb(*BG); g.paint()
    def text(s, x, y, size, col=INK, bold=False, align='left'):
        g.select_font_face(JP, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); g.set_font_size(size)
        ew = g.text_extents(s)[2]; xx = x - (ew if align == 'right' else ew / 2 if align == 'center' else 0)
        g.set_source_rgb(*col); g.move_to(xx, y); g.show_text(s)
    text('首と頭の断面（体を真ん中で縦に切ったところ）', 40, 58, 30, bold=True)
    text('色＝つながった面のかたまり。橙：顔の部品　水色：首の部品　ライム：首から頭まで1つの面　灰：耳・鼻など', 40, 96, 19, SUB)
    Y0, Y1, S = 1.44, 1.84, 1150          # 高さの範囲と、1m あたりの点数
    for col, (P, T, comp, cf, cn, info) in enumerate(models):
        ox = 40 + col * 730
        g.set_source_rgba(1, 1, 1, 0.04); g.rectangle(ox, 120, 700, 750); g.fill()
        text(titles[col], ox + 20, 160, 26, bold=True, col=BAD if not info['one'] else ONE)
        if info['one']: text('形は粗い見本。まねてほしいのは「つながり方」だけ（顔の形はまねない）', ox + 20, 190, 16, SUB)
        colr = lambda c: ONE if info['one'] and c == cf else FACE if c == cf else NECK if c == cn else OTHER
        # 横の断面（x=0）：前（−Z）を左に
        cx, base = ox + 210, 190 + (Y1 - Y0) * S
        def side(p): return cx + p[2] * S, base - (p[1] - Y0) * S
        def front(p): return ox + 560 + p[0] * S * 0.9, base - (p[1] - Y0) * S
        for y in (1.50, 1.55, 1.60, 1.70, 1.80):
            g.set_source_rgba(1, 1, 1, 0.08); g.set_line_width(1); yy = base - (y - Y0) * S
            g.move_to(ox + 40, yy); g.line_to(ox + 680, yy); g.stroke()
            text(f'{y:.2f}m', ox + 44, yy - 4, 13, SUB)
        for segs, f in ((section(P, T, comp, 0, 0.0007, (Y0, Y1)), side), (section(P, T, comp, 2, 0.0, (Y0, Y1)), front)):
            for p, q, c in segs:
                g.set_source_rgb(*colr(c)); g.set_line_width(3.2); g.set_line_cap(cairo.LINE_CAP_ROUND)
                x1, y1 = f(p); x2, y2 = f(q); g.move_to(x1, y1); g.line_to(x2, y2); g.stroke()
        text('横から（左が顔）', cx - 40, base + 34, 16, SUB, align='center')
        text('前から（耳の位置で切る）', ox + 560, base + 34, 16, SUB, align='center')
        # 説明
        ty = base + 80
        if info['one']:
            for s in ('えりの中から頭のてっぺんまで、つながった1つの面', 'のど → あごの下の面 → あご先 と、前へ張り出してつながる', 'うなじ → 後頭部 も、段差なくなだらかにつながる'):
                text('・' + s, ox + 24, ty, 19); ty += 32
        else:
            hb, nt = info['headBottom'], info['neckTop']
            # 首の筒が頭の中に入り込んでいる範囲を赤い帯で示す
            g.set_source_rgba(*BAD, 0.16); g.rectangle(ox + 40, base - (nt - Y0) * S, 640, (nt - hb) * S); g.fill()
            text(f'・赤い帯：首の筒が頭の中へ {info["into"] * 100:.1f}cm 刺さっている範囲', ox + 24, ty, 19, BAD, bold=True); ty += 32
            for s in ('頭が「底をふたでふさいだ殻」で、首の筒にかぶせてある', '＝フィギュアの首の差し込みと同じ作り。面の向きと陰が', '　あごの線で切れて、顔がお面のように浮いて見える'):
                text('・' + s, ox + 24, ty, 19); ty += 32
    srf.write_to_png(out)
    print(out, [m[5] for m in models])

if __name__ == '__main__':
    main()
