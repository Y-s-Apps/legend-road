// キャリアの状態と1週間の流れ。画面（DOM）は持たない。状態はそのまま JSON でセーブできる
// 流れ：選手作成 → 入団オファー → [ 練習 → メンバー発表 → 試合 → 結果 ] × 38節 → シーズン終了
// phase：'offers' | 'week'（練習の前）| 'trained'（発表の前）| 'announced'（試合の前）| 'played'（結果を見たあと）| 'seasonEnd'
import { makeRng, normal, chance, shuffle, pickWeighted, clamp } from './rng.js';
import { overall, makeAttrs, costFor, ageMult, lineOf } from './attrs.js';
import { D, club, roster } from './data.js';
import { leagueSchedule, addDays } from './schedule.js';
import { strengthOf, simScore, pickScorers, addStat, standings, ranking } from './league.js';
import { playOwnMatch } from './match.js';

export const VERSION = 1;
export const COND = ['', '絶不調', '不調', 'ふつう', '好調', '絶好調'];
export const ROLE = { start: '先発', bench: 'ベンチ', out: 'メンバー外' };

// 乱数を使う処理は、状態の乱数の位置から始めて、終わったら位置を戻す
function withRng(s, fn) { const r = makeRng(s.rng); const out = fn(r); s.rng = r.state(); return out; }

// ---- 選手作成 ----
// profile：{ last, first, back, pos, foot('R'|'L'), height, origin('hs'|'univ'), look:{...}, bonus:{能力:+n}（自由に振る10ポイント） }
export const ORIGIN = { hs: { age: 18, base: 52, name: '高卒' }, univ: { age: 22, base: 60, name: '大卒' } };
export const FREE_POINTS = 10, FREE_MAX = 4;     // 1つの能力に振れるのは +4 まで

export function newCareer(profile, seed = Date.now() >>> 0) {
  const o = ORIGIN[profile.origin] || ORIGIN.hs;
  const attrs = makeAttrs(profile.pos, o.base, profile.height);
  for (const [k, v] of Object.entries(profile.bonus || {})) attrs[k] = clamp(attrs[k] + clamp(v, 0, FREE_MAX), 1, 99);
  const me = {
    last: profile.last, first: profile.first, back: profile.back, pos: profile.pos, foot: profile.foot, height: profile.height,
    origin: profile.origin, age: o.age, look: profile.look, attrs, ovr: overall(attrs, profile.pos), ovr0: 0,
    club: null, num: null, trust: 30, cond: 3, gp: 0, gpTotal: 0,
    season: emptyStats(), career: emptyStats(),
  };
  me.ovr0 = me.ovr;
  const s = { v: VERSION, rng: seed >>> 0, year: 2026, phase: 'offers', round: 1, me, profile: structuredClone(profile), offers: [], fixtures: [], stats: {}, log: [], news: [], week: null, createdAt: Date.now() };
  s.offers = withRng(s, (r) => makeOffers(r, me));
  return s;
}
const emptyStats = () => ({ apps: 0, starts: 0, min: 0, g: 0, a: 0, rsum: 0, rn: 0, motm: 0, yellow: 0 });

// ---- 入団オファー：3クラブ（中位〜下位から2つ、上位から1つ） ----
// 中位〜下位は、自分のポジションが手薄なクラブほど声をかけてくる（同じ枠を争う選手のうち、自分より上の人数が少ないほど）
export function makeOffers(r, me) {
  const by = [...D.clubs].sort((a, b) => b.strength - a.strength);
  const need = (c) => { const { rank, slots } = depth(c.id, { ...me, club: c.id, trust: 30, cond: 3 }, null); return Math.exp(-Math.max(0, rank - slots) / 2.5); };   // 手薄なクラブほど
  const rest = [], pool = by.slice(7);
  while (rest.length < 2) { const c = pickWeighted(r, pool.filter((x) => !rest.includes(x)), need); rest.push(c); }
  const top = shuffle(r, by.slice(0, 6))[0];
  return [...rest, top].map((c) => offerFor(r, c.id, me)).sort((a, b) => a.strength - b.strength);
}
function offerFor(r, clubId, me) {
  const used = new Set(roster(clubId).map((p) => p.num));
  const free = []; for (let n = 2; n <= 50; n++) if (!used.has(n) && !(me.pos !== 'GK' && [1, 21, 31, 41].includes(n))) free.push(n);
  const nums = free.filter((n) => n <= 40).slice(0, 8);
  return { club: clubId, strength: +club(clubId).strength.toFixed(1), nums: nums.length ? nums : free.slice(0, 8), outlook: outlook(clubId, { ...me, club: clubId, trust: 30, cond: 3 }) };
}
// 出場の見込み：今の力で、同じポジションの何番手か
export function outlook(clubId, me) {
  const { rank, slots, bench } = depth(clubId, me, null);
  return rank < slots ? 'start' : rank < slots + bench ? 'bench' : rank < slots + bench + 2 ? 'squad' : 'hard';
}
export const OUTLOOK = { start: '先発を争える', bench: 'ベンチ入りを狙える', squad: 'まずはメンバー入りから', hard: '出場はかなり難しい' };

