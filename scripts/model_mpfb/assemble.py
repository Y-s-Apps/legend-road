# 切り分けた体から、服の厚み（外へふくらませた殻とふちの段）・スパイク・法線・UV を作り、GLB に書く
# 使い方：python3 scripts/model_mpfb/assemble.py [出力先] [--tex] [--hi]   既定の出力先は public/models/。--tex で顔と髪の画像も、--hi でアップ用も作る
import os, sys, json, struct
import numpy as np
import meshops as mo
from build import *

PAL = ['skin', 'hair', 'shorts', 'socks', 'boots', 'sleeve', 'cuff', 'upperArm', 'forearm', 'hand', 'shortsTrim', 'sockTrim', 'ear', 'bootSole', 'bootAccent', 'spare']
G = 8 / 1024
SHIRT_Y = (0.875, 1.535); HEAD_Y = (1.572, 1.803)
SHELL = {SHIRT: 'top', COLLAR: 'top', SLEEVE: 'top', CUFF: 'top', SHORTS: 'bot', SHORTS_TRIM: 'bot', SOCKS: 'sock', SOCK_TRIM: 'sock'}
def pal_uv(name): i = PAL.index(name); return np.array([((i % 8) + 0.5) / 8, 0.75 + (i // 8 + 0.5) / 8])
sm = mo.sm

def shells(M, L):
    """服の殻の位置：shell 名 → 頂点ごとの位置（体の表面から外へ）"""
    P, T, lab, W = M['P'], M['T'], M['lab'], M['W']
    N = mo.vnormals(P, T); y = P[:, 1]
    armw = W[:, [bi[b] for b in ('armL', 'foreL', 'handL', 'armR', 'foreR', 'handR')]].sum(1)
    d = {}
    torso = 0.004 + 0.009 * sm(1.34, 1.08, y) + 0.002 * sm(1.0, L['hem'], y)        # 胸から下はゆったり
    sleeve = 0.004 + 0.007 * sm(M['J']['armL'][1] + 0.02, L['sleeve'], y)              # そで口へ向かって広がる
    d['top'] = torso * (1 - sm(0.3, 0.7, armw)) + sleeve * sm(0.3, 0.7, armw)
    d['bot'] = 0.008 + 0.016 * sm(L['hem'] - 0.05, L['shorts'], y)                    # すそへ向かって広がる
    d['sock'] = np.full(len(P), 0.0028)
    S = {'skin': P}
    for name, labs, it in (('top', (SHIRT, COLLAR, SLEEVE, CUFF), 4), ('bot', (SHORTS, SHORTS_TRIM), 5), ('sock', (SOCKS, SOCK_TRIM), 0)):
        tm = np.isin(lab, labs); vs = np.unique(T[tm]); A = mo.adjacency(len(P), T[tm])
        Ns = mo.smooth(N, A, 2); Ns /= np.maximum(np.linalg.norm(Ns, axis=1, keepdims=True), 1e-9)
        X = P + Ns * d[name][:, None]
        if name != 'sock':
            # 布は体のくぼみ（背すじ、胸の谷間、おしりの割れ目）には沿わず、張って渡る：輪切りの凸包まで外へ出す
            g = vs[armw[vs] < 0.5] if name == 'top' else vs
            amount = (0.35 + 0.55 * sm(1.40, 1.25, y)) if name == 'top' else np.full(len(P), 0.92)
            X[g] += tent(P, g, L['crotch'] + 0.012 if name == 'bot' else -1) * amount[g, None]
        # 布はくぼみに沿わない：ならして、体の内側へ入ったぶんは外へ戻す。ならすのは面に垂直な向きだけ（面に沿って動かすと、えり・そで・すその線が波うつ）
        def relax(X, n, lam):
            for _ in range(n):
                X = X + Ns * (((mo.smooth(X, A, 1, lam) - X) * Ns).sum(1))[:, None]; t = ((X - P) * Ns).sum(1); X = X + Ns * np.maximum(0, 0.7 * d[name] - t)[:, None]
            return X
        X = relax(X, it, 0.5)
        if name == 'bot':
            # パンツは おしりのいちばん出たところから、まっすぐ下がる（おしりの下のくぼみに沿わせない）
            back = vs[(Ns[vs, 2] > 0.25)]; xb = np.round(P[back, 0] / 0.025).astype(int)
            for b in np.unique(xb):
                col = back[xb == b]; col = col[np.argsort(-P[col, 1])]; zmax = -9.0
                for i in col: zmax = max(zmax - 0.0006, X[i, 2]); X[i, 2] = zmax
            X = relax(X, 2, 0.4)
        # すそ・そで口の線をまっすぐに保つ：布は水平にだけ動かす（肩の上だけは上へも）
        ky = sm(1.30, 1.40, y) * (1 - sm(0.3, 0.7, armw)) if name == 'top' else 0.0
        X[:, 1] = P[:, 1] + (X[:, 1] - P[:, 1]) * ky
        S[name] = X
    return S

def tent(P, vs, split_y):
    """頂点 vs を、同じ高さの輪切りの凸包まで水平に押し出す量。split_y より下は左右の脚を別々に"""
    from scipy.spatial import ConvexHull
    out = np.zeros((len(vs), 3)); Y = P[vs, 1]; order = np.argsort(Y); Ys = Y[order]
    for n, i in enumerate(vs):
        p = P[i]; lo, hi = np.searchsorted(Ys, [p[1] - 0.014, p[1] + 0.014]); band = vs[order[lo:hi]]
        if p[1] < split_y: band = band[np.sign(P[band, 0]) == np.sign(p[0])]
        if len(band) < 6: continue
        Q = P[band][:, [0, 2]]
        try: h = Q[ConvexHull(Q).vertices]
        except Exception: continue
        c = h.mean(0); dv = p[[0, 2]] - c; r = np.linalg.norm(dv)
        if r < 1e-6: continue
        dv /= r; best = r
        for k in range(len(h)):             # 中心から p へ向かう線と、凸包の辺の交点
            a, b = h[k] - c, h[(k + 1) % len(h)] - c; e = b - a; den = dv[0] * e[1] - dv[1] * e[0]
            if abs(den) < 1e-12: continue
            t = (a[0] * e[1] - a[1] * e[0]) / den; u = (a[0] * dv[1] - a[1] * dv[0]) / den
            if t > 0 and -1e-9 <= u <= 1 + 1e-9: best = max(best, t)
        out[n, 0], out[n, 2] = dv[0] * (best - r), dv[1] * (best - r)
    return out

def boots(kind, J, target=None):
    """スパイク（GPT に作ってもらった1回目の形を引きつぐ。assets/boots.npz：足首の関節が (±0.092, 0.08, 0) の位置）。足首の関節の位置を合わせる"""
    d = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'boots.npz'))
    P = d[kind + '_P'].astype(np.float64); T0 = d[kind + '_T'].astype(int); lab = d[kind + '_lab']
    W = np.zeros((len(P), len(BONES)), np.float32)        # 足の骨だけに（すねの骨にまたがると、足首を曲げたときに靴がゆがむ）
    W[P[:, 0] > 0, bi['footR']] = 1; W[P[:, 0] <= 0, bi['footL']] = 1
    rm = np.arange(len(P)); I = T0
    P += np.where(P[:, [0]] > 0, 1, -1) * [J['footR'][0] - 0.092, 0, 0] + [0, J['footR'][1] - 0.08, J['footR'][2]]
    T = rm[I]
    if target:                      # 遠くの選手用：部位ごとに軽くする
        Ts, ls = [], []
        for name in ('boots', 'bootSole', 'bootAccent'):
            m = lab == name
            if not m.any(): continue
            u = np.unique(T[m]); r2 = -np.ones(len(P), int); r2[u] = np.arange(len(u)); P2, T2, src = mo.decimate(P[u], r2[T[m]], max(8, int(target * m.sum() / len(T))))
            Ts.append(u[src][T2]); ls += [name] * len(T2)
        T = np.vstack(Ts); lab = np.array(ls)
    return P, T, lab, W

def build_body(M, L, boots_glb, boots_target=None, morph_eps=2.2e-4, norm_eps=0.025):
    P, T, lab, W = M['P'], M['T'], M['lab'], M['W']
    S = shells(M, L); shell_of = np.array([SHELL.get(int(l), 'skin') for l in lab])
    cen = P[T].mean(1)
    cy0, cz0, ck = M['collar']
    def uv_corner(p, l, c, vi):           # 角の UV（c＝三角形の中心。合わせ目でどちら側かを決める。vi＝頂点の番号）
        if l in (SHIRT, COLLAR):
            ang = lambda q: ((np.arctan2(-q[0], -(q[2] - M['zc'])) + np.pi / 2) / (2 * np.pi)) % 1
            u, uc = ang(p), ang(c); u += round(uc - u)
            # 縦は高さ。ただし、えりの帯（ゲームが上の 2cm に描く）は、えりのふちからの距離で決める。ほかの面は帯にかからないように
            yv = SHIRT_Y[1] - np.clip(M['dc'][vi], 0, COLLAR_W) if l == COLLAR else min(p[1], SHIRT_Y[1] - COLLAR_W - 0.014)
            return np.array([np.clip(u, 0, 1), np.clip((0.5 - G) * (SHIRT_Y[1] - yv) / (SHIRT_Y[1] - SHIRT_Y[0]), 0.003, 0.5 - G)])
        if l == HEAD:
            ang = lambda q: ((np.arctan2(-q[0], -(q[2] - M['zh'])) - np.pi) / (2 * np.pi)) % 1
            f, fc = ang(p), ang(c)
            if np.hypot(p[0], p[2] - M['zh']) < 0.004: f = fc          # てっぺん
            f += round(fc - f)
            return np.array([G + (0.5 - 2 * G) * np.clip(f, 0, 1), np.clip(0.5 + G + (0.25 - 2 * G) * (HEAD_Y[1] - p[1]) / (HEAD_Y[1] - HEAD_Y[0]), 0.5 + G, 0.75 - G)])
        return pal_uv(LABELS[l])
    V, idx = dict(pos=[], uv=[], w=[], nk=[], sv=[]), {}
    def vert(key, pos, uv, w, nk, sv=-1):
        k = (key, round(float(uv[0]) * 8192), round(float(uv[1]) * 8192))
        if k not in idx: idx[k] = len(V['pos']); V['pos'].append(pos); V['uv'].append(uv); V['w'].append(w); V['nk'].append(nk); V['sv'].append(sv)
        return idx[k]
    tris = []
    for t in range(len(T)):
        l, sh = int(lab[t]), shell_of[t]
        tris.append([vert((int(v), l), S[sh][v], uv_corner(S[sh][v], l, S[sh][T[t]].mean(0), int(v)), W[v], (int(v), sh), int(v) if sh == 'skin' else -1) for v in T[t]])
    # ふちの段：となりの三角形と殻がちがう辺で、外側の殻のふちから内側の殻（または肌）へ面を張る
    edge = {}
    for t in range(len(T)):
        for k in range(3):
            a, b = int(T[t, k]), int(T[t, (k + 1) % 3]); edge.setdefault((min(a, b), max(a, b)), []).append((t, a, b))
    nled = 0
    for (a0, b0), lst in edge.items():
        if len(lst) != 2 or shell_of[lst[0][0]] == shell_of[lst[1][0]]: continue
        off = [np.linalg.norm(S[shell_of[t]][[a0, b0]] - P[[a0, b0]], axis=1).mean() for t, _, _ in lst]
        if abs(off[0] - off[1]) < 3e-4: continue
        o = int(off[1] > off[0]); (to, a, b), (tx, _, _) = lst[o], lst[1 - o]; so, sx = shell_of[to], shell_of[tx]; l = int(lab[to])
        q = [vert((v, 'led', so, sx, which), S[s_][v], uv_corner(S[so][v], l, S[so][T[to]].mean(0), v), W[v], (v, 'led', so, sx, which)) for v, s_, which in ((b, so, 0), (a, so, 0), (a, sx, 1), (b, sx, 1))]
        tris += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]; nled += 2
    # スパイク
    bP, bT, bl, bW = boots(boots_glb, M['J'], boots_target); base = len(V['pos'])
    bidx = {}
    for t in range(len(bT)):
        row = []
        for v in bT[t]:
            k = (int(v), bl[t])
            if k not in bidx: bidx[k] = len(V['pos']); V['pos'].append(bP[v]); V['uv'].append(pal_uv(bl[t])); V['w'].append(bW[v]); V['nk'].append(('boot', tuple(np.round(bP[v], 4)))); V['sv'].append(-1)
            row.append(bidx[k])
        tris.append(row)
    out = dict(P=np.array(V['pos']), UV=np.array(V['uv']), W=np.array(V['w']), T=np.array(tris), nk=V['nk'])
    out['N'] = group_normals(out['P'], out['T'], out['nk'])
    sv = np.array(V['sv']); ok = sv >= 0; out['N'][ok] = M['N0'][sv[ok]]          # 肌は、もとの細かさの法線
    # 顔のパターン：肌の頂点の位置と法線の差（モーフ）。ほとんどの頂点は 0
    out['morph'] = {}; out['sv'] = sv
    for k, nm in enumerate(M['faces']):
        dP = np.zeros_like(out['P']); dN = np.zeros_like(out['P']); dP[ok] = M['dF'][sv[ok], 3 * k:3 * k + 3]; dN[ok] = M['NF'][sv[ok], 3 * k:3 * k + 3] - M['N0'][sv[ok]]
        dP[np.linalg.norm(dP, axis=1) < morph_eps] = 0
        dN[(np.linalg.norm(dP, axis=1) < morph_eps) & (np.linalg.norm(dN, axis=1) < max(0.03, norm_eps))] = 0
        dN[np.linalg.norm(dN, axis=1) < norm_eps] = 0
        out['morph']['face_' + nm] = (dP, dN)
    unfold(out)
    print(f'body：三角形 {len(tris)}（うち ふちの段 {nled}、スパイク {len(bT)}）、頂点 {len(out["P"])}')
    return out

