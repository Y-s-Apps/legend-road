// 自分の試合の簡易計算（試合エンジンができるまでの仮）。
// 結果は他会場と同じ式で決め、自分の出場時間・ゴール・アシスト・プレーの数を、ポジションと能力から出す。
// 評価点は仕様書「評価点」の表どおり：6.0 から、プレーごとに足し引きして 3.0〜10.0。15分未満は評価なし
// 試合エンジン（フェーズ3〜4）ができたら、ここで作る「プレーの数」を実際の試合から数えたものに置きかえる
import { poisson, normal, chance, randInt, clamp } from './rng.js';
import { K, HOME, AWAY, FORM_SD, GOAL_W, ASSIST_W, attackQ, passQ, pickScorers } from './league.js';

// ポジションごとの 90 分あたりの回数の目安
const RATE = {
  //        前へのパス 決定機のパス ドリブル シュート 奪取 空中戦 ファウル
  GK:  { fwd: 8,  key: 0.03, drb: 0.05, sht: 0,   tkl: 0.3, air: 0.5, foul: 0.1 },
  CB:  { fwd: 16, key: 0.08, drb: 0.3,  sht: 0.5, tkl: 1.8, air: 2.2, foul: 1.0 },
  SB:  { fwd: 14, key: 0.45, drb: 1.2,  sht: 0.4, tkl: 1.6, air: 0.8, foul: 0.9 },
  DMF: { fwd: 20, key: 0.3,  drb: 0.5,  sht: 0.6, tkl: 1.9, air: 1.1, foul: 1.2 },
  CMF: { fwd: 22, key: 0.55, drb: 0.9,  sht: 1.0, tkl: 1.3, air: 0.6, foul: 0.9 },
  OMF: { fwd: 16, key: 0.85, drb: 2.0,  sht: 1.7, tkl: 0.7, air: 0.4, foul: 0.7 },
  WG:  { fwd: 10, key: 0.8,  drb: 2.8,  sht: 1.9, tkl: 0.6, air: 0.4, foul: 0.6 },
  SS:  { fwd: 10, key: 0.75, drb: 2.0,  sht: 2.2, tkl: 0.4, air: 0.7, foul: 0.7 },
  CF:  { fwd: 7,  key: 0.45, drb: 1.2,  sht: 2.5, tkl: 0.3, air: 2.0, foul: 1.0 },
};
const q = (v, mid = 68, sc = 0.005) => clamp(1 + (v - mid) * sc, 0.6, 1.4);
const binom = (r, n, p) => { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; };

// 評価点の足し引き（仕様書の表）
export const DELTA = {
  goal: 1.0, winner: 0.3, assist: 0.6, key: 0.2, fwdOk: 0.03, fwdNg: -0.05, drbOk: 0.15, drbNg: -0.1,
  onT: 0.1, offT: -0.05, bigMiss: -0.3, tkl: 0.15, air: 0.05, foul: -0.1, yellow: -0.3, red: -1.5, error: -0.6,
  save: 0.25, bigSave: 0.5, conceded: -0.3, avoidable: -0.6, cleanGK: 0.5, cleanDF: 0.3, win: 0.2, loss: -0.2,
};
export const LABEL = {
  goal: 'ゴール', winner: '決勝点', assist: 'アシスト', key: '決定機を作るパス', fwdOk: '前へのパス成功', fwdNg: '前へのパス失敗',
  drbOk: 'ドリブル突破', drbNg: 'ドリブルでロスト', onT: '枠内シュート', offT: '枠外シュート', bigMiss: '決定機を外す', tkl: 'タックル・インターセプト',
  air: '空中戦の勝利', foul: 'ファウル', yellow: '警告', red: '退場', error: '失点に直結するミス', save: 'セーブ', bigSave: '決定的なセーブ',
  conceded: '失点', avoidable: '防げた失点', cleanGK: '無失点（GK）', cleanDF: '無失点（DF）', win: 'チームの勝ち', loss: 'チームの負け',
};

