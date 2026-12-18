# MPFB2 の素体から、ゲームの選手モデル（player.glb／player_hi.glb）を作る。
# 手順：係数を当てる → 気をつけの姿勢 → 足首から下を外す → 軽くする → 部位に切り分ける → 服の厚み → UV → 目・髪 → 陰 → GLB
# 使い方：sh scripts/model_mpfb/fetch_mpfb.sh && python3 scripts/model_mpfb/build.py
import os, sys, json
import numpy as np
import pose, meshops as mo
from pose import BONES, PARENT

HEAD_TOP = 1.803          # 頭のてっぺん（髪を除く）
ANKLE_Y = 0.08            # 足首の関節の高さ（スパイクの靴底ぶんを含む）
LEG_CUT = 0.07            # ここから下の足は外す（スパイクに置きかえる）
bi = {b: i for i, b in enumerate(BONES)}

def prepare():
    """姿勢を作り、身長を合わせ、足を外す。戻り値：dict（P, T, W, J, B, 体の頂点番号 → もとの番号 src）"""
    B, P, W, J, tw = pose.build()
    T, TT = B.tris('body'); used = np.unique(T)
    y0 = P[used, 1].min(); top = P[used, 1].max()
    s = (HEAD_TOP - ANKLE_Y) / (top - J['footL'][1])                       # 足首〜頭のてっぺんを合わせる
    off = np.array([0, ANKLE_Y - J['footL'][1] * s, 0])
    P = P * s + off; J = {k: v * s + off for k, v in J.items()}
    remap = -np.ones(len(P), int); remap[used] = np.arange(len(used))
    M = dict(P=P[used], T=remap[T], W=W[used], src=used, J=J, B=B, scale=s, off=off, Pall=P)
    # 顔のパターン：素体の顔からの差（頭は回していないので、大きさを合わせるだけ）。頂点ごとに 3×K 個の数
    import mpfb; from faces import FACES
    M['faces'] = list(FACES); M['dFall'] = np.concatenate([mpfb.target_delta(len(P), t) * s for t in FACES.values()], 1); M['dF'] = M['dFall'][used]
    # MPFB の UV（素材のマスク画像を頂点へ写すため）：頂点ごとに1つ（どれでもよい）
    uv = np.zeros((len(P), 2)); uv[T.ravel()] = B.VT[TT.ravel()]; M['mpfbUV'] = uv[used]
    return M

def cut_feet(M):
    P, T, W = M['P'], M['T'], M['W']
    lab = np.zeros(len(T), int)
    N0 = mo.vnormals(P, T)                     # もとの細かさの法線。軽くしたあとも肌はこの法線で光を当てる（角ばって見えない）
    P2, T2, f, at, lab = mo.slice_mesh(P, T, P[:, 1] - LEG_CUT, dict(W=W, uv=M['mpfbUV'], N0=N0, dF=M['dF']), lab)
    keep = f[T2].mean(1) > 0
    T2 = T2[keep]; used = np.unique(T2); remap = -np.ones(len(P2), int); remap[used] = np.arange(len(used))
    W2 = at['W'][used]; W2 /= W2.sum(1, keepdims=True)
    M.update(P=P2[used], T=remap[T2], W=W2, mpfbUV=at['uv'][used], N0=at['N0'][used], dF=at['dF'][used]); M.pop('src')
    return M

def mask_image(name):
    from PIL import Image
    return np.asarray(Image.open(os.path.join(os.path.dirname(pose.__file__), '..', '..', '.cache_dummy') if False else os.path.join(__import__('mpfb').DATA, 'textures', name)).convert('L'), np.float32) / 255

def sample_mask(img, uv):
    h, w = img.shape; x = np.clip((uv[:, 0] * w).astype(int), 0, w - 1); y = np.clip(((1 - uv[:, 1]) * h).astype(int), 0, h - 1)
    return img[y, x]

SKIN, HEAD, EAR, SHIRT, SLEEVE, CUFF, UPPER, FORE, HAND, SHORTS, SHORTS_TRIM, SOCKS, SOCK_TRIM = range(13)
LABELS = ['skin', 'head', 'ear', 'shirt', 'sleeve', 'cuff', 'upperArm', 'forearm', 'hand', 'shorts', 'shortsTrim', 'socks', 'sockTrim', 'shirt']
ARM_, NH_, COLLAR = 20, 21, 13
COLLAR_W = 0.02       # えりの帯の幅

