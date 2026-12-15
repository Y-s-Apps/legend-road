#!/usr/bin/env python3
# LEGEND ROAD 選手モデルの検査（v1.2）：python3 check_model.py player.glb [player_hi.glb] [head_detail.png face_01.png ...]
# ファイル名に _hi が入っている GLB は「アップ用」（三角形の上限が大きい）として調べる
# 標準ライブラリだけで動く（numpy などは不要）。仕様（骨・向き・大きさ・UV の割り付け・ポリゴン数）に合っているかを調べ、
# 「NG」が1つもなければ合格。「注意」は直したほうがよいが、ゲームには入る。
# 同じフォルダに skeleton.json（05_skeleton.json でも可）があればその数値を使う。なければ下の既定値を使う。
import json, math, os, struct, sys

# ---------------------------------------------------------------- 既定値（skeleton.json と同じ）
BONES = [  # 名前, 親, 立った姿勢での位置（m）。正面は -Z、右は +X、上は +Y
    ('hips', None, (0, 0.96, 0)), ('spine', 'hips', (0, 1.08, 0)), ('chest', 'spine', (0, 1.25, 0)), ('neck', 'chest', (0, 1.52, 0)), ('head', 'neck', (0, 1.595, 0)),
    ('armL', 'chest', (-0.18, 1.465, 0)), ('foreL', 'armL', (-0.18, 1.165, 0)), ('handL', 'foreL', (-0.18, 0.9, 0)),
    ('armR', 'chest', (0.18, 1.465, 0)), ('foreR', 'armR', (0.18, 1.165, 0)), ('handR', 'foreR', (0.18, 0.9, 0)),
    ('legL', 'hips', (-0.092, 0.915, 0)), ('shinL', 'legL', (-0.092, 0.495, 0)), ('footL', 'shinL', (-0.092, 0.08, 0)),
    ('legR', 'hips', (0.092, 0.915, 0)), ('shinR', 'legR', (0.092, 0.495, 0)), ('footR', 'shinR', (0.092, 0.08, 0)),
]
PALETTE = ['skin', 'hair', 'shorts', 'socks', 'boots', 'sleeve', 'cuff', 'upperArm', 'forearm', 'hand', 'shortsTrim', 'sockTrim', 'ear', 'bootSole', 'bootAccent', 'spare']
SHIRT_Y = (0.875, 1.535); HEAD_Y = (1.572, 1.803)
BUDGET_GAME = {'body': 5800, 'hair': 900, 'gloves': 600, 'body_lod1': 1800, 'eyes': 300, 'total': 6600}            # 試合用 player.glb（v1.1）
BUDGET_HI = {'body': 16000, 'hair': 4000, 'gloves': 1200, 'body_lod1': 1800, 'eyes': 1200, 'total': 21000}     # アップ用 player_hi.glb（v1.2）
BUDGET = BUDGET_GAME
REQUIRED = ['body', 'hair_short', 'hair_volume']; OPTIONAL = ['hair_curly', 'hair_long', 'hair_mohawk', 'gloves', 'body_lod1', 'eyes']
CLIPS = ['gk_dive_low_L', 'gk_dive_low_R', 'gk_dive_high_L', 'gk_dive_high_R', 'gk_catch_chest', 'gk_punch', 'header_jump', 'slide_tackle',
         'fall_forward', 'get_up', 'trap_chest', 'throw_in', 'celebrate_run', 'celebrate_fist', 'celebrate_knee_slide', 'disappointed']
MARGIN = 8 / 1024; GUTTER = 8 / 1024   # 色見本のふち／シャツと頭の区画のすき間

here = os.path.dirname(os.path.abspath(__file__))
for cand in ('skeleton.json', '05_skeleton.json'):
    p = os.path.join(here, cand)
    if os.path.exists(p):
        S = json.load(open(p, encoding='utf-8'))
        BONES = [(b['name'], b['parent'], tuple(b['rest_world'])) for b in S['bones']]
        PALETTE = list(S['regions']['palette']['cells'].keys())
        SHIRT_Y = (S['regions']['shirt']['height_bottom_m'], S['regions']['shirt']['height_top_m'])
        HEAD_Y = (S['regions']['head']['height_bottom_m'], S['regions']['head']['height_top_m'])
        GUTTER = S['regions'].get('gutter', GUTTER)
        break

# ---------------------------------------------------------------- GLB を読む
COMP = {5120: ('b', 1), 5121: ('B', 1), 5122: ('h', 2), 5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}
NCOMP = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

