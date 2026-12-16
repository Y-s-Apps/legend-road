// 試合の記録：選手とチームの数、評価点に使う「プレーの数」（career/match.js の DELTA と同じ名前）
import { DELTA, LABEL } from '../career/match.js';

export const pstats = () => ({
  touches: 0, passes: 0, passOk: 0, fwd: 0, fwdOk: 0, key: 0, assist: 0, goal: 0, shots: 0, onT: 0, offT: 0, blocked: 0, bigMiss: 0, xg: 0,
  drb: 0, drbOk: 0, tkl: 0, tklAtt: 0, intc: 0, air: 0, airLost: 0, foul: 0, fouled: 0, yellow: 0, red: 0, error: 0,
  save: 0, bigSave: 0, conceded: 0, avoidable: 0, lost: 0, offside: 0, crosses: 0, owngoal: 0,
});
export const tstats = () => ({ goals: 0, shots: 0, onT: 0, xg: 0, passes: 0, passOk: 0, possT: 0, corners: 0, fouls: 0, yellow: 0, red: 0, offsides: 0, saves: 0, tkl: 0, crosses: 0, throws: 0, gks: 0, zone: [0, 0, 0], entries: 0 });

// 評価点の数（DELTA のキー）。p：エンジンの選手、res：{ my, op }（自分のチームの得点・相手の得点）、winner：決勝点を決めたか
export function counts(p, res, min, winner) {
  const s = p.stats, c = {};
  const add = (k, n = 1) => { if (n > 0) c[k] = (c[k] || 0) + n; };
  add('goal', s.goal); if (winner) add('winner'); add('assist', s.assist); add('key', s.key);
  add('fwdOk', s.fwdOk); add('fwdNg', s.fwd - s.fwdOk); add('drbOk', s.drbOk); add('drbNg', s.drb - s.drbOk);
  add('onT', s.onT); add('offT', s.offT + s.blocked); add('bigMiss', s.bigMiss); add('tkl', s.tkl + s.intc); add('air', s.air);
  add('foul', s.foul); add('yellow', Math.min(1, s.yellow)); add('red', s.red); add('error', s.error);
  if (p.pos === 'GK') { add('save', s.save - s.bigSave); add('bigSave', s.bigSave); add('conceded', s.conceded); add('avoidable', s.avoidable); }
  if (res.op === 0 && min >= 60) { if (p.pos === 'GK') add('cleanGK'); else if (p.pos === 'CB' || p.pos === 'SB') add('cleanDF'); }
  if (res.my > res.op) add('win'); else if (res.my < res.op) add('loss');
  return c;
}
export function rate(c, min) {
  const breakdown = Object.entries(c).map(([k, n]) => ({ k, label: LABEL[k], n, v: +(DELTA[k] * n).toFixed(2) })).sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const rating = min >= 15 ? Math.round(Math.max(3, Math.min(10, 6 + breakdown.reduce((s, x) => s + x.v, 0))) * 10) / 10 : null;
  return { rating, breakdown };
}
