# 顔のパターン：MPFB2 の顔の係数（CC0）の組み合わせ。'a' は素体のまま（pose.py の TARGETS）。
# ここでの重みは「素体の顔からの差」。体・頭の骨・髪の生える頭の形は変えない（build.py の face_variants が、生え際より上と えりより下で差を 0 にする）
DIRS = {'cheek': 'cheek', 'eye': 'eyes', 'ear': 'ears'}
def LR(name, w): d = DIRS[name.split('-')[0]]; return [(f'{d}/l-{name}', w), (f'{d}/r-{name}', w)]      # 左右に同じだけ
ETH = lambda race, w: [(f'macrodetails/{race}-male-young', w), ('macrodetails/asian-male-young', -w)]

FACES = {
    # b：面長でシャープ（あごが細く、鼻すじが通る）
    'b': [('head/head-oval', 0.55), ('head/head-scale-vert-incr', 0.25), ('chin/chin-triangle', 0.3), ('chin/chin-height-incr', 0.25), ('nose/nose-scale-vert-incr', 0.3), ('nose/nose-width2-decr', 0.4), ('nose/nose-width3-decr', 0.3),
          ('nose/nose-greek-incr', 0.3), ('mouth/mouth-scale-horiz-decr', 0.25), ('eyebrows/eyebrows-angle-up', 0.3)] + LR('cheek-volume-decr', 0.5) + LR('eye-corner2-up', 0.3),
    # c：丸顔でやわらかい（ほおがふっくら、鼻は小さめ、目は大きめ）
    'c': [('head/head-round', 0.6), ('head/head-age-decr', 0.2), ('chin/chin-height-decr', 0.35), ('chin/chin-bones-decr', 0.4), ('nose/nose-scale-vert-decr', 0.3), ('nose/nose-point-up', 0.35), ('nose/nose-scale-depth-decr', 0.2),
          ('mouth/mouth-angles-up', 0.3), ('mouth/mouth-lowerlip-volume-incr', 0.3)] + LR('cheek-volume-incr', 0.5) + LR('eye-scale-incr', 0.35) + LR('eye-height2-incr', 0.3),
    # d：角ばってがっしり（えらが張り、あごが太い、まゆが低い）
    'd': [('head/head-square', 0.7), ('chin/chin-width-incr', 0.6), ('chin/chin-bones-incr', 0.5), ('chin/chin-prominent-incr', 0.3), ('nose/nose-scale-horiz-incr', 0.35), ('nose/nose-hump-incr', 0.3),
          ('mouth/mouth-scale-horiz-incr', 0.3), ('mouth/mouth-upperlip-volume-decr', 0.3), ('eyebrows/eyebrows-trans-down', 0.25), ('eyebrows/eyebrows-trans-forward', 0.4)] + LR('cheek-bones-incr', 0.4) + LR('eye-height2-decr', 0.2),
    # e：彫りが深い（目がくぼみ、鼻が高い）
    'e': ETH('caucasian', 0.7) + [('nose/nose-hump-incr', 0.15), ('chin/chin-prominent-incr', 0.2)],
    # f：鼻が広く、くちびるが厚い
    'f': ETH('african', 0.7),
}
