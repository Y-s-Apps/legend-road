# 素体を「気をつけ」の姿勢にして、ゲームの 17 本の骨にまとめる。形（顔・体つき）は動かさない。
import numpy as np
from mpfb import Base

# 形の係数：日本人の青年（25歳）、男性、やせ型〜標準のアスリート（筋肉はやや多め）、脚が少し長めの整った比率。
# MPFB2 の asian-male-young は頬骨・ほおの横幅が約 15.5cm と日本人成人男性の平均（14.0〜14.5cm）より広いため、骨の位置を動かさない頭の係数で整える
TARGETS = [
    ('macrodetails/asian-male-young', 1.0),
    ('macrodetails/universal-male-young-averagemuscle-averageweight', 0.42),
    ('macrodetails/universal-male-young-maxmuscle-averageweight', 0.50),
    ('macrodetails/universal-male-young-averagemuscle-minweight', 0.08),
    ('macrodetails/height/male-young-averagemuscle-averageweight-maxheight', 0.11),
    ('macrodetails/height/male-young-maxmuscle-averageweight-maxheight', 0.09),
    ('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions', 0.22),
    ('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions', 0.18),
    ('head/head-scale-horiz-decr', 0.40),
    ('head/head-fat-decr', 0.18),
    ('cheek/l-cheek-volume-decr', 0.10),
    ('cheek/r-cheek-volume-decr', 0.10),
    ('nose/nose-scale-depth-incr', 0.12),
]
import os, json
if os.environ.get('LR_EXTRA'): TARGETS = TARGETS + [tuple(t) for t in json.loads(os.environ['LR_EXTRA'])]      # 試すとき用：LR_EXTRA='[["mouth/mouth-scale-vert-decr", 0.5]]'
# MPFB の骨（game_engine）→ ゲームの骨
MAP = {'Root': 'hips', 'pelvis': 'hips', 'spine_01': 'spine', 'spine_02': 'spine', 'spine_03': 'chest', 'clavicle_l': 'chest', 'clavicle_r': 'chest', 'neck_01': 'neck', 'head': 'head',
       'upperarm': 'arm', 'lowerarm': 'fore', 'hand': 'hand', 'thigh': 'leg', 'calf': 'shin', 'foot': 'foot', 'ball': 'foot'}
BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR']
PARENT = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck', 'armL': 'chest', 'foreL': 'armL', 'handL': 'foreL', 'armR': 'chest', 'foreR': 'armR', 'handR': 'foreR',
          'legL': 'hips', 'shinL': 'legL', 'footL': 'shinL', 'legR': 'hips', 'shinR': 'legR', 'footR': 'shinR'}

def game_bone(b):
    if b in MAP: return MAP[b]
    side = 'L' if b.endswith('_l') else 'R'; stem = b[:-2]
    if stem in MAP: return MAP[stem] + side
    return 'hand' + side          # 指

def rot_between(a, b):               # a を b に向ける最小の回転
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); v = np.cross(a, b); c = float(a @ b); s = np.linalg.norm(v)
    if s < 1e-9: return np.eye(3)
    k = v / s; K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]])
    return np.eye(3) + s * K + (1 - c) * K @ K
def rot_y(t): c, s = np.cos(t), np.sin(t); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])

