// シーズンのつなぎ：表彰 → オフシーズン（年齢・成長と衰え・ほかの選手の引退と新人と移籍・契約・移籍のオファー・背番号の打診・引退の打診）→ 次のシーズン
// 冬（1月、ウインターブレーク明け）にも移籍のオファーと、出場が少ないときの期限付き移籍の打診。引退すると殿堂へ（レジェンド度）
import { normal, chance, shuffle, pick, pickWeighted, randInt, clamp } from './rng.js';
import { D, club, roster, player, applyWorld, packRookie } from './data.js';
import { standings, ranking } from './league.js';
import { makeAttrs, overall, lineOf } from './attrs.js';
import * as C from './career.js';

// ---- 年俸（表示と記録だけ）：総合力から。万円 ----
export const salaryOf = (ovr, age) => Math.round((360 * 1.08 ** (ovr - 50) * (age <= 20 ? 0.8 : 1)) / 10) * 10;
export const yen = (man) => (man >= 10000 ? `${(man / 10000).toFixed(man % 10000 ? 1 : 0)}億円` : `${man.toLocaleString()}万円`);

// ---- 表彰（シーズン終了） ----
// 選手の「今季の点」：ゴール・アシスト・総合力・クラブの順位・出場。自分は平均評価点も
function seasonScore(s, id, t) {
  if (id === 'me') {
    const me = s.me, ss = me.season, rank = t.find((x) => x.id === me.club).rank, avg = C.avgRating(ss) ?? 6;
    return ss.g + 0.7 * ss.a + me.ovr * 0.12 + (21 - rank) * 0.08 + (avg - 6.3) * 6 * Math.min(1, ss.apps / 34) + (ss.apps / 38) * 2;
  }
  const p = player(id), st = s.stats[id] || [0, 0], rank = t.find((x) => x.id === p.club)?.rank ?? 20;
  return st[0] + 0.7 * st[1] + p.ovr * 0.12 + (21 - rank) * 0.08 + p.share * 2;
}
export function seasonAwards(s) {
  const t = standings(s.fixtures), me = s.me, ss = me.season;
  const elig = (id, min = 0.55) => (id === 'me' ? ss.apps >= 20 : (player(id)?.share ?? 0) >= min);
  const pool = [...D.players.map((p) => p.id), 'me'];
  const sc = new Map(pool.map((id) => [id, seasonScore(s, id, t)]));
  const best = (ids) => ids.sort((a, b) => sc.get(b) - sc.get(a))[0] ?? null;
  const posOf = (id) => (id === 'me' ? me.pos : player(id).pos_detail), ageOf = (id) => (id === 'me' ? me.age : player(id).age);
  const lineOfId = (id) => { const p = posOf(id); return p === 'GK' ? 'GK' : ['CB', 'SB'].includes(p) ? 'DF' : ['DMF', 'CMF', 'OMF'].includes(p) ? 'MF' : 'FW'; };
  const e = pool.filter((id) => elig(id));
  const best11 = [];
  for (const [ln, n] of [['GK', 1], ['DF', 4], ['MF', 4], ['FW', 2]]) best11.push(...e.filter((id) => lineOfId(id) === ln).sort((a, b) => sc.get(b) - sc.get(a)).slice(0, n));
  const out = {
    year: s.year, champion: t[0].id,
    mvp: best(e.filter((id) => id === 'me' ? ss.apps >= 25 : true)),
    scorer: ranking({ ...s.stats }, 0, 1)[0] || null, assist: ranking({ ...s.stats }, 1, 1)[0] || null,
    best11, young: best(pool.filter((id) => ageOf(id) <= 21 && elig(id, 0.3) && (id !== 'me' || ss.apps >= 15))),
  };
  const mine = [];
  if (t[0].id === me.club && ss.apps > 0) mine.push({ name: 'J1優勝', title: true });
  if (out.mvp === 'me') mine.push({ name: '最優秀選手（MVP）' });
  if (out.scorer?.id === 'me') mine.push({ name: `得点王（${out.scorer.g}ゴール）` });
  if (out.assist?.id === 'me') mine.push({ name: `アシスト王（${out.assist.a}アシスト）` });
  if (best11.includes('me')) mine.push({ name: 'ベストイレブン' });
  if (out.young === 'me') mine.push({ name: 'ベストヤングプレーヤー' });
  for (const m of mine) me.awards.push({ year: s.year, ...m });
  out.mine = mine.map((m) => m.name);
  return out;
}

