// キャリアの状態と1週間の流れ。画面（DOM）は持たない。状態はそのまま JSON でセーブできる
// 流れ：選手作成 → 入団オファー → 週ごとに [ 練習 → （メンバー発表 → 試合 → 結果）× その週の自分の試合 ] → シーズン終了
// 週の試合：J1（土曜）と、カップ戦（水曜。ルヴァンカップ・天皇杯）。自分のクラブが出ない試合は、日付の順に裏で計算する
// phase：'offers' | 'week'（練習の前）| 'trained'（発表の前。week.cur が次の試合）| 'announced'（試合の前）| 'played'（結果を見たあと）| 'done'（週の試合が終わった）| 'seasonEnd'
import { makeRng, normal, chance, shuffle, pickWeighted, pick, clamp } from './rng.js';
import { overall, makeAttrs, costFor, ageMult, lineOf } from './attrs.js';
import * as SK from './skills.js';
import { D, club, roster, player, isJ1, applyWorld } from './data.js';
import * as SEASON from './season.js';
import { leagueSchedule, addDays, parse } from './schedule.js';
import { strengthOf, simScore, pickScorers, addStat, standings, ranking } from './league.js';
import { makeCups, simLeg, resolveTie, advance, CUP } from './cups.js';
import { playOwnMatch } from './match.js';

export const VERSION = 1;
export const COND = ['', '絶不調', '不調', 'ふつう', '好調', '絶好調'];
export const ROLE = { start: '先発', bench: 'ベンチ', out: 'メンバー外', inj: 'けがで欠場', susp: '出場停止' };
export const COMP = { j1: 'J1', levain: 'ルヴァンカップ', emperor: '天皇杯' };

// 乱数を使う処理は、状態の乱数の位置から始めて、終わったら位置を戻す
function withRng(s, fn) { const r = makeRng(s.rng); const out = fn(r); s.rng = r.state(); return out; }
export const withRngPublic = withRng;

// ---- 選手作成 ----
// profile：{ last, first, back, pos, foot('R'|'L'|'B'＝両足), height, origin('hs'|'univ'), look:{...}, bonus:{能力:+n}（自由に振る10ポイント） }
export const ORIGIN = { hs: { age: 18, base: 52, name: '高卒' }, univ: { age: 22, base: 60, name: '大卒' } };
export const FREE_POINTS = 10, FREE_MAX = 4;     // 1つの能力に振れるのは +4 まで
// 両足（逆足がない）を選ぶと、自由に振れるポイントが3減る
export const BOTH_COST = 3;
export const freePoints = (foot) => FREE_POINTS - (foot === 'B' ? BOTH_COST : 0);
export const footName = (foot) => (foot === 'L' ? '左足' : foot === 'B' ? '両足' : '右足');