def build(stance_x=0.098):
    B = Base(TARGETS); V = B.V
    H = {b: B.head(b) for b in B.bones}                  # 骨の付け根（もとの姿勢）
    Rg = {b: np.eye(3) for b in B.bones}                 # 骨ごとの回転（世界）
    newH = {}
    kids = {b: [c for c in B.bones if B.rig[c]['parent'] == b] for b in B.bones}
    for s in ('l', 'r'):
        sgn = -1 if s == 'l' else 1                      # 左は x<0
        hip, knee, ank = H['thigh_' + s], H['calf_' + s], H['foot_' + s]
        # 脚：股関節の真下よりわずかに内側へ（立ったとき足が腰幅におさまる）、前後はまっすぐ
        L1, L2 = np.linalg.norm(knee - hip), np.linalg.norm(ank - knee)
        tgt = np.array([sgn * stance_x - hip[0], -np.sqrt((L1 + L2) ** 2 - (sgn * stance_x - hip[0]) ** 2), 0.0])
        Rg['thigh_' + s] = rot_between(knee - hip, tgt); Rg['calf_' + s] = rot_between(ank - knee, tgt)
        # 足は地面に平らなまま（回さない）。スパイクに置きかえる
        # 腕：真下へ。前腕もまっすぐ下へ
        sh, el, wr = H['upperarm_' + s], H['lowerarm_' + s], H['hand_' + s]
        down = np.array([0, -1.0, 0])
        Rg['upperarm_' + s] = rot_between(el - sh, down); Rg['lowerarm_' + s] = rot_between(wr - el, down)
        # 手：前腕といっしょに下ろし、親指側が前（−Z）を向くまで、縦の軸まわりにひねる（手のひらが太ももを向く）
        Rh = Rg['lowerarm_' + s]
        idx, pky = B.joint(f'joint-{s}-finger-2-1'), B.joint(f'joint-{s}-finger-5-1')
        d = Rh @ (idx - pky); ang = np.arctan2(d[0], -d[2])          # いまの向き（−Z から）
        Rg['hand_' + s] = rot_y(-ang * 1.0) @ Rh
        Rg['_twist_' + s] = -ang
        for b in B.bones:
            if b.endswith('_' + s) and game_bone(b) == 'hand' + ('L' if s == 'l' else 'R') and b != 'hand_' + s: Rg[b] = Rg['hand_' + s]
        # 指：力を抜いた手の形に、手のひら側へ軽く曲げる（小指ほど深く）。手のひらは体のほうを向いている
        npalm = np.array([-sgn, 0.0, 0.0])
        for f, angs in (('index', (11, 15, 9)), ('middle', (14, 18, 10)), ('ring', (17, 20, 12)), ('pinky', (21, 21, 12)), ('thumb', (4, 7, 5))):
            acc = Rg['hand_' + s]
            dfin = Rg['hand_' + s] @ (H[f'{f}_02_{s}'] - H[f'{f}_01_{s}']); ax = np.cross(dfin, npalm); ax /= np.linalg.norm(ax)
            K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]])
            for j, a in enumerate(angs):
                t = np.radians(a); acc = (np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K) @ acc; Rg[f'{f}_0{j + 1}_{s}'] = acc
    # 親から順に、付け根の新しい位置を決める
    def walk(b, parent):
        newH[b] = H[b] if parent is None else newH[parent] + Rg[parent] @ (H[b] - H[parent])
        for c in kids[b]: walk(c, b)
    for b in B.bones:
        if not B.rig[b]['parent']: walk(b, None)
    P = np.zeros_like(V)
    for i, b in enumerate(B.bones):
        w = B.W[:, i:i + 1]
        if w.max() > 0: P += w * ((V - H[b]) @ Rg[b].T + newH[b])
    P[B.W.sum(1) == 0] = V[B.W.sum(1) == 0]
    # ゲームの骨の重みと位置
    W = np.zeros((len(V), len(BONES)), np.float32)
    for i, b in enumerate(B.bones): W[:, BONES.index(game_bone(b))] += B.W[:, i]
    J = {'hips': newH['pelvis'], 'spine': newH['spine_01'], 'chest': newH['spine_03'], 'neck': newH['neck_01'], 'head': newH['head']}
    for s, S in (('l', 'L'), ('r', 'R')):
        J['arm' + S], J['fore' + S], J['hand' + S] = newH['upperarm_' + s], newH['lowerarm_' + s], newH['hand_' + s]
        J['leg' + S], J['shin' + S], J['foot' + S] = newH['thigh_' + s], newH['calf_' + s], newH['foot_' + s]
    # 左右をそろえる（関節の位置を左右の平均に）
    for a in ('arm', 'fore', 'hand', 'leg', 'shin', 'foot'):
        l, r = J[a + 'L'], J[a + 'R']; m = np.array([(r[0] - l[0]) / 2, (l[1] + r[1]) / 2, (l[2] + r[2]) / 2]); J[a + 'R'] = m; J[a + 'L'] = m * [-1, 1, 1]
    for a in ('hips', 'spine', 'chest', 'neck', 'head'): J[a] = J[a] * [0, 1, 1]
    return B, P, W, J, {s: Rg['_twist_' + s] for s in 'lr'}

if __name__ == '__main__':
    B, P, W, J, tw = build()
    body = np.unique(B.tris('body')[0])
    print('頂点', len(P), '体', len(body), '高さ', P[body, 1].min().round(3), '〜', P[body, 1].max().round(3), 'ひねり（度）', {k: round(float(np.degrees(v)), 1) for k, v in tw.items()})
    for k in BONES: print(f'  {k:6s}', np.round(J[k], 3))