def landmarks(M):
    P, J = M['P'], M['J']
    mid = P[(np.abs(P[:, 0]) < 0.012) & (P[:, 1] > 0.6) & (P[:, 1] < 1.0)]
    L = dict(crotch=float(mid[:, 1].min()))
    L['hem'] = J['legL'][1] - 0.085                 # シャツのすそ
    L['shorts'] = max(L['crotch'] - 0.13, J['shinL'][1] + 0.13)   # パンツのすそ（太ももの中ほど）
    L['sock'] = J['shinL'][1] - 0.075               # ソックスの上端（ひざのすぐ下）
    L['sleeve'] = J['foreL'][1] + 0.06              # そで口（ひじの少し上）
    L['wrist'] = J['handL'][1] + 0.012
    L['collar'] = (J['neck'][1] - 0.012, J['neck'][2], np.tan(np.radians(24)))      # えりの面：y = y0 + k (z − z0)。前（−Z）が低い
    L['headcut'] = (J['head'][1] - 0.062, J['head'][2], np.tan(np.radians(20)))    # 頭の区画の下の面（あごの下〜うなじ）
    return L

def face_variants(M, L, nsm=0):
    """顔のパターンの差を、顔の皮膚だけに限る：生え際より上（髪の下の頭の形）と、えりの近くでは 0 にする。法線もパターンごとに作る"""
    import head
    P, T = M['P'], M['T']; y0, z0, k = L['collar']
    m = (1 - mo.sm(-0.008, 0.008, head.hair_field(P, float(M['J']['head'][2])))) * mo.sm(0.012, 0.045, P[:, 1] - (y0 + k * (P[:, 2] - z0)))
    # 係数によっては頭ごと上下・前後に動く（人種の係数は体つきも変える）。髪の下の頭（動かさないところ）の平均の動きを引いて、顔の形の差だけにする
    sc = head.hair_field(P, float(M['J']['head'][2])) > 0.015; K = M['dF'].shape[1] // 3; t = M['dF'][sc].mean(0)
    M['dF'] = M['dF'] - t; M['dFall'] = M['dFall'] - t
    dF = M['dF'] * m[:, None]
    # くちびるの合わせ目は、法線を前へ向ける：上くちびるの下面が真下を向いていて、上からの光では黒い すき間（口が開いている）に見えるため
    A = mo.adjacency(len(P), T); lw = np.clip(mo.smooth(sample_mask(mask_image('mpfb_lips.jpg'), M['mpfbUV']).astype(np.float64), A, 2) * 1.3, 0, 1)[:, None] * 0.9
    def soft(N):                # 上下の向きを弱め、前（−Z）へ向ける
        Nt = N * [1, 0.3, 1] + [0, 0, -0.9]; Nt /= np.maximum(np.linalg.norm(Nt, axis=1, keepdims=True), 1e-9); N = N * (1 - lw) + Nt * lw; return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    # 顔の法線をならす（nsm 回。2026-12-18、ゆうてぃー「向かって右の頬・口角〜小鼻の横に、全員共通のへこみ・引きつれ」）：
    #   素体とモーフの形の小さなでこぼこが、法線の向きのばらつきになり、影のふち（選手作成の画面では向かって右。光が左前から来るため）で
    #   やわらかい段の陰（肌のシェーダー）に強められて、小鼻の横の放射状の筋・ほおの縦のへこみに見えた（顔を左右反転して撮ると、影の側へ移った）。
    #   → 顔の肌（くちびる・まぶたは除く）の法線を、もとの細かさのまま少しならす。形（頂点の位置）は変えない。素体とモーフに同じようにかける
    if nsm:
        fm = sample_mask(mask_image('mpfb_face.jpg'), M['mpfbUV']) * M['W'][:, bi['head']]
        keep = np.maximum(sample_mask(mask_image('mpfb_lips.jpg'), M['mpfbUV']), sample_mask(mask_image('mpfb_eyelids.jpg'), M['mpfbUV']))     # くちびる・まぶたは ならさない（合わせ目の法線は前へ向けてある）
        sm_w = (np.clip(fm * 1.5, 0, 1) * np.clip(1 - 2.0 * keep, 0, 1))[:, None]
        def nsmooth(N):
            Ns = mo.smooth(N, A, nsm); N = N * (1 - sm_w) + Ns * sm_w; return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    else: nsmooth = lambda N: N
    M['N0'] = nsmooth(soft(M['N0'] / np.maximum(np.linalg.norm(M['N0'], axis=1, keepdims=True), 1e-9)))
    M['dF'] = dF; M['NF'] = np.concatenate([nsmooth(soft(mo.vnormals(P + dF[:, 3 * i:3 * i + 3], T))) for i in range(K)], 1)
    # そでの線を決める場（腕の骨の重みをならしたもの）。軽くしたあとの粗い三角形でも、もとの細かさで線を引けるように
    from scipy.spatial import cKDTree
    aw = M['W'][:, [bi[b] for b in ('armL', 'foreL', 'handL', 'armR', 'foreR', 'handR')]].sum(1)
    M['armfield'] = (cKDTree(P), mo.smooth(aw.astype(np.float64), mo.adjacency(len(P), T), 10, 0.5))
    return M

