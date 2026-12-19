#!/usr/bin/env python3
"""タイトルのロゴとアプリのアイコンを作る（python3 scripts/title/build_title.py）。毎回同じバイト。

デザインは Gemini（Nano Banana 3）の案1「翼」（title-spec/ai/）をもとに、ソーイが形を数字で作り直したもの。
- ロゴ：title-spec/src/logo.src.svg（文字は <text>）→ outline_text.py で Oswald の輪郭に → src/assets/title-logo.svg
- アイコン：title-spec/src/icon.svg（四角いまま）→ cairosvg で public/icons/*.png（icon-192・icon-512・maskable-512・apple-touch-icon・favicon-64）

色の役わり（style.css と同じ）：白 #f2f5fa・金 #f5c451（記録・レジェンド）・地 #070b14。ライム #c8ff2e は押せるものの色なので、ロゴでは細いアクセントだけ。
"""
import math
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'title-spec/src'
WHITE, GOLD, GOLD_D, LIME, INK = '#f2f5fa', '#f5c451', '#c8952a', '#c8ff2e', '#070b14'


def f(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def quad(p0, c, p1, t):
    a = (1 - t) ** 2, 2 * (1 - t) * t, t ** 2
    return (a[0] * p0[0] + a[1] * c[0] + a[2] * p1[0], a[0] * p0[1] + a[1] * c[1] + a[2] * p1[1])


def blade(root, tip, w0, bow, n=22, lo=0.0, hi=1.0, sharp=0.6, mx=None):
    """羽根1枚の輪郭。root→tip の中心線（bow＝下へのふくらみ）から、幅 w0（根元）で先へ細く。
    lo・hi は幅のうちどこからどこまでを塗るか（0＝上のふち、1＝下のふち）。"""
    (x0, y0), (x1, y1) = root, tip
    dx, dy = x1 - x0, y1 - y0
    L = math.hypot(dx, dy)
    nx, ny = -dy / L, dx / L            # 中心線の左（上側）
    if ny > 0:
        nx, ny = -nx, -ny
    c = ((x0 + x1) / 2 - nx * bow, (y0 + y1) / 2 - ny * bow)
    top, bot = [], []
    for i in range(n + 1):
        t = i / n
        px, py = quad(root, c, tip, t)
        # 中心線の向き
        ax, ay = quad(root, c, tip, min(1, t + 1e-3)), quad(root, c, tip, max(0, t - 1e-3))
        tx, ty = ax[0] - ay[0], ax[1] - ay[1]
        tl = math.hypot(tx, ty) or 1
        ux, uy = -ty / tl, tx / tl
        if ux * nx + uy * ny < 0:
            ux, uy = -ux, -uy
        w = w0 * (1 - t) ** sharp * (1 - 0.15 * t)
        a, b = w * (0.5 - lo), w * (0.5 - hi)
        top.append((px + ux * a, py + uy * a))
        bot.append((px + ux * b, py + uy * b))
    pts = top + bot[::-1]
    if mx is not None:
        pts = [(mx - x, y) for x, y in pts]
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts) + 'Z'


# 左の翼の羽根（上から）：根元・先・根元の幅・ふくらみ
FEATHERS = [
    ((128, 112), (10, 14), 34, 30),
    ((130, 130), (2, 60), 32, 22),
    ((132, 148), (10, 101), 30, 15),
    ((134, 166), (32, 137), 26, 10),
]


def wing(mx=None):
    g = []
    for i, (r, t, w, b) in enumerate(FEATHERS):
        g.append(f'<path d="{blade(r, t, w, b, mx=mx)}" fill="{GOLD}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/>')
        g.append(f'<path d="{blade(r, t, w, b, lo=0.30, hi=0.86, mx=mx)}" fill="{WHITE}"/>')
        if i == len(FEATHERS) - 1:
            g.append(f'<path d="{blade(r, t, w, b, lo=0.86, hi=0.97, mx=mx)}" fill="{LIME}"/>')
    return '\n    '.join(g)


def star(cx, cy, r, ri=0.45):
    pts = []
    for k in range(10):
        a = -math.pi / 2 + k * math.pi / 5
        rr = r if k % 2 == 0 else r * ri
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts) + 'Z'