export function newCareer(profile, seed = Date.now() >>> 0) {
  applyWorld(null);   // ほかの選手は 26/27 の姿から
  const o = ORIGIN[profile.origin] || ORIGIN.hs;
  const attrs = makeAttrs(profile.pos, o.base, profile.height);
  for (const [k, v] of Object.entries(profile.bonus || {})) attrs[k] = clamp(attrs[k] + clamp(v, 0, FREE_MAX), 1, 99);
  const me = {
    last: profile.last, first: profile.first, back: profile.back, pos: profile.pos, foot: profile.foot, height: profile.height,
    origin: profile.origin, age: o.age, look: profile.look, attrs, ovr: overall(attrs, profile.pos), ovr0: 0,
    club: null, num: null, trust: 30, cond: 3, gp: 0, gpTotal: 0, inj: 0, susp: 0, suspC: 0, yellows: 0, awards: [], history: [], skills: [],
    season: emptyStats(), cup: emptyStats(), career: emptyStats(),
  };
  me.ovr0 = me.ovr;
  const s = { v: VERSION, rng: seed >>> 0, year: 2026, phase: 'offers', round: 1, me, profile: structuredClone(profile), offers: [], pending: [], world: null, fixtures: [], stats: {}, log: [], news: [], week: null, createdAt: Date.now() };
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
// 好きなクラブを選ぶ（オファーのほかに。ゆうてぃー「希望のチームに入れる選択肢が欲しい」）：そのクラブの空き番号と出場の見込み
export const offerAt = (s, clubId) => offerFor(null, clubId, s.me);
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
// r があるとき（毎週の発表）：ほかの選手は 6% でいない（けが・出場停止）。rot：カップ戦の早いラウンドは主力（出場の割合 0.55 以上）を休ませる
function depth(clubId, me, r, rot = 0) {
  const jit = () => (r ? normal(r) * 1.2 : 0), base = score(me.ovr, me.trust, me.cond);
  let best = null;
  for (const { g, pen, slots } of groupsFor(clubId, me.pos)) {
    const peers = roster(clubId).filter((p) => GROUP[p.pos_detail] === g && !(r && r() < 0.06)).map((p) => score(p.ovr, 35 + 45 * p.share, 3) - (p.share >= 0.55 ? rot : 0) + jit());
    const mine = base + pen + jit(), rank = peers.filter((x) => x > mine).length, bench = benchSlots(slots, g);
    const key = rank < slots ? 0 : rank < slots + bench ? 1 : 2;   // 先発 → ベンチ → それ以外
    const v = { rank, slots, bench, g, key };
    if (!best || key < best.key || (key === best.key && rank - slots < best.rank - best.slots)) best = v;
  }
  return best;
}

export function announce(s) {
  if (s.phase !== 'trained') return s.week.cur?.role;
  const me = s.me, m = s.week.cur;
  withRng(s, (r) => {
    if (me.inj > 0) { m.role = 'inj'; return; }
    if (m.comp === 'j1' && me.susp > 0) { m.role = 'susp'; me.susp--; return; }
    if (m.comp !== 'j1' && me.suspC > 0) { m.role = 'susp'; me.suspC--; return; }
    // カップ戦の早いラウンド（ルヴァンの1〜3回戦、天皇杯の2・3回戦）は、主力を休ませて若手を使う
    const rot = m.comp === 'j1' ? 0 : m.si <= (m.comp === 'levain' ? 2 : 1) ? 4 : 1;
    const { rank, slots, bench, g } = depth(me.club, me, r, rot);
    m.role = rank < slots ? 'start' : rank < slots + bench ? 'bench' : 'out';
    m.rank = rank + 1; m.slots = slots; m.group = g;
  });
  s.phase = 'announced';
  if (m.role === 'start' && !me.career.starts) news(s, 'はじめての先発に選ばれました');
  return m.role;
}

// ---- 入団・シーズンの準備 ----
export function join(s, clubId, num) {
  const me = s.me; me.club = clubId; me.num = num; me.trust = 30; me.contract = { years: 3, salary: SEASON.salaryOf(me.ovr, me.age) };
  setupSeason(s, [...D.clubs].sort((a, b) => b.strength - a.strength).slice(0, 2).map((c) => c.id));
  s.offers = []; delete s.profile;
  news(s, `${club(clubId).name}に入団しました。背番号は${num}`);
}
const monday = (date) => { const d = parse(date).getDay(); return addDays(date, -((d + 6) % 7)); };
// 1シーズンの予定を、週ごとにまとめる。s.weeks：[{ mon:月曜, items:[{ comp:'j1', r, date } | { comp:'levain'|'emperor', si, li, date }] }]
export function setupSeason(s, seeds) {
  withRng(s, (r) => {
    s.fixtures = leagueSchedule(D.clubs.map((c) => c.id), s.year, r).map((f) => ({ ...f, hg: null, ag: null }));
    s.cups = makeCups(r, s.year, seeds);
  });
  const items = [];
  for (let k = 1; k <= 38; k++) items.push({ comp: 'j1', r: k, date: s.fixtures.find((f) => f.r === k).date });
  for (const comp of ['levain', 'emperor']) s.cups[comp].stages.forEach((st, si) => st.dates.forEach((date, li) => items.push({ comp, si, li, date })));
  items.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.comp === 'j1' ? 1 : -1));
  const weeks = new Map();
  for (const it of items) { const mon = monday(it.date); if (!weeks.has(mon)) weeks.set(mon, { mon, items: [] }); weeks.get(mon).items.push(it); }
  s.weeks = [...weeks.values()].sort((a, b) => (a.mon < b.mon ? -1 : 1));
  s.wk = 0; s.round = 1; s.stats = {}; s.mstats = {}; s.mrat = []; s.log = [];
  Object.assign(s.me, { season: emptyStats(), cup: emptyStats(), yellows: 0 });
  s.phase = 'week'; startWeek(s);
}
const itemKey = (it) => (it.comp === 'j1' ? `j1:${it.r}` : `${it.comp}:${it.si}:${it.li}`);
function startWeek(s) {
  const w = s.weeks[s.wk], lg = w.items.find((i) => i.comp === 'j1');
  if (lg) s.round = lg.r;
  s.week = { mon: w.mon, train: null, cur: null, results: [], done: [] };
}
// その日の試合に、自分のクラブが出るなら、その試合
function myMatchOf(s, it) {
  const c = s.me.club;
  if (it.comp === 'j1') { const f = s.fixtures.find((x) => x.r === it.r && (x.h === c || x.a === c)); return f ? { comp: 'j1', r: it.r, date: f.date, h: f.h, a: f.a, key: itemKey(it), role: null } : null; }
  const st = s.cups[it.comp].stages[it.si], t = (st.ties || []).find((x) => x.a === c || x.b === c);
  if (!t) return null;
  const leg = t.legs[it.li];
  return { comp: it.comp, si: it.si, li: it.li, date: leg.date, h: leg.h, a: leg.a, key: itemKey(it), role: null, stage: st.name, legs: t.legs.length };
}
export const matchFx = (s, m) => (m.comp === 'j1' ? s.fixtures.find((f) => f.r === m.r && f.h === m.h) : s.cups[m.comp].stages[m.si].ties.find((t) => t.legs[m.li].h === m.h && t.legs[m.li].a === m.a).legs[m.li]);
export const matchTie = (s, m) => (m.comp === 'j1' ? null : s.cups[m.comp].stages[m.si].ties.find((t) => t.legs[m.li].h === m.h && t.legs[m.li].a === m.a));
export const matchLabel = (m) => (m.comp === 'j1' ? `J1 第${m.r}節` : `${COMP[m.comp]} ${m.stage}${m.legs > 1 ? `（第${m.li + 1}戦）` : ''}`);
const strOf = (s) => (id) => strengthOf(id, s.me);
// ある日の試合を計算する（skipMine：自分の試合は飛ばす）。J1 は得点者も
function simItem(s, r, it, skipMine) {
  const c = s.me.club, str = strOf(s);
  if (it.comp === 'j1') {
    for (const f of s.fixtures) {
      if (f.r !== it.r || f.hg != null || (skipMine && (f.h === c || f.a === c))) continue;
      [f.hg, f.ag] = simScore(r, str(f.h), str(f.a));
      for (const [id, n] of [[f.h, f.hg], [f.a, f.ag]]) for (const x of pickScorers(r, id, n)) { addStat(s.stats, x.s, 0); addStat(s.stats, x.a, 1); addStat(s.mstats, x.s, 0); addStat(s.mstats, x.a, 1); }
    }
    return;
  }
  const cup = s.cups[it.comp], st = cup.stages[it.si];
  for (const t of st.ties || []) { const l = t.legs[it.li]; if (l.hg == null && !(skipMine && (t.a === c || t.b === c))) simLeg(r, l, st, str); }
  if (it.li === st.dates.length - 1) for (const t of st.ties || []) resolveTie(r, t, st, str);
  advance(r, cup);
}
// 週の中で、次の自分の試合を探す（それより前の、自分の出ない試合は計算していく）
function findNext(s, r) {
  for (const it of s.weeks[s.wk].items) {
    if (s.week.done.includes(itemKey(it))) continue;
    const m = myMatchOf(s, it); if (m) return m;
    simItem(s, r, it, false); s.week.done.push(itemKey(it));
  }
  return null;
}
function step(s) {
  const m = withRng(s, (r) => findNext(s, r));
  s.week.cur = m; s.phase = m ? 'trained' : 'done';
}
// 今日の日付：練習の前は火曜、発表の前は試合の前の日、試合の前と後は試合の日、週の終わりは日曜
export function today(s) {
  if (!s.week) return `${s.year}-07-20`;
  const m = s.week.cur;
  if (s.phase === 'week') return addDays(s.week.mon, 1);
  if (s.phase === 'trained' && m) return addDays(m.date, parse(m.date).getDay() === 3 ? 0 : -1);
  if ((s.phase === 'announced' || s.phase === 'played') && m) return m.date;
  return addDays(s.week.mon, 6);
}