def weights_quality(M, face_w=6.0, hand_w=0.25, ear_w=0.0):
    """軽くするときの大事さ（大きいほど残す）"""
    P, W = M['P'], M['W']
    q = np.ones(len(P))
    hd = W[:, bi['head']]; q += 2.0 * hd
    q += face_w * sample_mask(mask_image('mpfb_face.jpg'), M['mpfbUV']) * hd
    q += 16.0 * np.maximum(sample_mask(mask_image('mpfb_lips.jpg'), M['mpfbUV']), sample_mask(mask_image('mpfb_eyelids.jpg'), M['mpfbUV']))
    q += ear_w * sample_mask(mask_image('mpfb_ears.jpg'), M['mpfbUV'])
    hands = W[:, bi['handL']] + W[:, bi['handR']]; q = q * (1 - hands) + hand_w * hands
    return q

def regions(M, L):
    """部位に切り分ける。M の P, T, 頂点の属性を更新し、三角形ごとの lab を足す"""
    P, T = M['P'], M['T']
    at = dict(W=M['W'], uv=M['mpfbUV'], N0=M['N0'], dF=M['dF'], NF=M['NF'])
    lab = np.zeros(len(T), int)
    def cut(field, mask, pos=None, neg=None, exact=None):
        nonlocal P, T, at, lab
        f = exact(P) if exact else field(P, at); m = mask(lab) if callable(mask) else np.isin(lab, mask)
        P, T, f2, at, lab = mo.slice_mesh(P, T, f, at, lab, m, refine=exact)
        m = mask(lab) if callable(mask) else np.isin(lab, mask); side = f2[T].mean(1) > 0
        if pos is not None: lab[m & side] = pos
        if neg is not None: lab[m & ~side] = neg
    atree, aw = M['armfield']
    def arm(Q):                     # そでの付け根：もとの細かさの頂点から、近い4つの重みを距離でならす
        d, i = atree.query(Q, k=4); w = 1 / (d + 1e-4) ** 2; return (aw[i] * w).sum(1) / w.sum(1) - 0.5
    cut(None, [SKIN], pos=ARM_, exact=arm)
    cut(lambda P, at: P[:, 1] - L['sleeve'], [ARM_], pos=SLEEVE)
    cut(lambda P, at: P[:, 1] - (L['sleeve'] + 0.018), [SLEEVE], neg=CUFF)
    cut(lambda P, at: P[:, 1] - M['J']['foreL'][1], [ARM_], pos=UPPER)
    cut(lambda P, at: P[:, 1] - L['wrist'], [ARM_], pos=FORE, neg=HAND)
    y0, z0, k = L['collar']; cut(lambda P, at: P[:, 1] - (y0 + k * (P[:, 2] - z0)), [SKIN], pos=NH_)
    # えりの帯：えりのふち（首とのさかい目）からの距離で決める（肩の上はなだらかなので、高さで切ると幅が広がってしまう）
    from scipy.spatial import cKDTree
    e = {}
    for t in np.nonzero(np.isin(lab, (NH_, SKIN)))[0]:
        for k_ in range(3):
            a_, b_ = int(T[t, k_]), int(T[t, (k_ + 1) % 3]); e.setdefault((min(a_, b_), max(a_, b_)), set()).add(int(lab[t]))
    ring = np.array([k_ for k_, v_ in e.items() if v_ == {NH_, SKIN}])
    pts = np.vstack([P[ring[:, 0]] + (P[ring[:, 1]] - P[ring[:, 0]]) * t_ for t_ in np.linspace(0, 1, 16)])
    rtree = cKDTree(pts)
    cut(None, [SKIN], pos=COLLAR, exact=lambda Q: COLLAR_W - rtree.query(Q)[0])
    y0, z0, k = L['headcut']; cut(lambda P, at: P[:, 1] - (y0 + k * (P[:, 2] - z0)), [NH_], pos=HEAD, neg=SKIN + 100)      # 首は一時的に 100
    cut(lambda P, at: P[:, 1] - L['hem'], [SKIN], pos=SHIRT)

    cut(lambda P, at: P[:, 1] - L['shorts'], [SKIN], pos=SHORTS)
    cut(lambda P, at: P[:, 1] - (L['shorts'] + 0.022), [SHORTS], neg=SHORTS_TRIM)
    cut(lambda P, at: P[:, 1] - L['sock'], [SKIN], neg=SOCKS)
    cut(lambda P, at: P[:, 1] - (L['sock'] - 0.032), [SOCKS], pos=SOCK_TRIM)
    lab[lab == 100] = SKIN
    # UV の合わせ目：シャツは右わき（体の軸の真横）、頭は後頭部の真ん中。そこで三角形を切っておく
    cen = lambda: P[T].mean(1)
    zc = float(P[np.unique(T[lab == SHIRT]), 2].mean()); M['collar'] = L['collar']; zh = float(M['J']['head'][2]); M['zc'], M['zh'] = zc, zh
    cut(lambda P, at: P[:, 2] - zc, lambda lab: np.isin(lab, (SHIRT, COLLAR)) & (cen()[:, 0] > 0.03))
    cut(lambda P, at: P[:, 0], lambda lab: (lab == HEAD) & (cen()[:, 2] > zh + 0.02))
    ear = sample_mask(mask_image('mpfb_ears.jpg'), at['uv']) > 0.5
    lab[(lab == HEAD) & ear[T].all(1)] = EAR
    W = at['W']; W = np.maximum(W, 0); W /= W.sum(1, keepdims=True)
    unit = lambda a: (a.reshape(len(a), -1, 3) / np.maximum(np.linalg.norm(a.reshape(len(a), -1, 3), axis=2, keepdims=True), 1e-9)).reshape(a.shape)
    M.update(P=P, T=T, W=W, mpfbUV=at['uv'], lab=lab, dc=rtree.query(P)[0], N0=unit(at['N0']), dF=at['dF'], NF=unit(at['NF']))
    return M