def read_glb(path):
    data = open(path, 'rb').read()
    if len(data) < 20: raise ValueError('ファイルが短すぎる')
    magic, ver, _ = struct.unpack_from('<4sII', data, 0)
    if magic != b'glTF': raise ValueError('GLB ではない（.gltf + .bin ではなく、1つにまとめた .glb で出してください）')
    off, gltf, binc = 12, None, b''
    while off < len(data):
        clen, ctype = struct.unpack_from('<I4s', data, off); off += 8
        chunk = data[off:off + clen]; off += clen
        if ctype == b'JSON': gltf = json.loads(chunk.decode('utf-8'))
        elif ctype == b'BIN\x00': binc = chunk
    return gltf, binc, ver, len(data)

def acc(g, b, i):
    a = g['accessors'][i]
    if 'bufferView' not in a: return [0] * a['count']
    bv = g['bufferViews'][a['bufferView']]
    fmt, size = COMP[a['componentType']]; n = NCOMP[a['type']]
    stride = bv.get('byteStride') or size * n; base = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    norm = a.get('normalized'); m = {5121: 255, 5123: 65535, 5120: 127, 5122: 32767}.get(a['componentType'], 1)
    out = []
    for k in range(a['count']):
        v = struct.unpack_from('<' + fmt * n, b, base + k * stride)
        if norm: v = tuple(x / m for x in v)
        out.append(v if n > 1 else v[0])
    return out

# ---------------------------------------------------------------- 小さな行列計算
def mat_from_node(n):
    if 'matrix' in n:
        m = n['matrix']; return [m[0:4], m[4:8], m[8:12], m[12:16]]   # 列ごと
    t = n.get('translation', [0, 0, 0]); q = n.get('rotation', [0, 0, 0, 1]); s = n.get('scale', [1, 1, 1])
    x, y, z, w = q
    r = [[1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)],
         [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)],
         [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]]
    return [[r[0][0] * s[0], r[0][1] * s[0], r[0][2] * s[0], 0], [r[1][0] * s[1], r[1][1] * s[1], r[1][2] * s[1], 0],
            [r[2][0] * s[2], r[2][1] * s[2], r[2][2] * s[2], 0], [t[0], t[1], t[2], 1]]

def mul(a, b):   # 列ごとの 4x4。a*b
    return [[sum(a[k][r] * b[c][k] for k in range(4)) for r in range(4)] for c in range(4)]

def is_identity_rot(n, eps=1e-3):
    if 'matrix' in n:
        m = n['matrix']; return all(abs(m[i] - (1 if i in (0, 5, 10, 15) else 0)) < eps for i in range(12))
    q = n.get('rotation', [0, 0, 0, 1]); s = n.get('scale', [1, 1, 1])
    return abs(q[0]) < eps and abs(q[1]) < eps and abs(q[2]) < eps and all(abs(v - 1) < eps for v in s)

# ---------------------------------------------------------------- 検査
res = {'NG': [], '注意': [], 'OK': []}
def ng(msg): res['NG'].append(msg)
def warn(msg): res['注意'].append(msg)
def ok(msg): res['OK'].append(msg)

def cell_of(u, v):
    e = 1e-4   # 区画のさかい目ちょうどの頂点（すその線、後頭部の合わせ目）は内側に数える
    if v <= 0.5: return 'shirt'
    if v <= 0.75 + e: return 'head' if u <= 0.5 + e else 'hairtex' if u <= 0.75 + e else 'eyes'   # v1.2：右の真ん中は 髪の毛流れ｜目
    i = min(7, int(u * 8)) + (8 if v >= 0.875 else 0); return 'pal:' + PALETTE[i]

