# 頭まわり：目玉、髪（殻を重ねて毛先を透かす）、顔の描き込み（くちびる・まつげの線・明暗）、まゆ（髪色に合わせるマスク）、生え際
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
BROW_Y = 0.0185                     # 眉頭のまゆの中心の高さ（目玉の中心から。前は 0.0122）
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
        for c in range(n): img[:, :, c] = cv2.inpaint((np.clip(img[:, :, c], 0, 1) * 255).astype(np.uint8), hole, 3, cv2.INPAINT_NS).astype(np.float32) / 255
    return img

def mouth_line(P, lips, hd):
    """くちびるの合わせ目の線（左右の位置ごと）：合わせ目の高さ y・奥行き z、上・下くちびるのいちばん前の z、合わせ目の頂点、口角の横の位置 xc。
    合わせ目＝その位置でくちびるのいちばん奥の頂点（素体の口は、前の面から 5〜7mm 奥で上下のくちびるが合わさる）"""
    lv = (lips > 0.5) & (hd > 0.5) & (P[:, 2] < -0.13); lv &= P[:, 2] < P[lv, 2].min() + 0.03
    xb = np.round(P[:, 0] / 0.003).astype(int); idx = np.nonzero(lv)[0]; ks = np.unique(xb[idx]); r = dict(y=[], z=[], zu=[], zl=[], j=[])
    for k in ks:
        m = idx[xb[idx] == k]; j = m[np.argmax(P[m, 2])]; u = m[P[m, 1] > P[j, 1]]; l = m[P[m, 1] < P[j, 1]]
        r['y'].append(P[j, 1]); r['z'].append(P[j, 2]); r['j'].append(j)
        r['zu'].append(P[u, 2].min() if len(u) else P[j, 2]); r['zl'].append(P[l, 2].min() if len(l) else P[j, 2])
    r = {k: np.array(v) for k, v in r.items()}; y = r['y'].copy(); r['y'][1:-1] = (y[:-2] + 2 * y[1:-1] + y[2:]) / 4      # 合わせ目の高さは少しならす
    r['x'] = ks * 0.003; r['xc'] = float(np.abs(P[idx, 0]).max())
    return r

def mouth_fields(P, ml):
    """頂点ごとに：合わせ目からの高さ yd（上が＋）、自分の側のくちびるのいちばん前からの奥行き dep、合わせ目より奥（口の中）か"""
    ys = np.interp(P[:, 0], ml['x'], ml['y']); zc = np.interp(P[:, 0], ml['x'], ml['z'])
    zf = np.where(P[:, 1] > ys, np.interp(P[:, 0], ml['x'], ml['zu']), np.interp(P[:, 0], ml['x'], ml['zl']))
    return P[:, 1] - ys, np.maximum(P[:, 2] - zf, 0), P[:, 2] > zc + 0.0005

