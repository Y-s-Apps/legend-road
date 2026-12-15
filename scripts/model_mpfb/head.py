# 頭まわり：目玉、髪（殻を重ねて毛先を透かす）、顔の描き込み（くちびる・まゆ・まつげの線・明暗）、生え際
import os
import numpy as np
import meshops as mo
from build import *

G = 8 / 1024
EYE_CELL = (0.875, 0.625, 0.25)        # 目の区画の中心と幅
def eyes(M):
    """MPFB の目玉（補助の形）をそのまま使う。UV は正面から見た平面：黒目が区画の真ん中"""
    B, Pall = M['B'], M['Pall']; out = dict(P=[], T=[], UV=[]); info = {}
    for s in ('l', 'r'):
        T, _ = B.tris(f'helper-{s}-eye'); used = np.unique(T); rm = -np.ones(len(Pall), int); rm[used] = np.arange(len(used)) + sum(len(p) for p in out['P'])
        P = Pall[used]; c = (P.max(0) + P.min(0)) / 2; R = (P[:, :2].max(0) - P[:, :2].min(0)).max() / 2
        k = 0.42 * EYE_CELL[2] / R                 # 目玉の半径 → 区画の幅の 0.42（黒目の半径は区画の幅の約 0.2）
        uv = np.stack([EYE_CELL[0] + (P[:, 0] - c[0]) * k, EYE_CELL[1] - (P[:, 1] - c[1]) * k], 1)
        out['P'].append(P); out['T'].append(rm[T]); out['UV'].append(uv); info[s] = dict(c=c, R=R)
    P = np.vstack(out['P']); T = np.vstack(out['T']); W = np.zeros((len(P), len(BONES)), np.float32); W[:, bi['head']] = 1
    return dict(P=P, T=T, UV=np.vstack(out['UV']), W=W, N=mo.vnormals(P, T)), info

HEAD_Y = (1.572, 1.803)
# 生え際：正面からの角度（ラジアン）→ 高さ（m）。ひたい → こめかみ → もみあげ → 耳の上 → 耳の後ろ → えりあし
HAIRLINE = np.array([[0, 1.769], [0.45, 1.767], [0.8, 1.757], [1.0, 1.732], [1.13, 1.705], [1.23, 1.684], [1.33, 1.682], [1.43, 1.708], [1.62, 1.718], [1.85, 1.698], [2.15, 1.652], [2.6, 1.618], [np.pi, 1.612]])

def head_f(P, zh):
    """頭のまわりの位置 f：後頭部 0 → 右耳 0.25 → 顔 0.5 → 左耳 0.75 → 後頭部 1"""
    return ((np.arctan2(-P[:, 0], -(P[:, 2] - zh)) - np.pi) / (2 * np.pi)) % 1
def head_uv(P, zh):
    f = head_f(P, zh)
    return np.stack([G + (0.5 - 2 * G) * f, np.clip(0.5 + G + (0.25 - 2 * G) * (HEAD_Y[1] - P[:, 1]) / (HEAD_Y[1] - HEAD_Y[0]), 0.5 + G, 0.75 - G)], 1)
def hairline_y(P, zh):
    az = np.abs(np.arctan2(-P[:, 0], -(P[:, 2] - zh)))           # 正面 0 〜 後ろ π
    return np.interp(az, HAIRLINE[:, 0], HAIRLINE[:, 1])
def hair_field(P, zh):
    return P[:, 1] - hairline_y(P, zh)                              # ＋が髪の生えるところ