// 練習（ミニゲームができるまでの仮）：週に1回、メニューを選ぶと結果が出る。
// 仕様書の「練習は1回 3〜6 ポイント」の週2回ぶんとして、成長ポイント 6〜12（年齢の倍率つき）、信頼度 −2〜+4。けがのあいだはリハビリ（2ポイント）
export const TRAINING = {
  shoot: { name: 'シュート練習', keys: ['sht', 'cmp', 'pow'] },
  pass: { name: 'パス回し', keys: ['spa', 'ctl', 'off'] },
  trap: { name: 'トラップ', keys: ['ctl', 'drb', 'cmp'] },   // 2026-12-17、Gemini（practice-spec/BRIEF2.md）
  duel: { name: '1対1', keys: ['drb', 'acc', 'tkl'] },
  defense: { name: '守備の確認', keys: ['def', 'tkl', 'hed'] },
  physical: { name: 'フィジカル', keys: ['spd', 'sta', 'phy'] },
  gk: { name: 'セービング', keys: ['gkr', 'gkc', 'gkp'] },
  pk: { name: 'PK ストップ', keys: ['gkr', 'gkc', 'gkp'] },
};
// GK とフィールドの選手で出すメニュー（練習の画面）
export const GK_TRAINING = ['gk', 'pk', 'pass', 'physical'];
export const trainingFor = (pos) => Object.keys(TRAINING).filter((k) => (pos === 'GK' ? GK_TRAINING.includes(k) : !['gk', 'pk'].includes(k)));
// played：練習のミニゲームを遊んだときの結果 { score:0〜100, stats, summary }（src/practice）。ないときは能力とコンディションから自動で決める
export function train(s, menu, played = null) {
  if (s.phase !== 'week') return s.week.train;
  const me = s.me;
  let res;
  if (me.inj > 0) res = { menu: 'rehab', name: 'リハビリ', score: null, gp: 2, trust: 0, cond: 0 };
  else {
    const t = TRAINING[menu] || TRAINING.pass;
    res = withRng(s, (r) => {
      const lv = t.keys.reduce((a, k) => a + me.attrs[k], 0) / t.keys.length;
      const auto = Math.round(clamp(50 + (lv - me.ovr) * 1.2 + (me.cond - 3) * 6 + normal(r) * 14, 5, 100));
      const sc = Number.isFinite(played?.score) ? Math.round(clamp(played.score, 0, 100)) : auto;
      const gp = Math.round((6 + 6 * sc / 100) * ageMult(me.age));
      const dt = clamp(Math.round((sc - 40) / 15), -2, 4);
      let dc = 0; if (sc >= 75 && chance(r, 0.5)) dc = 1; else if (sc < 30 && chance(r, 0.4)) dc = -1;
      const inj = chance(r, 0.003) ? pick(r, [1, 1, 2]) : 0;
      return { menu, name: t.name, score: sc, gp, trust: dt, cond: dc, inj, ...(played ? { played: true, summary: played.summary || '', stats: played.stats || {} } : {}) };
    });
    if (res.inj) { me.inj = res.inj; news(s, `練習中にけが。全治${res.inj}週間`); }
  }
  me.gp += res.gp; me.gpTotal += res.gp; me.trust = clamp(me.trust + res.trust, 0, 100); me.cond = clamp(me.cond + res.cond, 1, 5);
  s.week.train = res; step(s);
  return res;
}

