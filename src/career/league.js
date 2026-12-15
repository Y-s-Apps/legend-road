// 他会場の結果、順位表、得点・アシストのランキング
// 結果の計算：クラブの戦力（上位14人の総合力の平均）に試合ごとの調子を足した差 d から、ポアソン分布で得点を決める
//   平均得点 ホーム 1.38×e^(0.045d)、アウェイ 1.13×e^(−0.045d)（仕様書「日程の作り方と他会場の結果」。scripts/sim_league.py で 3,000 シーズン確かめた式）
import { poisson, normal, pickWeighted } from './rng.js';
import { roster, D } from './data.js';

export const K = 0.045, HOME = 1.38, AWAY = 1.13, FORM_SD = 1.5;

// 戦力：上位14人の平均。自分の選手（me）がそのクラブにいれば、いっしょに並べる
export function strengthOf(clubId, me) {
  if (!D.byClub.has(clubId)) return D.clubById.get(clubId)?.strength ?? 60;   // 仮名クラブ（カップ戦）
  const o = roster(clubId).map((p) => p.ovr);
  if (me && me.club === clubId) o.push(me.ovr);
  o.sort((a, b) => b - a);
  const top = o.slice(0, 14); return top.reduce((a, b) => a + b, 0) / top.length;
}

export function simScore(r, sh, sa) {
  const d = sh - sa + normal(r) * FORM_SD;
  return [poisson(r, HOME * Math.exp(K * d)), poisson(r, AWAY * Math.exp(-K * d))];
}

// 得点者・アシストの選びやすさ（ポジション × 能力 × 出場の多さ）。自分の試合（match.js）でも使う
export const GOAL_W = { GK: 0, CB: 0.05, SB: 0.035, DMF: 0.045, CMF: 0.075, OMF: 0.12, WG: 0.14, SS: 0.17, CF: 0.24 };
export const ASSIST_W = { GK: 0.01, CB: 0.03, SB: 0.09, DMF: 0.06, CMF: 0.11, OMF: 0.19, WG: 0.17, SS: 0.13, CF: 0.1 };
export const attackQ = (a) => Math.exp(((a.sht + a.off + a.cmp) / 3 - 72) / 15);
export const passQ = (a) => Math.exp(((a.spa + a.crv + a.off) / 3 - 70) / 16);
const play = (p) => 0.08 + p.share;

// クラブの得点 n 点ぶん、得点者とアシストを選ぶ（except：選ばない選手の id）。戻り値 [{ s: 得点者, a: アシスト|null }]
export function pickScorers(r, clubId, n, except = null) {
  const ps = roster(clubId).filter((p) => p.id !== except), out = [];
  for (let i = 0; i < n; i++) {
    const s = pickWeighted(r, ps, (p) => (GOAL_W[p.pos_detail] ?? 0.05) * attackQ(p.attrs) * play(p));
    const a = r() < 0.72 ? pickWeighted(r, ps.filter((p) => p !== s), (p) => (ASSIST_W[p.pos_detail] ?? 0.05) * passQ(p.attrs) * play(p)) : null;
    out.push({ s: s?.id ?? null, a: a?.id ?? null });
  }
  return out;
}

export function addStat(stats, id, k, n = 1) { if (!id) return; const s = (stats[id] ||= [0, 0]); s[k] += n; }

// 順位表：勝点 → 得失点差 → 総得点 → クラブの並び
export function standings(fixtures) {
  const t = new Map(D.clubs.map((c) => [c.id, { id: c.id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] }]));
  for (const f of fixtures) {
    if (f.hg == null) continue;
    const h = t.get(f.h), a = t.get(f.a);
    h.p++; a.p++; h.gf += f.hg; h.ga += f.ag; a.gf += f.ag; a.ga += f.hg;
    if (f.hg > f.ag) { h.w++; a.l++; h.pts += 3; h.form.push('W'); a.form.push('L'); }
    else if (f.hg < f.ag) { a.w++; h.l++; a.pts += 3; h.form.push('L'); a.form.push('W'); }
    else { h.d++; a.d++; h.pts++; a.pts++; h.form.push('D'); a.form.push('D'); }
  }
  const order = D.clubs.map((c) => c.id);
  return [...t.values()].sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || order.indexOf(x.id) - order.indexOf(y.id))
    .map((x, i) => ({ ...x, rank: i + 1, gd: x.gf - x.ga, form: x.form.slice(-5) }));
}

// ランキング：k＝0 得点、1 アシスト。同じ数なら、もう一方の数 → 名前の順
export function ranking(stats, k, n = 20) {
  return Object.entries(stats).filter(([, s]) => s[k] > 0)
    .sort(([ia, a], [ib, b]) => b[k] - a[k] || b[1 - k] - a[1 - k] || (ia < ib ? -1 : 1)).slice(0, n)
    .map(([id, s]) => ({ id, g: s[0], a: s[1] }));
}