// ---- メンバー発表 ----
// 布陣ごとの、ポジションの枠の数。グループ：GK, CB, SB, CM（DMF・CMF）, AM（OMF・SS）, WG, CF
const SLOTS = {
  '4-4-2': { GK: 1, CB: 2, SB: 2, CM: 2, AM: 0, WG: 2, CF: 2 },
  '4-2-3-1': { GK: 1, CB: 2, SB: 2, CM: 2, AM: 1, WG: 2, CF: 1 },
  '4-3-3': { GK: 1, CB: 2, SB: 2, CM: 3, AM: 0, WG: 2, CF: 1 },
  '3-4-2-1': { GK: 1, CB: 3, SB: 2, CM: 2, AM: 2, WG: 0, CF: 1 },
};
const GROUP = { GK: 'GK', CB: 'CB', SB: 'SB', DMF: 'CM', CMF: 'CM', OMF: 'AM', SS: 'AM', WG: 'WG', CF: 'CF' };
// 自分が入れる枠：本来の枠と、近い枠（差し引きつき）。布陣にない枠はとばす
// 中盤の真ん中は1クラブ平均 8.4 人と層が厚い（ほかは 3〜7 人）ので、守備的MF はセンターバック、セントラルMF は2列目にも入れる。
// 守備的MF は中盤の真ん中の「守りの1枠」に向いているので、そこでは +1.5
const ALT = {
  GK: [['GK', 0]], CB: [['CB', 0]], SB: [['SB', 0], ['WG', -3]],
  DMF: [['CM', 1.5], ['CB', -1.5]], CMF: [['CM', 0], ['AM', -2]], OMF: [['AM', 0], ['CM', -2], ['WG', -2]],
  WG: [['WG', 0], ['AM', -1], ['SB', -3]], SS: [['AM', 0], ['CF', -1]], CF: [['CF', 0], ['AM', -2]],
};
// ベンチの枠（J1 のベンチは9人）：人数の多い中盤の真ん中は3人
const benchSlots = (slots, g) => (g === 'CM' ? 3 : slots >= 2 ? 2 : 1);
function groupsFor(clubId, pos) {
  const sl = SLOTS[club(clubId).formation] || SLOTS['4-4-2'];
  const out = ALT[pos].filter(([g]) => sl[g] > 0).map(([g, pen]) => ({ g, pen, slots: sl[g] }));
  return out.length ? out : [{ g: GROUP[pos], pen: 0, slots: 1 }];
}
// 序列：総合力＋信頼度＋コンディション（＋週ごとの少しのゆらぎ）。ほかの選手の信頼度は出場時間の割合から（いちばん出ている選手で 80）
const score = (ovr, trust, cond) => ovr + 0.3 * (trust - 50) + (cond - 3) * 1.5;
// 入れる枠のうち、いちばん出番に近いもの（先発 → ベンチ → 何番手か）を返す
function depth(clubId, me, r) {
  const jit = () => (r ? normal(r) * 1.2 : 0), base = score(me.ovr, me.trust, me.cond);
  let best = null;
  for (const { g, pen, slots } of groupsFor(clubId, me.pos)) {
    const peers = roster(clubId).filter((p) => GROUP[p.pos_detail] === g).map((p) => score(p.ovr, 35 + 45 * p.share, 3) + jit());
    const mine = base + pen + jit(), rank = peers.filter((x) => x > mine).length, bench = benchSlots(slots, g);
    const key = rank < slots ? 0 : rank < slots + bench ? 1 : 2;   // 先発 → ベンチ → それ以外
    const v = { rank, slots, bench, g, key };
    if (!best || key < best.key || (key === best.key && rank - slots < best.rank - best.slots)) best = v;
  }
  return best;
}
export function announce(s) {
  if (s.phase !== 'trained') return s.week.role;
  withRng(s, (r) => {
    const { rank, slots, bench, g } = depth(s.me.club, s.me, r);
    s.week.role = rank < slots ? 'start' : rank < slots + bench ? 'bench' : 'out';
    s.week.rank = rank + 1; s.week.slots = slots; s.week.group = g;
  });
  s.phase = 'announced';
  if (s.week.role === 'start' && !s.me.career.starts) news(s, 'はじめての先発に選ばれました');
  return s.week.role;
}