def raster(P, T, zh, vals, size=(1024, 512)):
    """頭の区画の画像に、頂点ごとの値をぬる（軸から遠い面が上：鼻の穴や耳の裏などで重なったとき、外から見える面を残す）"""
    Wd, Hd = size; f = head_f(P, zh); v = (HEAD_Y[1] - P[:, 1]) / (HEAD_Y[1] - HEAD_Y[0]); r = np.hypot(P[:, 0], P[:, 2] - zh)
    n = vals.shape[1]; img = np.zeros((Hd, Wd, n), np.float32); dep = np.full((Hd, Wd), -1.0, np.float32)
    ft = f[T]; wrap = (ft.max(1) - ft.min(1)) > 0.5
    for shift in (0, 1, -1):
        F = ft.copy()
        if shift == 0: sel = ~wrap
        else: sel = wrap; F = np.where(F < 0.5, F + 1, F) if shift == 1 else np.where(F > 0.5, F - 1, F)
        X = (G + (0.5 - 2 * G) * F[sel]) / 0.5 * Wd; Y = (G + (0.25 - 2 * G) * v[T][sel]) / 0.25 * Hd; R = r[T][sel]; Vv = vals[T][sel]
        ext = np.maximum(X.max(1) - X.min(1), Y.max(1) - Y.min(1)); nn = np.clip(np.ceil(ext / 0.55).astype(int), 1, 80)
        for k in np.unique(nn):
            m = nn == k; a, b = np.meshgrid(np.arange(k + 1), np.arange(k + 1)); ok = a + b <= k; a = a[ok] / k; b = b[ok] / k; c = 1 - a - b
            px = (X[m][:, 0:1] * a + X[m][:, 1:2] * b + X[m][:, 2:3] * c).ravel(); py = (Y[m][:, 0:1] * a + Y[m][:, 1:2] * b + Y[m][:, 2:3] * c).ravel()
            pr = (R[m][:, 0:1] * a + R[m][:, 1:2] * b + R[m][:, 2:3] * c).ravel()
            pv = (Vv[m][:, 0][:, None, :] * a[None, :, None] + Vv[m][:, 1][:, None, :] * b[None, :, None] + Vv[m][:, 2][:, None, :] * c[None, :, None]).reshape(-1, n)
            ix = np.round(px - 0.5).astype(int); iy = np.round(py - 0.5).astype(int); okp = (ix >= 0) & (ix < Wd) & (iy >= 0) & (iy < Hd)
            ix, iy, pr, pv = ix[okp], iy[okp], pr[okp], pv[okp]; o = np.argsort(pr)
            ix, iy, pr, pv = ix[o], iy[o], pr[o], pv[o]; win = pr >= dep[iy, ix]
            dep[iy[win], ix[win]] = pr[win]; img[iy[win], ix[win]] = pv[win]
    import cv2
    hole = (dep < 0).astype(np.uint8)
    if hole.any():
        for c in range(n): img[:, :, c] = cv2.inpaint((np.clip(img[:, :, c], 0, 1) * 255).astype(np.uint8), hole, 3, cv2.INPAINT_NS).astype(np.float32) / 255 if True else img[:, :, c]
    return img