// ---- 移籍のオファー ----
// 関心度：総合力がクラブの戦力にどれだけ近いか（上位クラブほど厳しい）、直近10試合の平均評価点、出場数。移籍希望を出すと増える
export function transferOffers(s, window) {
  const me = s.me, recent = s.log.filter((x) => x.rating != null).slice(-10), avg = recent.length ? recent.reduce((a, x) => a + x.rating, 0) / recent.length : 6.0;
  const apps = me.season.apps + (window === 'summer' ? 0 : 0);
  const out = [];
  return C.withRngPublic(s, (r) => {
    for (const c of D.clubs) {
      if (c.id === me.club) continue;
      const gap = me.ovr - (c.strength - 5 + Math.max(0, c.strength - 72) * 0.6);
      const want = gap * 0.45 + (avg - 6.3) * 2.5 + Math.min(apps, 20) / 20 * 1.2 + (me.wantMove ? 1.2 : 0) - (me.age >= 32 ? (me.age - 31) * 0.5 : 0);
      const p = 1 / (1 + Math.exp(-want)) * (window === 'winter' ? 0.12 : 0.22) * (me.wantMove ? 1.8 : 1);
      if (chance(r, p)) out.push(c.id);
    }
    return shuffle(r, out).slice(0, 3).map((id) => offerTo(r, s, id, 'transfer'));
  });
}
function offerTo(r, s, clubId, kind) {
  const me = s.me, used = new Set(roster(clubId).map((p) => p.num)), nums = [];
  for (let n = 2; n <= 50 && nums.length < 8; n++) if (!used.has(n) && !(me.pos !== 'GK' && [1, 21, 31, 41].includes(n))) nums.push(n);
  const years = kind === 'loan' ? 0 : randInt(r, me.age >= 31 ? 1 : 2, me.age >= 31 ? 2 : 4);
  const sal = Math.round(salaryOf(me.ovr, me.age) * (kind === 'loan' ? 1 : 1.05 + r() * 0.35) / 10) * 10;
  return { club: clubId, kind, years, salary: sal, nums, outlook: C.outlook(clubId, { ...me, club: clubId, trust: 40, cond: 3 }), strength: +club(clubId).strength.toFixed(1) };
}
// 期限付き移籍の打診（冬）：出場が少なく、下のほうのクラブで出番がありそうなとき
function loanOffer(s) {
  const me = s.me; if (me.season.apps >= 6 || me.age > 24) return null;
  return C.withRngPublic(s, (r) => {
    const cands = D.clubs.filter((c) => c.id !== me.club && c.strength < club(me.club).strength).map((c) => c.id);
    const good = cands.filter((id) => ['start', 'bench'].includes(C.outlook(id, { ...me, club: id, trust: 45, cond: 3 })));
    if (!good.length) return null;
    return offerTo(r, s, pick(r, good), 'loan');
  });
}

// ---- 冬の移籍の窓（J1 第20節の週のはじめに呼ぶ） ----
export function winterWindow(s) {
  const offers = transferOffers(s, 'winter'), loan = loanOffer(s);
  if (loan) s.pending.push({ type: 'loan', offers: [loan] });
  if (offers.length) s.pending.push({ type: 'transfer', window: 'winter', offers });
  if (loan || offers.length) C.news(s, loan ? 'クラブから期限付き移籍を打診されました' : `${offers.length}つのクラブから移籍のオファーが届きました`);
}