// ---- 入団 ----
export function join(s, clubId, num) {
  const me = s.me; me.club = clubId; me.num = num; me.trust = 30;
  withRng(s, (r) => { s.fixtures = leagueSchedule(D.clubs.map((c) => c.id), s.year, r).map((f) => ({ ...f, hg: null, ag: null })); });
  s.phase = 'week'; s.round = 1; s.offers = []; delete s.profile;
  startWeek(s);
  news(s, `${club(clubId).name}に入団しました。背番号は${num}`);
}

// ---- 1週間 ----
export const myFixture = (s, round = s.round) => s.fixtures.find((f) => f.r === round && (f.h === s.me.club || f.a === s.me.club));
export const roundFixtures = (s, round = s.round) => s.fixtures.filter((f) => f.r === round);
function startWeek(s) {
  const f = myFixture(s);
  s.week = { r: s.round, date: f.date, train: null, role: null, result: null };
}
// 今日の日付：練習の前は火曜、発表の前は金曜、試合の前と後は土曜（試合の日）
export function today(s) {
  if (!s.week) return `${s.year}-07-20`;
  return addDays(s.week.date, s.phase === 'week' ? -4 : s.phase === 'trained' ? -1 : 0);
}

// 練習（ミニゲームができるまでの仮）：週に1回、メニューを選ぶと結果が出る。
// 仕様書の「練習は1回 3〜6 ポイント」の週2回ぶんとして、成長ポイント 6〜12（年齢の倍率つき）、信頼度 −2〜+4
export const TRAINING = {
  shoot: { name: 'シュート練習', keys: ['sht', 'cmp', 'pow'] },
  pass: { name: 'パス回し', keys: ['spa', 'ctl', 'off'] },
  duel: { name: '1対1', keys: ['drb', 'acc', 'tkl'] },
  defense: { name: '守備の確認', keys: ['def', 'tkl', 'hed'] },
  physical: { name: 'フィジカル', keys: ['spd', 'sta', 'phy'] },
  gk: { name: 'セービング', keys: ['gkr', 'gkc', 'gkp'] },
};
export function train(s, menu) {
  if (s.phase !== 'week') return s.week.train;
  const t = TRAINING[menu] || TRAINING.pass, me = s.me;
  const res = withRng(s, (r) => {
    const lv = t.keys.reduce((a, k) => a + me.attrs[k], 0) / t.keys.length;
    const sc = Math.round(clamp(50 + (lv - me.ovr) * 1.2 + (me.cond - 3) * 6 + normal(r) * 14, 5, 100));
    const gp = Math.round((6 + 6 * sc / 100) * ageMult(me.age));
    const dt = clamp(Math.round((sc - 40) / 15), -2, 4);
    let dc = 0; if (sc >= 75 && chance(r, 0.5)) dc = 1; else if (sc < 30 && chance(r, 0.4)) dc = -1;
    return { menu, name: t.name, score: sc, gp, trust: dt, cond: dc };
  });
  me.gp += res.gp; me.gpTotal += res.gp; me.trust = clamp(me.trust + res.trust, 0, 100); me.cond = clamp(me.cond + res.cond, 1, 5);
  s.week.train = res; s.phase = 'trained';
  return res;
}