// 試合：その日のほかの試合と、自分の試合を計算する
// eng：3Dの試合（試合エンジン）で遊んだ結果（career/live.js の liveResult）。{ noEntry } はベンチで出番がなかった。ないときは簡易計算
export function playRound(s, eng = null) {
  if (s.phase !== 'announced') return s.week.results[s.week.results.length - 1];
  const me = s.me, m = s.week.cur, it = s.weeks[s.wk].items.find((x) => itemKey(x) === m.key);
  const res = withRng(s, (r) => {
    simItem(s, r, it, true);
    const fx = matchFx(s, m), str = strOf(s), opp = fx.h === me.club ? fx.a : fx.h;
    const cupSt = m.comp === 'j1' ? null : s.cups[m.comp].stages[m.si];
    const x = eng && !eng.noEntry ? { ...eng, r: m.r ?? 0, date: m.date }
      : playOwnMatch(r, { me, fx: { r: m.r ?? 0, date: m.date, h: fx.h, a: fx.a }, myStr: str(me.club), oppStr: isJ1(opp) ? str(opp) : club(opp).strength,
        role: ['inj', 'susp'].includes(m.role) || eng?.noEntry ? 'out' : m.role, trust: me.trust, neutral: !!cupSt?.final });
    x.role = m.role; x.comp = m.comp; x.label = matchLabel(m); x.r = m.r ?? null; x.stage = m.stage ?? null; x.li = m.li ?? 0; x.hid = fx.h; x.aid = fx.a;   // x.a はアシストの数なので、クラブは hid・aid
    fx.hg = x.hg; fx.ag = x.ag;
    if (m.comp === 'j1') for (const g of x.goals) { addStat(s.stats, g.s, 0); addStat(s.stats, g.a, 1); addStat(s.mstats, g.s, 0); addStat(s.mstats, g.a, 1); }
    else {
      if (it.li === cupSt.dates.length - 1) for (const t of cupSt.ties) resolveTie(r, t, cupSt, str);
      advance(r, s.cups[m.comp]);
      const t = matchTie(s, m);
      if (t.w) { x.tie = { w: t.w, et: t.et || null, pk: t.pk || null, won: t.w === me.club, final: !!cupSt.final }; }
    }
    // けが：出場時間に応じて（90分で約1.4%。調子が悪いと少し上がる）
    if (x.min > 0 && chance(r, (0.014 + (me.cond <= 2 ? 0.008 : 0)) * x.min / 90)) x.inj = pick(r, [1, 1, 2, 2, 3, 4, 6]);
    return x;
  });
  s.week.done.push(m.key);
  // 記録・信頼度・成長ポイント・コンディション・出場停止
  const st = [m.comp === 'j1' ? me.season : me.cup, me.career];
  if (res.min > 0) for (const x of st) { x.apps++; x.min += res.min; x.g += res.g; x.a += res.a; x.yellow += res.yellow; if (res.role === 'start') x.starts++; if (res.rating != null) { x.rsum += res.rating; x.rn++; } }
  if (m.comp === 'j1') { addStat(s.mstats, 'me', 0, 0); if (res.rating != null) s.mrat.push(res.rating); }
  let dTrust = 0, gp = 0;
  if (res.rating != null) {
    dTrust = clamp(Math.round((res.rating - 6.0) * 7), -5, 7) + (res.role === 'start' && res.rating >= 7 ? 1 : 0);
    gp = Math.round((res.min / 90) * Math.max(2, 6 + (res.rating - 6) * 6) * ageMult(me.age));
  } else if (res.min > 0) gp = 1;
  if (res.red) { dTrust -= 3; if (m.comp === 'j1') me.susp += 1; else me.suspC += 1; news(s, `${res.label}で退場。次の${m.comp === 'j1' ? 'J1' : 'カップ戦'}は出場停止`); }
  if (res.yellow && m.comp === 'j1') { me.yellows += res.yellow; if (me.yellows % 4 === 0) { me.susp += 1; news(s, `警告が${me.yellows}枚になり、次のJ1は出場停止`); } }
  if (res.inj) { me.inj = res.inj; news(s, `${res.label}でけが。全治${res.inj}週間`); }
  me.trust = clamp(me.trust + dTrust, 0, 100); me.gp += gp; me.gpTotal += gp;
  withRng(s, (r) => { const p = r(); me.cond = clamp(me.cond + (p < 0.22 ? -1 : p > 0.8 ? 1 : 0) - (res.min >= 85 && chance(r, 0.2) ? 1 : 0), 1, 5); });
  res.dTrust = dTrust; res.gp = gp; res.year = s.year; res.skills = SK.learn(s, news).map((x) => x.name);
  s.week.results.push(res); s.log.push(res); s.phase = 'played';
  if (res.g > 0 && me.career.g === res.g) news(s, `プロ初ゴール！ ${club(res.opp).short}戦`);
  if (res.rating != null && res.rating >= 8) news(s, `${club(res.opp).short}戦で評価点 ${res.rating.toFixed(1)}。チームの勝利に大きく貢献`);
  if (res.tie) news(s, res.tie.won ? (res.tie.final ? `${COMP[m.comp]}で優勝！` : `${COMP[m.comp]}、${m.stage}を勝ち抜けました`) : `${COMP[m.comp]}は${m.stage}で敗退しました`);
  if (res.tie?.final && res.tie.won) me.awards.push({ year: s.year, name: `${COMP[m.comp]}優勝`, title: true });
  return res;
}
// 結果を見たあと：同じ週の次の試合へ（なければ週の終わり）
export function next(s) { if (s.phase === 'played') step(s); }