def textures(M0, einfo, outdir, zh):
    """顔の画像を、もとの細かさの頭（MPFB の形のまま）から作る"""
    import cv2
    from scipy.spatial import cKDTree
    P, T = M0['P'], M0['T']; hd = np.unique(T[(P[T][:, :, 1].min(1) > 1.53)]); sel = np.zeros(len(P), bool); sel[hd] = True
    Th = T[sel[T].all(1)]; N = mo.vnormals(P, T)
    eP = np.vstack([np.array(M0['Pall'][M0['B'].group(f'helper-{s}-eye')]) for s in 'lr'])
    eT = []; off = 0
    for s in 'lr':
        t, _ = M0['B'].tris(f'helper-{s}-eye'); u = np.unique(t); rm = -np.ones(t.max() + 1, int); rm[u] = np.arange(len(u)) + off; eT.append(rm[t]); off += len(u)
    eT = np.vstack(eT)
    ao_w = np.ones(len(P)); ao_c = np.ones(len(P))
    ao_w[hd] = mo.ao(P[hd], np.zeros((0, 3), int), N[hd], np.vstack([P, eP]), np.vstack([T, eT + len(P)]), rays=160)
    ao_c[hd] = mo.ao(P[hd], np.zeros((0, 3), int), N[hd], np.vstack([P, eP]), np.vstack([T, eT + len(P)]), rays=160, maxd=0.012, seed=3)
    lips = sample_mask(mask_image('mpfb_lips.jpg'), M0['mpfbUV'])
    # まつげの線：目玉にふれている まぶたのふち（上は濃く、下はうすく）
    lash_u = np.zeros(len(P)); lash_l = np.zeros(len(P))
    for s in 'lr':
        c, R = einfo[s]['c'], einfo[s]['R']; d = np.linalg.norm(P - c, axis=1) - R
        near = np.clip(1 - d / 0.0042, 0, 1) * (P[:, 2] < c[2]) * (np.abs(P[:, 0] - c[0]) < 0.021)
        lash_u = np.maximum(lash_u, near * (P[:, 1] > c[1] + 0.0005)); lash_l = np.maximum(lash_l, near * (P[:, 1] <= c[1] + 0.0005))
    s_h = hair_field(P, zh)
    # ほお・鼻先のうっすらした赤み：顔の正面で、ほお骨のあたりと鼻先
    cheek = np.exp(-(((np.abs(P[:, 0]) - 0.047) / 0.02) ** 2 + ((P[:, 1] - 1.652) / 0.02) ** 2)) * (P[:, 2] < zh - 0.05)
    nose = np.exp(-((P[:, 0] / 0.012) ** 2 + ((P[:, 1] - 1.645) / 0.012) ** 2)) * (P[:, 2] < -0.14)
    vals = np.stack([ao_w, ao_c, lips, lash_u, lash_l, np.clip(s_h / 0.02 + 0.5, 0, 1), np.clip(cheek + 0.8 * nose, 0, 1)], 1).astype(np.float32)
    img = raster(P, Th, zh, vals)
    blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
    AOw, AOc, LIP, LU, LL, HS, BL = [img[:, :, i] for i in range(7)]
    Wd, Hd = 1024, 512
    # --- head_detail：くぼみの明暗（128＝変えない） ---
    d = 128 + 150 * (blur(AOc, 1.2) - 0.93) + 60 * (blur(AOw, 2.5) - 0.82)
    d = np.clip(d, 40, 150); d[:, :] = np.where(d > 128, 128 + (d - 128) * 0.6, d)
    cv2.imwrite(os.path.join(outdir, 'head_detail.png'), np.clip(blur(d, 0.8), 0, 255).astype(np.uint8))
    # --- face_01：くちびる・まつげの線・まゆ・赤み（肌は描かない） ---
    rgb = np.zeros((Hd, Wd, 3), np.float32); al = np.zeros((Hd, Wd), np.float32)
    def over(col, a):
        nonlocal rgb, al
        a = np.clip(a, 0, 1); na = a + al * (1 - a); rgb = np.where(na[..., None] > 1e-6, (np.array(col, np.float32) * a[..., None] + rgb * (al * (1 - a))[..., None]) / np.maximum(na, 1e-6)[..., None], rgb); al = na
    over((205, 96, 88), 0.10 * blur(BL, 4))
    lipm = blur(LIP, 1.0); over((158, 86, 80), 0.44 * lipm ** 1.2)
    over((96, 46, 46), 0.40 * lipm * blur(np.clip(1 - AOc * 1.02, 0, 1) * 6, 1.0).clip(0, 1))          # くちびるの合わせ目
    over((58, 38, 34), 0.32 * blur(LL, 1.1))
    over((20, 14, 12), 0.95 * np.clip(blur(LU, 1.0) * 1.6, 0, 1))
    # まゆ：毛を1本ずつ線で描く（ふちはまばらに）
    fr = np.nonzero(sel & (P[:, 2] < -0.10))[0]; tree = cKDTree(P[fr][:, :2]); uvh = head_uv(P, zh)
    def to_px(x, y):
        _, i = tree.query(np.stack([x, y], 1), k=3); q = uvh[fr][i].mean(1); return q[:, 0] / 0.5 * Wd, (q[:, 1] - 0.5) / 0.25 * Hd
    SS = 4; brow = np.zeros((Hd * SS, Wd * SS), np.uint8); rng = np.random.default_rng(7); ey = einfo['r']['c'][1]
    for side in (-1, 1):
        for _ in range(1000):
            t = rng.random() ** 0.8                                   # 0＝眉頭 〜 1＝眉尻
            x0 = 0.0105 + 0.044 * t
            yc = ey + 0.0128 + 0.0052 * np.sin(np.pi * min(1, t * 1.15) * 0.62) - 0.0046 * max(0, t - 0.62) / 0.38
            th = 0.0029 * (1 - 0.78 * t ** 1.4) + 0.0004; y0 = yc + (rng.random() - 0.5) * 2 * th
            ang = np.radians(62 - 55 * min(1, t / 0.22)) if t < 0.22 else np.radians(9 - 30 * (t - 0.22))
            ang += np.radians(rng.normal(0, 7)); ln = 0.0030 + 0.0018 * rng.random()
            xs = np.array([x0, x0 + np.cos(ang) * ln]) * side; ys = np.array([y0, y0 + np.sin(ang) * ln])
            px, py = to_px(xs, ys); cv2.line(brow, (int(px[0] * SS), int(py[0] * SS)), (int(px[1] * SS), int(py[1] * SS)), 255, 1, cv2.LINE_AA)
    brow = cv2.resize(brow, (Wd, Hd), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    over((30, 22, 18), np.clip(blur(brow, 0.8) * 1.9, 0, 0.82))
    out = np.dstack([rgb[:, :, ::-1], al[..., None] * 255]); cv2.imwrite(os.path.join(outdir, 'face_01.png'), np.clip(out, 0, 255).astype(np.uint8))
    # --- 生え際（地肌に見える髪）：白＝髪の色。ふちは細かい毛でぼかす ---
    rs = np.random.default_rng(3); noise = cv2.resize(rs.random((Hd // 2, Wd)).astype(np.float32), (Wd, Hd), interpolation=cv2.INTER_LINEAR); noise = cv2.GaussianBlur(noise, (0, 0), 0.6)
    hs = blur(HS, 1.5)
    scalp = np.clip((hs - 0.5) * 3.2 + 0.5 + (noise - 0.5) * 0.9, 0, 1) ** 0.8
    cv2.imwrite(os.path.join(outdir, 'scalp_short.png'), (scalp * 255).astype(np.uint8)); cv2.imwrite(os.path.join(outdir, 'scalp_volume.png'), (scalp * 255).astype(np.uint8))
    cv2.imwrite(os.path.join(outdir, 'scalp_buzz.png'), (np.clip(scalp * (0.62 + 0.3 * noise), 0, 1) * 255).astype(np.uint8))
    return dict(ao=ao_w)

STYLES = {'short': dict(top=0.016, side=0.0045, front=0.0), 'volume': dict(top=0.027, side=0.006, front=0.012)}

def hair(M, style, layers, target):
    """髪：地肌に沿った殻を重ねる。内側は不透明、外側ほど毛束がまばら（hair_strands.png の透明で切り抜く）。
    layers：[(長さの割合, タイルの番号)]。UV：横＝頭のまわり、縦＝生え際（下）からてっぺん（上）"""
    P, T, lab, zh = M['P'], M['T'], M['lab'], M['zh']; st = STYLES[style]
    Th = T[lab == HEAD]; used = np.unique(Th); rm = -np.ones(len(P), int); rm[used] = np.arange(len(used)); P = P[used]; Th = rm[Th]
    P, Th, f, _, _ = mo.slice_mesh(P, Th, hair_field(P, zh), {}, np.zeros(len(Th), int))
    Th = Th[f[Th].mean(1) > 0]; used = np.unique(Th); rm = -np.ones(len(P), int); rm[used] = np.arange(len(used)); P = P[used]; Th = rm[Th]
    if target < len(Th): P, Th, _ = mo.decimate(P, Th, target)
    cen = P[Th].mean(1)
    P, Th, _, _, _ = mo.slice_mesh(P, Th, P[:, 0], {}, np.zeros(len(Th), int), cen[:, 2] > zh + 0.02)      # 後頭部の合わせ目
    s = hair_field(P, zh); A = mo.adjacency(len(P), Th); N = mo.smooth(mo.vnormals(P, Th), A, 3); N /= np.linalg.norm(N, axis=1, keepdims=True)
    topness = np.clip((P[:, 1] - 1.735) / 0.05, 0, 1) ** 1.2; front = np.clip((-(P[:, 2] - zh) - 0.02) / 0.06, 0, 1) * topness
    L = (st['side'] + (st['top'] - st['side']) * topness + st['front'] * front) * (0.25 + 0.75 * np.clip(s / 0.035, 0, 1))
    L = mo.smooth(L, A, 2)
    hy = hairline_y(P, zh); vloc = np.clip((P[:, 1] - hy) / (1.815 - hy), 0, 1)
    out = dict(P=[], T=[], UV=[], C=[], nk=[]); f = head_f(P, zh)
    for li, (frac, tile) in enumerate(layers):
        X = P + N * (L * frac)[:, None]; tx, ty = tile % 2, tile // 2; idx = {}
        for t in Th:
            fc = head_f(X[t].mean(0)[None], zh)[0]; row = []
            for v in t:
                fv = f[v]
                if np.hypot(P[v, 0], P[v, 2] - zh) < 0.004: fv = fc
                fv += round(fc - fv); fv = min(max(fv, 0), 1)
                key = (int(v), round(fv * 4096))
                if key not in idx:
                    idx[key] = len(out['P']); out['P'].append(X[v]); out['nk'].append((li, int(v)))
                    out['UV'].append([0.5 + (tx + 0.03 + 0.94 * fv) * 0.125, 0.5 + (ty + 0.03 + 0.94 * (1 - vloc[v])) * 0.125])
                    out['C'].append(0.62 + 0.38 * (li / max(1, len(layers) - 1)) * (0.8 + 0.2 * topness[v]))
                row.append(idx[key])
            out['T'].append(row)
    Pn = np.array(out['P']); Tn = np.array(out['T']); W = np.zeros((len(Pn), len(BONES)), np.float32); W[:, bi['head']] = 1
    from assemble import group_normals
    return dict(P=Pn, T=Tn, UV=np.array(out['UV']), W=W, C=np.array(out['C']), N=group_normals(Pn, Tn, out['nk']))

def strands_texture(path, seed=5):
    """髪の毛流れ（1024×1024、グレー＋透明）。2×2 のタイル：0＝不透明（生え際だけ毛先がばらつく）、1〜3＝外へいくほどまばらな毛束"""
    import cv2
    rng = np.random.default_rng(seed); S = 512; out = np.zeros((1024, 1024, 2), np.uint8)
    def n1(scale, n=S):      # 横に周期のあるノイズ
        k = max(2, int(n / scale)); a = rng.random(k); x = np.arange(n) / n * k; i = x.astype(int); fr = x - i; fr = fr * fr * (3 - 2 * fr)
        return a[i % k] * (1 - fr) + a[(i + 1) % k] * fr
    yy = np.arange(S)[:, None] / S          # 0＝てっぺん 〜 1＝生え際
    for tile in range(4):
        wob = (8 * np.sin(yy * 5 + rng.random() * 6) + 5 * np.sin(yy * 13 + rng.random() * 6)).astype(int)
        cols = (np.arange(S)[None, :] + wob) % S
        fine = n1(2.2)[cols]; mid = n1(7)[cols]; big = n1(28)[cols]
        lum = 128 + 62 * (fine - 0.5) + 44 * (mid - 0.5) + 26 * (big - 0.5) + 14 * (0.5 - yy)
        if tile == 0: alpha = (1 - yy) > (0.012 + 0.06 * n1(3)[cols] * n1(11)[cols])
        else:
            thr = (0.0, 0.40, 0.52, 0.63)[tile]; clump = 0.55 * n1(3.2)[cols] + 0.45 * n1(9)[cols]
            brk = cv2.resize(rng.random((24, 96)).astype(np.float32), (S, S), interpolation=cv2.INTER_CUBIC)       # 毛束がとちゅうで終わる
            alpha = (clump > thr) & (brk > 0.3 + 0.12 * tile) & ((1 - yy) > 0.02 + (0.1 + 0.06 * tile) * n1(5)[cols])
        tx, ty = tile % 2, tile // 2
        out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 0] = np.clip(lum, 0, 255); out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 1] = alpha * 255
    from PIL import Image
    Image.fromarray(out, 'LA').save(path)