// ---- オフシーズン：年齢・成長と衰え・ほかの選手・契約・オファー・背番号・引退の打診 ----
export function offseason(s) {
  const me = s.me, t = standings(s.fixtures), top2 = t.slice(0, 2).map((x) => x.id);
  me.history.push({ year: s.year, club: me.club, num: me.num, age: me.age, ovr: me.ovr, apps: me.season.apps, starts: me.season.starts, g: me.season.g, a: me.season.a, avg: C.avgRating(me.season), capps: me.cup.apps, cg: me.cup.g, rank: t.find((x) => x.id === me.club).rank, awards: s.lastAwards?.mine || [] });
  me.peak = Math.max(me.peak || 0, me.ovr);
  // 期限付き移籍から戻る
  if (me.loan) { C.news(s, `期限付き移籍を終えて、${club(me.loan.from).short}に戻りました`); me.club = me.loan.from; me.num = me.loan.num; me.loan = null; me.trust = 45; }
  // 年齢と衰え：31歳から速さが少しずつ、33歳から速さとスタミナ（仕様書の 1〜3 では総合力がほとんど下がらないので強めた）、35歳からは体のすべてと技術も
  me.age++;
  C.withRngPublic(s, (r) => {
    const down = (keys, lo, hi) => { for (const k of keys) if (me.attrs[k] != null) me.attrs[k] = Math.max(20, me.attrs[k] - randInt(r, lo, hi)); };
    if (me.age >= 31 && me.age < 33) down(['spd', 'acc'], 1, 2);
    if (me.age >= 33 && me.age < 35) { down(['spd', 'acc', 'sta'], 3, 6); down(['jmp', 'phy'], 1, 3); }
    if (me.age >= 35) { down(['spd', 'acc', 'sta'], 5, 8); down(['jmp', 'phy'], 2, 4); down(Object.keys(me.attrs).filter((k) => !['spd', 'acc', 'sta', 'jmp', 'phy'].includes(k)), 0, 2); }
    worldStep(s, r);
  });
  me.ovr = overall(me.attrs, me.pos);
  s.seeds = top2; s.year++;
  // 契約
  me.contract.years--;
  s.pending = [];
  if (me.age >= 40) { s.pending.push({ type: 'retire', forced: true }); s.phase = 'offseason'; return; }
  if (me.age >= 33 && (me.ovr <= (me.peak || me.ovr) - 4 || me.ovr < 64)) s.pending.push({ type: 'retire', forced: false });
  const offers = transferOffers(s, 'summer');
  if (me.contract.years <= 0) {
    const keep = me.trust >= 40 || me.ovr >= club(me.club).strength - 3;
    if (keep) s.pending.push({ type: 'renew', years: me.age >= 31 ? 1 : 3, salary: Math.round(salaryOf(me.ovr, me.age) / 10) * 10 });
    else {
      if (!offers.length) offers.push(...C.withRngPublic(s, (r) => { const lows = [...D.clubs].sort((a, b) => a.strength - b.strength).slice(0, 8).map((c) => c.id).filter((id) => id !== me.club); return [offerTo(r, s, pick(r, lows), 'transfer')]; }));
      C.news(s, `${club(me.club).short}との契約が満了。契約は更新されませんでした`);
    }
    if (offers.length) s.pending.push({ type: 'transfer', window: 'summer', offers, must: !keep });
  } else if (offers.length) s.pending.push({ type: 'transfer', window: 'summer', offers });
  // 背番号の打診：活躍したら、空いている若い番号
  const avg = C.avgRating(me.season) ?? 0;
  if (avg >= 6.7 && me.season.apps >= 20 && me.num > 11) {
    const used = new Set(roster(me.club).map((p) => p.num)), want = { GK: [1], CB: [3, 4, 5, 2], SB: [2, 5, 3, 6], DMF: [6, 8, 7, 5], CMF: [8, 7, 6, 10], OMF: [10, 7, 8, 11], WG: [7, 11, 10, 9], CF: [9, 11, 10, 7] }[me.pos] || [10, 7];
    const nums = want.filter((n) => !used.has(n) && n < me.num);
    if (nums.length) s.pending.push({ type: 'number', nums });
  }
  me.wantMove = false;
  s.phase = 'offseason';
  C.news(s, `オフシーズン。${me.age}歳になりました（${s.year % 100}/${(s.year + 1) % 100}シーズンへ）`);
}

