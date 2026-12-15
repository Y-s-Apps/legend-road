// カップ戦：ルヴァンカップと天皇杯（仕様書「日程の作り方と他会場の結果」）。勝ち抜き。仮名クラブ（J2・J3相当・アマチュア）も出る
// 1つの大会＝stages：[{ name, dates:[1回目, 2回目(ホーム&アウェイ)], ties:[{ a, b, legs:[{ h, a, date, hg, ag }], w, et, pk }] }]
// 組み合わせは、前のステージが終わったときに決める（1つ目のステージと、シードはシーズンのはじめ）
import { shuffle, poisson, normal } from './rng.js';
import { D, club, isJ1 } from './data.js';
import { iso } from './schedule.js';
import { K, HOME, AWAY, FORM_SD } from './league.js';

export const CUP = { levain: { name: 'ルヴァンカップ', short: 'ルヴァン' }, emperor: { name: '天皇杯', short: '天皇杯' } };
const nth = (y, m, dow, n) => { const d = new Date(y, m - 1, 1); while (d.getDay() !== dow) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7 * (n - 1)); return iso(d); };
const WED = 3;

// year：シーズンの始まる年。seeds：ルヴァンのプライムラウンドから出る2クラブ（前のシーズンの上位2つ）
export function makeCups(r, year, seeds) {
  const j1 = D.clubs.map((c) => c.id), fict = [...D.cup].sort((a, b) => b.strength - a.strength).map((c) => c.id);
  const levain = { name: CUP.levain.name, seeds, stages: [
    { name: '1回戦', dates: [nth(year, 9, WED, 2)] }, { name: '2回戦', dates: [nth(year, 9, WED, 4)] }, { name: '3回戦', dates: [nth(year, 10, WED, 2)] },
    { name: '準々決勝', dates: [nth(year, 11, WED, 1), nth(year, 11, WED, 2)], prime: true }, { name: '準決勝', dates: [nth(year + 1, 3, WED, 1), nth(year + 1, 3, WED, 3)], prime: true },
    { name: '決勝', dates: [nth(year + 1, 5, WED, 1)], final: true, venue: '国立競技場' }] };
  levain.stages[0].ties = draw(r, [...j1.filter((id) => !seeds.includes(id)), ...fict.slice(0, 30)], levain.stages[0]);
  const emperor = { name: CUP.emperor.name, stages: [
    { name: '2回戦', dates: [nth(year, 8, WED, 4)] }, { name: '3回戦', dates: [nth(year, 9, WED, 3)] }, { name: 'ラウンド16', dates: [nth(year, 12, WED, 2)] },
    { name: '準々決勝', dates: [nth(year, 12, WED, 4)] }, { name: '準決勝', dates: [`${year}-12-27`] }, { name: '決勝', dates: [`${year + 1}-01-01`], final: true, venue: '国立競技場' }] };
  emperor.stages[0].ties = draw(r, [...j1, ...fict.slice(0, 44)], emperor.stages[0]);
  return { levain, emperor };
}

// 組み合わせ：J1 と仮名クラブをなるべく当て、下のカテゴリーのクラブがホーム。残りはくじ
function draw(r, teams, st) {
  const a = shuffle(r, teams.filter(isJ1)), b = shuffle(r, teams.filter((x) => !isJ1(x))), pairs = [];
  while (a.length && b.length) pairs.push([b.pop(), a.pop()]);       // 仮名クラブがホーム
  const rest = shuffle(r, [...a, ...b]);
  while (rest.length > 1) pairs.push([rest.pop(), rest.pop()]);
  return pairs.map(([h, x]) => ({ a: h, b: x, w: null, legs: st.dates.map((date, i) => ({ h: i % 2 ? x : h, a: i % 2 ? h : x, date, hg: null, ag: null })) }));
}

export const strength = (id, strOf) => (isJ1(id) ? strOf(id) : club(id).strength);
// 1試合ぶん（leg）を計算する。決勝は中立（ホームの上乗せなし）
export function simLeg(r, leg, st, strOf) {
  const d = strength(leg.h, strOf) - strength(leg.a, strOf) + normal(r) * FORM_SD;
  const hm = st.final ? (HOME + AWAY) / 2 : HOME, am = st.final ? (HOME + AWAY) / 2 : AWAY;
  leg.hg = poisson(r, hm * Math.exp(K * d)); leg.ag = poisson(r, am * Math.exp(-K * d));
}
// 最後の試合が終わったら勝ち上がりを決める。合計で同点なら延長（約3分の1の時間）、それでも同点なら PK
export function resolveTie(r, t, st, strOf) {
  if (t.w || t.legs.some((l) => l.hg == null)) return;
  const goals = (id) => t.legs.reduce((s, l) => s + (l.h === id ? l.hg : l.a === id ? l.ag : 0), 0);
  let ga = goals(t.a), gb = goals(t.b);
  if (ga === gb) {
    const last = t.legs[t.legs.length - 1], d = strength(last.h, strOf) - strength(last.a, strOf);
    const eh = poisson(r, 0.36 * Math.exp(K * d)), ea = poisson(r, 0.3 * Math.exp(-K * d));
    t.et = [eh, ea]; last.hg += eh; last.ag += ea; ga = goals(t.a); gb = goals(t.b);
    if (ga === gb) { const p = 0.5 + Math.max(-0.1, Math.min(0.1, (strength(t.a, strOf) - strength(t.b, strOf)) * 0.008)); const aw = r() < p; t.pk = aw ? [5, 4] : [4, 5]; t.w = aw ? t.a : t.b; return; }
  }
  t.w = ga > gb ? t.a : t.b;
}
// ステージが終わっていれば、次のステージの組み合わせを決める（ルヴァンの準々決勝はシードの2クラブが加わる）
export function advance(r, cup) {
  for (let i = 0; i < cup.stages.length - 1; i++) {
    const st = cup.stages[i], nx = cup.stages[i + 1];
    if (!st.ties || nx.ties || st.ties.some((t) => !t.w)) continue;
    const win = st.ties.map((t) => t.w); if (nx.prime && cup.seeds && i === 2) win.push(...cup.seeds);
    nx.ties = draw(r, win, nx);
  }
}
export const champion = (cup) => cup.stages[cup.stages.length - 1].ties?.[0]?.w ?? null;
// ある日の試合（ステージ・何試合目）
export function legsOn(cup, si, li) { return (cup.stages[si].ties || []).map((t) => ({ t, leg: t.legs[li] })); }