W, H = 440, 196


def logo_src():
    """ロゴ。CSS の最初の演出で動かすまとまり：lg-wl・lg-wr（翼）、lg-word（文字）、lg-shine（文字の上を走る光）、lg-kick（小見出し）"""
    cx = W / 2
    word = f'font-family="Oswald" font-weight="700" font-size="84" fill="{WHITE}" stroke="{INK}" stroke-width="4" stroke-linejoin="round" paint-order="stroke" text-anchor="middle"'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-6 -4 {W + 12} {H + 8}" aria-hidden="true">
  <defs>
    <linearGradient id="lg-shine-g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffd76a" stop-opacity="0.9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="lg-clip"><use href="#lg-legend" xlink:href="#lg-legend"/><use href="#lg-road" xlink:href="#lg-road"/></clipPath>
  </defs>
  <g class="lg-wing lg-wl">
    {wing()}
  </g>
  <g class="lg-wing lg-wr">
    {wing(mx=W)}
  </g>
  <g class="lg-word">
    <text id="lg-legend" x="{cx}" y="104" {word}>LEGEND</text>
    <text id="lg-road" x="{cx}" y="180" {word}>ROAD</text>
    <g clip-path="url(#lg-clip)"><g class="lg-shine"><rect x="{cx - 45}" y="20" width="90" height="170" fill="url(#lg-shine-g)" transform="skewX(-18)"/></g></g>
  </g>
  <g class="lg-kick">
    <text x="{cx - 8}" y="22" text-anchor="middle" font-family="Oswald" font-weight="500" font-size="15" letter-spacing="2" fill="{GOLD}">J1 CAREER MODE</text>
    <path d="{star(cx + 66, 16.5, 7)}" fill="{GOLD}"/>
  </g>