// オフシーズン・冬の決めごと。choice：transfer＝{ i: オファー, num }｜null（断る）、renew＝true/false、number＝番号｜null、retire＝true/false
export function decide(s, idx, choice) {
  const p = s.pending[idx], me = s.me; if (!p) return;
  s.pending.splice(idx, 1);
  if (p.type === 'retire') { if (choice || p.forced) return retire(s); C.news(s, '現役を続けることにしました'); return; }
  if (p.type === 'renew') {
    if (choice) { me.contract = { years: p.years, salary: p.salary }; C.news(s, `${club(me.club).short}と契約を更新しました（${p.years}年・${yen(p.salary)}）`); }
    else { me.contract.years = 0; const offers = transferOffers(s, 'summer'); if (!offers.length) offers.push(...C.withRngPublic(s, (r) => [offerTo(r, s, pick(r, D.clubs.filter((c) => c.id !== me.club)).id, 'transfer')])); s.pending.unshift({ type: 'transfer', window: 'summer', offers, must: true }); }
    return;
  }
  if (p.type === 'number') { if (choice) { C.news(s, `背番号を${me.num}から${choice}に変えました`); me.num = choice; } return; }
  if (p.type === 'transfer' || p.type === 'loan') {
    if (choice == null) { if (p.must) { s.pending.unshift(p); return; } C.news(s, p.type === 'loan' ? '期限付き移籍の打診を断りました' : 'オファーを断り、残ることにしました'); return; }
    const o = p.offers[choice.i];
    if (p.type === 'loan') { me.loan = { from: me.club, num: me.num }; C.news(s, `${club(o.club).name}へ期限付き移籍しました（シーズン終了まで）`); }
    else { me.contract = { years: o.years, salary: o.salary }; C.news(s, `${club(o.club).name}へ移籍しました（${o.years}年・${yen(o.salary)}）`); }
    me.club = o.club; me.num = choice.num ?? o.nums[0]; me.trust = 35; me.wantMove = false;
    s.pending = s.pending.filter((x) => x.type !== 'number' && x.type !== 'transfer' && x.type !== 'renew');   // 移籍したら、前のクラブの話はなくなる
  }
}
// 決めごとがすべて終わったら、次のシーズンへ
export function startSeason(s) {
  if (s.pending.length || s.phase !== 'offseason') return false;
  const me = s.me; me.trust = Math.round(me.trust * 0.6 + 20); me.cond = 3; me.inj = 0; me.susp = 0; me.suspC = 0; me.seasonStartOvr = me.ovr;
  C.setupSeason(s, s.seeds || []);
  C.news(s, `${s.year % 100}/${(s.year + 1) % 100}シーズンがはじまります`);
  return true;
}

// ---- 引退と殿堂 ----
// レジェンド度：出場・ゴール・アシスト・平均評価点・タイトル・表彰を点にして S〜D
export function legend(me) {
  const c = me.career, avg = C.avgRating(c) ?? 6;
  const aw = me.awards.reduce((a, x) => a + (x.title ? (x.name.startsWith('J1') ? 30 : 15) : x.name.startsWith('最優秀') ? 30 : x.name.startsWith('得点王') ? 18 : x.name.startsWith('アシスト王') ? 12 : x.name.startsWith('ベストイレブン') ? 10 : x.name.startsWith('ベストヤング') ? 8 : x.name.startsWith('月間') ? 3 : 0), 0);
  const pts = Math.round(c.apps * 0.6 + c.g * 2.5 + c.a * 1.8 + Math.max(0, avg - 6.2) * Math.min(c.apps, 300) * 0.5 + aw + Math.max(0, (me.peak || me.ovr) - 70) * 4);
  const grade = pts >= 700 ? 'S' : pts >= 450 ? 'A' : pts >= 260 ? 'B' : pts >= 120 ? 'C' : 'D';
  return { pts, grade };
}
export function retire(s) {
  const me = s.me, lg = legend(me);
  s.hall = { name: C.fullName(me), pos: me.pos, age: me.age, clubs: [...new Set(me.history.map((h) => h.club))], career: me.career, awards: me.awards, peak: me.peak || me.ovr, seasons: me.history.length, ...lg, at: Date.now(), look: me.look };
  s.phase = 'retired'; s.pending = [];
  C.news(s, `${me.age}歳で現役を引退しました。レジェンド度 ${lg.grade}`);
}

