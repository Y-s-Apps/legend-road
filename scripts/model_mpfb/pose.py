# 素体を「気をつけ」の姿勢にして、ゲームの 17 本の骨にまとめる。形（顔・体つき）は動かさない。
import numpy as np
from mpfb import Base

# 形の係数：日本人の青年（25歳）、男性、やせ型〜標準のアスリート（筋肉はやや多め）、脚が少し長めの整った比率。
# MPFB2 の asian-male-young は頬骨・ほおの横幅が約 15.5cm（Carbon の測り方）。2026-12-17 に骨の位置を動かさない頭の係数で細くした（head-scale-horiz-decr 0.40）が、
# 肌の上の 3D 計測（Miyazato ほか）と比べると細くしすぎだった（下の「日本人に寄せる」）ので 0.16 に戻した
TARGETS = [
    ('macrodetails/asian-male-young', 1.0),
    ('macrodetails/universal-male-young-averagemuscle-averageweight', 0.42),
    ('macrodetails/universal-male-young-maxmuscle-averageweight', 0.50),
    ('macrodetails/universal-male-young-averagemuscle-minweight', 0.08),
    ('macrodetails/height/male-young-averagemuscle-averageweight-maxheight', 0.11),
    ('macrodetails/height/male-young-maxmuscle-averageweight-maxheight', 0.09),
    ('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions', 0.22),
    ('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions', 0.18),
    ('head/head-scale-horiz-decr', 0.16),
    ('head/head-fat-decr', 0.08),                       # 2026-12-18：ほおのこけをやめ、20代前半の若い顔に（head-age-decr、鼻を少し短く＝中顔面をコンパクトに）
    ('cheek/l-cheek-volume-incr', 0.06),
    ('cheek/r-cheek-volume-incr', 0.06),
    ('head/head-age-decr', 0.20),
    ('nose/nose-scale-vert-decr', 0.12),
    ('nose/nose-scale-depth-incr', 0.12),
    # 日本人（本土）の男性に寄せる（2026-12-18）。資料：Miyazato ほか（本土の日本人男性 30人の 3D 計測。顔の幅 Zy-Zy 149.4・目じりの間 Ex-Ex 99.7・鼻の高さ Se-Sn 53.7・顔の高さ G-Sgn 140.0mm）、
    #   Miyajima ほか 1996（日本人と欧米人の横顔：日本人の鼻唇角 約 91°）、頭示数は 84〜85（日本人は前後に短く幅の広い頭）。
    #   素体は縦の長さは合っているのに横がぜんぶせまく（目じりの間 91・顔の幅 141・小鼻 34・口 45mm）、頭が前後に長い（頭示数 65）。鼻先も少し上を向いていた（鼻唇角 97°）
    ('head/head-back-scale-depth-decr', 0.80),          # 後頭部を平らに（頭の長さ 219 → 198mm。骨は動かない）
    ('forehead/forehead-temple-incr', 0.5),            # こめかみ・頭の上を少し広く（はちが張った形。1.0 だと電球のような頭に見えた）
    ('head/head-invertedtriangular', 0.15),
    ('eyes/l-eye-trans-out', 0.22),                    # 目と目の間を広く（目じりの間 91 → 97.5、瞳の間 58 → 63mm）
    ('eyes/r-eye-trans-out', 0.22),
    ('nose/nose-scale-horiz-incr', 0.32),              # 小鼻の幅 34 → 38mm
    ('mouth/mouth-scale-horiz-incr', 0.32),            # 口の幅 45 → 48mm（0.22）。2026-12-18（ゆうてぃー「口幅が少し狭く、くちびるがすぼまって見える」）0.32 で約 49.5mm
    ('nose/nose-point-down', 0.15),                    # 鼻唇角 97 → 92°（正面から鼻の穴が見えすぎない）
    ('mouth/mouth-trans-backward', 0.10),              # 口もとを少し引く（E ライン：上 0.3・下 0.9mm）
    # 目（2026-12-18、パーツごとに）：東アジア人の目の幅（目頭〜目じり）は約 25.5mm・高さ 8.7mm（PMC10371930）。素体は正面から見える目が幅 21.3・高さ 6.9mm と小さく丸い。
    #   目のまわりを少し大きくし（scale）、まんなかの高さは下げて（height2）、高さはそのまま、目頭と目じりのほうへ開く切れ長に（見える面積 113 → 119mm²）
    ('eyes/l-eye-scale-incr', 0.30),
    ('eyes/r-eye-scale-incr', 0.30),
    # 2026-12-18 の見直し（ゆうてぃー「日本人だけ古い海外ゲームのアジア人モブ。目を細くつり上げない」「サカつくのような、さわやかでクリーンなセミリアルに」）：
    #   切れ長（height2-decr 0.3）をやめ、上まぶたを少し上げて縦幅と丸みを持たせる。二重の線もうっすら
    ('eyes/l-eye-height1-incr', 0.14),
    ('eyes/r-eye-height1-incr', 0.14),
    ('eyes/l-eye-height2-incr', 0.16),
    ('eyes/r-eye-height2-incr', 0.16),
    ('eyes/l-eye-eyefold-up', 0.30),
    ('eyes/r-eye-eyefold-up', 0.30),
    # 鼻と口（2026-12-18、ゆうてぃー「鼻が低すぎる気がする」「口分厚くない？」）。
    #   鼻：鼻先の出っぱり Sn-Prn 20mm・付け根から鼻先 N-Prn 45mm は香港の中国人男性の資料（18.7・44.7mm）なみだったが、鼻すじの付け根が目玉のいちばん前から 4.8mm しか出ていなかった（横・斜めから平らに見える）。
    #   付け根と鼻すじを前へ（greek・trans-forward）、鼻先を少し高く（scale-depth）、上を向かないよう鼻先を下へ（point-down。鼻唇角 96°）。付け根 4.8 → 7.9mm、鼻先 +4mm
    #   くちびる：上下の赤いところの高さは 8.3・7.6mm（中国人の若い男性の資料は 10.2・11.0mm）で厚すぎはしないが、下くちびるが前へ 9mm 出て、ふくらみが目立っていた → ふくらみと高さを少し減らす（下くちびるの高さ 7.6 → 6.4mm、前への出っぱり 8.9 → 8.2mm）。色は head.py で薄く
    ('nose/nose-greek-incr', 0.40),
    ('nose/nose-trans-forward', 0.40),
    ('nose/nose-scale-depth-incr', 0.15),
    ('nose/nose-point-down', 0.20),
    ('mouth/mouth-lowerlip-volume-decr', 0.35),
    ('mouth/mouth-upperlip-volume-decr', 0.25),
    ('mouth/mouth-lowerlip-height-decr', 0.25),
    ('mouth/mouth-upperlip-height-decr', 0.20),
    # 人中（2026-12-18、ゆうてぃー「鼻中（人中）が長すぎる」）：鼻の下〜くちびるの合わせ目 Sn-Sto は 21.7mm で平均の内だったが、上くちびるを薄くしたぶん肌の部分が長く見えた。
    #   口を少し上へ（Sn-Sto 21.7 → 19.3mm、口の下〜あご先はそのぶん長く）。口角を上げる・口を広げる案は「これも違う」で戻した
    ('mouth/mouth-trans-up', 0.60),
    # 立体感（2026-12-18、ゆうてぃー「マネキンのようにのっぺり」）：口角は水平のまま、ほお骨と眉間（まゆの下の骨）を少しだけ前へ。
    #   鼻の付け根がそのぶん奥に見え、目のくぼみとほおの面に陰影がつく
    ('cheek/l-cheek-bones-incr', 0.30),
    ('cheek/r-cheek-bones-incr', 0.30),
    ('eyebrows/eyebrows-trans-forward', 0.25),
    # 仕上げ（2026-12-18、ゆうてぃー「眉頭がわずかに上がって困り眉。水平〜わずかにキリッと」「くちびるが少しすぼまって見える」）：
    #   眉頭を少し下げ（angle-down。まゆの画像の眉尻の下がりも小さくした＝head.py）、口の前への出っぱりを少し減らす（すぼめた口に見えない）
    ('eyebrows/eyebrows-angle-down', 0.14),
    ('mouth/mouth-scale-depth-decr', 0.15),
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