</svg>
'''


# ---- アプリのアイコン（1024 四方。案1 の「道の先の星とボール」を、照明塔をなくして 3 つの形に） ----
def pent(cx, cy, r, rot):
    return 'M' + ' L'.join(f'{f(cx + r * math.cos(rot + k * 2 * math.pi / 5))} {f(cy + r * math.sin(rot + k * 2 * math.pi / 5))}' for k in range(5)) + 'Z'


def icon_body(yb=1024):
    """yb＝道の手前のはし。maskable は全体を縮めるので、下のはしまで道をのばす（同じ傾きのまま）。"""
    hx, hy, top_w = 512, 318, 34          # 道の奥（消える所）と、そこでの半分の幅
    k = (yb - hy) / (1024 - hy)
    bot_w = top_w + (470 - top_w) * k     # 手前の半分の幅（1024 で 470）
    ew = 10 + (64 - 10) * k               # 金のふちの太さ（奥 10・1024 で 64）
    road = f'M{hx - top_w} {hy} L{hx + top_w} {hy} L{f(hx + bot_w)} {f(yb)} L{f(hx - bot_w)} {f(yb)}Z'
    # 金のふち：外側へ太くなる帯
    def edge(sgn):
        a0, a1 = hx + sgn * top_w, hx + sgn * bot_w
        return f'M{f(a0)} {hy} L{f(a0 - sgn * 10)} {hy} L{f(a1 - sgn * ew)} {f(yb)} L{f(a1)} {f(yb)}Z'
    yb0 = 1024
    dashes = []
    for i in range(3):
        t0, t1 = 0.10 + i * 0.30, 0.10 + i * 0.30 + 0.15
        y0, y1 = hy + (yb0 - hy) * t0 ** 1.25, hy + (yb0 - hy) * t1 ** 1.25
        w0, w1 = 6 + 22 * t0, 6 + 22 * t1
        dashes.append(f'M{f(hx - w0 / 2)} {f(y0)} L{f(hx + w0 / 2)} {f(y0)} L{f(hx + w1 / 2)} {f(y1)} L{f(hx - w1 / 2)} {f(y1)}Z')
    bx, by, br = 512, 706, 196
    patches = [pent(bx, by, 62, -math.pi / 2)]
    for k in range(5):
        a = -math.pi / 2 + k * 2 * math.pi / 5
        patches.append(pent(bx + 168 * math.cos(a), by + 168 * math.sin(a), 58, a + math.pi / 5))
    seams = []
    for k in range(5):
        a = -math.pi / 2 + k * 2 * math.pi / 5
        x0, y0 = bx + 62 * math.cos(a), by + 62 * math.sin(a)
        x1, y1 = bx + 112 * math.cos(a), by + 112 * math.sin(a)
        seams.append(f'M{f(x0)} {f(y0)} L{f(x1)} {f(y1)}')
    return f'''<path d="{road}" fill="url(#road)"/>
    <path d="{edge(-1)}" fill="{GOLD}"/>
    <path d="{edge(1)}" fill="{GOLD}"/>
    <path d="{' '.join(dashes)}" fill="{WHITE}" opacity="0.85"/>
    <path d="{star(512, 196, 118, 0.46)}" fill="{GOLD}" stroke="{INK}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"/>
    <ellipse cx="{bx + 14}" cy="{by + br - 6}" rx="{br * 0.92}" ry="{br * 0.2}" fill="#000" opacity="0.45"/>
    <circle cx="{bx}" cy="{by}" r="{br + 8}" fill="{INK}"/>
    <circle cx="{bx}" cy="{by}" r="{br}" fill="url(#ball)"/>
    <g clip-path="url(#ballc)" fill="#1b1f2a">
      <path d="{' '.join(patches)}"/>
      <path d="{' '.join(seams)}" stroke="#1b1f2a" stroke-width="9" stroke-linecap="round"/>
    </g>'''


def icon_svg(safe=1.0, rounded=False):
    r = 220 if rounded else 0
    inner = icon_body(1024 if safe == 1.0 else 512 + 512 / safe + 2)
    tf = '' if safe == 1.0 else f' transform="translate(512 512) scale({safe}) translate(-512 -512)"'
    clip = f'<clipPath id="tile"><rect width="1024" height="1024" rx="{r}"/></clipPath>' if r else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <radialGradient id="sky" cx="512" cy="250" r="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#1c2c4d"/><stop offset="0.45" stop-color="#0d1629"/><stop offset="1" stop-color="{INK}"/>
    </radialGradient>
    <linearGradient id="road" x1="0" y1="318" x2="0" y2="1024" gradientUnits="userSpaceOnUse" spreadMethod="pad">
      <stop offset="0" stop-color="#232b3d"/><stop offset="1" stop-color="#36405a"/>
    </linearGradient>
    <radialGradient id="ball" cx="440" cy="620" r="300" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.7" stop-color="#eef1f6"/><stop offset="1" stop-color="#c3c9d6"/>
    </radialGradient>
    <clipPath id="ballc"><circle cx="512" cy="706" r="196"/></clipPath>
    {clip}
  </defs>
  <g{' clip-path="url(#tile)"' if r else ''}>
    <rect width="1024" height="1024" fill="url(#sky)"/>
    <g{tf}>
    {inner}
    </g>
  </g>
</svg>
'''


ICONS = [('icon-512.png', 512, 1.0, True), ('icon-192.png', 192, 1.0, True), ('favicon-64.png', 64, 1.0, True),
         ('maskable-512.png', 512, 0.78, False), ('apple-touch-icon.png', 180, 1.0, False)]


def build_icons():
    import cairosvg
    out = ROOT / 'public/icons'
    (SRC / 'icon.svg').write_text(icon_svg(), encoding='utf-8')
    for name, size, safe, rounded in ICONS:
        svg = icon_svg(safe, rounded)
        cairosvg.svg2png(bytestring=svg.encode(), write_to=str(out / name), output_width=size, output_height=size)
        print('icon ->', f'public/icons/{name}', (out / name).stat().st_size, 'B')


def main():
    SRC.mkdir(parents=True, exist_ok=True)
    (SRC / 'logo.src.svg').write_text(logo_src(), encoding='utf-8')
    out = ROOT / 'src/assets/title-logo.svg'
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(ROOT / 'scripts/title/outline_text.py'), str(SRC / 'logo.src.svg'), str(out)], check=True)
    print('logo ->', out.relative_to(ROOT), out.stat().st_size, 'B')
    build_icons()


if __name__ == '__main__':
    main()