// ---- ほかの選手：成長と衰え・潜在の見直し・引退・移籍・新人 ----
const FAM = ['佐藤', '鈴木', '高橋', '田中', '伊藤', '渡辺', '山本', '中村', '小林', '加藤', '吉田', '山田', '佐々木', '山口', '松本', '井上', '木村', '林', '斎藤', '清水', '山崎', '森', '池田', '橋本', '阿部', '石川', '山下', '中島', '石井', '小川', '前田', '岡田', '長谷川', '藤田', '後藤', '近藤', '村上', '遠藤', '青木', '坂本'];
const GIV = ['大輝', '颯太', '蓮', '陸', '湊', '悠真', '大和', '陽翔', '海斗', '翔太', '拓海', '健太', '優斗', '亮', '駿', '輝', '隼人', '涼介', '直樹', '航', '光', '樹', '慎也', '和也', '晴', '凌', '奏太', '大翔', '悠斗', '蒼', '瑛太', '遼', '圭', '匠', '琉生', '快', '迅', '凪', '旭', '泰成'];
export const ROOKIE_NAMES = { FAM, GIV };   // テスト用（backname.js の読みの表がそろっているか）
const GROUP = { GK: 'GK', CB: 'CB', SB: 'SB', DMF: 'CM', CMF: 'CM', OMF: 'AM', SS: 'AM', WG: 'WG', CF: 'CF' };
const NEED = { GK: 3, CB: 5, SB: 4, CM: 6, AM: 4, WG: 3, CF: 3 };
const SLOT = { GK: 1, CB: 2.5, SB: 2, CM: 2.5, AM: 1.2, WG: 1.3, CF: 1.5 };
function worldStep(s, r) {
  const w = s.world || (s.world = { p: {}, add: [] });
  const rec = (p) => (w.p[p.id] ||= {});
  // 去年までにやめた新人は、セーブから消す（もとのデータの選手は { x } だけ残す）
  w.add = w.add.filter((n) => !w.p[n.id]?.x || (delete w.p[n.id], false));
  for (const id in w.p) if (w.p[id].x) w.p[id] = { x: 1 };
  if (!w.size) { w.size = {}; for (const b of D.base) w.size[b.club] = (w.size[b.club] || 0) + 1; }
  // 成長と衰え
  for (const p of D.players) {
    const o = rec(p), age = p.age + 1; let ovr = p.ovr, pot = p.pot;
    if (age <= 23) { ovr += Math.round((pot - ovr) * 0.3 + normal(r) * 1.2); pot += p.share >= 0.5 ? 1 : p.share < 0.15 ? -1 : 0; if (r() < 0.04) pot += 4; }
    else if (age <= 28) ovr += Math.round(Math.max(0, pot - ovr) * 0.4 + normal(r) * 0.9);
    else if (age <= 30) ovr += Math.round(normal(r) * 0.8);
    else if (age <= 32) ovr -= Math.round(1 + Math.abs(normal(r)) * 0.8);
    else ovr -= randInt(r, 1, 3);
    o.a = age; o.o = clamp(ovr, 40, 88); o.t = clamp(Math.max(pot, o.o), o.o, 94);
  }
  // 引退
  for (const p of D.players) {
    const o = rec(p), age = o.a, ovr = o.o;
    const pr = age >= 37 ? 0.85 : age >= 35 ? 0.45 : age >= 33 ? 0.15 + (ovr < 66 ? 0.25 : 0) : age >= 28 && ovr < 56 ? 0.35 : 0;
    if (chance(r, pr)) o.x = 1;
  }
  // 海外へ移籍：若くて力のある選手が、ときどき J1 を離れる（同じ選手がずっと上にいないように）
  const abroad = D.players.filter((p) => !rec(p).x && rec(p).a <= 28 && rec(p).o >= 78 && chance(r, 0.04 + (rec(p).o - 78) * 0.03));
  for (const p of abroad) { rec(p).x = 1; C.news(s, `${p.name}（${club(p.club).short}）が海外のクラブへ移籍`); }
  // 移籍（各クラブ2〜4人。出番の少ない選手は手薄なクラブへ、ときどき主力が強いクラブへ）
  applyWorld(w);
  const groupCount = (cid, g) => roster(cid).filter((p) => GROUP[p.pos_detail] === g).length;
  for (const c of D.clubs) {
    const out = shuffle(r, roster(c.id).filter((p) => p.share < 0.5 || r() < 0.08)).slice(0, randInt(r, 2, 4));
    for (const p of out) {
      const g = GROUP[p.pos_detail];
      const to = pickWeighted(r, D.clubs.filter((x) => x.id !== c.id), (x) => Math.max(0.2, NEED[g] + 1 - groupCount(x.id, g)) * (p.ovr >= 74 ? Math.exp((x.strength - 72) / 3) : 1));
      if (!to) continue;
      const used = new Set(roster(to.id).map((q) => q.num)); let n = p.num; while (used.has(n)) n = randInt(r, 13, 49);
      Object.assign(rec(p), { c: to.id, n });
    }
  }
  applyWorld(w);
  // 新人：ポジションごとに足りない人数と、はじめの人数になるまで
  let seq = w.add.length;
  for (const c of D.clubs) {
    const need = Object.entries(NEED).flatMap(([g, n]) => Array(Math.max(0, n - groupCount(c.id, g))).fill(g));
    while (roster(c.id).length + need.length < Math.max(30, w.size[c.id])) need.push(pick(r, ['CB', 'CM', 'AM', 'WG', 'CF', 'SB', 'GK']));
    for (const g of need) {
      const pos = { GK: 'GK', CB: 'CB', SB: 'SB', CM: pick(r, ['DMF', 'CMF']), AM: pick(r, ['OMF', 'SS']), WG: 'WG', CF: 'CF' }[g];
      const age = r() < 0.6 ? 18 : 22, ovr = clamp(Math.round((age === 18 ? 54 : 60) + normal(r) * 3), 46, 68), ht = Math.round((pos === 'GK' ? 186 : pos === 'CB' ? 183 : 176) + normal(r) * 4);
      const base = makeAttrs(pos === 'SS' ? 'OMF' : pos, ovr, ht), attrs = {};
      for (const k in base) attrs[k] = clamp(base[k] + Math.round(normal(r) * 2), 10, 95);
      const used = new Set(roster(c.id).map((q) => q.num)); let num = randInt(r, 24, 49); while (used.has(num)) num = randInt(r, 13, 60);
      const id = `n-${++seq}`;
      w.add.push(packRookie({ id, club: c.id, num, name: `${pick(r, FAM)} ${pick(r, GIV)}`, pos_detail: pos, foot: r() < 0.25 ? '左' : '右', age, height: ht,
        ovr: overall(attrs, pos === 'SS' ? 'OMF' : pos), pot: clamp(ovr + randInt(r, 6, 20), ovr, 92), attrs, rookie: s.year + 1 }));
      roster(c.id).push({ pos_detail: pos, num });   // 次の新人の番号とかぶらないように（applyWorld で作り直す）
    }
  }
  applyWorld(w);
  // 出場の割合（来季の序列の目安）：同じ枠の中で総合力の順に
  for (const c of D.clubs) for (const g of Object.keys(NEED)) {
    const ps = roster(c.id).filter((p) => GROUP[p.pos_detail] === g).sort((a, b) => b.ovr - a.ovr);
    ps.forEach((p, i) => { const sh = i < SLOT[g] ? 0.85 - i * 0.05 : i < SLOT[g] + 1.5 ? 0.45 : 0.12; rec(p).s = +(0.5 * sh + 0.5 * Math.min(p.share, 0.9)).toFixed(2); });
  }
  applyWorld(w);
}