def inside_cell(u, v, name):
    i = PALETTE.index(name); x0, y0 = (i % 8) / 8, 0.75 + (i // 8) / 8
    return x0 + MARGIN <= u <= x0 + 1 / 8 - MARGIN and y0 + MARGIN <= v <= y0 + 1 / 8 - MARGIN

def circ(d): d = abs(d) % 1; return min(d, 1 - d)

def head_neck(P, T):
    # 頭と首の目安（v1.1）。形の好みもあるので「注意」だけ出す。断面は三角形を平面で切って求める
    def cut(axis, val, keep):
        pts = []
        for t in T:
            q = [P[k] for k in t]
            for a, c in ((q[0], q[1]), (q[1], q[2]), (q[2], q[0])):
                if (a[axis] - val) * (c[axis] - val) < 0:
                    s = (val - a[axis]) / (c[axis] - a[axis]); p = tuple(a[i] + (c[i] - a[i]) * s for i in range(3))
                    if keep(p): pts.append(p)
        return pts
    def ring(y, xmax):
        pts = cut(1, y, lambda p: abs(p[0]) <= xmax)
        if not pts: return None
        xs, zs = [p[0] for p in pts], [p[2] for p in pts]
        return max(xs) - min(xs), max(zs) - min(zs), (max(zs) + min(zs)) / 2
    mid = cut(0, 0.0007, lambda p: 1.45 < p[1] < 1.82)         # 真ん中で縦に切った横顔（真ん中ちょうどの頂点を避けて少しずらす）
    fr = [(p[1], p[2]) for p in mid if p[2] < -0.02]
    def front(y):   # その高さの顔のいちばん前（あごの下やのどは後ろなので、いちばん前を取れば顔になる）
        for band in (0.006, 0.012):
            c = [z for yy, z in fr if abs(yy - y) <= band]
            if c: return min(c)
        return None
    def back(y0, y1):
        c = [p[2] for p in mid if y0 <= p[1] <= y1 and p[2] > 0]; return max(c) if c else None
    # 一続きの皮膚か（v1.1 追加）：頭を底のふさがった別の殻にして首の筒を差し込むと、フィギュアの首のように見える
    key, wid = {}, []
    for p in P: wid.append(key.setdefault((round(p[0], 4), round(p[1], 4), round(p[2], 4)), len(key)))
    par = list(range(len(key)))
    def root(a):
        while par[a] != a: par[a] = par[par[a]]; a = par[a]
        return a
    nb = [set() for _ in key]
    for t in T:
        w = [wid[k] for k in t]
        for a, c in ((w[0], w[1]), (w[1], w[2]), (w[2], w[0])):
            nb[a].add(c); nb[c].add(a); ra, rc = root(a), root(c)
            if ra != rc: par[ra] = rc
    def nearest(x, y, z):
        return min(range(len(P)), key=lambda i: (P[i][0] - x) ** 2 + (P[i][1] - y) ** 2 + (P[i][2] - z) ** 2)
    fi, ni = nearest(0, 1.70, -0.10), nearest(0, 1.515, -0.06)
    rf_, rn_ = root(wid[fi]), root(wid[ni])
    if rf_ == rn_: ok('首と頭が一続きの皮膚（えりの中から頭のてっぺんまで、つながった1つの面）')
    else:
        hy = [P[i][1] for i in range(len(P)) if root(wid[i]) == rf_]
        ny = [P[i][1] for i in range(len(P)) if root(wid[i]) == rn_ and abs(P[i][0]) < 0.09 and P[i][1] > 1.45]
        into = (max(ny) - min(hy)) if ny and hy else 0
        ng('首と頭が別々の部品になっている（頭が底のふさがった殻で、首の筒が' + (f'その中へ {into * 100:.1f}cm 刺さっている' if into > 0 else 'その下に置かれている') +
           '。フィギュアの首のように見える）。えりの中から頭のてっぺんまで、つながった1つの面にする（耳・鼻・髪は別でよい）')
    pole = [k for k, (x, y, z) in enumerate(key) if 1.50 < y < 1.62 and abs(x) < 0.1 and len(nb[k]) >= 12]
    if pole:
        k = max(pole, key=lambda k: len(nb[k])); x, y, z = list(key)[k]
        warn(f'あごの下・首で、1つの頂点に {len(nb[k])} 本の辺が集まっている（高さ {y:.3f}m、z={z:+.3f}。頭の底をふたでふさいだ形）。輪をつなぐ流れにする')
    n = ring(1.55, 0.11)
    if n:
        w, dz, nc = n
        (ok if 0.10 <= w <= 0.122 and 0.105 <= dz <= 0.128 else warn)(f'首の太さ（高さ 1.55m）幅 {w:.3f}・前後 {dz:.3f} m（目安：幅 0.105〜0.12、前後 0.11〜0.125。あごの下では細く、付け根で太く）')
        h = ring(1.70, 0.09)
        if h: (ok if abs(h[2] - nc) <= 0.03 else warn)(f'頭が首の上に乗っている（高さ 1.70m の頭の前後の中心 {h[2]:+.3f}、首の中心 {nc:+.3f}。差は 3cm まで）')
    # あご（v1.2）：えら（あごの角）が、すぐ下の首より外へ張り出しているか。張り出しがないと、顔の輪郭がそのまま首へまっすぐ下りて「あごがない」顔になる
    def half(y, z0, z1):
        c = [abs(p[0]) for p in cut(1, y, lambda p: abs(p[0]) <= 0.11 and z0 <= p[2] <= z1)]
        return max(c) if c else None
    jaw, under = half(1.605, -0.03, 0.03), half(1.575, -0.01, 0.05)
    if jaw and under:
        (ok if jaw - under >= 0.006 else warn)(f'あごの線：えら（高さ 1.605m）の横幅 ±{jaw:.3f}、そのすぐ下の首（1.575m）±{under:.3f}、張り出し {(jaw - under) * 1000:.0f}mm（6mm 以上。ないと輪郭が首へまっすぐ下りて、あごがなく見える）')
    lip, groove, chin = front(1.617), front(1.603), front(1.587)
    if lip is not None and groove is not None and chin is not None:
        d = groove - max(lip, chin)
        (ok if d >= 0.003 else warn)(f'横顔：下くちびるとあご先のあいだのくぼみ {d * 1000:.0f}mm（3mm 以上。ないと口からあごがまっすぐで、あご先が出ない）')
        (ok if chin - lip <= 0.006 else warn)(f'横顔：あご先が下くちびるより {(chin - lip) * 1000:.0f}mm 奥（6mm まで。奥すぎると、あごが引っこんで見える）')
    nape, skull = back(1.585, 1.615), back(1.65, 1.75)
    if nape and skull:
        (ok if skull - nape <= 0.04 else warn)(f'うなじ（高さ 1.60m の首の後ろ z={nape:+.3f}）と後頭部（z={skull:+.3f}）の差 {(skull - nape) * 100:.1f}cm（4cm まで。大きいと頭が首から突き出て見える）')
    for y, lab, lo, hi in ((1.715, '眉の骨', -0.102, -0.092), (1.66, '鼻先', -0.120, -0.106), (1.628, 'くちびる', -0.099, -0.089), (1.585, 'あご先', -0.095, -0.083)):
        z = front(y)
        if z is not None: (ok if lo <= z <= hi else warn)(f'横顔：{lab}（高さ {y}m）z={z:+.3f}（目安 {lo:+.3f}〜{hi:+.3f}。小さいほど前に出ている）')
    zn, zb, zr = front(1.698), front(1.718), front(1.678)
    if zn is not None and zb is not None and zr is not None:
        d = zn - min(zb, zr)
        (ok if d >= 0.004 else warn)(f'横顔：鼻のつけ根のくぼみ {d * 1000:.0f}mm（眉の骨と鼻すじより奥へ 4mm 以上。ないと横顔が平らに見える）')
    nose, eye, brow = [p for p in P if 1.65 <= p[1] <= 1.67 and abs(p[0]) <= 0.008], [p for p in P if 1.695 <= p[1] <= 1.705 and 0.022 <= abs(p[0]) <= 0.042], [p for p in P if 1.71 <= p[1] <= 1.72 and abs(p[0]) <= 0.03]
    if nose and eye:
        d = min(p[2] for p in eye) - min(p[2] for p in nose)
        (ok if d >= 0.02 else warn)(f'鼻の高さ（目の位置より {d * 100:.1f}cm 前。目安 2.5〜3cm）')
    if brow and eye:
        d = min(p[2] for p in eye) - min(p[2] for p in brow)
        (ok if d >= 0.004 else warn)(f'目のくぼみ（眉の骨が目より {d * 1000:.0f}mm 前。目安 6〜8mm）')

def png_info(path):
    b = open(path, 'rb').read(33)
    if b[:8] != b'\x89PNG\r\n\x1a\n': return None
    w, h, depth, ctype = struct.unpack('>IIBB', b[16:26]); return w, h, depth, ctype

def check_png(path):
    name = os.path.basename(path); info = png_info(path)
    if not info: ng(f'{name}：PNG ではない'); return
    w, h, depth, ctype = info; kind = {0: 'グレー', 2: 'RGB', 4: 'グレー＋透明', 6: 'RGBA'}.get(ctype, f'type{ctype}')
    want = (2048, 2048) if 'normal' in name else (1024, 1024) if 'hair_strands' in name else (512, 512) if name.startswith('eyes') else (1024, 512)   # face・beard・head_detail・scalp は頭の区画の 2 倍。毛流れ・目は v1.2
    (ok if (w, h) == want else ng)(f'{name}：大きさ {w}×{h}（{want[0]}×{want[1]}）')
    if 'head_detail' in name: (ok if ctype in (0, 4) else warn)(f'{name}：{kind}（グレーで。128 が「変えない」）')
    elif 'scalp' in name: (ok if ctype in (0, 4, 6) else warn)(f'{name}：{kind}（グレーか透明つきで。白＝髪の色を塗る）')
    elif 'normal' in name: (ok if ctype in (2, 6) else ng)(f'{name}：{kind}（RGB で）')
    elif 'hair_strands' in name: (ok if ctype in (4, 6) else ng)(f'{name}：{kind}（グレーの明暗＋透明。128 が髪の色そのまま）')
    elif name.startswith('eyes'): (ok if ctype in (2, 6) else ng)(f'{name}：{kind}（白目・虹彩・瞳を、そのままの色で）')
    else: (ok if ctype in (4, 6) else ng)(f'{name}：{kind}（透明つきの RGBA で。肌は描かず背景は透明）')
    if depth != 8: warn(f'{name}：{depth}bit（8bit に）')

def check(path):
    global BUDGET
    hi = '_hi' in os.path.basename(path).lower(); BUDGET = BUDGET_HI if hi else BUDGET_GAME
    if hi: ok('アップ用モデルとして調べる（ファイル名に _hi）。三角形の上限：body 16,000、髪 4,000、目 1,200')
    try:
        g, b, ver, size = read_glb(path)
    except Exception as e:
        ng(f'読めない：{e}'); return
    if ver != 2 or g.get('asset', {}).get('version') != '2.0': ng('glTF 2.0 ではない')
    lim = 6 if hi else 2
    (ok if size <= lim * 1024 * 1024 else ng)(f'ファイルの大きさ {size / 1024 / 1024:.2f} MB（{lim} MB まで）')
    for ext in g.get('extensionsRequired', []): ng(f'必須の拡張 {ext} は使わないでください（Draco・meshopt などの圧縮はなし）')
    nodes = g.get('nodes', [])
    parent = {}
    for i, n in enumerate(nodes):
        for c in n.get('children', []): parent[c] = i
    world = {}
    def W(i):
        if i in world: return world[i]
        m = mat_from_node(nodes[i]); world[i] = mul(W(parent[i]), m) if i in parent else m; return world[i]

    # --- 骨 ---
    skins = g.get('skins', [])
    if not skins: ng('骨（skin）がない'); return
    used = {nodes[i].get('skin') for i in range(len(nodes)) if 'mesh' in nodes[i] and 'skin' in nodes[i]}
    if len(used) != 1: ng(f'すべてのメッシュが同じ1つの skin を使うこと（いま {len(used)} 種類）')
    sk = skins[next(iter(used))] if used and None not in used else skins[0]
    jn = sk['joints']; jname = [nodes[i].get('name', '') for i in jn]
    want = [x[0] for x in BONES]
    miss = [n for n in want if n not in jname]
    if miss: ng('骨の名前が足りない：' + ', '.join(miss)); return
    extra = [n for n in jname if n not in want]
    if extra: warn('仕様にない骨がある（動かさないので、なくてよい）：' + ', '.join(extra))
    else: ok('骨 17本の名前')
    if len(jn) > 24: ng(f'骨が多すぎる（{len(jn)}本。24本まで）')
    idx = {nodes[i].get('name'): i for i in jn}
    bad = [n for n, p, _ in BONES if p and parent.get(idx[n]) != idx[p]]
    (ng('親子関係が違う：' + ', '.join(bad)) if bad else ok('骨の親子関係'))
    rot = [n for n, _, _ in BONES if not is_identity_rot(nodes[idx[n]])]
    (ng('骨の回転・拡大が 0 ではない（立った姿勢で、すべての骨の rotation は (0,0,0,1)、scale は 1 にする）：' + ', '.join(rot)) if rot else ok('骨の回転なし（立った姿勢＝回転0）'))
    a = idx['hips']; anc = []
    while a in parent: a = parent[a]; anc.append(a)
    badanc = [nodes[a].get('name', str(a)) for a in anc if not is_identity_rot(nodes[a]) or any(abs(v) > 1e-4 for v in nodes[a].get('translation', [0, 0, 0]))]
    (ng('hips より上のノードに移動・回転・拡大がある（Blender の Armature の回転などは書き出し前に適用する）：' + ', '.join(badanc)) if badanc else ok('hips より上のノードは動かしていない'))
    far, near = [], []
    for n, _, pos in BONES:
        m = W(idx[n]); d = math.dist((m[3][0], m[3][1], m[3][2]), pos)
        if d > 0.04: far.append(f'{n}（{d * 100:.1f}cm）')
        elif d > 0.015: near.append(f'{n}（{d * 100:.1f}cm）')
    if far: ng('骨の位置が仕様から 4cm 以上ずれている：' + ', '.join(far))
    elif near: warn('骨の位置が仕様から少しずれている（1.5〜4cm）：' + ', '.join(near))
    else: ok('骨の位置（すべて 1.5cm 以内）')
    if 'inverseBindMatrices' in sk:
        ibm = acc(g, b, sk['inverseBindMatrices']); worst = 0
        for k, i in enumerate(jn):
            m = W(i); v = ibm[k]
            worst = max(worst, abs(v[12] + m[3][0]), abs(v[13] + m[3][1]), abs(v[14] + m[3][2]), max(abs(v[c] - (1 if c in (0, 5, 10, 15) else 0)) for c in range(12)))
        (ok('inverseBindMatrices が骨の位置と合っている') if worst < 2e-3 else ng(f'inverseBindMatrices が骨の位置と合わない（最大のずれ {worst:.4f}）'))
    else: warn('inverseBindMatrices がない（単位行列とみなされ、形が崩れる）')

    # --- メッシュ ---
    meshes = {}
    for i, n in enumerate(nodes):
        if 'mesh' in n:
            name = n.get('name') or g['meshes'][n['mesh']].get('name') or f'mesh{i}'
            if 'skin' not in n: ng(f'{name}：骨（skin）につながっていない'); continue
            meshes[name] = (i, g['meshes'][n['mesh']])
    for r in REQUIRED:
        if r not in meshes: ng(f'必須のメッシュ「{r}」がない')
    for name in meshes:
        if name not in REQUIRED + OPTIONAL: warn(f'仕様にない名前のメッシュ「{name}」（使わない）')
    head_j = jn.index(idx['head']); foot_j = {jn.index(idx['footL']), jn.index(idx['footR'])}
    for name, (ni, mesh) in meshes.items():
        prims = mesh['primitives']
        if len(prims) != 1: warn(f'{name}：primitive が {len(prims)} 個（1つにまとめると描くのが軽い）')
        tris = 0; P = []; UV = []; JW = []; T = []
        for pr in prims:
            at = pr['attributes']
            for k in ('POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'):
                if k not in at: ng(f'{name}：{k} がない')
            if 'JOINTS_1' in at or 'WEIGHTS_1' in at: ng(f'{name}：1つの頂点につく骨は4本まで（JOINTS_1 は使わない）')
            if 'TEXCOORD_1' in at: warn(f'{name}：TEXCOORD_1 は使わない')
            if pr.get('targets'): warn(f'{name}：モーフ（シェイプキー）は使わない')
            if pr.get('mode', 4) != 4: ng(f'{name}：三角形（mode 4）ではない')
            if any(k not in at for k in ('POSITION', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0')): continue
            base = len(P)
            P += acc(g, b, at['POSITION']); UV += acc(g, b, at['TEXCOORD_0'])
            JW += list(zip(acc(g, b, at['JOINTS_0']), acc(g, b, at['WEIGHTS_0'])))
            ind = acc(g, b, pr['indices']) if 'indices' in pr else list(range(len(P) - base))
            T += [(base + ind[k], base + ind[k + 1], base + ind[k + 2]) for k in range(0, len(ind) - 2, 3)]
        tris = len(T)
        lim = BUDGET['hair'] if name.startswith('hair_') else BUDGET.get(name, BUDGET['body'])
        (ok if tris <= lim else ng)(f'{name}：三角形 {tris}（{lim} まで）、頂点 {len(P)}')
        if not P: continue
        # 重み
        badw = sum(1 for j, w in JW if abs(sum(w) - 1) > 0.01 or min(w) < 0)
        badj = sum(1 for j, w in JW if any(jj >= len(jn) for jj, ww in zip(j, w) if ww > 0))
        if badw: ng(f'{name}：重みの合計が 1 でない頂点が {badw} 個')
        if badj: ng(f'{name}：存在しない骨を指す頂点が {badj} 個')
        dom = [j[max(range(4), key=lambda k: w[k])] for j, w in JW]
        # 大きさと向き
        ys = [p[1] for p in P]; xs = [p[0] for p in P]
        if name in ('body', 'body_lod1'):
            (ok if -0.005 <= min(ys) <= 0.015 else ng)(f'{name}：足の裏の高さ {min(ys):.3f} m（0 に）')
            (ok if 1.78 <= max(ys) <= 1.83 else ng)(f'{name}：頭のてっぺん {max(ys):.3f} m（髪を除いて 1.80 m 前後）')
            (ok if max(xs) - min(xs) <= 0.62 else warn)(f'{name}：横幅 {max(xs) - min(xs):.2f} m（腕を下ろした姿勢なら 0.5 前後）')
            toe = [p for p, d in zip(P, dom) if d in foot_j]
            if toe:
                zmin, zmax = min(p[2] for p in toe), max(p[2] for p in toe)
                (ok if zmin < -0.15 and zmax < 0.12 else ng)(f'{name}：つま先の向き（つま先 z={zmin:.2f}、かかと z={zmax:.2f}。正面は -Z）')
            face = [p for p, d in zip(P, dom) if d == head_j and 1.64 < p[1] < 1.69]
            if face:
                zf = min(p[2] for p in face); (ok if zf < -0.085 else ng)(f'{name}：顔が -Z を向いている（鼻先 z={zf:.3f}）')
            if name == 'body': head_neck(P, T)
        has_col = any('COLOR_0' in pr['attributes'] for pr in prims)
        if name in ('body', 'body_lod1') or name.startswith('hair_'):
            (ok if has_col else warn)(f'{name}：頂点カラーの陰（COLOR_0）' + ('あり' if has_col else 'がない（v1.1 で必須。見本モデルには入っていない）'))
        if name.startswith('hair_'):
            nh = sum(1 for j, w in JW if max(w) < 0.99 or j[max(range(4), key=lambda k: w[k])] != head_j)
            (ok if nh == 0 else ng)(f'{name}：すべて head の骨に 100%（違う頂点 {nh} 個）')
            (ok if max(ys) <= 1.92 else warn)(f'{name}：いちばん高いところ {max(ys):.2f} m')
        if name == 'gloves':
            hands = {jn.index(idx['handL']), jn.index(idx['handR']), jn.index(idx['foreL']), jn.index(idx['foreR'])}
            nh = sum(1 for d in dom if d not in hands); (ok if nh == 0 else warn)(f'{name}：手と前腕の骨だけにつく（違う頂点 {nh} 個）')
        # UV
        out = sum(1 for u, v in UV if not (-1e-4 <= u <= 1.0001 and -1e-4 <= v <= 1.0001))
        if out: ng(f'{name}：UV が 0〜1 の外にある頂点が {out} 個（くり返しは使わない）')
        cross = 0; regions = {}; edge = 0; reserved = 0
        allow = {'hairtex'} if name.startswith('hair_') else {'eyes'} if name == 'eyes' else set()
        for t in T:
            cs = {cell_of(*UV[k]) for k in t}
            if len(cs) > 1: cross += 1; continue
            c = cs.pop(); regions[c] = regions.get(c, 0) + 1
            if c in ('hairtex', 'eyes') and c not in allow: reserved += 1
            if c.startswith('pal:') and not all(inside_cell(*UV[k], c[4:]) for k in t): edge += 1
        if cross: ng(f'{name}：2つの区画（シャツ／頭／色見本のマス）にまたがる三角形が {cross} 個')
        if reserved: ng(f'{name}：右の真ん中の区画（髪の毛流れ・目）を使っている三角形が {reserved} 個（髪の毛流れは髪だけ、目の区画は eyes だけ）')
        if edge: ng(f'{name}：色見本のマスのふち（8px）にかかっている三角形が {edge} 個')
        if name.startswith('hair_') and set(regions) - {'pal:hair', 'hairtex'}: ng(f'{name}：髪の UV は髪の毛流れの区画か、色見本の hair のマスだけに（いま {sorted(regions)}）')
        if name == 'eyes' and set(regions) - {'eyes'}: ng(f'{name}：目の UV は目の区画（右の真ん中の右半分）だけに（いま {sorted(regions)}）')
        if name == 'eyes':
            nh = sum(1 for j, w in JW if max(w) < 0.99 or j[max(range(4), key=lambda k: w[k])] != head_j)
            (ok if nh == 0 else ng)(f'{name}：すべて head の骨に 100%（違う頂点 {nh} 個）')
        if name == 'gloves' and set(regions) - {'pal:hand'}: ng(f'{name}：手袋の UV は色見本の hand のマスだけに（いま {sorted(regions)}）')
        if name in ('body', 'body_lod1'):
            show = ', '.join(f'{k} {v}' for k, v in sorted(regions.items(), key=lambda kv: -kv[1]))
            ok(f'{name}：UV の使い分け（三角形の数）… {show}')
            for need in ('shirt', 'head', 'pal:skin', 'pal:shorts', 'pal:socks', 'pal:boots', 'pal:sleeve', 'pal:hand'):
                if need not in regions: ng(f'{name}：{need} を使う面がない')
            # シャツ：胴を一周する割り付けになっているか（右わきが u=0、前の中心 0.25、左わき 0.5、背中の中心 0.75）
            vs = [k for k in range(len(P)) if cell_of(*UV[k]) == 'shirt']
            if vs:
                eu, ev = [], []
                for k in vs:
                    x, y, z = P[k]; a = math.atan2(-x, -z)
                    ue = (a + math.pi / 2) / (2 * math.pi) % 1
                    eu.append(circ(UV[k][0] - ue)); ev.append(abs(UV[k][1] - (0.5 - GUTTER) * (SHIRT_Y[1] - y) / (SHIRT_Y[1] - SHIRT_Y[0])))
                eu.sort(); ev.sort(); p90u, p90v = eu[int(len(eu) * 0.9)], ev[int(len(ev) * 0.9)]
                (ok if p90u < 0.05 else ng)(f'{name}：シャツの横の割り付け（9割の頂点のずれが {p90u:.3f} 以内。0.05 まで）')
                (ok if p90v < 0.04 else ng)(f'{name}：シャツの縦の割り付け（9割の頂点のずれが {p90v:.3f} 以内。0.04 まで）')
            vh = [k for k in range(len(P)) if cell_of(*UV[k]) == 'head' and HEAD_Y[0] + 0.03 < P[k][1] < HEAD_Y[1] - 0.012]   # あごの先と頭のてっぺん（向きが決まらない点）は除く
            if vh:
                eu, ev = [], []
                for k in vh:
                    x, y, z = P[k]; a = math.atan2(-x, -z)   # 正面（-Z）が 0、右（+X）が -π/2
                    f = ((a - math.pi) / (2 * math.pi)) % 1                       # 後頭部 0 → 右耳 0.25 → 顔 0.5 → 左耳 0.75
                    fu = (UV[k][0] - GUTTER) / (0.5 - 2 * GUTTER)
                    eu.append(circ(fu - f) * (0.5 - 2 * GUTTER)); ev.append(abs(UV[k][1] - (0.5 + GUTTER + (0.25 - 2 * GUTTER) * (HEAD_Y[1] - y) / (HEAD_Y[1] - HEAD_Y[0]))))
                eu.sort(); ev.sort(); p80u, p80v = eu[int(len(eu) * 0.8)], ev[int(len(ev) * 0.8)]
                (ok if p80u < 0.04 else ng)(f'{name}：頭の横の割り付け（8割の頂点のずれが {p80u:.3f} 以内。0.04 まで）')
                (ok if p80v < 0.04 else warn)(f'{name}：頭の縦の割り付け（8割の頂点のずれが {p80v:.3f} 以内。0.04 まで）')
    if 'body' in meshes:
        tri = lambda n: sum(len(acc(g, b, pr['indices'])) // 3 for pr in meshes[n][1]['primitives'] if 'indices' in pr) if n in meshes else 0
        hmax = max([tri(n) for n in meshes if n.startswith('hair_')] or [0]); tot = tri('body') + hmax + tri('gloves') + tri('eyes')
        (ok if tot <= BUDGET['total'] else ng)(f'1人ぶんの三角形（body＋いちばん重い髪型＋手袋＋目）{tot}（{BUDGET["total"]} まで）')

    # --- 材質 ---
    mats = g.get('materials', [])
    if len(mats) > 2: warn(f'材質が {len(mats)} 個（ゲームでは1つに置きかえる）')
    # --- 動き（任意） ---
    for an in g.get('animations', []):
        nm = an.get('name', '?')
        if nm not in CLIPS: warn(f'動き「{nm}」は仕様の名前にない')
        bad = []
        for ch in an['channels']:
            t = ch['target']; node = t.get('node'); path = t['path']
            nname = nodes[node].get('name') if node is not None else '?'
            if node not in jn: bad.append(f'{nname} は骨ではない')
            elif path == 'translation' and nname != 'hips': bad.append(f'{nname} の移動（移動は hips だけ）')
            elif path in ('scale', 'weights'): bad.append(f'{nname} の {path}')
        sm = an['samplers']; times = [acc(g, b, s['input']) for s in sm]
        dur = max(max(t) for t in times if t) if times else 0
        if any(s.get('interpolation', 'LINEAR') != 'LINEAR' for s in sm): warn(f'動き「{nm}」：補間は LINEAR に')
        (ng(f'動き「{nm}」：' + '、'.join(sorted(set(bad)))) if bad else ok(f'動き「{nm}」{dur:.2f} 秒'))

if __name__ == '__main__':
    if len(sys.argv) < 2: print('使い方：python3 check_model.py player.glb [head_detail.png face_01.png ...]'); sys.exit(2)
    bad = False
    for path in sys.argv[1:]:
        res = {'NG': [], '注意': [], 'OK': []}; globals()['res'] = res
        (check_png if path.lower().endswith('.png') else check)(path)
        print(f'==== {os.path.basename(path)}')
        for k in ('NG', '注意', 'OK'):
            for m in res[k]: print(f'{k:<3} {m}')
        print('結果：' + ('合格' if not res['NG'] else f'不合格（NG {len(res["NG"])} 件）') + (f'、注意 {len(res["注意"])} 件' if res['注意'] else ''))
        bad = bad or bool(res['NG'])
    sys.exit(1 if bad else 0)