def unfold(out, tries=10):
    """モーフで裏返る三角形（軽くした粗い三角形が鼻の穴をまたぐ所など）は、その頂点の動きを弱める。裏返ると遠目に黒い線に見える"""
    P, T = out['P'], out['T']
    fn = lambda Q: np.cross(Q[T[:, 1]] - Q[T[:, 0]], Q[T[:, 2]] - Q[T[:, 0]])
    F0 = fn(P); a0 = np.linalg.norm(F0, axis=1); live = a0 > 1e-7
    mo_ = out['morph']
    # 1つずつと、顔のパターン＋顔立ち（looks.js の RACES：欧米・アフリカ・南米）の組み合わせで調べる。組み合わせで裏返るときは顔立ちのほうだけ弱める（アジアの顔は変えない）
    #   パーツ（faces.py の PARTS）は −1 でも調べ、パーツどうし・顔のパターンとのでたらめな組み合わせ（毎回同じ）でも調べる。組み合わせで裏返るときはパーツのほうを弱める
    from faces import PARTS, ONE_WAY
    races = [{'face_eu': 1.0}, {'face_af': 1.0}, {'face_eu': 0.6, 'face_af': 0.35}] if 'face_eu' in mo_ else []
    parts = ['face_' + k for k in PARTS if 'face_' + k in mo_]; shapes = [f for f in mo_ if f not in ('face_eu', 'face_af') and f not in parts]
    rng = np.random.default_rng(11)
    rand = [{**({str(rng.choice(shapes)): 1.0} if shapes else {}), **{str(p): 1.0 if p[5:] in ONE_WAY else float(rng.choice([-1.0, 1.0])) for p in rng.choice(parts, 4, replace=False)}} for _ in range(24)] if len(parts) >= 4 else []
    combos = [{k: 1.0} for k in mo_] + [{p: -1.0} for p in parts if p[5:] not in ONE_WAY] + [{f: 1.0, **r} for f in shapes for r in races] + races[2:] + rand
    for cb in combos:
        for _ in range(tries):
            F = fn(P + sum(mo_[k][0] * w for k, w in cb.items())); bad = live & ((F * F0).sum(1) < 0.1 * np.linalg.norm(F, axis=1) * a0)
            if not bad.any(): break
            v = np.unique(T[bad])
            for k in [k for k in cb if k in ('face_eu', 'face_af')] or [k for k in cb if k in parts] or list(cb): mo_[k][0][v] *= 0.6; mo_[k][1][v] *= 0.6

