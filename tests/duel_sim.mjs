// 1対1 の決断スローを画面なしで試す：node tests/duel_sim.mjs [回数] [smart|random|idle] [ポジション]
// 実時間はスローの倍率で伸ばして数える（エンジンの 1コマ 1/30 秒 ÷ 倍率）。仕様書：スローは試合時間の1割以下、能力差10の1対1で強い側が6割ほど
// smart＝空いている側を、DF が 2〜3m に来るまで待って選ぶ。random＝でたらめな時に、でたらめな側。idle＝選ばない（スローが切れるまで待つ）
// tap＝smart と同じ時に、文字をタップしたのと同じ選び方（director.pickSide）
import { readFileSync } from 'fs';
import { createMatch, step, humanInput, humanAct, summary } from '../src/match/engine.js';
import { exhibition } from '../src/match/setup.js';
import { HZ, GOAL_HW } from '../src/match/const.js';
import { createDirector, duelSpot, DUEL } from '../src/play/duel.js';
import { beatP } from '../src/match/ai.js';

const N = +(process.argv[2] || 20), MODE = process.argv[3] || 'smart', POS = process.argv[4] || 'WG';
const clubs = JSON.parse(readFileSync(new URL('../src/data/clubs.json', import.meta.url))), players = JSON.parse(readFileSync(new URL('../src/data/players.json', import.meta.url)));
const ids = clubs.map((c) => c.id);
const GROUP = { CF: ['CF'], WG: ['WG', 'AM'], AM: ['AM'], SB: ['SB'] }[POS] || ['WG'];

