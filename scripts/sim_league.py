# 他会場の結果の計算式でJ1を何千シーズンも回し、バランスを確かめる
import json, numpy as np, sys
c = json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '..', 'src', 'data', 'clubs.json')))
S = np.array([x['strength'] for x in c]); names = [x['short'] for x in c]; n = len(c)
rng = np.random.default_rng(7)
def run(k, seasons=3000, form_sd=1.5):
    champs = np.zeros(n); top3 = np.zeros(n); bottom = np.zeros(n); first=[]; last=[]; goals=0; hw=dr=aw=0; games=0
    H, A = np.meshgrid(np.arange(n), np.arange(n), indexing='ij'); m = H != A; H, A = H[m], A[m]
    for _ in range(seasons):
        d = S[H] - S[A] + rng.normal(0, form_sd, len(H))
        gh = rng.poisson(1.38 * np.exp(k * d)); ga = rng.poisson(1.13 * np.exp(-k * d))
        pts = np.zeros(n); gd = np.zeros(n)
        np.add.at(pts, H, 3 * (gh > ga) + (gh == ga)); np.add.at(pts, A, 3 * (ga > gh) + (gh == ga))
        np.add.at(gd, H, gh - ga); np.add.at(gd, A, ga - gh)
        order = np.argsort(-(pts * 1000 + gd + rng.random(n)))
        champs[order[0]] += 1; top3[order[:3]] += 1; bottom[order[-3:]] += 1
        first.append(pts[order[0]]); last.append(pts[order[-1]])
        goals += gh.sum() + ga.sum(); games += len(H); hw += (gh > ga).sum(); dr += (gh == ga).sum(); aw += (ga > gh).sum()
    return champs / seasons, top3 / seasons, bottom / seasons, np.mean(first), np.mean(last), goals / games, hw / games, dr / games, aw / games
for k in (0.03, 0.045, 0.06):
    ch, t3, bt, f, l, g, hw, dr, aw = run(k)
    print(f'k={k}: 優勝勝点 {f:.1f} / 最下位 {l:.1f} / 1試合 {g:.2f}点 / ホーム勝 {hw:.0%} 分 {dr:.0%} アウェイ勝 {aw:.0%}')
    o = np.argsort(-ch)
    print('  優勝確率:', ' '.join(f'{names[i]}{ch[i]:.0%}' for i in o[:10]))
    print('  下位3に入る確率:', ' '.join(f'{names[i]}{bt[i]:.0%}' for i in np.argsort(-bt)[:6]), '| 鹿島 優勝', f'{ch[names.index("鹿島")]:.0%}', '横浜FM 優勝', f'{ch[names.index("横浜FM")]:.1%}', 'トップ3', f'{t3[names.index("横浜FM")]:.0%}')