def reduce(M, target, **kw):
    q = weights_quality(M, **kw)
    P, T, src = mo.decimate(M['P'], M['T'], target, quality=q)
    M.update(P=P, T=T, W=M['W'][src], mpfbUV=M['mpfbUV'][src], N0=M['N0'][src], dF=M['dF'][src], NF=M['NF'][src])
    return M

COLORS = np.array([[0.85, 0.65, 0.5], [0.95, 0.75, 0.6], [0.9, 0.5, 0.4], [0.95, 0.95, 0.97], [0.56, 0.06, 0.14], [0.2, 0.2, 0.25], [0.8, 0.6, 0.45], [0.75, 0.55, 0.4], [0.7, 0.5, 0.38],
                   [0.9, 0.9, 0.95], [0.56, 0.06, 0.14], [0.56, 0.06, 0.14], [0.95, 0.95, 0.97]])

if __name__ == '__main__':
    import dbg
    target = int(sys.argv[1]) if len(sys.argv) > 1 else 3600
    M = cut_feet(prepare()); L = landmarks(M); face_variants(M, L); print({k: (round(v, 3) if isinstance(v, float) else tuple(round(float(x), 3) for x in v)) for k, v in L.items()})
    M = reduce(M, target); print('軽くした後', len(M['T']))
    M = regions(M, L); P, T, lab = M['P'], M['T'], M['lab']
    print('切り分け後', len(T), {LABELS[i]: int((lab == i).sum()) for i in range(13)}, 'ほか', int((lab >= 13).sum()))
    # ラベルごとの色（三角形ごとに頂点を分ける）
    Pc = P[T].reshape(-1, 3); Tc = np.arange(len(Pc)).reshape(-1, 3); C = np.repeat(COLORS[np.minimum(lab, 12)], 3, axis=0)
    out = os.path.join(dbg.ROOT, 'tests/out/dbg_regions.glb'); dbg.write_static(out, [('body', Pc, Tc, C)])
    v = dbg.ring(0, 0.95, 0, 4.4, ('front', 'side', 'back')) + dbg.ring(0, 1.5, -0.03, 1.5, ('front', 'qf', 'side', 'back'))
    dbg.shoot(out, '/tmp/lr/work/dbg_regions.jpg', v, opts=dict(wire=True), cols=7)