const T = { free: 0, n: 0, real: 0, slowReal: 0, decideReal: 0, followReal: 0, decides: 0, picks: 0, timeouts: 0, ok: 0, ng: 0, follows: 0, err: 0, anom: 0, goals: 0, shots: 0, byP: [], side: { line: [0, 0], in: [0, 0] }, timing: [], cool: 0 };
for (let g = 0; g < N; g++) {
  const h = ids[g % ids.length], a = ids[(g * 7 + 3) % ids.length] === h ? ids[(g + 1) % ids.length] : ids[(g * 7 + 3) % ids.length];
  const cfg = exhibition(clubs, players, h, a, { seed: 3000 + g, halfMin: 4 });
  const mine = cfg.teams[0].xi.find((x) => GROUP.includes(x.role.g)) || cfg.teams[0].xi[9];
  cfg.me = mine.p.id;
  try {
    const M = createMatch(cfg), me = M.me;
    let decideAt = null, cur = null, lastDecideEnd = -1e9, realNow = 0, prevK = 1;
    const D = createDirector(M, (type, d) => {
      if (type === 'decide') { T.decides++; cur = { t0: realNow, p: beatP(me, d.spot.def), spot: d.spot }; decideAt = realNow + (MODE === 'random' ? 0.25 + Math.random() * 1.6 : 0.2); if (realNow - lastDecideEnd < DUEL.cooldown) T.cool++; }
      if (type === 'decideEnd') { if (d.why === 'timeout') T.timeouts++; lastDecideEnd = realNow; }
      if (type === 'pick') { T.picks++; T.timing.push(d.bonus.total); cur.side = d.side; cur.bonus = d.bonus.total; }
      if (type === 'result') { if (d.free) T.free++; if (d.ok) T.ok++; else T.ng++; T.side[d.side][d.ok ? 0 : 1]++; if (!d.free) T.byP.push([cur?.p ?? 0.5, d.ok ? 1 : 0, cur?.bonus ?? 0]); }
      if (type === 'follow') T.follows++;
    });
    let next = 0, stick = null, stickT = 0;
    while (M.phase !== 'end') {
      const dtReal = (1 / 30) / prevK, k = D.frame(dtReal); prevK = k;
      realNow += dtReal; T.real += dtReal;
      if (k < 1) { T.slowReal += dtReal; if (D.phase === 'decide') T.decideReal += dtReal; else T.followReal += dtReal; }
      const b = M.ball;
      // 決断スロー中：選ぶ
      if (D.phase === 'decide' && MODE !== 'idle') {
        const s = duelSpot(M) || D.spot, d = s ? Math.hypot(s.def.x - me.x, s.def.z - me.z) : 9;
        const ready = MODE === 'random' ? realNow >= decideAt : (d < 3.2 || D.remain < 0.3) && realNow >= decideAt;
        if (ready && s) {
          const side = MODE === 'random' ? (Math.random() < 0.5 ? 'line' : 'in') : s.open >= 0 ? 'in' : 'line';
          const r = MODE === 'tap' ? D.pickSide(side) : D.pick(s.lanes[side]);
          if (r) humanAct(M, r.cmd);
        }
      } else if (M.phase === 'play' && me.on && M.t >= next) {
        next = M.t + 0.25;
        if (b.owner === me && me.state === 'run' && !me.duel) {
          const dg = Math.hypot(me.x, me.z + HZ);
          if (dg < 20 && M.r() < 0.5) { const s = M.r() < 0.5 ? -1 : 1; humanAct(M, { type: 'shot', tx: s * (GOAL_HW - 0.6), ty: 0.5, power: 0.85 }); stick = null; }
          else if (dg > 34 || M.r() < 0.85) { stick = { x: -me.x * 0.02, z: -1, mag: 0.8, dash: false }; const l = Math.hypot(stick.x, stick.z); stick.x /= l; stick.z /= l; stickT = M.t + 0.6; }
          else { const m = M.teams[0].on.filter((x) => x !== me && x.role.g !== 'GK').sort((x, y) => x.z - y.z)[0]; humanAct(M, { type: 'pass', to: m }); stick = null; }
        } else if (!b.owner && D.phase === 'follow' && Math.hypot(me.x, me.z + HZ) < 26) {
          humanAct(M, { type: 'shot', tx: (M.r() - 0.5) * 5, ty: 0.6, power: 0.9 });   // 抜いたあとの一手（ダイレクト）
        } else if (b.owner && b.owner.team === 0 && b.owner !== me) {
          if (M.r() < 0.15) humanAct(M, { type: 'call' });
          if (M.r() < 0.1) { stick = { x: (M.r() - 0.5) * 0.6, z: -1, mag: 1, dash: true }; const l = Math.hypot(stick.x, stick.z); stick.x /= l; stick.z /= l; stickT = M.t + 1.2; }
        } else if (b.owner && b.owner.team === 1) {
          const d = Math.hypot(b.owner.x - me.x, b.owner.z - me.z); if (d < 12 && M.r() < 0.4) humanAct(M, { type: 'press', on: b.owner }); stick = null;
        }
        if (stick && M.t > stickT) stick = null;
      }
      humanInput(M, { stick });
      step(M, 1 / 30);
      if (M.t > 1200) throw new Error('長すぎる');
    }
    const S = summary(M);
    T.n++; T.goals += S.goals.filter((x) => x.by === me.id).length; T.shots += me.stats.shots; T.anom += (M.anom || []).length;
  } catch (e) { T.err++; console.log('エラー', g, e.stack.split('\n').slice(0, 4).join(' / ')); }
}
const n = T.n || 1, pc = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '-');
console.log(`${MODE}・${POS}・${n}試合（実時間 1試合 ${(T.real / n).toFixed(0)}秒）`);
console.log(`決断スロー ${(T.decides / n).toFixed(2)} 回/試合（選んだ ${T.picks}・時間切れ ${T.timeouts}・クールダウン中 ${T.cool}）、成功 ${T.ok}（うち勝負なし ${T.free}）・失敗 ${T.ng}（${pc(T.ok, T.ok + T.ng)}、勝負になったものだけ ${pc(T.ok - T.free, T.ok - T.free + T.ng)}）`);
console.log(`  縦へ ${T.side.line[0]}/${T.side.line[0] + T.side.line[1]}、中へ ${T.side.in[0]}/${T.side.in[0] + T.side.in[1]}、タイミングと空き側の上乗せ 平均 ${(T.timing.reduce((a, b) => a + b, 0) / Math.max(1, T.timing.length)).toFixed(3)}`);
const bins = [[0, 0.45], [0.45, 0.55], [0.55, 1]].map(([lo, hi]) => { const r = T.byP.filter(([p]) => p >= lo && p < hi); return `beatP ${lo}〜${hi}：${pc(r.reduce((a, x) => a + x[1], 0), r.length)}（${r.length}回）`; });
console.log('  ' + bins.join('、'));
console.log(`決断の後の一手 ${(T.follows / n).toFixed(2)} 回/試合。スローの時間：決断 ${(T.decideReal / n).toFixed(1)}秒＋一手 ${(T.followReal / n).toFixed(1)}秒 ＝ 試合の ${(100 * T.slowReal / T.real).toFixed(1)}%（なぞるスローは別）`);
console.log(`自分：シュート ${(T.shots / n).toFixed(2)}・ゴール ${(T.goals / n).toFixed(2)}／試合。止まり ${T.anom}、エラー ${T.err}`);
process.exit(T.err ? 1 : 0);