export function nextWeek(s) {
  if (s.phase === 'played') step(s);
  if (s.phase !== 'done') return;
  const me = s.me, prev = s.week.mon;
  if (me.inj > 0) { me.inj--; me.trust = clamp(me.trust - 1, 0, 100); if (!me.inj) news(s, 'けがが治りました。練習に戻ります'); }
  s.wk++;
  if (s.wk >= s.weeks.length) { monthMVP(s, prev); s.phase = 'seasonEnd'; seasonEnd(s); return; }
  startWeek(s); s.phase = 'week';
  if (s.week.mon.slice(0, 7) !== prev.slice(0, 7)) monthMVP(s, prev);
  // 冬の移籍の窓：J1 の後半戦の最初の週。決めごと（オファー）は4週で消える
  s.pending = (s.pending || []).filter((p) => p.until == null || p.until > s.wk);
  if (s.weeks[s.wk].items.some((i) => i.comp === 'j1' && i.r === 20)) { const n = s.pending.length; SEASON.winterWindow(s); s.pending.slice(n).forEach((p) => { p.until = s.wk + 4; }); }
  if (s.round === 20 && s.weeks[s.wk].items.some((i) => i.comp === 'j1' && i.r === 20)) news(s, 'ウインターブレークが明けました。J1の後半戦がはじまります');
}
// 月間MVP：その月の J1 の得点・アシスト。自分は3試合以上出て、平均評価点も見る
function monthMVP(s, mon) {
  const st = s.mstats; s.mstats = {};
  const rat = s.mrat; s.mrat = [];
  const month = +mon.slice(5, 7);
  const cand = Object.entries(st).filter(([id]) => id !== 'me').map(([id, v]) => ({ id, sc: v[0] + 0.6 * v[1] }));
  if (!cand.length) return;
  const mine = st.me, avg = rat.length ? rat.reduce((a, b) => a + b, 0) / rat.length : 0;
  if (rat.length >= 3) cand.push({ id: 'me', sc: (mine?.[0] || 0) + 0.6 * (mine?.[1] || 0) + (avg - 6.6) * 3 });
  cand.sort((a, b) => b.sc - a.sc);
  const top = cand[0];
  if (top.id === 'me') { s.me.awards.push({ year: s.year, name: `月間MVP（${month}月）` }); news(s, `${month}月の月間MVPに選ばれました！`); }
  else { const p = player(top.id); if (p) news(s, `${month}月の月間MVPは ${p.name}（${club(p.club).short}）`); }
}
function seasonEnd(s) {
  const t = standings(s.fixtures), mine = t.find((x) => x.id === s.me.club);
  s.pending = [];
  news(s, `シーズン終了。${club(s.me.club).short}は ${mine.rank}位（勝点${mine.pts}）。優勝は${club(t[0].id).short}`);
  const a = (s.lastAwards = SEASON.seasonAwards(s));
  for (const m of a.mine) news(s, `表彰：${m}`);
}
// シーズン終了 → オフシーズン（決めごと）→ 次のシーズン。引退は decide か retire
export const offseason = (s) => { if (s.phase === 'seasonEnd') SEASON.offseason(s); };
export const decide = (s, i, choice) => SEASON.decide(s, i, choice);
export const startSeason = (s) => SEASON.startSeason(s);
export const retire = (s) => SEASON.retire(s);
export const legend = (me) => SEASON.legend(me);
export function requestMove(s) { if (s.me.wantMove) return false; s.me.wantMove = true; s.me.trust = clamp(s.me.trust - 10, 0, 100); news(s, '移籍希望を出しました。次の移籍の窓でオファーが増えます'); return true; }