// 試合：自分の試合と、同じ節の他会場をすべて計算する
export function playRound(s) {
  if (s.phase !== 'announced') return s.week.result;
  const me = s.me, fx = myFixture(s);
  const res = withRng(s, (r) => {
    const str = (id) => strengthOf(id, me);
    for (const f of roundFixtures(s)) {
      if (f === fx) continue;
      [f.hg, f.ag] = simScore(r, str(f.h), str(f.a));
      for (const x of pickScorers(r, f.h, f.hg)) { addStat(s.stats, x.s, 0); addStat(s.stats, x.a, 1); }
      for (const x of pickScorers(r, f.a, f.ag)) { addStat(s.stats, x.s, 0); addStat(s.stats, x.a, 1); }
    }
    const home = fx.h === me.club, opp = home ? fx.a : fx.h;
    const m = playOwnMatch(r, { me, fx, myStr: str(me.club), oppStr: str(opp), role: s.week.role, trust: me.trust });
    fx.hg = m.hg; fx.ag = m.ag;
    for (const x of m.goals) { addStat(s.stats, x.s, 0); addStat(s.stats, x.a, 1); }
    return m;
  });
  // 記録・信頼度・成長ポイント・コンディション
  const st = [me.season, me.career];
  if (res.min > 0) for (const x of st) { x.apps++; x.min += res.min; x.g += res.g; x.a += res.a; x.yellow += res.yellow; if (res.role === 'start') x.starts++; if (res.rating != null) { x.rsum += res.rating; x.rn++; } }
  let dTrust = 0, gp = 0;
  if (res.rating != null) {
    dTrust = clamp(Math.round((res.rating - 6.0) * 7), -5, 7) + (res.role === 'start' && res.rating >= 7 ? 1 : 0);
    gp = Math.round((res.min / 90) * Math.max(2, 6 + (res.rating - 6) * 6) * ageMult(me.age));
  } else if (res.min > 0) gp = 1;
  if (res.red) dTrust -= 3;
  me.trust = clamp(me.trust + dTrust, 0, 100); me.gp += gp; me.gpTotal += gp;
  withRng(s, (r) => { const p = r(); me.cond = clamp(me.cond + (p < 0.22 ? -1 : p > 0.8 ? 1 : 0) - (res.min >= 85 && chance(r, 0.2) ? 1 : 0), 1, 5); });
  res.dTrust = dTrust; res.gp = gp;
  s.week.result = res; s.log.push(res); s.phase = 'played';
  if (res.g > 0 && me.career.g === res.g) news(s, `プロ初ゴール！ ${club(res.opp).short}戦`);
  if (res.rating != null && res.rating >= 8) news(s, `${club(res.opp).short}戦で評価点 ${res.rating.toFixed(1)}。チームの勝利に大きく貢献`);
  return res;
}

export function nextWeek(s) {
  if (s.phase !== 'played') return;
  if (s.round >= 38) { s.phase = 'seasonEnd'; seasonEnd(s); return; }
  s.round++; s.phase = 'week'; startWeek(s);
  if (s.round === 20) news(s, 'ウインターブレークが明けました。後半戦がはじまります');
}
function seasonEnd(s) {
  const t = standings(s.fixtures), mine = t.find((x) => x.id === s.me.club);
  news(s, `シーズン終了。${club(s.me.club).short}は ${mine.rank}位（勝点${mine.pts}）`);
}

// ---- 成長：成長ポイントで能力を 1 上げる ----
export function grow(s, key) {
  const me = s.me, v = me.attrs[key]; if (v == null || v >= 99) return false;
  const c = costFor(key, v, me.pos); if (me.gp < c) return false;
  me.gp -= c; me.attrs[key] = v + 1; me.ovr = overall(me.attrs, me.pos);
  return true;
}

// ---- 表示用 ----
export const avgRating = (x) => (x.rn ? x.rsum / x.rn : null);
export const table = (s) => standings(s.fixtures);
export const scorers = (s, k = 0, n = 20) => ranking(s.stats, k, n);
export const fullName = (me) => `${me.last} ${me.first}`;
export function news(s, text) { s.news.unshift({ date: today(s), text }); s.news.length = Math.min(s.news.length, 60); }
export const lineName = (pos) => lineOf(pos);
