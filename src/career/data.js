import { FIELD, GKA, lineOf } from './attrs.js';
import { backFromName, clubBacks } from '../backname.js';
// クラブと選手のデータ。ブラウザでは career/index.js が JSON を読みこんで渡し、テスト（node）では fs で読んで渡す
// D.clubs：J1 20クラブ、D.cup：カップ戦用の仮名クラブ60、D.players：いまの選手（2シーズン目からは world で変わる）
// world（キャリアの状態に入る。シーズンをまたぐと変わる）：{ p: { 選手id: { c: クラブ, n: 背番号, a: 年齢, o: 総合, t: 潜在, s: 出場の割合, x: 1＝引退 } }, add: [新人], season }
export const D = { clubs: [], cup: [], players: [], base: [], byClub: new Map(), byId: new Map(), clubById: new Map() };

export function setData({ clubs, players, cup = [] }) {
  D.clubs = clubs; D.cup = cup.map((c) => ({ ...c, short: c.short || c.name, fict: true })); D.base = players;
  D.clubById = new Map([...clubs.map((c) => [c.id, c]), ...D.cup.map((c) => [c.id, c])]);
  applyWorld(null);
}

// 選手の今の姿を作る：元のデータ＋world の変化（総合の変わったぶん、能力も同じだけずらす）
export function applyWorld(world) {
  const w = world?.p || {}, out = [];
  for (const b of D.base) {
    const o = w[b.id];
    if (!o) { out.push({ ...b }); continue; }
    if (o.x) continue;
    const d = (o.o ?? b.ovr) - b.ovr, attrs = {};
    for (const k in b.attrs) attrs[k] = Math.max(1, Math.min(99, Math.round(b.attrs[k] + d)));
    out.push({ ...b, club: o.c ?? b.club, num: o.n ?? b.num, age: o.a ?? b.age, ovr: o.o ?? b.ovr, pot: o.t ?? b.pot, attrs, _s: o.s });
  }
  const gone = [];
  for (const b of D.base) if (w[b.id]?.x) gone.push({ ...b, retired: true });
  for (const c of world?.add || []) {
    const n = rookie(c), o = w[n.id] || {}, d = (o.o ?? n.ovr) - n.ovr, attrs = {};
    for (const k in n.attrs) attrs[k] = Math.max(1, Math.min(99, Math.round(n.attrs[k] + d)));
    (o.x ? gone : out).push({ ...n, club: o.c ?? n.club, num: o.n ?? n.num, age: o.a ?? n.age, ovr: o.o ?? n.ovr, pot: o.t ?? n.pot, attrs, _s: o.s, retired: !!o.x });
  }
  clubBacks(out);   // 背中の名前：移籍・新人で同じクラブに同じ背中がそろったら、名の頭文字をつける（いまのクラブで）
  D.players = out;
  D.byClub = new Map(D.clubs.map((c) => [c.id, []])); D.byId = new Map();
  for (const p of out) { D.byClub.get(p.club)?.push(p); D.byId.set(p.id, p); }
  for (const p of gone) D.byId.set(p.id, p);   // 引退・海外へ移籍した選手も、名前は引けるように（ロスターには入れない）
  // 監督の信頼（出場時間の割合）：1シーズン目は実際の出場時間、2シーズン目からは world の値
  for (const [, ps] of D.byClub) {
    const top = Math.max(1, ...ps.map((p) => p.min_cur + 0.35 * p.min_old));
    for (const p of ps) p.share = p._s ?? (p.min_cur + 0.35 * p.min_old) / top;
  }
}
// 新人は小さな形でセーブに入れる：{ id, c, n, nm, p, f, a, h, o, t, at: 能力（RKEYS の順）, y }
export const RKEYS = [...FIELD, ...GKA];
export const packRookie = (x) => ({ id: x.id, c: x.club, n: x.num, nm: x.name, p: x.pos_detail, f: x.foot === '左' ? 'L' : 'R', a: x.age, h: x.height, o: x.ovr, t: x.pot, at: RKEYS.map((k) => x.attrs[k] ?? 0), y: x.rookie });
export function rookie(c) {
  if (c.attrs) { const b = backFromName(c.name) || { back: '', ini: '' }; return { ...c, back0: b.back, ini: b.ini }; }   // 古い形
  const attrs = {}; RKEYS.forEach((k, i) => { if (c.at[i]) attrs[k] = c.at[i]; });
  const b = backFromName(c.nm) || { back: '', ini: '' };   // 新人の名前は career/season.js の表から（backname.js に読みがある）
  return { back0: b.back, ini: b.ini, id: c.id, club: c.c, num: c.n, name: c.nm, pos: lineOf(c.p), pos_detail: c.p, foot: c.f === 'L' ? '左' : '右', age: c.a, born: '', birthplace: '', height: c.h, weight: c.h - 106, hg: false,
    apps: 0, goals: 0, min_cur: 0, min_old: 0, ovr: c.o, pot: c.t, attrs, rookie: c.y };
}
export const club = (id) => D.clubById.get(id);
export const roster = (id) => D.byClub.get(id) || [];
export const player = (id) => D.byId.get(id);
export const isJ1 = (id) => !club(id)?.fict;