// ---- 成長：成長ポイントで能力を 1 上げる ----
export const AGE_LOCK = 31, LOCKED = ['spd', 'acc', 'sta', 'jmp'];  // 31歳からは速さ・スタミナ・ジャンプは上げられない（衰えるだけ）
export const locked = (me, key) => me.age >= AGE_LOCK && LOCKED.includes(key);
export function grow(s, key) {
  const me = s.me, v = me.attrs[key]; if (v == null || v >= 99 || locked(me, key)) return false;
  const c = costFor(key, v, me.pos); if (me.gp < c) return false;
  me.gp -= c; me.attrs[key] = v + 1; me.ovr = overall(me.attrs, me.pos);
  SK.learn(s, news);
  return true;
}

// ---- 表示用 ----
export const avgRating = (x) => (x.rn ? x.rsum / x.rn : null);
export const table = (s) => standings(s.fixtures);
export const scorers = (s, k = 0, n = 20) => ranking(s.stats, k, n);
export const fullName = (me) => `${me.last} ${me.first}`;
export function news(s, text) { s.news.unshift({ date: today(s), text }); s.news.length = Math.min(s.news.length, 80); }
export const lineName = (pos) => lineOf(pos);
export const leagueFixture = (s, r) => s.fixtures.find((f) => f.r === r && (f.h === s.me.club || f.a === s.me.club));
export const roundFixtures = (s, r) => s.fixtures.filter((f) => f.r === r);
// 今週、次にある自分の試合（計算はしない。カップ戦の組み合わせが決まっていなければ出ない）
export function upcoming(s) {
  if (s.week?.cur && s.phase !== 'played') return s.week.cur;
  for (const it of s.weeks?.[s.wk]?.items || []) { if (s.week.done.includes(itemKey(it))) continue; const m = myMatchOf(s, it); if (m) return m; }
  return null;
}
export const lastResult = (s) => s.week?.results?.[s.week.results.length - 1] || null;
// 同じ日のほかの試合（結果画面の「他会場」）
export function othersOf(s, res) {
  if (res.comp === 'j1') return s.fixtures.filter((f) => f.r === res.r && f.h !== res.hid && f.a !== res.hid);
  const cup = s.cups[res.comp], st = cup.stages.find((x) => x.name === res.stage);
  return (st?.ties || []).filter((t) => t.a !== s.me.club && t.b !== s.me.club).map((t) => t.legs[res.li]);
}