// me：自分の選手（attrs, ovr, pos, cond）。role：'start' | 'bench' | 'out'。戻り値は結果画面と記録に使う
export function playOwnMatch(r, { me, fx, myStr, oppStr, role, trust, neutral = false }) {
  const home = fx.h === me.club, opp = home ? fx.a : fx.h;
  // 出場時間：先発は 90 分（交代で下がることも）、ベンチは途中出場することがある
  let on = null, off = null;
  if (role === 'start') { on = 0; off = 90; if (me.pos !== 'GK' && chance(r, me.pos === 'CB' ? 0.1 : 0.3)) off = randInt(r, 60, 84); }
  else if (role === 'bench' && chance(r, me.pos === 'GK' ? 0.03 : clamp(0.45 + (trust - 40) * 0.006, 0.3, 0.8))) { on = me.pos === 'GK' ? randInt(r, 30, 80) : randInt(r, 56, 82); off = 90; }   // 控えの GK はけがのときだけ
  const min = on == null ? 0 : off - on;
  // 自分が飛びぬけていれば、チームを勝たせる（ゆうてぃー「自分の活躍で勝たせて優勝させられないとつまらない」）：
  // クラブの戦力（上位14人の平均）を上まわる分の 0.55 倍を、出ている時間の割合だけ足す。総合 85 が戦力 72 のクラブで 90 分なら +7（得点の期待が約 1.37 倍）
  const carry = (min / 90) * clamp(me.ovr - myStr, 0, 16) * 0.55;
  const d = (home ? myStr + carry - oppStr : oppStr - myStr - carry) + normal(r) * FORM_SD, hm = neutral ? (HOME + AWAY) / 2 : HOME, am = neutral ? (HOME + AWAY) / 2 : AWAY;
  let hg = poisson(r, hm * Math.exp(K * d)), ag = poisson(r, am * Math.exp(-K * d));
  const myG = home ? hg : ag; let opG = home ? ag : hg;
  const mf = min / 90, A = me.attrs, R = RATE[me.pos] || RATE.CMF, cnt = {};
  const add = (k, n = 1) => { if (n > 0) cnt[k] = (cnt[k] || 0) + n; };
  // 自分が GK のとき：上手いほど、失点の一部を止める（総合力はクラブの戦力に 14 分の 1 しか入らないので）
  let stopped = 0;
  if (me.pos === 'GK' && min > 0) { const gq0 = (A.gkr + A.gkc + A.gkp) / 3; for (let i = 0; i < opG; i++) if (chance(r, clamp((gq0 - 74) * 0.01, 0, 0.22) * mf)) stopped++; }
  if (stopped) { opG -= stopped; if (home) ag = opG; else hg = opG; }
  const minutes = (n) => Array.from({ length: n }, () => randInt(r, 1, 90)).sort((a, b) => a - b);
  const onPitch = (m) => on != null && m > on && m <= off;

  // ゴール：自分のクラブの得点ごとに、そのときピッチにいれば、ポジションと能力に応じた確率で自分
  const gShare = (GOAL_W[me.pos] ?? 0.05) * attackQ(A) * q(me.cond * 10 + 35, 65, 0.004);
  const aShare = (ASSIST_W[me.pos] ?? 0.05) * passQ(A) / 0.72;
  const goals = [], myMins = minutes(myG), opMins = minutes(opG);
  const ours = pickScorers(r, me.club, myG, 'me'), theirs = pickScorers(r, opp, opG);
  myMins.forEach((m, i) => {
    let s = ours[i].s, a = ours[i].a;
    if (onPitch(m) && chance(r, clamp(gShare, 0, 0.6))) { s = 'me'; if (a === 'me') a = null; }
    else if (onPitch(m) && a && chance(r, clamp(aShare, 0, 0.45))) a = 'me';
    goals.push({ m, side: 'my', s, a });
  });
  opMins.forEach((m, i) => goals.push({ m, side: 'opp', s: theirs[i].s, a: theirs[i].a }));
  goals.sort((x, y) => x.m - y.m);
  const g = goals.filter((x) => x.s === 'me').length, as = goals.filter((x) => x.a === 'me').length;
  // 決勝点：勝ったとき、相手の得点 +1 点目
  const win = myG > opG, mine = goals.filter((x) => x.side === 'my');
  if (win && mine[opG]?.s === 'me') add('winner');

  if (min > 0) {
    add('goal', g); add('assist', as);
    const P = (k, quality) => poisson(r, R[k] * mf * quality);
    // パス・決定機・ドリブル
    const fwd = P('fwd', 1); const pOk = clamp(0.6 + (A.spa - 70) * 0.005 + (A.lpa - 70) * 0.002, 0.45, 0.85);
    const ok = binom(r, fwd, pOk); add('fwdOk', ok); add('fwdNg', fwd - ok);
    add('key', Math.max(0, P('key', passQ(A)) - as));
    const drb = P('drb', 1); const dOk = binom(r, drb, clamp(0.42 + (A.drb - 70) * 0.006 + (A.acc - 70) * 0.002, 0.2, 0.75)); add('drbOk', dOk); add('drbNg', drb - dOk);
    // シュート：ゴール以外の本数のうち、枠内と枠外。決定機を外すのは落ち着きしだい
    const sh = me.pos === 'GK' ? 0 : P('sht', q(A.sht, 65, 0.005));
    const onT = binom(r, sh, clamp(0.33 + (A.sht - 70) * 0.004, 0.15, 0.55)); add('onT', onT + g); add('offT', sh - onT);
    add('bigMiss', binom(r, sh, clamp(0.13 - (A.cmp - 65) * 0.003, 0.04, 0.22)));
    // 守備
    add('tkl', P('tkl', q((A.tkl + A.def) / 2)));
    add('air', P('air', q((A.hed + A.jmp) / 2)));
    add('foul', P('foul', 1));
    if (chance(r, 0.11 * mf)) add('yellow');
    if (chance(r, 0.004 * mf)) add('red');
    if (opG > 0 && chance(r, (me.pos === 'GK' ? 0.06 : ['CB', 'DMF'].includes(me.pos) ? 0.04 : 0.015) * mf)) add('error');
    // GK
    if (me.pos === 'GK') {
      const gq = (A.gkr + A.gkc + A.gkp) / 3;
      const saves = poisson(r, 2.2 * Math.exp(-K * d) * mf);
      add('save', saves + stopped); add('bigSave', stopped + binom(r, saves, clamp(0.1 + (gq - 70) * 0.004, 0.03, 0.25)));
      add('conceded', opG); add('avoidable', binom(r, opG, clamp(0.16 - (gq - 65) * 0.004, 0.04, 0.3)));
    }
    if (opG === 0 && min >= 60) { if (me.pos === 'GK') add('cleanGK'); else if (['CB', 'SB'].includes(me.pos)) add('cleanDF'); }
    if (win) add('win'); else if (myG < opG) add('loss');
  }
  const breakdown = Object.entries(cnt).map(([k, n]) => ({ k, label: LABEL[k], n, v: +(DELTA[k] * n).toFixed(2) })).sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const rating = min >= 15 ? Math.round(clamp(6 + breakdown.reduce((s, x) => s + x.v, 0), 3, 10) * 10) / 10 : null;
  return {
    r: fx.r, date: fx.date, opp, home, hg, ag, myG, opG, role, on, off, min, rating, g, a: as, goals, breakdown,
    yellow: cnt.yellow || 0, red: cnt.red || 0,
  };
}
