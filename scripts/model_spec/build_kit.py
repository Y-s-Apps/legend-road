# 3Dモデルの発注セットを作る：python3 scripts/model_spec/build_kit.py（先に npm run build と tests/anim.py model、tests/camshots.py）
# 出力：model-spec/ に 参考GLB、UVテンプレート、テクスチャの例、skeleton.json、参考画像。最後に dist/ に zip
import os, sys, json, base64, subprocess, time, math, shutil, zipfile
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'model-spec')
sys.path.insert(0, HERE)
from glb import Writer

# ---------- 1) いまの選手モデルをブラウザから取り出す ----------
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8771', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 300, 'height': 400})
        pg.goto('http://127.0.0.1:8771/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(500)
        dump = '''(() => {
          const g = window.__lab.player.userData.mesh.geometry, A = (n) => Array.from(g.attributes[n].array);
          return { pos: A('position'), nrm: A('normal'), uv: A('uv'), si: A('skinIndex'), sw: A('skinWeight'), idx: Array.from(g.index.array),
                   spec: window.__LR.spec, tex: window.__lab.player.userData.mesh.material.map.image.toDataURL('image/png') };
        })()'''
        D = pg.evaluate(dump)
        pg.evaluate("window.__lab.spawn({ hairStyle: 'volume' })"); pg.wait_for_timeout(200)
        DV = pg.evaluate(dump)
        b.close()
finally:
    srv.terminate()

SK, PAL = D['spec']['SKELETON'], D['spec']['PALETTE']
names = [s[0] for s in SK]
world = []
for name, parent, x, y, z in SK:
    px, py, pz = world[parent] if parent >= 0 else (0, 0, 0)
    world.append((round(px + x, 4), round(py + y, 4), round(pz + z, 4)))
tex_png = base64.b64decode(D['tex'].split(',')[1])
open(os.path.join(OUT, 'texture_example.png'), 'wb').write(tex_png)

# ---------- 2) skeleton.json（仕様の数値を機械で読める形に） ----------
cells = {n: {'x': (i % 8) / 8, 'y': 0.75 + (i // 8) / 8, 'w': 1 / 8, 'h': 1 / 8} for i, n in enumerate(PAL)}
spec = {
    'units': 'meter', 'up': '+Y', 'front': '-Z', 'right': '+X', 'height': 1.80,
    'uv_origin': 'top-left (glTF と同じ。u は右へ、v は下へ増える)',
    'bones': [{'name': n, 'parent': (SK[i][1] >= 0 and names[SK[i][1]]) or None, 'rest_world': world[i]} for i, n in enumerate(names)],
    'regions': {
        'shirt': {'x': 0, 'y': 0, 'w': 1, 'h': 0.5, 'height_top_m': D['spec']['SHIRT_Y'][1], 'height_bottom_m': D['spec']['SHIRT_Y'][0],
                  'u_at': {'right_side_seam': [0, 1], 'front_center': 0.25, 'left_side': 0.5, 'back_center': 0.75}},
        'head': {'x': 0, 'y': 0.5, 'w': 0.5, 'h': 0.25, 'height_top_m': D['spec']['HEAD_Y'][1], 'height_bottom_m': D['spec']['HEAD_Y'][0],
                 'u_at': {'back_seam': [0, 0.5], 'face_center': 0.25}},
        'hairtex': {'x': 0.5, 'y': 0.5, 'w': 0.25, 'h': 0.25},
        'eyes': {'x': 0.75, 'y': 0.5, 'w': 0.25, 'h': 0.25},
        'gutter': 8 / 1024,
        'mapping': {'shirt_v': [0, 0.5 - 8 / 1024], 'head_v': [0.5 + 8 / 1024, 0.75 - 8 / 1024], 'head_u': [8 / 1024, 0.5 - 8 / 1024]},
        'palette': {'x': 0, 'y': 0.75, 'w': 1, 'h': 0.25, 'cells': cells, 'margin_px_at_1024': 8},
    },
    'budget_tris': {'body': 5800, 'hair_each': 900, 'gloves': 600, 'total_per_variant': 6600},   # v1.1
    'objects': {'required': ['body', 'hair_short', 'hair_volume'], 'optional': ['hair_curly', 'hair_long', 'hair_mohawk', 'gloves', 'body_lod1']},
    'max_influences': 4, 'file_size_max_mb': 2.0,
}
json.dump(spec, open(os.path.join(OUT, 'skeleton.json'), 'w'), ensure_ascii=False, indent=1)

# ---------- 3) 参考GLB（body と髪を分ける。髪は色見本の hair のマスを使う三角形） ----------
HAIR_UV = ((1 + 0.5) / 8, 0.75 + 0.5 / 8)       # 画像の左上が原点
def split(Dx):
    P = [tuple(Dx['pos'][i:i + 3]) for i in range(0, len(Dx['pos']), 3)]
    N = [tuple(Dx['nrm'][i:i + 3]) for i in range(0, len(Dx['nrm']), 3)]
    UV = [(Dx['uv'][i], 1 - Dx['uv'][i + 1]) for i in range(0, len(Dx['uv']), 2)]
    J = [tuple(int(v) for v in Dx['si'][i:i + 4]) for i in range(0, len(Dx['si']), 4)]
    Wt = [tuple(Dx['sw'][i:i + 4]) for i in range(0, len(Dx['sw']), 4)]
    T = [tuple(Dx['idx'][i:i + 3]) for i in range(0, len(Dx['idx']), 3)]
    is_hair = lambda t: all(abs(UV[k][0] - HAIR_UV[0]) < 1e-3 and abs(UV[k][1] - HAIR_UV[1]) < 1e-3 for k in t)
    def part(tris):
        used = sorted({k for t in tris for k in t}); m = {k: i for i, k in enumerate(used)}
        return dict(P=[P[k] for k in used], N=[N[k] for k in used], UV=[UV[k] for k in used], J=[J[k] for k in used], W=[Wt[k] for k in used],
                    I=[m[k] for t in tris for k in t])
    return part([t for t in T if not is_hair(t)]), part([t for t in T if is_hair(t)])
body, hair_short = split(D); _, hair_volume = split(DV)
w = Writer()
def mesh(name, d):
    at = {'POSITION': w.acc(d['P'], 5126, 'VEC3', 34962, minmax=True), 'NORMAL': w.acc(d['N'], 5126, 'VEC3', 34962), 'TEXCOORD_0': w.acc(d['UV'], 5126, 'VEC2', 34962),
          'JOINTS_0': w.acc(d['J'], 5123, 'VEC4', 34962), 'WEIGHTS_0': w.acc(d['W'], 5126, 'VEC4', 34962)}
    return {'name': name, 'primitives': [{'attributes': at, 'indices': w.acc(d['I'], 5123, 'SCALAR', 34963), 'material': 0}]}
meshes = [mesh('body', body), mesh('hair_short', hair_short), mesh('hair_volume', hair_volume)]
ibm = [tuple([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -x, -y, -z, 1]) for (x, y, z) in world]   # 回転なしなので移動の逆だけ
a_ibm = w.acc(ibm, 5126, 'MAT4')
img = w.image(tex_png)
nodes = [{'name': 'player', 'children': [1, 2, 3, 4]}, {'name': 'body', 'mesh': 0, 'skin': 0}, {'name': 'hair_short', 'mesh': 1, 'skin': 0}, {'name': 'hair_volume', 'mesh': 2, 'skin': 0}]
jn = []
for i, (name, parent, x, y, z) in enumerate(SK):
    nodes.append({'name': name, 'translation': [x, y, z]}); jn.append(len(nodes) - 1)
for i, (name, parent, *_rest) in enumerate(SK):
    if parent >= 0: nodes[jn[parent]].setdefault('children', []).append(jn[i])
gltf = {
    'asset': {'version': '2.0', 'generator': 'LEGEND ROAD reference (scripts/model_spec/build_kit.py)'},
    'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': nodes, 'meshes': meshes,
    'skins': [{'name': 'player', 'joints': jn, 'inverseBindMatrices': a_ibm, 'skeleton': jn[0]}],
    'materials': [{'name': 'kit', 'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0, 'roughnessFactor': 0.82}}],
    'textures': [{'source': 0, 'sampler': 0}], 'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}],
    'images': [{'bufferView': img, 'mimeType': 'image/png', 'name': 'kit_example'}],
}
nodes[0]['children'] = [1, 2, 3, jn[0]]
w.save(os.path.join(OUT, 'reference_player.glb'), gltf)
print('reference_player.glb', os.path.getsize(os.path.join(OUT, 'reference_player.glb')) // 1024, 'KB', 'body', len(body['I']) // 3, 'tris / hair_short', len(hair_short['I']) // 3, '/ hair_volume', len(hair_volume['I']) // 3)

# ---------- 4) UVテンプレート ----------
import cairocffi as cairo
S = 2048; k = S / 1024
srf = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); g = cairo.Context(srf)
JP = 'Noto Sans CJK JP'
def rect(x, y, w_, h, rgb, a=1): g.set_source_rgba(*rgb, a); g.rectangle(x * k, y * k, w_ * k, h * k); g.fill()
def line(x1, y1, x2, y2, rgb=(0.1, 0.1, 0.1), wd=2, dash=None):
    g.set_source_rgb(*rgb); g.set_line_width(wd * k / 2); g.set_dash([d * k for d in dash] if dash else []); g.move_to(x1 * k, y1 * k); g.line_to(x2 * k, y2 * k); g.stroke(); g.set_dash([])
def box(x, y, w_, h, rgb=(0.1, 0.1, 0.1), wd=2, dash=None):
    g.set_source_rgb(*rgb); g.set_line_width(wd * k / 2); g.set_dash([d * k for d in dash] if dash else []); g.rectangle(x * k, y * k, w_ * k, h * k); g.stroke(); g.set_dash([])
def text(s, x, y, size=16, rgb=(0.1, 0.1, 0.1), bold=False, align='l'):
    g.select_font_face(JP, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); g.set_font_size(size * k)
    ew = g.text_extents(s)[2]; dx = {'l': 0, 'c': -ew / 2, 'r': -ew}[align]
    g.set_source_rgb(*rgb); g.move_to(x * k + dx, y * k); g.show_text(s)
SY = D['spec']['SHIRT_Y']; HY = D['spec']['HEAD_Y']
GT = 8
sy = lambda m: (512 - GT) * (1 - (m - SY[0]) / (SY[1] - SY[0]))
hy = lambda m: 512 + GT + (256 - 2 * GT) * (1 - (m - HY[0]) / (HY[1] - HY[0]))
hx = lambda f: GT + (512 - 2 * GT) * f     # 後頭部 0 → 右耳 0.25 → 顔 0.5 → 左耳 0.75 → 後頭部 1
rect(0, 0, 1024, 1024, (1, 1, 1))
# シャツ
rect(0, 0, 1024, 512, (0.86, 0.91, 0.98))
for x, lab in [(0, '右わき（合わせ目）'), (256, '前の中心'), (512, '左わき'), (768, '背中の中心'), (1024, '右わき（合わせ目）')]:
    line(x, 0, x, 512, (0.15, 0.3, 0.7), 3, [10, 6] if x in (0, 1024) else None)
    text(lab, min(1018, max(6, x)), 30, 17, (0.1, 0.2, 0.55), True, 'l' if x == 0 else 'r' if x == 1024 else 'c')
for m, lab in [(1.535, 'えり 1.535m'), (1.40, 'わきの下 1.40m'), (1.25, '胸 1.25m'), (1.06, 'ウエスト 1.06m'), (0.875, 'すそ 0.875m')]:
    y = sy(m); line(0, y, 1024, y, (0.4, 0.45, 0.55), 1, [4, 6]); text(lab, 8, max(56, min(504, y - 6)), 14, (0.25, 0.3, 0.4))
box(768 - 120, sy(1.39), 240, sy(1.19) - sy(1.39), (0.75, 0.1, 0.15), 3, [8, 5]); text('背番号（ゲームが描く）', 768, sy(1.29) + 6, 16, (0.7, 0.1, 0.15), True, 'c')
box(768 - 90, sy(1.448), 180, sy(1.41) - sy(1.448), (0.75, 0.1, 0.15), 2, [6, 4]); text('名前', 768, sy(1.428) + 6, 13, (0.7, 0.1, 0.15), True, 'c')
box(256 - 52, sy(1.318), 104, sy(1.232) - sy(1.318), (0.75, 0.1, 0.15), 2, [6, 4]); text('胸番号', 256, sy(1.275) + 5, 13, (0.7, 0.1, 0.15), True, 'c')
box(0.312 * 1024 - 14, sy(1.385) - 14, 28, 28, (0.75, 0.1, 0.15), 2, [4, 3]); text('マーク', 0.312 * 1024 + 20, sy(1.385) + 5, 12, (0.7, 0.1, 0.15))
text('シャツ：胴を一周するように広げる（縦の線は縦のまま、横の線は横のまま）', 512, 480, 18, (0.1, 0.2, 0.55), True, 'c')
text('灰色の帯（8px）は区画のすき間。色見本（下の16マス）の面は、マスの点線より内側にまとめて置く。比率で決めているので 1024 でも 2048 でも同じ', 512, 452, 13, (0.3, 0.35, 0.45), False, 'c')
# 頭
rect(0, 512, 512, 256, (0.98, 0.9, 0.82))
rect(0, 512 - GT, 1024, GT, (0.75, 0.75, 0.75)); rect(0, 512, 512, GT, (0.85, 0.75, 0.68)); rect(0, 768 - GT, 512, GT, (0.85, 0.75, 0.68)); rect(0, 512, GT, 256, (0.85, 0.75, 0.68)); rect(512 - GT, 512, GT, 256, (0.85, 0.75, 0.68))
for x, lab, yy in [(hx(0), '後頭部', 536), (hx(0.25), '右耳', 560), (hx(0.5), '顔の正面', 536), (hx(0.75), '左耳', 560), (hx(1), '後頭部', 536)]:
    line(x, 512, x, 768, (0.6, 0.35, 0.15), 1 if lab.endswith('耳') else 3, [8, 6] if lab == '後頭部' else None)
    text(lab, min(500, max(12, x)), yy, 14, (0.5, 0.25, 0.1), True, 'l' if x < 100 else 'r' if x > 450 else 'c')
for m, lab in [(1.703, '目 1.703m'), (1.666, '鼻先 1.666m'), (1.628, '口 1.628m'), (1.572, 'あご 1.572m')]:
    y = hy(m); line(0, y, 512, y, (0.6, 0.45, 0.35), 1, [4, 6]); text(lab, 8, min(762, y - 4), 12, (0.45, 0.3, 0.2))
text('上の端＝頭のてっぺん 1.803m', 300, 584, 12, (0.45, 0.3, 0.2))
# 右の真ん中（v1.2）：髪の毛流れ（hairtex）｜目（eyes）
rect(512, 512, 256, 256, (0.86, 0.82, 0.74)); rect(768, 512, 256, 256, (0.93, 0.93, 0.9))
rect(768 - GT // 2, 512, GT, 256, (0.75, 0.75, 0.75)); rect(512, 512, GT, 256, (0.75, 0.75, 0.75)); rect(512, 768 - GT, 512, GT, (0.75, 0.75, 0.75))
for i in range(6): line(540 + i * 36, 540, 560 + i * 36, 740, (0.55, 0.45, 0.35), 2)
text('髪の毛流れ（hairtex）', 640, 600, 17, (0.35, 0.25, 0.15), True, 'c'); text('髪メッシュだけが使う（任意）', 640, 624, 13, (0.35, 0.25, 0.15), False, 'c')
g.new_path(); g.set_source_rgb(0.3, 0.18, 0.1); g.arc(896 * k, 640 * k, 34 * k, 0, 7); g.fill(); g.set_source_rgb(0.05, 0.03, 0.02); g.arc(896 * k, 640 * k, 14 * k, 0, 7); g.fill()
text('目（eyes）', 896, 560, 17, (0.25, 0.25, 0.25), True, 'c'); text('黒目＝区画の真ん中', 896, 712, 13, (0.25, 0.25, 0.25), False, 'c'); text('eyes メッシュだけが使う（任意）', 896, 734, 13, (0.25, 0.25, 0.25), False, 'c')
# 色見本
import struct, zlib
def png_pixels(png):
    # PNG を読む（色見本の色を取るだけ。RGBA 8bit・インターレースなしを想定）
    off, idat, w_, h_ = 8, b'', 0, 0
    while off < len(png):
        ln, typ = struct.unpack('>I4s', png[off:off + 8]); body = png[off + 8:off + 8 + ln]; off += 12 + ln
        if typ == b'IHDR': w_, h_, depth, ctype = struct.unpack('>IIBB', body[:10])
        elif typ == b'IDAT': idat += body
    raw = zlib.decompress(idat); bpp = 4; stride = w_ * bpp; rows = []; prev = bytearray(stride); o = 0
    for _ in range(h_):
        f = raw[o]; o += 1; cur = bytearray(raw[o:o + stride]); o += stride
        for i in range(stride):
            a_ = cur[i - bpp] if i >= bpp else 0; b_ = prev[i]; c_ = prev[i - bpp] if i >= bpp else 0
            if f == 1: cur[i] = (cur[i] + a_) & 255
            elif f == 2: cur[i] = (cur[i] + b_) & 255
            elif f == 3: cur[i] = (cur[i] + (a_ + b_) // 2) & 255
            elif f == 4:
                pp = a_ + b_ - c_; pa, pb, pc = abs(pp - a_), abs(pp - b_), abs(pp - c_)
                cur[i] = (cur[i] + (a_ if pa <= pb and pa <= pc else b_ if pb <= pc else c_)) & 255
        rows.append(cur); prev = cur
    return w_, h_, rows
tw, th, rows = png_pixels(tex_png)
JA = {'skin': '肌', 'hair': '髪', 'shorts': 'パンツ', 'socks': 'ソックス', 'boots': 'スパイク', 'sleeve': 'そで', 'cuff': 'そで口', 'upperArm': '上腕（半そで時は肌）',
      'forearm': '前腕（GKは長そで）', 'hand': '手（GKは手袋）', 'shortsTrim': 'パンツのすその帯', 'sockTrim': 'ソックス上の帯', 'ear': '耳', 'bootSole': 'スパイクの底', 'bootAccent': 'スパイクの差し色', 'spare': '予備'}
for i, n in enumerate(PAL):
    x, y = (i % 8) * 128, 768 + (i // 8) * 128
    px = rows[int((y + 64) / 1024 * th)][int((x + 64) / 1024 * tw) * 4: int((x + 64) / 1024 * tw) * 4 + 3]
    rect(x, y, 128, 128, tuple(c / 255 for c in px))
    rect(x + 8, y + 8, 112, 112, (1, 1, 1), 0.0); box(x + 8, y + 8, 112, 112, (0.1, 0.1, 0.1), 1, [4, 4]); box(x, y, 128, 128, (0.1, 0.1, 0.1), 2)
    lum = 0.3 * px[0] + 0.59 * px[1] + 0.11 * px[2]; ink = (1, 1, 1) if lum < 140 else (0.08, 0.08, 0.08)
    text(f'{i} {n}', x + 64, y + 52, 15, ink, True, 'c'); text(JA[n], x + 64, y + 78, 12 if len(JA[n]) > 6 else 14, ink, False, 'c')
srf.write_to_png(os.path.join(OUT, 'uv_template.png'))

# ---------- 5) 参考画像（tests/anim.py model と tests/camshots.py の出力から） ----------
from PIL import Image
TO = os.path.join(ROOT, 'tests', 'out')
Image.open(os.path.join(TO, 'anim_model.jpg')).save(os.path.join(OUT, 'ref_current_model.jpg'), quality=88)
fs = ['cam_2.00.png', 'cam_7.75.png', 'cam_8.30.png']
ims = [Image.open(os.path.join(TO, f)).convert('RGB').resize((390, 844)) for f in fs]
im = Image.new('RGB', (390 * 3, 844)); [im.paste(x, (i * 390, 0)) for i, x in enumerate(ims)]; im.save(os.path.join(OUT, 'ref_game_camera.jpg'), quality=88)

# ---------- 6) zip ----------
DIST = os.path.join(ROOT, 'dist'); os.makedirs(DIST, exist_ok=True)
order = [('00_修正のお願い_2回目.md', 'FIX_round2.md'), ('09_あごの形.png', 'feedback/round2_jaw.png'), ('10_ゲームでの見え方.jpg', 'feedback/round2_in_game.jpg'), ('11_描き方の比較.jpg', 'feedback/round2_look_compare.jpg'), ('00_GPTへの指示.md', 'PROMPT.md'), ('01_3Dモデル仕様書.md', 'SPEC.md'), ('02_uv_template.png', 'uv_template.png'), ('03_texture_example.png', 'texture_example.png'),
         ('04_reference_player.glb', 'reference_player.glb'), ('05_skeleton.json', 'skeleton.json'), ('06_ref_current_model.jpg', 'ref_current_model.jpg'),
         ('07_ref_game_camera.jpg', 'ref_game_camera.jpg'), ('08_check_model.py', 'check_model.py')]
zp = os.path.join(DIST, 'legend-road_3dmodel_order_v1.2.zip')
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for arc, src in order:
        f = os.path.join(OUT, src)
        if os.path.exists(f): z.write(f, 'legend-road_3dmodel_order/' + arc)
        else: print('（まだない）', src)
print('zip', zp, os.path.getsize(zp) // 1024, 'KB')
