#!/usr/bin/env python3
"""SVG の <text font-family="Oswald"> を、同梱の Oswald の輪郭（<path>）に置きかえる。

使い方：python3 scripts/title/outline_text.py 入力.svg 出力.svg

- 書体は node_modules/@fontsource/oswald の latin 500・700（OFL）。HarfBuzz で並べるのでカーニングも効く。
- 読む属性：x・y・font-size・font-weight・text-anchor（start|middle|end）・letter-spacing・fill・transform・class・style（同じ名前のもの）。
  <tspan> は x・y・dy・dx（1つずつ）を読む。
- 文字のない所はそのまま。出力は毎回同じバイト（小数は 2 桁）。
"""
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = {w: ROOT / f'node_modules/@fontsource/oswald/files/oswald-latin-{w}-normal.woff2' for w in (500, 700)}
SVG = 'http://www.w3.org/2000/svg'
ET.register_namespace('', SVG)
ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')

_cache = {}


def font(weight):
    w = 700 if int(weight) >= 600 else 500
    if w not in _cache:
        path = FONTS[w]
        tt = TTFont(path)
        tt.flavor = None
        from io import BytesIO
        buf = BytesIO()
        tt.save(buf)
        face = hb.Face(buf.getvalue())
        _cache[w] = (tt, hb.Font(face), tt['head'].unitsPerEm)
    return _cache[w]


def num(v, d=0.0):
    if v is None or v == '':
        return d
    m = re.match(r'\s*(-?[\d.]+)', str(v))
    return float(m.group(1)) if m else d


def style_of(el):
    out = {}
    for part in (el.get('style') or '').split(';'):
        if ':' in part:
            k, v = part.split(':', 1)
            out[k.strip()] = v.strip()
    return out


def attr(el, name, parent_style=None, default=None):
    st = style_of(el)
    if name in st:
        return st[name]
    if el.get(name) is not None:
        return el.get(name)
    if parent_style and name in parent_style:
        return parent_style[name]
    return default


def shape(text, weight, size, spacing):
    tt, f, upem = font(weight)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(f, buf, {'kern': True, 'liga': False})
    scale = size / upem
    glyphs = tt.getGlyphOrder()
    gs = tt.getGlyphSet()
    pen_x = 0.0
    parts = []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = glyphs[info.codepoint]
        parts.append((name, pen_x + pos.x_offset * scale, -pos.y_offset * scale))
        pen_x += pos.x_advance * scale + spacing
    width = pen_x - spacing if parts else 0.0
    return parts, width, scale, gs


def path_for(text, x, y, weight, size, spacing, anchor):
    parts, width, scale, gs = shape(text, weight, size, spacing)
    x0 = x - (width / 2 if anchor == 'middle' else width if anchor == 'end' else 0)
    ds = []
    for name, gx, gy in parts:
        sp = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
        # フォントは y が上向き：上下を返し、大きさを合わせて置く
        tp = TransformPen(sp, (scale, 0, 0, -scale, x0 + gx, y + gy))
        gs[name].draw(tp)
        d = sp.getCommands()
        if d:
            ds.append(d)
    return ' '.join(ds)


def convert(root):
    count = 0
    for parent in list(root.iter()):
        for i, el in enumerate(list(parent)):
            if el.tag != f'{{{SVG}}}text':
                continue
            fam = attr(el, 'font-family', default='') or ''
            if 'oswald' not in fam.lower():
                continue
            base = {
                'x': num(attr(el, 'x')), 'y': num(attr(el, 'y')),
                'size': num(attr(el, 'font-size'), 16), 'weight': num(attr(el, 'font-weight'), 700),
                'spacing': num(attr(el, 'letter-spacing')), 'anchor': attr(el, 'text-anchor', default='start'),
            }
            runs = []
            if (el.text or '').strip():
                runs.append((el.text.strip(), base['x'], base['y'], base))
            cy = base['y']
            for ts in el:
                if ts.tag != f'{{{SVG}}}tspan' or not (ts.text or '').strip():
                    continue
                o = dict(base)
                for k, a in (('size', 'font-size'), ('weight', 'font-weight'), ('spacing', 'letter-spacing')):
                    if attr(ts, a) is not None:
                        o[k] = num(attr(ts, a))
                if attr(ts, 'text-anchor'):
                    o['anchor'] = attr(ts, 'text-anchor')
                tx = num(ts.get('x'), base['x']) + num(ts.get('dx'))
                cy = num(ts.get('y'), cy) + num(ts.get('dy'))
                runs.append((ts.text.strip(), tx, cy, o))
            d = ' '.join(path_for(t, tx, ty, o['weight'], o['size'], o['spacing'], o['anchor']) for t, tx, ty, o in runs)
            p = ET.Element(f'{{{SVG}}}path', {'d': d})
            for keep in ('fill', 'stroke', 'stroke-width', 'stroke-linejoin', 'paint-order', 'opacity', 'transform', 'class', 'filter', 'id'):
                v = attr(el, keep)
                if v is not None:
                    p.set(keep, v)
            parent.remove(el)
            parent.insert(i, p)
            count += 1
    return count


def main():
    src, dst = sys.argv[1], sys.argv[2]
    tree = ET.parse(src)
    n = convert(tree.getroot())
    tree.write(dst, encoding='utf-8', xml_declaration=False)
    print(f'{n} 個の文字を輪郭にした → {dst}')


if __name__ == '__main__':
    main()