def eye_margins(P, T, einfo):
    """正面から見た目のあき（まぶたのふち）：左右の位置ごとに、上まぶた・下まぶたのふちの高さ。肌と目玉のどちらに先に当たるかを光線で調べる"""
    import trimesh
    tm = trimesh.Trimesh(P, T, process=False); out = {}
    for s in 'lr':
        c, R = einfo[s]['c'], einfo[s]['R']
        xs = np.linspace(c[0] - 0.016, c[0] + 0.016, 129); ys = np.linspace(c[1] - 0.009, c[1] + 0.009, 361)
        X, Y = np.meshgrid(xs, ys); O = np.stack([X.ravel(), Y.ravel(), np.full(X.size, -0.5)], 1); D = np.tile([0, 0, 1.0], (len(O), 1))
        loc, ri, _ = tm.ray.intersects_location(O, D, multiple_hits=False); zs = np.full(len(O), 9.0); zs[ri] = loc[:, 2]
        oc = O - c; b = oc[:, 2]; disc = b * b - ((oc * oc).sum(1) - R * R)
        ze = np.where(disc > 0, O[:, 2] - b - np.sqrt(np.maximum(disc, 0)), 9.0); vis = (ze < zs).reshape(Y.shape)
        cols = np.nonzero(vis.any(0))[0]; ii = np.arange(len(ys))[:, None]
        top = ys[np.where(vis, ii, -1).max(0)[cols]]; bot = ys[np.where(vis, ii, len(ys)).min(0)[cols]]
        out[s] = dict(x=xs[cols], top=top, bot=bot, c=c)
    return out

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
    cheek = np.exp(-(((np.abs(P[:, 0]) - 0.044) / 0.019) ** 2 + ((P[:, 1] - 1.652) / 0.02) ** 2)) * (P[:, 2] < zh - 0.05)
    nose = np.exp(-((P[:, 0] / 0.012) ** 2 + ((P[:, 1] - 1.645) / 0.012) ** 2)) * (P[:, 2] < -0.14)
    fy = fade_y(P, zh); hy_ = hairline_y(P, zh); ff = np.where(fy - hy_ < 0.004, 1.0, np.clip((P[:, 1] - hy_) / np.maximum(fy - hy_, 1e-4) * 1.05, 0, 1))
    # センターパートの分け目の地肌：正面〜頭頂の中心線（x=0）に沿って細く（約 2.5mm 幅）地肌を見せる
    part_3d = np.exp(-(P[:, 0] / 0.0014) ** 2) * mo.sm(zh + 0.005, zh - 0.045, P[:, 2]) * mo.sm(-0.003, 0.005, s_h)
    # 鼻の穴のまわり（黒くぎざぎざにしない）と、上くちびる（下より少し濃い。上を向いていないので光が当たりにくい）
    hm = hd[np.abs(P[hd, 0]) < 0.004]; prn = P[hm[np.argmin(P[hm, 2])]]
    nost = np.exp(-((P[:, 0] / 0.017) ** 2 + ((P[:, 1] - (prn[1] - 0.010)) / 0.008) ** 2)) * (P[:, 2] < prn[2] + 0.03)
    lm = hd[(lips[hd] > 0.5) & (np.abs(P[hd, 0]) < 0.004)]; sto_y = P[lm[np.argmax(P[lm, 2])], 1]        # くちびるの合わせ目＝正中でいちばん奥
    up = np.clip((P[:, 1] - sto_y) / 0.002, 0, 1)
    # 肌の色ムラとつやの場所（2026-12-18、ゆうてぃー「マネキンのようにのっぺり」）：血色（ほお・鼻先・まぶた・耳）、額（わずかに黄み）、
    #   口のまわり〜あご（ひげそり跡のわずかな青み）、T ゾーン（額の真ん中・鼻すじ・鼻先。つや）
    front = mo.sm(zh - 0.03, zh - 0.07, P[:, 2]); ey = einfo['r']['c'][1]
    tip = np.exp(-((P[:, 0] / 0.011) ** 2 + ((P[:, 1] - prn[1] - 0.002) / 0.011) ** 2)) * (P[:, 2] < prn[2] + 0.02)
    lid = sum(np.exp(-(((P[:, 0] - einfo[s]['c'][0]) / 0.016) ** 2 + ((P[:, 1] - einfo[s]['c'][1] - 0.004) / 0.009) ** 2)) * (P[:, 2] < einfo[s]['c'][2] + 0.004) for s in 'lr')
    ear = np.exp(-(((np.abs(P[:, 0]) - 0.074) / 0.012) ** 2 + ((P[:, 1] - 1.675) / 0.026) ** 2)) * (np.abs(P[:, 0]) > 0.062)
    blush = np.clip(1.15 * cheek + 0.9 * tip + 0.25 * lid + 0.8 * ear, 0, 1)
    fore = mo.sm(ey + 0.022, ey + 0.045, P[:, 1]) * np.exp(-(P[:, 0] / 0.05) ** 2) * front
    beard = np.exp(-(P[:, 0] / 0.034) ** 2) * mo.sm(prn[1] - 0.004, prn[1] - 0.016, P[:, 1]) * mo.sm(sto_y - 0.062, sto_y - 0.045, P[:, 1]) * front
    tz = np.clip(np.exp(-(P[:, 0] / 0.016) ** 2) * mo.sm(prn[1] - 0.008, prn[1] + 0.004, P[:, 1]) + fore * np.exp(-(P[:, 0] / 0.03) ** 2), 0, 1) * front
    # 口と目（2026-12-18）：合わせ目の線・正面から見た目のあきを形から調べ、画素ごとに描く（頂点の位置・合わせ目からの高さ・くちびるの奥行きも画像に写す）
    ml = mouth_line(P, lips, M0['W'][:, bi['head']]); yd_, dep_, _ = mouth_fields(P, ml); em = eye_margins(P, T, einfo)
    vals = np.stack([ao_w, ao_c, lips, lash_u, lash_l, np.clip(s_h / 0.02 + 0.5, 0, 1), blush, ff, part_3d, nost, up, fore, beard, tz,
                     0.5 + P[:, 0] / 0.2, (P[:, 1] - 1.5) / 0.4, 0.5 + yd_ / 0.06, np.clip(dep_ / 0.02, 0, 1)], 1).astype(np.float32)
    img = raster(P, Th, zh, vals)
    blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
    AOw, AOc, LIP, LU, LL, HS, BL, FF, PART, NOST, UP, FORE, BEARD, TZ, XV, YV, YDe, DPe = [img[:, :, i] for i in range(18)]
    X, Y, YD, DEP = (XV - 0.5) * 0.2, YV * 0.4 + 1.5, (YDe - 0.5) * 0.06, DPe * 0.02
    Wd, Hd = 1024, 512
    # --- head_detail：くぼみの明暗（128＝変えない） ---
    d = 128 + 150 * (blur(AOc, 1.2) - 0.93) + 60 * (blur(AOw, 2.5) - 0.82)
    d = np.clip(d, 58, 150); d[:, :] = np.where(d > 128, 128 + (d - 128) * 0.6, d)
    lp = np.clip(blur(LIP, 2.0) * 1.3, 0, 1) * 0.20; d = d * (1 - lp) + 128 * lp          # くちびるの合わせ目は暗くしすぎない（口が開いて見える）。0.65 だと正面でくちびるの立体が消えてのっぺりした（2026-12-18）
    ns = np.clip(blur(NOST, 1.5) * 1.2, 0, 1); d = d * (1 - 0.7 * ns) + np.maximum(blur(d, 2.4), 84) * 0.7 * ns          # 鼻の穴：やわらかい影に
    d = blur(d, 0.8)
    # 色つき（kit.js でソフトライトで重ねる。128＝変えない）：くぼみの陰は赤みを残して暗く（青を多めに落とす）、血色・額の黄み・口のまわりの青み。
    #   ソフトライトは明るい色ほど効きが弱いので、肌の明るさで数 % ずつ色が動くように、差は大きめ（±20 前後）にとる
    dd = np.minimum(d - 128, 0); lim = 1 - blur(LIP, 1.5).clip(0, 1)
    bl, fo, be = blur(BL, 3.0), blur(FORE, 5.0), blur(BEARD, 4.0) * lim
    rgb_d = np.stack([128 + 0.80 * dd + (d - 128 - dd) + 8 * bl + 2 * fo - 14 * be,
                      d - 14 * bl + 2 * fo - 6 * be,
                      128 + 1.22 * dd + (d - 128 - dd) - 11 * bl - 18 * fo + 7 * be], 2)
    cv2.imwrite(os.path.join(outdir, 'head_detail.png'), np.clip(rgb_d[:, :, ::-1], 0, 255).astype(np.uint8))
    # --- face_rough：顔のつや（kit.js の roughnessTexture が頭の区画に描く。白＝粗い）。額・鼻すじ・鼻先と、くちびるはややつや、ほお・あごはつや消し ---
    rough = 0.60 + 0.06 * np.clip(blur(BL, 4.0) * 1.4, 0, 1) - 0.14 * blur(TZ, 3.0) - 0.20 * np.clip(blur(LIP, 1.2) * 1.3, 0, 1)
    cv2.imwrite(os.path.join(outdir, 'face_rough.png'), cv2.resize(np.clip(rough * 255, 0, 255).astype(np.uint8), (Wd // 2, Hd // 2), interpolation=cv2.INTER_AREA))
    # --- face_01：くちびる・まつげの線・赤み（肌とまゆは描かない。まゆは brows.png に分ける） ---
    rgb = np.zeros((Hd, Wd, 3), np.float32); al = np.zeros((Hd, Wd), np.float32)
    def over(col, a):
        nonlocal rgb, al
        a = np.clip(a, 0, 1); na = a + al * (1 - a); rgb = np.where(na[..., None] > 1e-6, (np.array(col, np.float32) * a[..., None] + rgb * (al * (1 - a))[..., None]) / np.maximum(na, 1e-6)[..., None], rgb); al = na
    # ほお・鼻先の赤みは head_detail（ソフトライト。肌の色に合わせて効く）に移した
    # くちびる（2026-12-18）：「口分厚くない？」で色を薄くしたら、正面で「のっぺり」 → 色は広げずに（ふちのぼかしを小さく）芯を少し濃く、
    #   上くちびるは下向きで光が当たりにくいので濃く、下くちびるの下に影（下くちびるの形を 4mm 下へずらした所）を足して、正面でも立体に見えるように
    #   そのあと「全部上が分厚くない？」→ 上くちびるの色は上のふち 約 2mm にのせず（肌の色のまま）、濃くするのは合わせ目に近い下の半分だけ
    #   さらに「人中が長すぎる」→ けずるのは上のふち 約 1mm に（けずるほど肌の部分＝人中が長く見える）
    # くちびる（2026-12-18、ゆうてぃー「太い楕円の唇＋中央に太く黒い隙間で、全員が口を半開きにしてぼーっとして見える」
    #   「口角へ細くすぼめる、上下がしっかり閉じた細い口裂ライン（真ん中はわずかに M 字）、上唇を下唇よりやや薄く、肌になじむ色に」）：
    #   MPFB のくちびるのマスク（口角まで太い楕円）で色をぬるのをやめ、合わせ目の線からの高さで形を決める。口角へ向けて細く（tt）、上くちびるは下より薄く、
    #   真ん中はわずかに M 字（キューピッドボウ）。合わせ目へ落ちこむ面（上くちびるの裏・下くちびるの上の面。アップ用ではメッシュで閉じて細い線になる）は少し濃く
    ax = np.abs(X); xc = ml['xc']; tt = np.clip(1 - (ax / xc) ** 2, 0, 1); inm = mo.sm(xc + 0.0015, xc - 0.0005, ax)
    bow = 0.0007 * np.exp(-((ax - 0.0042) / 0.0024) ** 2) - 0.0006 * np.exp(-(X / 0.0015) ** 2)
    tu = 0.0046 * tt ** 0.55 + bow * tt; tl = 0.0060 * tt ** 0.55
    upm = mo.sm(tu + 0.0005, tu - 0.0004, YD) * (YD > -0.0002); lom = mo.sm(-tl - 0.0006, -tl + 0.0005, YD) * (YD <= 0.0002)
    wall = mo.sm(0.0008, 0.0016, DEP) * mo.sm(0.0055, 0.004, np.abs(YD)) * (DEP < 0.009)
    lipm = blur(np.clip(np.maximum(np.maximum(upm, lom), wall), 0, 1) * inm, 0.9)
    over((158, 96, 88), 0.30 * lipm * (0.45 + 0.55 * tt ** 0.5))                                 # くちびる：肌より少し濃い、くすんだローズ（口角へうすく）
    over((128, 74, 68), 0.16 * blur(upm * inm, 0.9))                                              # 上くちびるは下向きで少し暗い
    over((166, 100, 92), 0.16 * blur(lom * inm, 0.9) * tt ** 0.4)                                 # 下くちびるにも色を少し（口が細い線だけに見えないように）
    over((112, 64, 58), 0.30 * blur(wall * inm, 0.8))                                             # 合わせ目へ落ちこむ面
    over((84, 48, 44), 0.62 * blur(mo.sm(0.0007, 0.0002, np.abs(YD)) * mo.sm(xc + 0.0012, xc - 0.0006, ax), 0.7))   # 合わせ目の線（細いダークブラウン。口角まで）
    lo_sh = mo.sm(-tl - 0.0045, -tl - 0.0016, YD) * mo.sm(-tl - 0.0002, -tl - 0.0012, YD) * tt
    over((96, 60, 52), 0.28 * blur(lo_sh * inm, 2.0))                                             # 下くちびるの下の影
    over((214, 160, 148), 0.10 * blur(mo.sm(-tl * 0.85, -tl * 0.5, YD) * mo.sm(-tl * 0.1, -tl * 0.35, YD) * tt * inm, 1.6))   # 下くちびるのふくらみの明るいところ
    # まつげの線（2026-12-18、ゆうてぃー「上まぶたのフチがぼやけて、肌の穴から茶色いビー玉がのぞいているよう」「上まぶたのキワに細くシャープな線を」）：
    #   前は目玉に近いまぶたの頂点（LU・LL）に描いていたが、頭の画像は円筒に写すので、まぶたのふちの内側の面は外の面と同じ画素を使い、外の面の値で
    #   上書きされて、線がほとんど残らなかった（目じりの数か所だけ）。→ 正面から見た目のあき（光線で調べた上まぶたのふちの高さ）からの高さで、画素ごとに描く。
    #   ふちから上へ 0.3〜0.8mm を うすく（目頭は細く、目じりへ太く、目じりの先で少し上へはねる。画素が粗くぎざぎざになるので、くっきりした線は kit.js の目玉に描く）。下まぶたはうすい茶の細い線
    lash = np.zeros_like(X); lowl = np.zeros_like(X)
    for s in 'lr':
        e = em[s]; sg = np.sign(e['c'][0]); q = (X - e['c'][0]) * sg                  # 目じりの側が＋
        qx = (e['x'] - e['c'][0]) * sg; o = np.argsort(qx); qx, top, bot = qx[o], e['top'][o], e['bot'][o]
        q0, q1 = qx[0], qx[-1]; f = np.clip((q - q0) / (q1 - q0), 0, 1); near = np.abs(Y - e['c'][1]) < 0.012
        mu = np.interp(q, qx, top) + np.clip(q - q1, 0, None) * 0.35                  # 目じりの先は少し上へ
        th = 0.0003 + 0.0005 * f ** 1.3; d = Y - mu
        inx = mo.sm(q0 - 0.0006, q0 + 0.0012, q) * mo.sm(q1 + 0.0028, q1 + 0.0004, q)
        lash = np.maximum(lash, mo.sm(-0.0016, -0.0008, d) * mo.sm(th + 0.00025, th - 0.00015, d) * inx * near)
        dl = np.interp(q, qx, bot) - Y
        lowl = np.maximum(lowl, mo.sm(-0.0012, -0.0006, dl) * mo.sm(0.0006, 0.0002, dl) * mo.sm(q0, q0 + 0.003, q) * mo.sm(q1 + 0.0006, q1 - 0.0004, q) * (0.5 + 0.5 * f) * near)
    over((110, 72, 62), 0.38 * blur(lowl, 0.7))
    over((22, 14, 12), 0.62 * blur(lash, 0.85))                                                    # まぶたの上はうすく（キワのくっきりした線は目玉の画像に。kit.js）
    out = np.dstack([rgb[:, :, ::-1], al[..., None] * 255]); cv2.imwrite(os.path.join(outdir, 'face_01.png'), np.clip(out, 0, 255).astype(np.uint8))
    # --- brows：まゆのマスク（白＝まゆ。kit.js で髪の色より少し暗い色でぬる） ---
    fr = np.nonzero(sel & (P[:, 2] < -0.10))[0]; tree = cKDTree(P[fr][:, :2]); uvh = head_uv(P, zh)
    from scipy.interpolate import LinearNDInterpolator
    bz = fr[(np.abs(P[fr, 1] - einfo['r']['c'][1] - 0.02) < 0.03) & (np.abs(P[fr, 0]) < 0.085)]; lin = LinearNDInterpolator(P[bz][:, :2], uvh[bz])
    def to_px(x, y):
        q = lin(np.stack([x, y], 1)); bad = np.isnan(q[:, 0])
        if bad.any(): _, i = tree.query(np.stack([x, y], 1)[bad], k=3); q[bad] = uvh[fr][i].mean(1)
        return q[:, 0] / 0.5 * Wd, (q[:, 1] - 0.5) / 0.25 * Hd
    SS = 4; ey = einfo['r']['c'][1]
    dn = lambda a: cv2.resize(a, (Wd, Hd), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    def draw_brow(by, bh, n_hair=420, top=0.74, tilt=0.0):
        """まゆのマスク（0〜1）：by(t)＝中心の高さ、bh(t)＝太さの半分。t は眉頭 0 〜 眉尻 1"""
        base = np.zeros((Hd * SS, Wd * SS), np.uint8); hairs = np.zeros((Hd * SS, Wd * SS), np.uint8); rng = np.random.default_rng(7)
        for side in (-1, 1):
            ux, uy = to_px(side * bx(tt), by(tt) + bh(tt)); lx, ly = to_px(side * bx(tt), by(tt) - bh(tt))
            for i in range(len(tt) - 1):
                quad = np.array([[ux[i], uy[i]], [ux[i + 1], uy[i + 1]], [lx[i + 1], ly[i + 1]], [lx[i], ly[i]]]) * SS
                cv2.fillPoly(base, [np.round(quad).astype(np.int32)], int(255 * fade(tt[i])), cv2.LINE_AA)
            for _ in range(n_hair):
                t = rng.random() ** 0.85; x0 = bx(t); y0 = by(t) + (rng.random() - 0.5) * 1.7 * bh(t)
                slope = (by(min(1, t + 0.02)) - by(max(0, t - 0.02))) / (bx(min(1, t + 0.02)) - bx(max(0, t - 0.02)))      # まゆの線の傾き（毛はそれに沿って寝る）
                ang = np.radians(58 - 46 * min(1, t / 0.2)) if t < 0.2 else np.radians(12 - 34 * (t - 0.2)) + np.arctan(slope) * tilt
                ang += np.radians(rng.normal(0, 6)); ln = 0.0026 + 0.0016 * rng.random()
                px, py = to_px(np.array([x0, x0 + np.cos(ang) * ln]) * side, np.array([y0, y0 + np.sin(ang) * ln]))
                cv2.line(hairs, (int(px[0] * SS), int(py[0] * SS)), (int(px[1] * SS), int(py[1] * SS)), int(255 * fade(t)), 1, cv2.LINE_AA)
        return np.clip(0.50 * blur(dn(base), 1.15) + 0.36 * blur(dn(hairs), 0.65), 0, top)
    # まゆ（2026-12-18、日本人に寄せる）：男性のまゆは山を作らず平らで太め、東アジア人はまゆの位置が高く上まぶたが広い（PMC5587258）。
    #   瞳の中心から まゆの上のふちまで 25mm 前後（男性はこれより低いと眼瞼下垂の目安）、韓国人の瞳〜まゆ 23mm（Yoon & Ahn 2019）。前は上のふちが 19mm と低く、山と下がった眉尻で欧米ふうに見えた → 24mm、山なし
    bx = lambda t: 0.0130 + 0.0400 * t                                                    # 眉頭（0）〜 眉尻（1）。2026-12-18（ゆうてぃー「眉を一本の棒にしない。眉尻を少し短く」）46.5 → 40mm
    # 仕上げ（2026-12-18、ゆうてぃー「眉頭がわずかに上がってハの字（困り眉）に見える。水平〜わずかにキリッと」）：眉尻の下がり 4.0 → 1.6mm（眉尻が眉頭より少し上）。眉頭も pose.py で少し下げた
    by = lambda t: ey + BROW_Y + 0.0020 * np.sin(np.pi * np.minimum(1, t / 0.7) * 0.5) - 0.0016 * np.maximum(0, t - 0.7) / 0.3
    bh = lambda t: 0.0034 * (1 - 0.62 * np.clip(t, 0, 1) ** 1.5) * np.clip(t / 0.07, 0.4, 1) + 0.0003   # 太さの半分（2026-12-18 ゆうてぃー「眉毛も濃い」→ 3.9mm から細く）
    tt = np.linspace(0, 1, 49); fade = lambda t: 0.5 + 0.5 * mo.sm(0.0, 0.28, t)          # 眉頭はうすく（毛がまばら）
    brows = draw_brow(by, bh)                                                             # 地肌がすけて見える濃さ（前は 0.84・0.94 で、ぬりつぶしに見えた）
    cv2.imwrite(os.path.join(outdir, 'brows.png'), (brows * 255).astype(np.uint8))
    # まゆの作り分け（2026-12-18、ゆうてぃー「眉の太さ（細い〜かなり太く濃い）、形（ストレート・アーチ・下がり眉）」）：
    #   brows_thin.png・brows_thick.png の 赤＝ストレート、緑＝アーチ（眉山がはっきり）、青＝下がり眉。kit.js が o.brow で選ぶ（濃さ・上下の位置も）
    SHAPES = [lambda t: ey + BROW_Y + 0.0014 * np.sin(np.pi * np.minimum(1, t / 0.8) * 0.5) - 0.0005 * np.maximum(0, t - 0.8) / 0.2,
              lambda t: ey + BROW_Y + 0.0030 * np.sin(np.pi * np.minimum(1, t / 0.6) * 0.5) - 0.0034 * np.maximum(0, t - 0.6) / 0.4,
              lambda t: ey + BROW_Y + 0.0008 * np.sin(np.pi * np.minimum(1, t / 0.3) * 0.5) - 0.0030 * np.clip(t - 0.25, 0, 1) ** 1.2 / 0.75 ** 1.2]
    # 同じ日の見直し（ゆうてぃー「怒り顔・困り顔になる」）：眉山 4.6 → 3.2mm、下がり眉の眉尻 6.2 → 3.8mm
    # 仕上げ（ゆうてぃー「困り眉に見える」）：ストレートは眉尻が眉頭より 0.9mm 上（少しキリッと）、アーチの眉尻の下がり 5.0 → 3.4mm、下がり眉 3.8 → 3.0mm
    for nm, k, nh, top in (('thin', 0.80, 320, 0.72), ('thick', 1.15, 540, 0.76)):
        bhk = lambda t, k=k: 0.0034 * k * (1 - 0.64 * np.clip(t, 0, 1) ** 1.4) * np.clip(t / 0.07, 0.4, 1) + 0.0003
        cv2.imwrite(os.path.join(outdir, f'brows_{nm}.png'), (np.dstack([draw_brow(f, bhk, nh, top, 0.8) for f in SHAPES[::-1]]) * 255).astype(np.uint8))   # cv2 は BGR
    # --- 生え際（地肌に見える髪）：白＝髪の色。ふちは細かい毛でぼかす ---
    rs = np.random.default_rng(3); noise = cv2.resize(rs.random((Hd // 2, Wd)).astype(np.float32), (Wd, Hd), interpolation=cv2.INTER_LINEAR); noise = cv2.GaussianBlur(noise, (0, 0), 0.6)
    hs = blur(HS, 1.5)
    scalp = np.clip((hs - 0.5) * 3.2 + 0.5 + (noise - 0.5) * 0.9, 0, 1) ** 0.8
    cv2.imwrite(os.path.join(outdir, 'scalp_full.png'), (scalp * 255).astype(np.uint8))
    # 刈り上げ：生え際は地肌が見え、刈り上げの線（fade_y）の上では完全に濃く（穴が透けて見えないように）
    fd = np.clip(blur(FF, 1.8) ** 1.3 * 1.16 - 0.03 + (noise - 0.5) * 0.28 * (1 - FF ** 3), 0, 1)
    cv2.imwrite(os.path.join(outdir, 'scalp_fade.png'), (scalp * fd * 255).astype(np.uint8))
    cv2.imwrite(os.path.join(outdir, 'scalp_buzz.png'), (np.clip(scalp * (0.62 + 0.3 * noise), 0, 1) * 255).astype(np.uint8))
    # センターパート：正面〜頭頂の中心線に細く自然な分け目の地肌を描く（白く目立ちすぎないよう毛根の陰を残す）
    pm = np.clip(blur(PART, 0.55) * (0.68 + 0.20 * (noise - 0.5)), 0, 0.68)
    cv2.imwrite(os.path.join(outdir, 'scalp_part.png'), (np.clip(scalp * (1 - pm), 0, 1) * 255).astype(np.uint8))
    # 生え際の形（2026-12-18、ゆうてぃー「全員おでこが広いオールバック」「生え際を少し下げて、自然な M字・直線・丸みに」）：
    #   hairline.png の 赤＝M字（真ん中だけ 6mm 下がる）、緑＝直線（ひたいを 7mm 下げて水平に）、青＝丸み（真ん中を 9mm 下げ、こめかみへ丸く）。
    #   kit.js が地肌に見える髪として髪の色でぬる（o.hairline）。3D の髪の殻は変えない。頭の区画の画素は、横＝頭のまわりの角度、縦＝高さそのもの
    u = (np.arange(Wd) + 0.5) / Wd * 0.5; v = 0.5 + (np.arange(Hd) + 0.5) / Hd * 0.25
    AZ, Y = np.meshgrid(np.abs((u - G) / (0.5 - 2 * G) - 0.5) * 2 * np.pi, HEAD_Y[1] - (v - 0.5 - G) / (0.25 - 2 * G) * (HEAD_Y[1] - HEAD_Y[0]))
    hl = np.interp(AZ, HAIRLINE[:, 0], HAIRLINE[:, 1]); front = AZ < 1.15
    lines = [hl - 0.006 * np.exp(-(AZ / 0.22) ** 2),
             np.where(AZ < 0.9, np.minimum(hl, HAIRLINE[0, 1] - 0.007), hl),
             hl - 0.009 * np.cos(np.clip(AZ / 0.95, 0, 1) * np.pi / 2) ** 1.5]
    # バグ直し（2026-12-18、ゆうてぃー「生え際に黒い横帯」）：前は下げた線までを髪の色で一様にぬり、下のふちも 0.6mm ほどでくっきり切れていたので、
    #   3D の髪のふちの下に「濃い帯」が出ていた → もとの生え際（3D の髪のふち）で濃く、下げた線へ向かってまばらに（縦の細い毛の筋）、下のふちは 1.5mm ほどでぼかす
    streak = cv2.resize(np.random.default_rng(5).random((Hd // 24, Wd)).astype(np.float32), (Wd, Hd), interpolation=cv2.INTER_LINEAR)   # 縦に長い毛の筋
    def hair_band(line):
        dd = np.clip((Y - line) / np.maximum(hl - line, 0.002), 0, 1)                   # 0＝下げた線、1＝もとの生え際
        a = np.clip(0.10 + 1.0 * dd ** 0.75 + (streak - 0.5) * 1.2 * (1 - dd) + (noise - 0.5) * 0.45, 0, 1)
        a = a * blur((Y > line - 0.0006).astype(np.float32), 3.5)                       # 下のふちはやわらかく
        return a * front * (Y < hl + 0.012)
    cv2.imwrite(os.path.join(outdir, 'hairline.png'), (np.dstack([hair_band(l) for l in lines[::-1]]) * 255).astype(np.uint8))      # cv2 は BGR
    return dict(ao=ao_w)

# ---- 髪型 ----
# 長さ（m）は頭の上の場所で決める。q：top（てっぺんほど 1）、front・fband（前髪のあたり）、side・back、s（生え際からの高さ）、taper、strip、x・y・z・az
# lift＝地肌から浮かせる厚み、up＝上へ立ち上げる量（アップバング）、slide＝頭に沿って流れ落ちる長さ、sw＝左右へ流す向き、part＝真ん中で分ける、edge＝刈り上げ
# fd＝生え際からたれる毛が外へ開く量（下向き 1 に対して。既定 0.44）。curtain＝センターパートの毛が横へ開く量の倍率
# 2026-12-18 の見直し（ゆうてぃー「パッツン前髪が浮いてヘルメット」「センター分けが横に張り出す」「サッカー選手らしい自然な定番ヘアに」）：
#   前髪おろし・センターパートは、たれる毛をひたい・顔の横に沿わせ（fd 0.10・0.12）、ふくらみを減らし、毛先の長さを不ぞろいに。センターパートの横への開きは 3 割に。
#   ツーブロックは上の髪のかぶさりを短く、マッシュは耳にかからない短いマッシュに
FADE = np.array([[0, 1.700], [0.7, 1.744], [1.2, 1.753], [1.7, 1.752], [2.4, 1.737], [np.pi, 1.724]])        # 刈り上げの線：正面からの角度 → 高さ
def fade_y(P, zh):
    az = np.abs(np.arctan2(-P[:, 0], -(P[:, 2] - zh)))
    return np.maximum(np.interp(az, FADE[:, 0], FADE[:, 1]), hairline_y(P, zh))
# 毛束（房）の波（2026-12-18、ゆうてぃー「ヘルメット／パッツンから、動きのある 3D ヘアに」「頭頂部に少し高さ・ボリューム」「数本の大きな毛束（房）のシルエット」）：
#   tuft＝頭の中心から見た向きで決まる、約 8cm ごとのふくらみ（0〜1）。clump＝前髪の毛先の房（左右に約 3cm ごと。0〜1。毛先をとがった束にする）
def tuft(q):
    d = np.stack([q.x, q.y - 1.70, q.z - q.zh], 1); d /= np.linalg.norm(d, axis=1, keepdims=True)
    return (0.5 + 0.5 * np.sin(7.3 * d[:, 0] + 2.1 * np.sin(5.1 * d[:, 2]))) * (0.5 + 0.5 * np.sin(6.9 * d[:, 2] + 1.7 * np.sin(4.3 * d[:, 0]) + 0.7))
def clump(q, period=0.028, ph=0.0):
    return (0.5 + 0.5 * np.cos(2 * np.pi * q.x / period + ph + 1.3 * np.sin(q.x * 41))) ** 1.3
STYLES = {
    # ① 爽やかショート・斜め前髪：てっぺんに房のふくらみ、前髪は +x のほうへ流して斜めにたらし（流れる先ほど長い）、毛先は大きな房に、生え際の前を少し立ち上げる
    'short':    dict(strands='straight', lift=lambda q: (0.0060 + 0.0120 * q.top * (0.7 + 1.1 * tuft(q)) + 0.003 * q.fband) * q.taper,
                     slide=lambda q: (0.016 + 0.040 * mo.sm(-0.035, 0.04, q.x)) * (0.5 + 0.8 * clump(q, 0.027, 0.4)) * mo.sm(1.0, 0.45, q.az),
                     up=lambda q: 0.006 * mo.sm(1.0, 0.4, q.az) * mo.sm(0.0, 0.015, q.s) * mo.sm(0.08, 0.02, q.s),
                     sw=lambda q: 0.016 * q.fband, fd=0.12, wispy=True, bump=0.12),
    # ② アップバング・ツンツン：前髪を上へ立ち上げ、立ち上がりを房ごとにとがらせる。てっぺんにも房
    'volume':   dict(strands='straight',
                     lift=lambda q: (0.0050 + 0.014 * q.top * (1 - 0.35 * q.side) * (0.65 + 1.2 * tuft(q)) + 0.008 * mo.sm(1.10, 0.35, q.az) * mo.sm(0.09, 0.01, q.s)) * (0.4 + 0.6 * q.taper),
                     up=lambda q: (0.024 * mo.sm(1.12, 0.36, q.az) * mo.sm(0.0, 0.020, q.s) * mo.sm(0.11, 0.025, q.s) + 0.008 * mo.sm(1.05, 0.35, q.az) * mo.sm(0.02, 0.0, q.s)) * (0.45 + 1.0 * clump(q, 0.032, 1.1)),
                     sw=lambda q: 0.005 * q.fband, bump=0.18),
    'fade':     dict(strands='straight', lift=lambda q: 0.0048 + (0.015 * q.top + 0.008 * q.front) * q.rise, edge=True, bump=0.09),
    'twoblock': dict(strands='straight', lift=lambda q: 0.0080 + 0.0085 * q.top * (0.7 + 1.1 * tuft(q)),
                     slide=lambda q: (0.014 + 0.016 * q.front + 0.004 * (1 - q.top)) * (0.6 + 0.7 * clump(q, 0.030, 2.0)) * (1 - 0.4 * np.clip(q.side + q.back, 0, 1)),
                     sw=lambda q: 0.008 * q.fband, edge=True, fd=0.12, bump=0.09, root=0.25),   # 仕上げ（ゆうてぃー「twoblock のサイドの段差も自然に」）：横と後ろのかぶさりを 4 割短く、頭に沿わせ（fd 0.22 → 0.12）、根元を地肌に
    'mash':     dict(strands='straight', lift=lambda q: 0.0095 + 0.0065 * q.top, slide=lambda q: (0.017 + 0.030 * q.fband * (0.55 + 0.45 * q.top)) * (1 - 0.35 * q.back), fd=0.22, bump=0.08),
    'curly':    dict(strands='curly', lift=lambda q: (0.017 + 0.015 * q.top + 0.006 * q.front) * (0.65 + 0.35 * q.taper),
                     slide=lambda q: 0.021 * q.fband + 0.012 * (1 - q.fband), bump=0.42),
    # ③ ソフトモヒカン：まんなかの帯を高く、房ごとにとがらせる
    'mohawk':   dict(strands='straight', lift=lambda q: (0.0050 + 0.006 * q.top + 0.024 * q.strip * (0.7 + 0.7 * tuft(q))) * q.taper, bump=0.10),
    'fringe':   dict(strands='straight',
                     lift=lambda q: 0.0085 + 0.0075 * q.top + 0.0012 * q.fband,
                     slide=lambda q: (0.084 + 0.010 * np.sin(q.x * 135 + 0.5) + 0.007 * np.cos(q.x * 311 - 0.7) + 0.005 * np.sin(q.x * 523 + 1.9)) * mo.sm(1.05, 0.46, q.az) + 0.026 * q.side + 0.022 * q.back + 0.020 * (1 - mo.sm(1.05, 0.46, q.az) - q.side - q.back).clip(0, 1),
                     sw=lambda q: (0.010 + 0.007 * np.tanh(q.x / 0.035)) * q.fband, wispy=True, fd=0.10, bump=0.09, root=1.0),
    'center':   dict(strands='straight', part=True,
                     lift=lambda q: (0.0080 + 0.0090 * q.top + 0.003 * q.fband) * (1 - 0.58 * np.exp(-(q.x / 0.013) ** 2) * mo.sm(q.zh + 0.008, q.zh - 0.04, q.z)),
                     slide=lambda q: ((0.010 + 0.080 * mo.sm(0.004, 0.026, np.abs(q.x))) * mo.sm(1.22, 0.60, q.az) + 0.020 * q.side + 0.020 * q.back) * (0.72 + 0.45 * clump(q, 0.026, 0.0)),
                     curtain=0.3, wispy=True, fd=0.12, bump=0.09, root=1.0),
}
class Q: pass

def hair(M, style, layers, target, M0=None):
    """髪：地肌に沿った殻を重ねる。内側は不透明で少し暗め、外側ほど毛束がまばら（毛流れの画像の透明で切り抜く）。
    layers：[(長さの割合, タイルの番号)]。UV：横＝頭のまわり、縦＝髪の束のふち（下）からてっぺん（上）"""
    from scipy.spatial import cKDTree
    P_body, T_body, lab, zh = M['P'], M['T'], M['lab'], M['zh']; st = STYLES[style]
    Th = T_body[lab == HEAD]; used = np.unique(Th); rm = -np.ones(len(P_body), int); rm[used] = np.arange(len(used)); P = P_body[used]; Th = rm[Th]
    # 頭・顔・耳の当たり判定用メッシュ（どの顔のパターンでも前髪や耳まわりの髪が肌にめりこまず、後ろの地肌も飛び出さないように）
    srcM = M0 if M0 is not None else M
    hm = srcM['P'][:, 1] > 1.56; Ph_ref = srcM['P'][hm]; Nh_ref = mo.vnormals(srcM['P'], srcM['T'])[hm]
    if 'dF' in srcM and srcM['dF'].shape[1] > 0:
        dFs = srcM['dF'][hm].reshape(len(Ph_ref), -1, 3)
        out_proj = np.maximum(0, (dFs * Nh_ref[:, None, :]).sum(2)).max(1)
    else:
        out_proj = np.zeros(len(Ph_ref))
    htree = cKDTree(Ph_ref)
    hb_idx = np.unique(T_body[np.isin(lab, (HEAD, EAR))]); Pb_head = P_body[hb_idx]; Nb_head = mo.vnormals(P_body, T_body)[hb_idx]; btree = cKDTree(Pb_head)

    edge = (lambda X: X[:, 1] - fade_y(X, zh)) if st.get('edge') else (lambda X: hair_field(X, zh))
    P, Th, f, _, _ = mo.slice_mesh(P, Th, edge(P), {}, np.zeros(len(Th), int), refine=edge)
    Th = Th[f[Th].mean(1) > 0]; used = np.unique(Th); rm = -np.ones(len(P), int); rm[used] = np.arange(len(used)); P = P[used]; Th = rm[Th]
    if target < len(Th): P, Th, _ = mo.decimate(P, Th, target)
    # 弦のたるみは x=0 で切る前に測る
    e2 = np.zeros(len(P))
    for k in range(3):
        kn = (k + 1) % 3; d2 = ((P[Th[:, k]] - P[Th[:, kn]]) ** 2).sum(1); np.maximum.at(e2, Th[:, k], d2); np.maximum.at(e2, Th[:, kn], d2)
    cen = P[Th].mean(1)
    cut_mask = np.ones(len(Th), bool) if st.get('part') else (cen[:, 2] > zh + 0.02)
    P, Th, _, at_s, _ = mo.slice_mesh(P, Th, P[:, 0], dict(e2=e2), np.zeros(len(Th), int), cut_mask)
    e2 = at_s['e2']
    A = mo.adjacency(len(P), Th); N = mo.smooth(mo.vnormals(P, Th), A, 3); N /= np.linalg.norm(N, axis=1, keepdims=True)
    az = np.abs(np.arctan2(-P[:, 0], -(P[:, 2] - zh)))
    q = Q(); q.x, q.y, q.z, q.az, q.zh = P[:, 0], P[:, 1], P[:, 2], az, zh; q.s = np.maximum(edge(P), 0)
    q.top = np.clip((P[:, 1] - 1.735) / 0.05, 0, 1) ** 1.2; q.front = np.clip((-(P[:, 2] - zh) - 0.02) / 0.06, 0, 1) * q.top
    q.fband = mo.sm(0.95, 0.40, az); q.side = mo.sm(0.70, 1.15, az) * mo.sm(2.15, 1.65, az); q.back = mo.sm(1.85, 2.45, az)
    q.taper = 0.25 + 0.75 * np.clip(q.s / 0.035, 0, 1); q.rise = np.clip(q.s / 0.03, 0, 1)
    q.strip = np.exp(-(P[:, 0] / 0.026) ** 2) * mo.sm(1.69, 1.765, P[:, 1])
    nz = (np.sin(P[:, 0] * 71 + 1.3) * np.sin(P[:, 1] * 83 + 0.7) + np.sin(P[:, 2] * 67 + 2.1) * np.sin(P[:, 0] * 113 + 4.0)) * 0.5
    lift = mo.smooth(st['lift'](q) * (1 + st.get('bump', 0) * nz), A, 1)
    # 生え際の根元（2026-12-18、ゆうてぃー「おでこと髪の境目に黒いライン（メッシュの浮き・段差の影）」「twoblock のサイドの段差も」）：
    #   ふち（刈り上げの線も）から 14mm までは浮きを 35% → 100% に（地肌に沿わせる。弦のたるみ sag ぶんは残すので地肌はのぞかない）。
    #   前髪をひたいへたらす髪型（fringe・center：root 1.0）はふちが髪に隠れるので変えない（浮きを減らすと、たれた毛束が折れ返って裏が見えた）
    r0 = st.get('root', 0.35); root = mo.sm(0.0, 0.014, q.s); glue = (1 - root) * (1 - r0) / 0.65
    lift = lift * (1 - (1 - r0) * (1 - root))
    sag = np.maximum(e2, mo.smooth(e2, A, 1)) / (5.2 * 0.085) + 0.0022
    has_slide = 'slide' in st
    slide = mo.smooth(st['slide'](q), A, 2) if has_slide else np.zeros(len(P))
    up_v = mo.smooth(st['up'](q), A, 1) if 'up' in st else np.zeros(len(P))
    sw_v = mo.smooth(st['sw'](q), A, 2) if 'sw' in st else np.zeros(len(P))

    Nh = N * [1, 0, 1]; mag = np.sqrt(np.linalg.norm(Nh, axis=1)); down = np.array([0, -1.0, 0])
    Ft = down - N * (N @ down)[:, None]; Ft /= np.maximum(np.linalg.norm(Ft, axis=1, keepdims=True), 1e-6); Ft = mo.smooth(Ft, A, 2)
    Fd = mo.smooth(down + st.get('fd', 0.44) * Nh, A, 2)
    reach = q.s / np.maximum(-Ft[:, 1], 0.25)
    ye = (fade_y(P, zh) if st.get('edge') else hairline_y(P, zh))
    v_cap = np.clip((P[:, 1] - ye) / (1.815 - ye), 0, 1)

    is_part = bool(st.get('part'))
    part_front = mo.sm(zh + 0.008, zh - 0.042, P[:, 2]) if is_part else np.zeros(len(P))
    tcen = P[Th].mean(1)
    out = dict(P=[], T=[], UV=[], C=[], nk=[]); f = head_f(P, zh)
    nlay = len(layers)
    for li, (frac, tile) in enumerate(layers):
        lfrac = (0.62 + 0.38 * (frac - layers[0][0]) / max(1e-4, 1 - layers[0][0])) if style == 'curly' else frac
        # 前髪おろし・センターパートは、内側の不透明殻（li=0）を生え際より少し下（ひたいの半ば）で止め、まゆにかかる毛先は外側の殻で軽く透かす
        sfrac = 0.50 if (st.get('wispy') and li == 0) else (0.66 + 0.34 * (li / max(1, nlay - 1)) if st.get('wispy') else frac)
        path = slide * sfrac * mag; on = np.minimum(path, reach); hang = path - on
        up_off = np.zeros_like(P); up_off[:, 1] = up_v * (0.22 if li == 0 else (frac ** 1.15))
        sw_off = np.zeros_like(P); sw_off[:, 0] = sw_v * sfrac * (0.35 + 0.65 * np.clip(hang / 0.035, 0, 1))
        X0 = P + N * np.maximum(lift * lfrac, sag * (1 + 0.22 * li))[:, None] + Ft * on[:, None] + Fd * hang[:, None] + up_off + sw_off

        # 肌・眉骨・耳へのめりこみ防止
        _, hi_i = htree.query(X0)
        clr = 0.0022 + 0.0008 * li + out_proj[hi_i] + np.where(hang > 0.002, 0.0018 + 0.0007 * li, 0.0)
        pen = clr - ((X0 - Ph_ref[hi_i]) * Nh_ref[hi_i]).sum(1)
        need = pen > 0
        if need.any(): X0[need] += Nh_ref[hi_i[need]] * pen[need, None]
        _, bi_i = btree.query(X0)
        pen_b = (0.0020 + 0.0007 * li) - ((X0 - Pb_head[bi_i]) * Nb_head[bi_i]).sum(1)
        need_b = pen_b > 0
        if need_b.any(): X0[need_b] += Nb_head[bi_i[need_b]] * pen_b[need_b, None]

        # UV 縦位置：生え際より上は 0.32〜1.0（穴があかない領域）、生え際からたれた前髪が 0.32 → 0.0（先細りの毛先）を使う
        if has_slide and style != 'curly':
            h_norm = np.clip(hang / np.maximum(0.018, hang.max()), 0, 1)
            vloc = np.where(hang > 0.001, 0.34 * (1 - h_norm), 0.34 + 0.66 * v_cap)
        else:
            vloc = 0.14 + 0.86 * v_cap

        tx, ty = tile % 2, tile // 2; idx = {}
        for ti, t in enumerate(Th):
            fc = head_f(tcen[ti][None], zh)[0]; tsgn = -1.0 if tcen[ti, 0] < 0 else 1.0; row = []
            for v in t:
                Xv = X0[v].copy()
                if is_part and part_front[v] > 0.01:
                    # センターパート：頭頂の分け目はごく細く（約1.5mm）開けるだけにして輪郭の切れ目を防ぎ、生え際から下（hang>0）で外へ大きくカーブさせる
                    root_slit = 0.00075 * part_front[v]
                    curtain = st.get('curtain', 1.0) * (0.022 * np.exp(-(abs(P[v, 0]) / 0.038) ** 2) + 0.010) * (np.clip(hang[v] / 0.055, 0, 1.2) ** 1.1) * part_front[v]
                    Xv[0] += tsgn * (root_slit + curtain)
                    Xv[2] -= 0.0035 * part_front[v] * np.clip(hang[v] / 0.04, 0, 1)
                    _, jh = htree.query(Xv)
                    p2 = (0.0030 + 0.0008 * li + out_proj[jh]) - float((Xv - Ph_ref[jh]) @ Nh_ref[jh])
                    if p2 > 0: Xv += Nh_ref[jh] * p2
                fv = f[v]
                if np.hypot(P[v, 0], P[v, 2] - zh) < 0.004: fv = fc
                fv += round(fc - fv); fv = min(max(fv, 0), 1)
                pside = int(tsgn > 0) if (is_part and abs(P[v, 0]) < 1e-4 and part_front[v] > 0.05) else 0
                key = (int(v), round(fv * 4096), pside)
                if key not in idx:
                    idx[key] = len(out['P']); out['P'].append(Xv); out['nk'].append((li, int(v), pside))
                    out['UV'].append([0.5 + (tx + 0.03 + 0.94 * fv) * 0.125, 0.5 + (ty + 0.03 + 0.94 * (1 - vloc[v])) * 0.125])
                    cv = 0.50 + 0.50 * (li / max(1, nlay - 1)) * (0.82 + 0.18 * q.top[v])
                    out['C'].append(cv + max(0.0, 0.80 - cv) * glue[v])     # ふちの内側の殻は暗くしない（地肌に塗った髪の色と同じ明るさに。黒い線に見えた）
                row.append(idx[key])
            out['T'].append(row)
    Pn = np.array(out['P']); Tn = np.array(out['T']); W = np.zeros((len(Pn), len(BONES)), np.float32); W[:, bi['head']] = 1
    from assemble import group_normals
    return dict(P=Pn, T=Tn, UV=np.array(out['UV']), W=W, C=np.array(out['C']), N=group_normals(Pn, Tn, out['nk']))

# ---- 毛流れの画像 ----
TILE, PERIOD, MARGIN = 512, 482, 15        # タイルの中身は横 482px で一周（UV は 3% のふちを空けて 94% を使うので、後頭部の合わせ目でつながる）
def strands_texture(path, kind='straight', seed=5):
    """髪の毛流れ（1024×1024、グレー＋なめらかな透明度）。
    2×2 のタイル：0＝内側の不透明コア、1〜3＝毛先へ向かって細く先細りになる毛束。
    透明度を滑らかな階調にして、alphaToCoverage とミップマップでぎざぎざとまだらを防ぐ"""
    import cv2
    rng = np.random.default_rng(seed); S, Wp = TILE, PERIOD; out = np.zeros((2 * S, 2 * S, 2), np.uint8)
    def n1(scale):      # 横に周期のあるノイズ（周期 Wp）
        k = max(2, int(Wp / scale)); a = rng.random(k); x = np.arange(Wp) / Wp * k; i = x.astype(int); fr = x - i; fr = fr * fr * (3 - 2 * fr)
        return a[i % k] * (1 - fr) + a[(i + 1) % k] * fr
    yy = np.clip((np.arange(S)[:, None] / S - 0.03) / 0.94, 0, 1).astype(np.float32)   # 0＝てっぺん 〜 1＝毛先
    for tile in range(4):
        if kind == 'straight':
            wob = np.round(2.4 * np.sin(yy * 2.5 + rng.random() * 6) + 1.2 * np.sin(yy * 6 + rng.random() * 6)).astype(int)
            cols = (np.arange(Wp)[None, :] + wob) % Wp
            fine = n1(1.3)[cols]; mid = n1(3.8)[cols]; big = n1(16)[cols]
            lum = 0.79 + 0.28 * (fine - 0.5) + 0.22 * (mid - 0.5) + 0.12 * (big - 0.5) + 0.06 * (0.5 - yy)
            if tile == 0:
                tip = 0.88 + 0.11 * (0.55 * n1(3.2)[cols] + 0.45 * n1(9.0)[cols])     # 内側の殻の毛先も不ぞろいに（そろうとパッツンの線に見えた）
                alpha = mo.sm(tip + 0.02, tip - 0.035, yy)
            else:
                # 毛束のコントラストを広げて、毛先（yy→0.98）まで芯のある細い毛束が残ってまゆにかかるようにする
                base_thr = (0.0, 0.24, 0.36, 0.48)[tile]
                taper_thr = base_thr + (0.14 + 0.04 * tile) * mo.sm(0.60, 0.99, yy)
                raw_c = (0.40 * n1(1.9)[cols] + 0.36 * n1(4.8)[cols] + 0.24 * n1(12.0)[cols]).astype(np.float32)
                clump = np.clip((raw_c - 0.5) * 1.95 + 0.5, 0, 1)
                tip = 0.995 - (0.05 + 0.05 * tile) * (0.40 * n1(4.5)[cols] + 0.35 * n1(11.5)[cols] + 0.25 * n1(2.2)[cols])   # 毛先の長さを毛束ごとに不ぞろいに（2026-12-18）
                a_clump = mo.sm(taper_thr - 0.11, taper_thr + 0.11, clump)
                a_tip = mo.sm(tip + 0.012, tip - 0.028, yy)
                alpha = a_clump * a_tip
            alpha = cv2.GaussianBlur(alpha.astype(np.float32), (0, 0), 0.6)
        else:
            # パーマ：立体感のあるカールの陰影と房を重ね、すき間とぎざぎざをなくしつつ巻き毛の質感をはっきり出す
            SS = 2; lum_i = np.full((S * SS, Wp * SS), 0.46, np.float32); al = np.zeros((S * SS, Wp * SS), np.float32)
            n_tuft = (980, 600, 430, 300)[tile]
            for _ in range(n_tuft):
                cx, cy = rng.random() * Wp, rng.random() * S; r = 4.2 + 5.2 * rng.random(); a0 = rng.random() * 360
                b_tuft = 0.46 + 0.24 * rng.random(); b_hi = 0.84 + 0.22 * rng.random()
                sw = 175 + 145 * rng.random(); th = 2.4 + 1.6 * rng.random()
                ry = r * (2.2 + 0.9 * rng.random())
                for dx in (-Wp, 0, Wp):
                    c = (int((cx + dx) * SS), int(cy * SS)); ax = (int(r * SS), int(ry * SS))
                    cv2.ellipse(al, c, (max(1, int(ax[0] * 0.80)), max(1, int(ax[1] * 0.80))), a0, 0, 360, 0.58 if tile > 0 else 1.0, -1, cv2.LINE_AA)
                    cv2.ellipse(lum_i, c, (max(1, int(ax[0] * 0.80)), max(1, int(ax[1] * 0.80))), a0, 0, 360, float(b_tuft), -1, cv2.LINE_AA)
                    cv2.ellipse(al, c, ax, a0, 0, sw, 1.0, int(th * SS), cv2.LINE_AA)
                    cv2.ellipse(lum_i, c, ax, a0, 0, sw, float(b_hi), max(1, int(th * SS * 0.55)), cv2.LINE_AA)
            lum = 0.42 + 0.58 * cv2.resize(lum_i, (Wp, S), interpolation=cv2.INTER_AREA)
            alpha = cv2.resize(al, (Wp, S), interpolation=cv2.INTER_AREA)
            if tile == 0:
                tip = 0.95 + 0.03 * np.sin(np.arange(Wp)[None, :] / Wp * 2 * np.pi * 9)
                alpha = np.maximum(alpha, mo.sm(tip + 0.02, tip - 0.03, yy))
            else:
                alpha = np.clip(alpha * (1.02 - 0.11 * tile), 0, 1) * mo.sm(0.99, 0.91, yy)
            alpha = cv2.GaussianBlur(alpha.astype(np.float32), (0, 0), 0.7)
        full = lambda a: np.broadcast_to(a, (S, Wp))[:, (np.arange(S) - MARGIN) % Wp]
        tx, ty = tile % 2, tile // 2
        out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 0] = (np.clip(full(lum) * 255, 0, 255).astype(np.uint8) // 8) * 8 + 4
        al8 = np.clip(np.round(full(alpha) * 15) * 17, 0, 255).astype(np.uint8)
        out[ty * S:(ty + 1) * S, tx * S:(tx + 1) * S, 1] = al8
    from PIL import Image
    Image.fromarray(out, 'LA').save(path, optimize=True)
