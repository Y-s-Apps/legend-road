# 顔のパターン（12種類 a〜l）：MPFB2 の顔の係数（CC0）の組み合わせ。'a' は素体のまま（pose.py の TARGETS）。
# ここでの重みは「素体の顔からの差」。体・頭の骨・髪の生える頭の形は変えない（build.py の face_variants が、生え際より上と えりより下で差を 0 にする）
DIRS = {'cheek': 'cheek', 'eye': 'eyes', 'ear': 'ears'}
def LR(name, w): d = DIRS[name.split('-')[0]]; return [(f'{d}/l-{name}', w), (f'{d}/r-{name}', w)]      # 左右に同じだけ
ETH = lambda race, w: [(f'macrodetails/{race}-male-young', w), ('macrodetails/asian-male-young', -w)]

# 2026-12-18 の見直し（ゆうてぃー「キャラクリのネタ顔（怒ったゴリラ・驚いた子供・極端な面長）になった」）：まゆの角度は約 40%・眉骨の前への出は約 40%、
#   面長（i）・シャープ（b）・大人顔（k）の縦の伸びと ほおのこけは半分、目の縦の開き（h・j・l・c）は約 55%、口角を上げる係数は半分に
#   仕上げ（ゆうてぃー「少し困り顔」「くちびるがすぼまって見える」）：童顔（h）の口をせまくする係数をやめ、上くちびるのふくらみ 0.10 → 0.05、やわらか（c）の下くちびる 0.20 → 0.12・八の字 0.06 → 0.03
FACES = {
    # b：シャープ（細面であごがすっきり、鼻すじが通る。ほおがこけすぎない精悍な細さ）
    'b': [('head/head-scale-horiz-decr', 0.16), ('head/head-invertedtriangular', 0.22), ('chin/chin-width-decr', 0.28), ('chin/chin-triangle', 0.26), ('chin/chin-bones-decr', 0.22), ('chin/chin-prominent-incr', 0.18),
          ('nose/nose-width1-decr', 0.28), ('nose/nose-width2-decr', 0.38), ('nose/nose-width3-decr', 0.30), ('nose/nose-scale-depth-incr', 0.22), ('nose/nose-greek-incr', 0.28),
          ('mouth/mouth-scale-horiz-decr', 0.08), ('eyebrows/eyebrows-angle-down', 0.09)] + LR('cheek-volume-decr', 0.13) + LR('eye-corner1-up', 0.08) + LR('eye-height2-decr', 0.06),
    # c：やわらか（丸顔でほおがふっくら、鼻は小さめ、目と口元がやさしい）
    'c': [('head/head-round', 0.30), ('head/head-age-decr', 0.22), ('chin/chin-height-decr', 0.26), ('chin/chin-bones-decr', 0.38), ('chin/chin-width-incr', 0.14),
          ('nose/nose-scale-vert-decr', 0.24), ('nose/nose-point-up', 0.26), ('nose/nose-point-width-incr', 0.15),
          ('mouth/mouth-angles-up', 0.16), ('mouth/mouth-lowerlip-volume-incr', 0.12), ('eyebrows/eyebrows-angle-up', 0.03), ('eyebrows/eyebrows-trans-up', 0.14)] + LR('cheek-volume-incr', 0.32) + LR('eye-scale-incr', 0.26) + LR('eye-height2-incr', 0.14),
    # d：がっしり（角ばってえらが張り、あごが太く、まゆが低い力強い顔）
    'd': [('head/head-square', 0.50), ('head/head-rectangular', 0.24), ('head/head-scale-horiz-incr', 0.04), ('chin/chin-width-incr', 0.48), ('chin/chin-bones-incr', 0.36), ('chin/chin-prominent-incr', 0.30), ('chin/chin-cleft-incr', 0.16),
          ('nose/nose-scale-horiz-incr', 0.32), ('nose/nose-width2-incr', 0.22), ('nose/nose-hump-incr', 0.22),
          ('mouth/mouth-scale-horiz-incr', 0.28), ('mouth/mouth-upperlip-volume-decr', 0.24), ('eyebrows/eyebrows-trans-down', 0.24), ('eyebrows/eyebrows-trans-forward', 0.15)] + LR('cheek-bones-incr', 0.38) + LR('eye-height2-decr', 0.20),
    # e：彫りが深い（目がくぼみ鼻が高い。鼻が下へ長くなりすぎないよう整える）
    'e': ETH('caucasian', 0.72) + [('nose/nose-scale-vert-decr', 0.38), ('nose/nose-trans-up', 0.24), ('nose/nose-point-up', 0.18), ('nose/nose-hump-incr', 0.10),
          ('chin/chin-prominent-incr', 0.20), ('eyebrows/eyebrows-trans-down', 0.18), ('eyebrows/eyebrows-trans-forward', 0.10)] + LR('eye-push1-in', 0.18),
    # f：厚いくちびる（鼻が広くくちびるが厚い。鼻先が垂れすぎないよう整える）
    'f': ETH('african', 0.72) + [('nose/nose-scale-vert-decr', 0.40), ('nose/nose-trans-up', 0.26), ('nose/nose-point-up', 0.24),
          ('mouth/mouth-upperlip-volume-incr', 0.15), ('mouth/mouth-lowerlip-volume-incr', 0.15)] + LR('cheek-volume-incr', 0.16),
    # g：切れ長（奥二重のすっきりした目。2026-12-18 につり上がりと細さを半分以下に＝キツネ目にしない）
    'g': [('head/head-scale-horiz-decr', 0.14), ('head/head-diamond', 0.26), ('chin/chin-width-decr', 0.16),
          ('nose/nose-width2-decr', 0.26), ('nose/nose-width3-decr', 0.22), ('nose/nose-greek-incr', 0.24),
          ('mouth/mouth-upperlip-volume-decr', 0.18), ('mouth/mouth-lowerlip-volume-decr', 0.15),
          ('eyebrows/eyebrows-angle-down', 0.12), ('eyebrows/eyebrows-trans-down', 0.14)] + LR('eye-height1-decr', 0.18) + LR('eye-height2-decr', 0.24) + LR('eye-height3-decr', 0.16) + LR('eye-scale-incr', 0.20) + LR('eye-corner1-up', 0.12) + LR('eye-corner2-down', 0.06) + LR('eye-epicanthus-in', 0.22) + LR('eye-eyefold-down', 0.18) + LR('cheek-volume-decr', 0.08),
    # h：童顔（若々しい高卒ルーキー感。あごがやや短めで目が丸く大きく、鼻は小ぶり）
    'h': [('head/head-age-decr', 0.45), ('head/head-scale-vert-decr', 0.08), ('head/head-round', 0.16),
          ('chin/chin-height-decr', 0.28), ('chin/chin-prominent-decr', 0.08), ('chin/chin-width-decr', 0.12), ('chin/chin-bones-decr', 0.24),
          ('nose/nose-scale-vert-decr', 0.32), ('nose/nose-scale-depth-decr', 0.20), ('nose/nose-point-up', 0.28), ('nose/nose-width2-decr', 0.16),
          ('mouth/mouth-angles-up', 0.14), ('mouth/mouth-upperlip-volume-incr', 0.05), ('eyebrows/eyebrows-trans-up', 0.22)] + LR('eye-scale-incr', 0.34) + LR('eye-height2-incr', 0.20) + LR('eye-height1-incr', 0.10) + LR('eye-trans-down', 0.14) + LR('cheek-volume-incr', 0.22),
    # i：面長（縦にすらっと長く落ち着いた骨格。目幅を自然に保つ）
    'i': [('head/head-scale-vert-incr', 0.17), ('head/head-scale-horiz-decr', 0.10), ('head/head-rectangular', 0.15),
          ('chin/chin-height-incr', 0.13), ('chin/chin-width-decr', 0.10), ('chin/chin-prominent-incr', 0.12),
          ('nose/nose-scale-vert-incr', 0.10), ('nose/nose-width2-decr', 0.24), ('nose/nose-scale-depth-incr', 0.16),
          ('mouth/mouth-trans-down', 0.04), ('eyebrows/eyebrows-trans-up', 0.14)] + LR('cheek-volume-decr', 0.10) + LR('eye-trans-out', 0.14) + LR('eye-trans-up', 0.10),
    # j：たれ目（目尻と眉尻がやさしく下がった親しみやすい顔。MPFB は corner1 が目尻、eyebrows-angle-up が八の字眉）
    'j': [('head/head-round', 0.18), ('chin/chin-bones-decr', 0.22), ('chin/chin-height-decr', 0.12),
          ('nose/nose-curve-concave', 0.22), ('nose/nose-point-width-incr', 0.18), ('nose/nose-scale-vert-decr', 0.14),
          ('mouth/mouth-scale-horiz-incr', 0.22), ('mouth/mouth-angles-up', 0.19), ('mouth/mouth-lowerlip-volume-incr', 0.20),
          ('eyebrows/eyebrows-angle-up', 0.18), ('eyebrows/eyebrows-trans-up', 0.12)] + LR('eye-corner1-down', 0.55) + LR('eye-corner2-up', 0.26) + LR('eye-height2-incr', 0.16) + LR('eye-height1-incr', 0.16),
    # k：大人顔（精悍。ほお骨が高く引き締まり、鼻すじと眉骨がしっかり。2026-12-18 にほうれい線・目の下のふくらみ・口角の下がりをやめた＝老け顔にしない）
    'k': [('head/head-age-incr', 0.22), ('head/head-fat-decr', 0.10), ('head/head-diamond', 0.28), ('head/head-scale-horiz-decr', 0.10),
          ('chin/chin-prominent-incr', 0.32), ('chin/chin-bones-incr', 0.28), ('chin/chin-cleft-incr', 0.20),
          ('nose/nose-hump-incr', 0.32), ('nose/nose-scale-depth-incr', 0.25), ('nose/nose-width1-incr', 0.18), ('nose/nose-scale-vert-decr', 0.12),
          ('mouth/mouth-upperlip-volume-decr', 0.28), ('mouth/mouth-lowerlip-volume-decr', 0.20), ('mouth/mouth-angles-down', 0.08),
          ('eyebrows/eyebrows-trans-down', 0.28), ('eyebrows/eyebrows-trans-forward', 0.14), ('eyebrows/eyebrows-angle-down', 0.07)] + LR('cheek-bones-incr', 0.36) + LR('cheek-volume-decr', 0.11) + LR('cheek-inner-decr', 0.06) + LR('eye-height2-decr', 0.08),
    # l：くっきり（東南アジア・南米・沖縄系にも合う、大きな二重の目と存在感のある鼻・口・眉）
    'l': [('head/head-scale-horiz-decr', 0.08), ('forehead/forehead-nubian-incr', 0.22), ('chin/chin-prominent-incr', 0.25), ('chin/chin-width-incr', 0.16), ('chin/chin-height-decr', 0.12),
          ('nose/nose-flaring-incr', 0.45), ('nose/nose-width3-incr', 0.40), ('nose/nose-nostrils-width-incr', 0.35), ('nose/nose-scale-vert-decr', 0.22), ('nose/nose-scale-depth-incr', 0.15),
          ('mouth/mouth-scale-horiz-incr', 0.26), ('mouth/mouth-upperlip-volume-incr', 0.42), ('mouth/mouth-lowerlip-volume-incr', 0.40),
          ('eyebrows/eyebrows-trans-down', 0.28), ('eyebrows/eyebrows-trans-forward', 0.11)] + LR('eye-scale-incr', 0.42) + LR('eye-height2-incr', 0.22) + LR('eye-eyefold-up', 0.45) + LR('eye-epicanthus-out', 0.36) + LR('cheek-bones-incr', 0.34),
    # ここから下は「顔立ち」（looks.js の RACES）：顔のパターン a〜l に重ねて使う、人種の係数の入れかえ。素体のアジア系（asian-male-young 1.0）を置きかえる
    # eu：欧米（目のまわりが深く、鼻すじが高く細い。鼻先が下へ長く垂れすぎないよう整える）
    'eu': ETH('caucasian', 1.0) + [('nose/nose-scale-vert-decr', 0.26), ('nose/nose-point-up', 0.18), ('nose/nose-trans-up', 0.10)],
    # af：アフリカ（鼻が広く、くちびるが厚い。鼻先が下へ長くなりすぎないよう整える）
    'af': ETH('african', 1.0) + [('nose/nose-scale-vert-decr', 0.30), ('nose/nose-trans-up', 0.20), ('nose/nose-point-up', 0.22)],
}