def group_normals(P, T, nk):
    """同じ nk（＝同じ場所・同じ殻）の頂点は法線をそろえる（UV の切れ目で光の線が出ないように）"""
    gid = {}; g = np.array([gid.setdefault(k, len(gid)) for k in nk])
    fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); acc = np.zeros((len(gid), 3))
    for k in range(3): np.add.at(acc, g[T[:, k]], fn)
    acc /= np.maximum(np.linalg.norm(acc, axis=1, keepdims=True), 1e-12)
    return acc[g]

def write_glb(path, meshes, J, generator='LEGEND ROAD scripts/model_mpfb'):
    """meshes: [(name, dict(P, N, UV, W, T, C?))]。骨は回転なし（位置だけ）"""
    bin_ = bytearray(); views, accs = [], []
    def add(arr, ctype, typ, target=None, mm=False, norm=False):
        while len(bin_) % 4: bin_.append(0)
        raw = arr.tobytes(); v = {'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(raw)}
        if target: v['target'] = target
        views.append(v); bin_.extend(raw)
        a = {'bufferView': len(views) - 1, 'componentType': ctype, 'count': arr.size if typ == 'SCALAR' else len(arr), 'type': typ}
        if mm: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
        if norm: a['normalized'] = True
        accs.append(a); return len(accs) - 1
    def raw(arr):
        while len(bin_) % 4: bin_.append(0)
        b = arr.tobytes(); views.append({'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(b)}); bin_.extend(b); return len(views) - 1
    nodes = [{'name': 'player', 'children': []}]; ms = []
    for name, d in meshes:
        W = d['W']; order = np.argsort(-W, axis=1)[:, :4]; w4 = np.take_along_axis(W, order, 1); w4 = w4 / w4.sum(1, keepdims=True); order = np.where(w4 > 0, order, 0)
        at = {'POSITION': add(d['P'].astype(np.float32), 5126, 'VEC3', 34962, True), 'NORMAL': add(d['N'].astype(np.float32), 5126, 'VEC3', 34962), 'TEXCOORD_0': add(d['UV'].astype(np.float32), 5126, 'VEC2', 34962),
              'JOINTS_0': add(order.astype(np.uint8), 5121, 'VEC4', 34962)}
        w8 = np.round(w4 * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)          # 重みは 0〜255 の整数で（合計がちょうど 255。ファイルが小さくなる）
        at['WEIGHTS_0'] = add(w8.astype(np.uint8), 5121, 'VEC4', 34962, norm=True)
        if d.get('C') is not None:
            c = np.clip(d['C'], 0, 1); c = np.repeat(c[:, None], 3, 1) if c.ndim == 1 else c
            at['COLOR_0'] = add((c * 255 + 0.5).astype(np.uint8).reshape(-1, 3), 5121, 'VEC3', 34962, norm=True)
        T = d['T'].ravel(); small = len(d['P']) < 65536
        prim = {'attributes': at, 'indices': add(T.astype(np.uint16 if small else np.uint32), 5123 if small else 5125, 'SCALAR', 34963), 'material': 0}; mesh = {'name': name, 'primitives': [prim]}
        if d.get('morph'):          # モーフ：動く頂点だけを書く（sparse）
            def sparse(arr, mm):
                nz = np.nonzero(np.abs(arr).max(1) > 1e-7)[0]; nz = nz if len(nz) else np.array([0])
                vi = raw(nz.astype(np.uint16 if small else np.uint32)); vv = raw(arr[nz].astype(np.float32))
                a = {'componentType': 5126, 'count': len(arr), 'type': 'VEC3', 'sparse': {'count': len(nz), 'indices': {'bufferView': vi, 'componentType': 5123 if small else 5125}, 'values': {'bufferView': vv}}}
                if mm: a['min'] = arr.min(0).astype(np.float32).tolist(); a['max'] = arr.max(0).astype(np.float32).tolist()
                accs.append(a); return len(accs) - 1
            prim['targets'] = [{'POSITION': sparse(dP, True), 'NORMAL': sparse(dN, False)} for dP, dN in d['morph'].values()]
            mesh['weights'] = [0.0] * len(d['morph']); mesh['extras'] = {'targetNames': list(d['morph'])}
        ms.append(mesh)
        nodes.append({'name': name, 'mesh': len(ms) - 1, 'skin': 0}); nodes[0]['children'].append(len(nodes) - 1)
    jn = []
    for b in BONES:
        p = PARENT[b]; t = J[b] - (J[p] if p else 0); nodes.append({'name': b, 'translation': [float(x) for x in t]}); jn.append(len(nodes) - 1)
    for i, b in enumerate(BONES):
        if PARENT[b]: nodes[jn[bi[PARENT[b]]]].setdefault('children', []).append(jn[i])
    nodes[0]['children'].append(jn[0])
    ibm = np.tile(np.eye(4, dtype=np.float32), (len(BONES), 1, 1))
    for i, b in enumerate(BONES): ibm[i, 3, :3] = -J[b]
    gltf = {'asset': {'version': '2.0', 'generator': generator, 'extras': {'source': 'MPFB2 base mesh (CC0)'}}, 'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': nodes, 'meshes': ms,
            'skins': [{'name': 'player', 'joints': jn, 'inverseBindMatrices': add(ibm.reshape(-1, 16), 5126, 'MAT4'), 'skeleton': jn[0]}],
            'materials': [{'name': 'kit', 'pbrMetallicRoughness': {'baseColorFactor': [0.8, 0.8, 0.8, 1], 'metallicFactor': 0, 'roughnessFactor': 0.8}}]}
    while len(bin_) % 4: bin_.append(0)
    gltf['buffers'] = [{'byteLength': len(bin_)}]; gltf['bufferViews'] = views; gltf['accessors'] = accs
    js = json.dumps(gltf, ensure_ascii=False, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
    open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(bin_)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\0') + bytes(bin_))

def bake_ao(meshes, rays=96):
    """頂点カラーの陰：全部のメッシュをさえぎるものとして、頂点ごとに光線を飛ばす。服の内側に隠れる肌は暗くなる"""
    allP = np.vstack([d['P'] for _, d in meshes]); offs = np.cumsum([0] + [len(d['P']) for _, d in meshes]); allT = np.vstack([d['T'] + o for (_, d), o in zip(meshes, offs)])
    for name, d in meshes:
        a = mo.ao(d['P'], d['T'], d['N'], allP, allT, rays=rays)
        d['C'] = np.clip(0.42 + 0.62 * a ** 0.8, 0, 1)

def face_light(body, M, flat=0.0):
    """顔の頂点の陰は浅くする：細かいくぼみ（鼻の穴・くちびるの合わせ目）は顔の画像が受けもつ。頂点の陰は三角形が粗く、黒い穴に見える"""
    sv = body['sv']; ok = sv >= 0; i = sv[ok]
    lips = np.maximum(sample_mask(mask_image('mpfb_lips.jpg'), M['mpfbUV'][i]), 0); face = sample_mask(mask_image('mpfb_face.jpg'), M['mpfbUV'][i]) * M['W'][i, bi['head']]
    # 鼻の下・鼻の穴のあたり（顔の正面の真ん中）も浅く：軽い体（body_lod1）では鼻の穴の奥の頂点が残ると、遠目に黒いひげ・開いた口に見える
    Pf = body['P'][ok]; zh = M['zh']
    mid = M['W'][i, bi['head']] * mo.sm(1.56, 1.585, Pf[:, 1]) * mo.sm(1.70, 1.675, Pf[:, 1]) * mo.sm(zh - 0.05, zh - 0.085, Pf[:, 2]) * mo.sm(0.045, 0.03, np.abs(Pf[:, 0]))
    lo = np.maximum(np.maximum(0.70 * np.clip(face * 2, 0, 1), 0.72 * (lips > 0.3)), 0.72 * mid * (flat > 0)); C = body['C']; C0 = C[ok].copy(); C[ok] = np.maximum(C[ok], lo)
    # くちびるの合わせ目（2026-12-18）：素体の口は、上下のくちびるが前の面から 6mm ほど奥で合わさっている（すき間 1mm 未満）。
    #   軽くすると合わせ目の頂点が減ってすき間が開き、その奥の「下くちびるの上の面（上向き）」「上くちびるの裏（下向き）」がのぞく。
    #   ここもくちびるとして明るく持ち上げていたので、白っぽい筋になり、口が少し開いて歯が見えるように見えた。
    #   → 左右の位置ごとに、くちびるでいちばん奥の頂点（合わせ目）を取り、その上下 4mm で、合わせ目から 3mm 手前より奥の頂点は持ち上げず、暗くする
    lv = lips > 0.5
    # くちびるの画像（MPFB の UV）が白くなる頂点には、あごの下の皮膚（UV の島のさかい目）もまじる。そこを合わせ目と取りちがえて、
    #   あごの下が暗く・正面向きの法線になり、とがった明るい三角形に見えた → くちびるのいちばん前から 3cm より奥の頂点は数えない
    if lv.any(): lv &= Pf[:, 2] < Pf[lv, 2].min() + 0.03
    if lv.any():
        xb = np.round(Pf[:, 0] / 0.003).astype(int); sz, sy = {}, {}
        for k, y, z in zip(xb[lv], Pf[lv, 1], Pf[lv, 2]):
            if z > sz.get(k, -9.0): sz[k], sy[k] = z, y
        near = lambda k, D: [D[k + d] for d in (0, -1, 1) if k + d in D]
        zs = np.array([(near(k, sz) or [9.0])[0] for k in xb]); ys = np.array([(near(k, sy) or [0.0])[0] for k in xb])
        inx = np.abs(Pf[:, 0]) < np.abs(Pf[lv, 0]).max() + 0.004
        deep = mo.sm(zs - 0.003, zs - 0.001, Pf[:, 2]) * mo.sm(0.004, 0.003, np.abs(Pf[:, 1] - ys)) * inx
        # 口の中：合わせ目より奥で、外から光が届かない頂点（光線の陰が最低の 0.42 に近い）。軽くした合わせ目のすき間から、口の奥の正面を向いた面が
        #   のぞいて、肌の色で明るく見えていた（頭の画像の横顔のあたりを使うため）。ここは暗く、法線を正面へ（映り込みを小さく）
        cav = mo.sm(zs + 0.001, zs + 0.003, Pf[:, 2]) * mo.sm(0.03, 0.02, np.abs(Pf[:, 1] - ys)) * (np.abs(Pf[:, 0]) < 0.06) * mo.sm(0.55, 0.46, C0)
        # 暗くする量（2026-12-18、ゆうてぃー「少し半開きに見える」）：合わせ目 0.5 → 0.3、口の中 0.8 → 0.65（黒い すき間に見えないように。口の中が白く光らない程度は残す）
        C[ok] = (C[ok] * (1 - deep) + C0 * deep) * (1 - 0.3 * deep) * (1 - 0.65 * cav)
        # 頂点カラーは映り込みを暗くしないので、法線も正面へ向ける（上向き・下向きの面をななめから見ると、空の映り込みで白く光る）
        N = body['N']; dk = np.maximum(deep, cav)[:, None]; n = N[ok] * (1 - dk) + np.array([0, 0, -1.0]) * dk; N[ok] = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
        for nm, (dP, dN) in body['morph'].items(): dN[ok] *= 1 - dk
    if flat > 0:
        # 目頭（2026-12-18、鼻すじを高くしたとき）：軽くした体では、目頭の奥（目玉と鼻すじのあいだ。光線の陰が最低の 0.42）の頂点が残り、
        #   まゆから目頭へのびる粗い三角形が黒いくさびに見えた。目玉のまわりの、まぶたと目頭の頂点は暗くしすぎない
        lids = np.zeros(len(Pf))
        for s in ('l', 'r'):
            te, _ = M['B'].tris(f'helper-{s}-eye'); Pe = M['Pall'][np.unique(te)]; c = (Pe.max(0) + Pe.min(0)) / 2; R = (Pe[:, :2].max(0) - Pe[:, :2].min(0)).max() / 2
            lid = mo.sm(R + 0.008, R + 0.004, np.linalg.norm(Pf[:, :2] - c[:2], axis=1)) * M['W'][i, bi['head']]
            if flat < 0.5: lid = lid * mo.sm(c[2] + 0.004, c[2], Pf[:, 2])          # 遠く用（とくに粗い）は、目玉より奥の頂点も（まぶたが粗く、すき間から見える）
            C[ok] = np.maximum(C[ok], 0.64 * lid); lids = np.maximum(lids, lid)
        if flat >= 0.5:
            # 目じり（2026-12-18、口を上へ動かしたとき）：遠く用では、目じりの奥（まぶたの裏。法線が内・下向き）の頂点が残り、
            #   こめかみの頂点まで粗い三角形でつながって、目じりからほおへ黒いくさびに見えた → 目のまわりの法線も正面へ寄せる
            N = body['N']; kl = (0.8 * lids)[:, None]; n = N[ok] * (1 - kl) + np.array([0, 0, -1.0]) * kl
            N[ok] = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            for nm, (dP, dN) in body['morph'].items(): dN[ok] *= 1 - kl
        # 法線も正面（−Z）へ寄せる：粗い三角形では鼻の下の下向きの面が上唇まで広がって暗くなる
        N = body['N']; k = (flat * mid)[:, None]; N0 = N[ok].copy()
        def fl(n, k=k):             # 後ろ向きに近い法線（鼻の穴の奥）は混ぜると長さが 0 近くになるので、そこは正面にする
            n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); n = n * (1 - k) + np.array([0, 0, -1.0]) * k; l = np.linalg.norm(n, axis=1, keepdims=True)
            return np.where(l < 0.2, np.array([0, 0, -1.0]), n / np.maximum(l, 1e-9))
        Nf = fl(N0); N[ok] = Nf
        # 顔のパターン・顔立ちのモーフの法線も寄せる（アフリカの顔立ちは鼻が広く、鼻の下の面がもとより下を向くので強めに）
        km = np.minimum(1.4 * k, 0.8)
        for nm, (dP, dN) in body['morph'].items():
            d = fl(N0 + dN[ok], km) - Nf; d[np.linalg.norm(d, axis=1) < 0.03] = 0; dN[ok] = np.where(mid[:, None] > 0, d, dN[ok])

def seal_mouth(body, M, M0):
    """アップ用：くちびるの合わせ目を閉じ、口角へ細くする（2026-12-18、ゆうてぃー「口が半開きでぼーっとして見える」「口角を細くシャープに」）。
    素体の口は前の面から 5〜7mm 奥で合わさっていて、上くちびるの裏（下を向いた面）が正面から 4〜5mm の高さの帯に見え、陰で黒い すき間になっていた。
    → 合わせ目へ落ちこむ面（自分の側のくちびるのいちばん前より 0.8mm 以上奥）を、合わせ目の高さへ縦に寄せる（深いほど強く。上 85%・下 60%）。
      口角の近く（口の横幅の 55% から先）は、くちびる全体を合わせ目へ縦に寄せて細くする（最大 35%）。モーフの縦の動きも同じだけ寄せる。前後（z）は変えない"""
    import head
    ml = head.mouth_line(M0['P'], sample_mask(mask_image('mpfb_lips.jpg'), M0['mpfbUV']), M0['W'][:, bi['head']])
    sv = body['sv']; ok = np.nonzero(sv >= 0)[0]; i = sv[ok]; P = body['P']; Pf = P[ok].copy()
    lips = sample_mask(mask_image('mpfb_lips.jpg'), M['mpfbUV'][i])
    yd, dep, inner = head.mouth_fields(Pf, ml); ax = np.abs(Pf[:, 0]); xc = ml['xc']
    reg = (M['W'][i, bi['head']] > 0.5) & (Pf[:, 2] < -0.12) & (ax < xc + 0.004) & (np.abs(yd) < 0.013)
    t = np.clip((dep - 0.0008) / 0.003, 0, 1) * ~inner * (np.abs(yd) < 0.007) * reg
    s = 1 - np.where(yd > 0, 0.85, 0.60) * t
    s = np.where(reg, s * (1 - 0.35 * mo.sm(0.55 * xc, 0.98 * xc, ax) * np.clip(lips * 1.6, 0, 1)), 1.0)
    Pf[:, 1] = Pf[:, 1] - yd + yd * s; P[ok] = Pf
    m = s < 1
    for k, nm in enumerate(M['faces']):        # モーフ：合わせ目の頂点の縦の動きを基準に、そこからのずれを同じだけ寄せる
        if 'face_' + nm not in body['morph']: continue
        dP, dN = body['morph']['face_' + nm]; dc = np.interp(Pf[:, 0], ml['x'], M0['dF'][ml['j'], 3 * k + 1])
        dP[ok[m], 1] = dc[m] + (dP[ok[m], 1] - dc[m]) * s[m]
    # 落ちこむ面の法線は正面へ寄せる（下を向いた面が暗い帯にならないように）
    N = body['N']; kf = (0.6 * t)[:, None]; n = N[ok] * (1 - kf) + np.array([0, 0, -1.0]) * kf; N[ok] = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    for nm, (dP, dN) in body['morph'].items(): dN[ok] *= 1 - kf
    print(f'口を閉じた：縦に寄せた頂点 {m.sum()}（合わせ目 {(t > 0).sum()}）')

def build_all(target, outdir, name, hair_layers, hair_target, boots_glb, tex=False, lod=None, morph_eps=2.2e-4, norm_eps=0.025, nsm=0, seal=False, **kw):
    import head
    M0 = cut_feet(prepare()); L = landmarks(M0); face_variants(M0, L, nsm); zh = float(M0['J']['head'][2])
    M = regions(reduce(dict(M0), target, **kw), L)
    body = build_body(M, L, boots_glb, morph_eps=morph_eps, norm_eps=norm_eps); ey, einfo = head.eyes(M)
    if seal: seal_mouth(body, M, M0)
    if tex:
        head.textures(M0, einfo, outdir, zh); head.strands_texture(os.path.join(outdir, 'hair_strands.png')); head.strands_texture(os.path.join(outdir, 'hair_strands_curly.png'), 'curly', 11); print('顔と髪の画像を書いた')
    meshes = [('body', body), ('eyes', ey)]
    bake_ao(meshes); ey['C'][:] = np.maximum(ey['C'], 0.85); face_light(body, M, flat=0.35 if lod else 0.0)
    is_game = len(hair_layers) <= 4
    for st in head.STYLES:
        bangs = st in ('fringe', 'center', 'mash')
        lay = ([(0.48, 0), (0.68, 1), (0.85, 2), (1.0, 3)] if is_game else [(0.42, 0), (0.58, 1), (0.73, 1), (0.87, 2), (1.0, 3)]) if bangs else hair_layers
        ht = ((175 if st == 'center' else 195) if is_game else (500 if st == 'center' else 540)) if bangs else hair_target
        h = head.hair(M, st, lay, ht, M0=M0); meshes.append(('hair_' + st, h)); print(f'hair_{st}：三角形 {len(h["T"])}')
    if lod:                         # 遠くの選手用の軽い体（同じ骨・同じ UV。三角形は 2,984 以下に保つ）
        cur_lod = lod                # 顔の重み face_w は 1.5（2026-12-18 に 2.0 から。鼻すじを高くしたら、2.0 では目頭の奥の頂点が残って目が黒い穴に見えた。1.5・2.0・3.0 を 6m から見くらべて決めた）
        while True:
            M2 = regions(reduce(dict(M0), cur_lod, face_w=1.5, hand_w=0.1), L); b2 = build_body(M2, L, boots_glb, 220, morph_eps=4.0e-4, norm_eps=0.04)
            if len(b2['T']) <= 2984 or cur_lod <= 1150: break
            cur_lod -= 12
        m2 = [('body_lod1', b2)]; bake_ao(m2, 64); face_light(b2, M2, flat=0.6); meshes += m2
    out = os.path.join(outdir, name); write_glb(out, meshes, M['J'])
    tot = len(body['T']) + len(ey['T']) + max(len(d['T']) for n, d in meshes if n.startswith('hair_'))
    print(f'{name}：{os.path.getsize(out) // 1024} KB、1人ぶん {tot} 三角形（body {len(body["T"])}・目 {len(ey["T"])}）')
    return M

if __name__ == '__main__':
    outdir = next((a for a in sys.argv[1:] if not a.startswith('--')), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'models')); os.makedirs(outdir, exist_ok=True)
    build_all(4480, outdir, 'player.glb', [(0.52, 0), (0.78, 1), (1.0, 2)], 240, 'game', tex='--tex' in sys.argv, lod=1250, morph_eps=2.2e-4, norm_eps=0.025, face_w=10.0, hand_w=1.2, ear_w=15.0)
    if '--hi' in sys.argv: build_all(12000, outdir, 'player_hi.glb', [(0.44, 0), (0.62, 1), (0.76, 1), (0.89, 2), (1.0, 3)], 570, 'hi', morph_eps=3.2e-4, norm_eps=0.036, nsm=6, seal=True, face_w=10.0, hand_w=0.6, ear_w=12.0)
