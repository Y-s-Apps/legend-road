# 頭まわり：目玉、髪（殻を重ねて毛先を透かす）、顔の描き込み（くちびる・まゆ・まつげの線・明暗）、生え際
import os
import numpy as np
import meshops as mo
from build import *

G = 8 / 1024
EYE_CELL = (0.875, 0.625, 0.25)        # 目の区画の中心と幅
def eyes(M):
    """MPFB の目玉（補助の形）をそのまま使う。UV は正面から見た平面：黒目が区画の真ん中"""
    B, Pall = M['B'], M['Pall']; out = dict(P=[], T=[], UV=[], D=[]); info = {}
    for s in ('l', 'r'):
        T, _ = B.tris(f'helper-{s}-eye'); used = np.unique(T); rm = -np.ones(len(Pall), int); rm[used] = np.arange(len(used)) + sum(len(p) for p in out['P'])
        P = Pall[used]; c = (P.max(0) + P.min(0)) / 2; R = (P[:, :2].max(0) - P[:, :2].min(0)).max() / 2
        k = 0.42 * EYE_CELL[2] / R                 # 目玉の半径 → 区画の幅の 0.42（黒目の半径は区画の幅の約 0.2）
        uv = np.stack([EYE_CELL[0] + (P[:, 0] - c[0]) * k, EYE_CELL[1] - (P[:, 1] - c[1]) * k], 1)
        out['P'].append(P); out['T'].append(rm[T]); out['UV'].append(uv); out['D'].append(M['dFall'][used]); info[s] = dict(c=c, R=R)
    P = np.vstack(out['P']); T = np.vstack(out['T']); W = np.zeros((len(P), len(BONES)), np.float32); W[:, bi['head']] = 1
    D = np.vstack(out['D']); morph = {'face_' + nm: (D[:, 3 * k:3 * k + 3], np.zeros_like(P)) for k, nm in enumerate(M['faces'])}       # 顔のパターンで目玉も動く
    return dict(P=P, T=T, UV=np.vstack(out['UV']), W=W, N=mo.vnormals(P, T), morph=morph), info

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
    fy = fade_y(P, zh); hy_ = hairline_y(P, zh); ff = np.where(fy - hy_ < 0.004, 1.0, np.clip((P[:, 1] - hy_) / np.maximum(fy - hy_, 1e-4), 0, 1))      # 刈り上げ：生え際 0 → 刈り上げの線 1
    vals = np.stack([ao_w, ao_c, lips, lash_u, lash_l, np.clip(s_h / 0.02 + 0.5, 0, 1), np.clip(cheek + 0.8 * nose, 0, 1), ff], 1).astype(np.float32)
    img = raster(P, Th, zh, vals)
    blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
    AOw, AOc, LIP, LU, LL, HS, BL, FF = [img[:, :, i] for i in range(8)]
    Wd, Hd = 1024, 512
    # --- head_detail：くぼみの明暗（128＝変えない） ---
    d = 128 + 150 * (blur(AOc, 1.2) - 0.93) + 60 * (blur(AOw, 2.5) - 0.82)
    d = np.clip(d, 58, 150); d[:, :] = np.where(d > 128, 128 + (d - 128) * 0.6, d)
    lp = np.clip(blur(LIP, 2.0) * 1.3, 0, 1) * 0.65; d = d * (1 - lp) + 128 * lp          # くちびるの合わせ目は暗くしすぎない（口が開いて見える）
    cv2.imwrite(os.path.join(outdir, 'head_detail.png'), np.clip(blur(d, 0.8), 0, 255).astype(np.uint8))
    # --- face_01：くちびる・まつげの線・まゆ・赤み（肌は描かない） ---
    rgb = np.zeros((Hd, Wd, 3), np.float32); al = np.zeros((Hd, Wd), np.float32)
    def over(col, a):
        nonlocal rgb, al
        a = np.clip(a, 0, 1); na = a + al * (1 - a); rgb = np.where(na[..., None] > 1e-6, (np.array(col, np.float32) * a[..., None] + rgb * (al * (1 - a))[..., None]) / np.maximum(na, 1e-6)[..., None], rgb); al = na
    over((205, 96, 88), 0.10 * blur(BL, 4))
    lipm = blur(LIP, 1.0); over((158, 86, 80), 0.44 * lipm ** 1.2)
    over((100, 50, 48), 0.36 * lipm * blur(np.clip(1 - AOc * 1.02, 0, 1) * 6, 0.8).clip(0, 1))          # くちびるの合わせ目
    over((58, 38, 34), 0.32 * blur(LL, 1.1))
    over((20, 14, 12), 0.95 * np.clip(blur(LU, 1.0) * 1.6, 0, 1))
    # まゆ：やわらかい地の形（眉頭は太く淡く、眉山のあと細く下がる）に、毛の流れの細い線を重ねる
    fr = np.nonzero(sel & (P[:, 2] < -0.10))[0]; tree = cKDTree(P[fr][:, :2]); uvh = head_uv(P, zh)
    from scipy.interpolate import LinearNDInterpolator
    bz = fr[(np.abs(P[fr, 1] - einfo['r']['c'][1] - 0.02) < 0.03) & (np.abs(P[fr, 0]) < 0.085)]; lin = LinearNDInterpolator(P[bz][:, :2], uvh[bz])       # まゆのあたり：正面から見た位置 → 画像の位置（なめらかに）
    def to_px(x, y):
        q = lin(np.stack([x, y], 1)); bad = np.isnan(q[:, 0])
        if bad.any(): _, i = tree.query(np.stack([x, y], 1)[bad], k=3); q[bad] = uvh[fr][i].mean(1)
        return q[:, 0] / 0.5 * Wd, (q[:, 1] - 0.5) / 0.25 * Hd
    SS = 4; base = np.zeros((Hd * SS, Wd * SS), np.uint8); hairs = np.zeros((Hd * SS, Wd * SS), np.uint8); rng = np.random.default_rng(7); ey = einfo['r']['c'][1]
    bx = lambda t: 0.0125 + 0.0455 * t                                                    # 眉頭（0）〜 眉尻（1）
    by = lambda t: ey + 0.0122 + 0.0040 * np.sin(np.pi * np.minimum(1, t / 0.68) * 0.5) - 0.0062 * np.maximum(0, t - 0.68) / 0.32
    bh = lambda t: 0.0037 * (1 - 0.74 * np.clip(t, 0, 1) ** 1.5) * np.clip(t / 0.07, 0.4, 1) + 0.0003   # 太さの半分
    tt = np.linspace(0, 1, 49); fade = lambda t: 0.5 + 0.5 * mo.sm(0.0, 0.28, t)          # 眉頭はうすく（毛がまばら）
    for side in (-1, 1):
        ux, uy = to_px(side * bx(tt), by(tt) + bh(tt)); lx, ly = to_px(side * bx(tt), by(tt) - bh(tt))
        for i in range(len(tt) - 1):
            quad = np.array([[ux[i], uy[i]], [ux[i + 1], uy[i + 1]], [lx[i + 1], ly[i + 1]], [lx[i], ly[i]]]) * SS
            cv2.fillPoly(base, [np.round(quad).astype(np.int32)], int(255 * fade(tt[i])), cv2.LINE_AA)
        for _ in range(420):
            t = rng.random() ** 0.85; x0 = bx(t); y0 = by(t) + (rng.random() - 0.5) * 1.7 * bh(t)
            ang = np.radians(58 - 46 * min(1, t / 0.2)) if t < 0.2 else np.radians(12 - 34 * (t - 0.2))      # 眉頭は上向き、あとは外へ寝ていく
            ang += np.radians(rng.normal(0, 6)); ln = 0.0026 + 0.0016 * rng.random()
            px, py = to_px(np.array([x0, x0 + np.cos(ang) * ln]) * side, np.array([y0, y0 + np.sin(ang) * ln]))
            cv2.line(hairs, (int(px[0] * SS), int(py[0] * SS)), (int(px[1] * SS), int(py[1] * SS)), int(255 * fade(t)), 1, cv2.LINE_AA)
    dn = lambda a: cv2.resize(a, (Wd, Hd), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    over((30, 22, 18), np.clip(0.82 * blur(dn(base), 1.2) + 0.30 * blur(dn(hairs), 0.7), 0, 0.88))
    out = np.dstack([rgb[:, :, ::-1], al[..., None] * 255]); cv2.imwrite(os.path.join(outdir, 'face_01.png'), np.clip(out, 0, 255).astype(np.uint8))
    # --- 生え際（地肌に見える髪）：白＝髪の色。ふちは細かい毛でぼかす ---
    rs = np.random.default_rng(3); noise = cv2.resize(rs.random((Hd // 2, Wd)).astype(np.float32), (Wd, Hd), interpolation=cv2.INTER_LINEAR); noise = cv2.GaussianBlur(noise, (0, 0), 0.6)
    hs = blur(HS, 1.5)
    scalp = np.clip((hs - 0.5) * 3.2 + 0.5 + (noise - 0.5) * 0.9, 0, 1) ** 0.8
    cv2.imwrite(os.path.join(outdir, 'scalp_full.png'), (scalp * 255).astype(np.uint8))
    # 刈り上げ：生え際は地肌が見え、上へいくほど濃く（細かい点のむらでぼかす）
    fd = np.clip(blur(FF, 2.0) ** 1.35 * 1.1 - 0.04 + (noise - 0.5) * 0.32, 0, 1)
    cv2.imwrite(os.path.join(outdir, 'scalp_fade.png'), (scalp * fd * 255).astype(np.uint8))
    cv2.imwrite(os.path.join(outdir, 'scalp_buzz.png'), (np.clip(scalp * (0.62 + 0.3 * noise), 0, 1) * 255).astype(np.uint8))
    return dict(ao=ao_w)

# ---- 髪型 ----
# 長さ L（m）は頭の上の場所で決める。q：top（てっぺんほど 1）、front（前髪のあたり）、s（生え際からの高さ）、taper（生え際で短く）、strip（真ん中の帯）、x・y・az
# lift＝地肌から浮かせる厚み、slide＝毛が頭に沿って流れ落ちる長さ（前髪・耳にかかる髪は、生え際より下へたれる）、edge＝髪の束が生える範囲の下の線（刈り上げ）
FADE = np.array([[0, 1.700], [0.7, 1.744], [1.2, 1.753], [1.7, 1.752], [2.4, 1.737], [np.pi, 1.724]])        # 刈り上げの線：正面からの角度 → 高さ
def fade_y(P, zh):
    az = np.abs(np.arctan2(-P[:, 0], -(P[:, 2] - zh)))
    return np.maximum(np.interp(az, FADE[:, 0], FADE[:, 1]), hairline_y(P, zh))
STYLES = {
    'short':    dict(strands='straight', lift=lambda q: (0.0045 + 0.0115 * q.top) * q.taper, bump=0.10),
    'volume':   dict(strands='straight', lift=lambda q: (0.006 + 0.024 * q.top + 0.030 * q.front) * q.taper, bump=0.14),
    'fade':     dict(strands='straight', lift=lambda q: 0.004 + (0.015 * q.top + 0.008 * q.front) * q.rise, edge=True, bump=0.10),
    'twoblock': dict(strands='straight', lift=lambda q: 0.009 + 0.008 * q.top, slide=lambda q: 0.024 + 0.014 * q.front + 0.010 * (1 - q.top), edge=True, bump=0.10),
    'mash':     dict(strands='straight', lift=lambda q: 0.011 + 0.007 * q.top, slide=lambda q: 0.030 + 0.018 * q.front, bump=0.08),
    'curly':    dict(strands='curly', lift=lambda q: (0.019 + 0.015 * q.top + 0.006 * q.front) * (0.6 + 0.4 * q.taper), bump=0.45),
    'mohawk':   dict(strands='straight', lift=lambda q: (0.004 + 0.002 * q.top + 0.032 * q.strip) * q.taper, bump=0.10),
}
class Q: pass

def hair(M, style, layers, target):
    """髪：地肌に沿った殻を重ねる。内側は不透明、外側ほど毛束がまばら（毛流れの画像の透明で切り抜く）。
    layers：[(長さの割合, タイルの番号)]。UV：横＝頭のまわり、縦＝髪の束のふち（下）からてっぺん（上）"""
    P, T, lab, zh = M['P'], M['T'], M['lab'], M['zh']; st = STYLES[style]
    Th = T[lab == HEAD]; used = np.unique(Th); rm = -np.ones(len(P), int); rm[used] = np.arange(len(used)); P = P[used]; Th = rm[Th]
    edge = (lambda X: X[:, 1] - fade_y(X, zh)) if st.get('edge') else (lambda X: hair_field(X, zh))
    P, Th, f, _, _ = mo.slice_mesh(P, Th, edge(P), {}, np.zeros(len(Th), int), refine=edge)
    Th = Th[f[Th].mean(1) > 0]; used = np.unique(Th); rm = -np.ones(len(P), int); rm[used] = np.arange(len(used)); P = P[used]; Th = rm[Th]
    if target < len(Th): P, Th, _ = mo.decimate(P, Th, target)
    cen = P[Th].mean(1)
    P, Th, _, _, _ = mo.slice_mesh(P, Th, P[:, 0], {}, np.zeros(len(Th), int), cen[:, 2] > zh + 0.02)      # 後頭部の合わせ目
    A = mo.adjacency(len(P), Th); N = mo.smooth(mo.vnormals(P, Th), A, 3); N /= np.linalg.norm(N, axis=1, keepdims=True)
    q = Q(); q.x, q.y = P[:, 0], P[:, 1]; q.s = np.maximum(edge(P), 0)
    q.top = np.clip((P[:, 1] - 1.735) / 0.05, 0, 1) ** 1.2; q.front = np.clip((-(P[:, 2] - zh) - 0.02) / 0.06, 0, 1) * q.top
    q.taper = 0.25 + 0.75 * np.clip(q.s / 0.035, 0, 1); q.rise = np.clip(q.s / 0.03, 0, 1)
    q.strip = np.exp(-(P[:, 0] / 0.026) ** 2) * mo.sm(1.69, 1.765, P[:, 1])
    # 毛のむら：場所ごとに少し長さを変える（輪かくが つるんとしない）
    nz = np.sin(P[:, 0] * 71 + 1.3) * np.sin(P[:, 1] * 83 + 0.7) + np.sin(P[:, 2] * 67 + 2.1) * np.sin(P[:, 0] * 113 + 4.0); nz *= 0.5
    lift = mo.smooth(st['lift'](q) * (1 + st.get('bump', 0) * nz), A, 1)
    # 髪の殻は地肌より粗い三角形なので、辺のまん中が丸い頭の中へ沈む（弦のたるみ＝辺²÷(8×半径)）。いちばん内側の殻でも、そのぶんは浮かせる（地肌がのぞいて、はげて見えないように）
    e2 = np.zeros(len(P)); cnt = np.zeros(len(P))
    for k in range(3): d2 = ((P[Th[:, k]] - P[Th[:, (k + 1) % 3]]) ** 2).sum(1); np.maximum.at(e2, Th[:, k], d2); np.maximum.at(e2, Th[:, (k + 1) % 3], d2)
    sag = mo.smooth(e2 / (8 * 0.085) * 1.5 + 0.0012, A, 1)
    slide = mo.smooth(st['slide'](q), A, 2) if 'slide' in st else np.zeros(len(P))
    # 毛の流れ：生えたところから地肌に沿って下へすべり（Ft）、髪の束のふち（生え際・刈り上げの線）をこえたら、ほぼ真下へたれる（Fd。少し外へ：ひたいや耳に刺さらない）。
    # てっぺんではすべらない（mag）。地肌の中へは入らない（Ft は面に沿う向き）
    Nh = N * [1, 0, 1]; mag = np.sqrt(np.linalg.norm(Nh, axis=1)); down = np.array([0, -1.0, 0])
    Ft = down - N * (N @ down)[:, None]; Ft /= np.maximum(np.linalg.norm(Ft, axis=1, keepdims=True), 1e-6); Ft = mo.smooth(Ft, A, 2)
    Fd = mo.smooth(down + 0.45 * Nh, A, 2)
    reach = q.s / np.maximum(-Ft[:, 1], 0.25)                 # ふちまでの道のり
    ye = (fade_y(P, zh) if st.get('edge') else hairline_y(P, zh)); vloc = np.clip((P[:, 1] - ye) / (1.815 - ye), 0, 1)
    out = dict(P=[], T=[], UV=[], C=[], nk=[]); f = head_f(P, zh)
    for li, (frac, tile) in enumerate(layers):
        path = slide * frac * mag; on = np.minimum(path, reach)
        X = P + N * np.maximum(lift * frac, sag * (1 + 0.25 * li))[:, None] + Ft * on[:, None] + Fd * (path - on)[:, None]; tx, ty = tile % 2, tile // 2; idx = {}
        for t in Th:
            fc = head_f(P[t].mean(0)[None], zh)[0]; row = []
            for v in t:
                fv = f[v]
                if np.hypot(P[v, 0], P[v, 2] - zh) < 0.004: fv = fc
                fv += round(fc - fv); fv = min(max(fv, 0), 1)
                key = (int(v), round(fv * 4096))
                if key not in idx:
                    idx[key] = len(out['P']); out['P'].append(X[v]); out['nk'].append((li, int(v)))
                    out['UV'].append([0.5 + (tx + 0.03 + 0.94 * fv) * 0.125, 0.5 + (ty + 0.03 + 0.94 * (1 - vloc[v])) * 0.125])
                    out['C'].append(0.62 + 0.38 * (li / max(1, len(layers) - 1)) * (0.8 + 0.2 * q.top[v]))
                row.append(idx[key])
            out['T'].append(row)
    Pn = np.array(out['P']); Tn = np.array(out['T']); W = np.zeros((len(Pn), len(BONES)), np.float32); W[:, bi['head']] = 1
    from assemble import group_normals
    return dict(P=Pn, T=Tn, UV=np.array(out['UV']), W=W, C=np.array(out['C']), N=group_normals(Pn, Tn, out['nk']))

# ---- 毛流れの画像 ----
TILE, PERIOD, MARGIN = 512, 482, 15        # タイルの中身は横 482px で一周（UV は 3% のふちを空けて 94% を使うので、後頭部の合わせ目でつながる）
def strands_texture(path, kind='straight', seed=5):
    """髪の毛流れ（1024×1024、グレー＋透明）。グレー＝髪の色に掛ける明るさ（白が髪の色そのまま）。
    2×2 のタイル：0＝不透明（ふちだけ毛先がばらつく）、1〜3＝外へいくほどまばらな毛束。縦は 上＝てっぺん、下＝毛先"""
    import cv2
    rng = np.random.default_rng(seed); S, Wp = TILE, PERIOD; out = np.zeros((2 * S, 2 * S, 2), np.uint8)
    def n1(scale):      # 横に周期のあるノイズ（周期 Wp）
        k = max(2, int(Wp / scale)); a = rng.random(k); x = np.arange(Wp) / Wp * k; i = x.astype(int); fr = x - i; fr = fr * fr * (3 - 2 * fr)
        return a[i % k] * (1 - fr) + a[(i + 1) % k] * fr
    yy = np.clip((np.arange(S)[:, None] / S - 0.03) / 0.94, 0, 1)          # 0＝てっぺん 〜 1＝毛先
    for tile in range(4):
        if kind == 'straight':
            wob = (3.0 * np.sin(yy * 2.5 + rng.random() * 6) + 1.5 * np.sin(yy * 6 + rng.random() * 6)).astype(int)        # 毛はほぼまっすぐ（縦は横の4倍ほど細かいので、ゆれを大きくすると木目のように見える）
            cols = (np.arange(Wp)[None, :] + wob) % Wp
            fine = n1(1.2)[cols]; mid = n1(3.5)[cols]; big = n1(18)[cols]
            lum = 0.80 + 0.30 * (fine - 0.5) + 0.22 * (mid - 0.5) + 0.12 * (big - 0.5) + 0.06 * (0.5 - yy)
            if tile == 0: alpha = (1 - yy) > (0.01 + 0.10 * n1(2.5)[cols] * n1(9)[cols])
            else:
                thr = (0.0, 0.40, 0.50, 0.60)[tile]; clump = 0.45 * n1(1.4)[cols] + 0.35 * n1(3.2)[cols] + 0.2 * n1(9)[cols]
                r0 = rng.random((6, 200)).astype(np.float32); brk = cv2.resize(np.hstack([r0[:, -4:], r0, r0[:, :4]]), (Wp * 208 // 200, S), interpolation=cv2.INTER_CUBIC)       # 毛束がとちゅうで終わる（細くて長い筋）。横は一周でつながる
                o0 = (brk.shape[1] - Wp) // 2; brk = brk[:, o0:o0 + Wp]
                brk = np.take_along_axis(brk, np.broadcast_to(cols, (S, Wp)), 1)
                alpha = (clump > thr) & (brk > 0.3 + 0.08 * tile) & ((1 - yy) > 0.02 + (0.1 + 0.05 * tile) * n1(4)[cols])
            alpha = alpha.astype(np.float32)
        else:
            # パーマ：小さな輪（カール）をたくさん描く。横は周期 Wp でつながるように、はみ出したぶんを反対側にも描く
            SS = 2; lum_i = np.full((S * SS, Wp * SS), 0.55, np.float32); al = np.zeros((S * SS, Wp * SS), np.float32)
            n = (900, 380, 270, 190)[tile]
            for _ in range(n):
                cx, cy = rng.random() * Wp, rng.random() * S; r = 4.5 + 5.5 * rng.random(); a0 = rng.random() * 360; sw = 170 + 150 * rng.random(); th = 2.2 + 1.6 * rng.random(); b = 0.72 + 0.28 * rng.random()
                for dx in (-Wp, 0, Wp):
                    c = (int((cx + dx) * SS), int(cy * SS)); ax = (int(r * SS), int(r * (2.6 + 1.0 * rng.random()) * SS))        # 縦に長く描く（頭の上では縦が縮むので、丸い輪になる）
                    cv2.ellipse(al, c, ax, a0, 0, sw, 1.0, int(th * SS), cv2.LINE_AA); cv2.ellipse(lum_i, c, ax, a0, 0, sw, float(b), max(1, int(th * SS * 0.55)), cv2.LINE_AA)
            lum = cv2.resize(lum_i, (Wp, S), interpolation=cv2.INTER_AREA); alpha = cv2.resize(al, (Wp, S), interpolation=cv2.INTER_AREA)
            lum = 0.52 + 0.48 * lum
            if tile == 0: alpha = np.maximum(alpha, ((1 - yy) > 0.05 + 0.03 * np.sin(np.arange(Wp)[None, :] / Wp * 2 * np.pi * 9)).astype(np.float32))
            alpha = alpha * ((1 - yy) > 0.012)
        full = lambda a: np.broadcast_to(a, (S, Wp))[:, (np.arange(S) - MARGIN) % Wp]        # ふちを足して 512 に
        tx, ty = tile % 2, tile // 2
        # 明るさは 32 段、透明は ある／なし の2つに（切り抜きは 0.5 で判定するので見た目は同じ。PNG が小さくなる）
        out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 0] = (np.clip(full(lum) * 255, 0, 255).astype(np.uint8) // 8) * 8 + 4; out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 1] = (full(alpha) > 0.5) * 255
    from PIL import Image
    Image.fromarray(out, 'LA').save(path)