# パーツ（2026-12-18、ゆうてぃー「4人を並べると、輪郭とまゆの角度以外は目・鼻・口がほぼコピペ」「数値を控えめにすると変化が見えない」）：
#   顔のパターン（上）とは別に、目・鼻・口・まゆを1つずつ動かすモーフ。重みは looks.js の PARTS（範囲 −1〜+1。負は逆向き）。
#   1.0 で、いままでの顔のパターンに入っていたパーツの係数（0.15〜0.45）の 2〜3 倍。動く量は最大の頂点で（ ）の中
PARTS = {
    'eye_narrow': LR('eye-height1-decr', 0.8) + LR('eye-height2-decr', 0.95) + LR('eye-height3-decr', 0.6) + LR('eye-epicanthus-in', 0.8) + LR('eye-eyefold-down', 0.8) + LR('eye-scale-incr', 0.25),   # 切れ長・一重寄り（4.6mm）
    'eye_round': LR('eye-height1-incr', 0.28) + LR('eye-height2-incr', 0.38) + LR('eye-height3-incr', 0.20) + LR('eye-eyefold-up', 0.9) + LR('eye-epicanthus-out', 0.5) + LR('eye-scale-incr', 0.35),       # 縦にぱっちり・二重寄り（上まぶたが黒目の上を少し隠す程度まで。前の 0.45・0.65・0.35 は驚いた顔に見えた）
    'eye_tilt': LR('eye-corner1-up', 1.4) + LR('eye-corner2-down', 0.8),                                    # ＋ツリ目／−タレ目（目じり 2.6mm）
    'eye_wide': LR('eye-scale-incr', 1.0) + LR('eye-height1-decr', 0.45) + LR('eye-height2-decr', 0.5) + LR('eye-height3-decr', 0.3),   # 目の横幅（2.6mm）
    'eye_apart': LR('eye-trans-out', 0.9),                                                                  # ＋離れ目／−寄り目（4.1mm）
    'nose_high': [('nose/nose-scale-depth-incr', 0.6), ('nose/nose-width1-decr', 0.6), ('nose/nose-width2-decr', 0.6), ('nose/nose-greek-incr', 0.4), ('nose/nose-trans-forward', 0.3)],   # 鼻すじが細く高い（7.9mm）
    'nose_broad': [('nose/nose-width1-incr', 1.0), ('nose/nose-width2-incr', 1.0), ('nose/nose-volume-incr', 0.3)],                   # 鼻すじが太い（3.2mm）
    'nose_bulb': [('nose/nose-flaring-incr', 0.65), ('nose/nose-width3-incr', 0.6), ('nose/nose-nostrils-width-incr', 0.5), ('nose/nose-point-width-incr', 0.7)],   # 小鼻が張った団子鼻（7mm。10mm では鼻の穴が上を向いて大きく見えた）
    'nose_long': [('nose/nose-scale-vert-incr', 0.9)],                                                       # 鼻の長さ（5mm）
    'lip_thick': [('mouth/mouth-upperlip-volume-incr', 0.6), ('mouth/mouth-lowerlip-volume-incr', 0.6), ('mouth/mouth-upperlip-height-incr', 0.55), ('mouth/mouth-lowerlip-height-incr', 0.55)],   # くちびるの厚さ（前へ出すより上下に厚く。前へ 0.8 だと とがった口に見えた）
    'mouth_wide': [('mouth/mouth-scale-horiz-incr', 0.9)],                                                   # 口の横幅（5.6mm）
    'mouth_low': [('mouth/mouth-trans-down', 0.7)],                                                          # 人中の長さ（口を下へ。6.4mm）
    'brow_low': [('eyebrows/eyebrows-trans-down', 0.45), ('eyebrows/eyebrows-trans-forward', 0.15)],         # ＋目とまゆが近い・眉骨が少し前（精悍）／−遠い（やさしげ）。眉骨の前への出は前の 0.45 の 1/3（怒った顔に見えた）
    'brow_angle': [('eyebrows/eyebrows-angle-down', 0.22)],                                                   # ＋眉頭が下がる（きりっと）／−八の字。前の 0.6 の約 1/3（V字・八の字の極端な顔を出さない）
}
ONE_WAY = {'eye_narrow', 'eye_round', 'nose_high'}       # ＋だけで使う（looks.js の PARTS の min が 0）。ほかは −1 でも使う
FACES.update(PARTS)
