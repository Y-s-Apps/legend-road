// チュートリアル（src/play/tutorial.js）を画面なしで：ボットが1つずつの場面のめあてをやって、ぜんぶ進むか・かかった時間・やりなおしの回数・エラー
// node tests/tutorial_sim.mjs [回数] [standard|easy|gk|all] [bot|idle]
// bot＝めあてどおりに操作する、idle＝何もしない（止まらない・エラーにならないか。場面は進まないので「とばす」で進める）
import { readFileSync } from 'fs';
import { createMatch, step, humanInput, humanAct, crossLanding } from '../src/match/engine.js';
import { exhibition } from '../src/match/setup.js';
import { HZ } from '../src/match/const.js';
import { createDirector } from '../src/play/duel.js';
import { createTutorial, TRACKS } from '../src/play/tutorial.js';

const N = +(process.argv[2] || 6), WHICH = process.argv[3] || 'all', MODE = process.argv[4] || 'bot';
const clubs = JSON.parse(readFileSync(new URL('../src/data/clubs.json', import.meta.url))), players = JSON.parse(readFileSync(new URL('../src/data/players.json', import.meta.url)));
const ids = clubs.map((c) => c.id);
const tracks = WHICH === 'all' ? ['standard', 'easy', 'gk'] : [WHICH];
let bad = 0;
for (const track of tracks) {
  const per = {}; let done = 0, err = 0, total = 0;
  for (let g = 0; g < N; g++) {
    const h = ids[(g * 3) % ids.length], a = ids[(g * 3 + 7) % ids.length];
    const cfg = exhibition(clubs, players, h, a, { seed: 500 + g, halfMin: 4 });
    const pos = track === 'gk' ? 'GK' : 'CF';
    cfg.me = (cfg.teams[0].xi.find((x) => x.role.g === pos) || cfg.teams[0].xi[9]).p.id;
    cfg.meSet = 'all';
    try {
      const M = createMatch(cfg), me = M.me;
      const D = createDirector(M);
      const x = { director: D, mode: track === 'easy' ? 'easy' : 'standard' };
      let cur = null, t0 = 0, ended = false, next = 0, stickTo = null;
      const tut = createTutorial(M, track, x, (type, d) => {
        if (type === 'step') { cur = d; t0 = M.t; next = M.t + 0.6; stickTo = null; D.reset(); }
        if (type === 'ok' || type === 'retry') { const k = cur.id; per[k] ??= { n: 0, t: 0, retry: 0, ok: {} }; if (type === 'retry') per[k].retry++; else { per[k].n++; per[k].t += M.t - t0; per[k].ok[d] = (per[k].ok[d] || 0) + 1; } }
        if (type === 'end') ended = true;
      });
      tut.start();
      while (!ended) {
        const k = D.frame((1 / 30)), id = cur?.id, c = tut.c;
        if (MODE === 'idle' && tut.phase === 'go' && M.t - t0 > 6) tut.skip();
        if (MODE === 'bot' && tut.phase === 'go' && M.t >= next) {
          next = M.t + 0.2; const b = M.ball;
          if (id === 'move') { const m = tut.mark; if (x.mode === 'easy') { if (!M.hin.moveTo) humanAct(M, { type: 'move', x: m.x, z: m.z }); } else stickTo = m; }
          else if (id === 'dribble') { const m = tut.mark; if (!M.hin.moveTo && b.owner === me) humanAct(M, { type: 'move', path: [{ x: me.x, z: me.z }, { x: (me.x + m.x) / 2 - 2, z: (me.z + m.z) / 2 }, { x: m.x, z: m.z }], x: m.x, z: m.z }); }
          else if (id === 'pass') { if (b.owner === me && me.state === 'run') humanAct(M, { type: 'pass', to: c.mate }); }
          else if (id === 'call') { if (b.owner !== me) humanAct(M, { type: 'call' }); }
          else if (id === 'shoot') { if (b.owner === me && me.state === 'run') humanAct(M, { type: 'shot', tx: 2.2, ty: 0.9, power: 0.85 }); }
          else if (id === 'duel') {
            if (D.phase === 'decide') { const r = D.pickSide(D.spot.open >= 0 ? 'in' : 'line'); if (r) humanAct(M, r.cmd); stickTo = null; }
            else if (b.owner === me && !me.duel && c.pickT == null) stickTo = { x: c.def.x, z: c.def.z };
            else if (D.phase === 'follow' || (c.beat && b.owner === me)) humanAct(M, { type: 'shot', tx: -2, ty: 0.7, power: 0.9 });
          }
          else if (id === 'defend') { if (!M.hin.press && b.owner && b.owner.team === 1) humanAct(M, { type: 'press', on: b.owner }); }
          else if (id === 'fk') { if (M.restart?.ready && M.restart.taker === me) humanAct(M, { type: 'shot', tx: 2.6, ty: 2.0, power: 0.7 }); }
          else if (id === 'gkMove') stickTo = { x: me.x - 3, z: me.z };
          else if (id === 'gkShot') { const P = me.gkPlan; if (P?.human && me.state !== 'dive' && M.t - (c.seen ??= M.t) > 0.12) humanAct(M, { type: 'gkDive', dx: (P.x - me.x) * 1.05, y: P.y }); }
          else if (id === 'gkCross') { const L = crossLanding(M, me); if (L && !M.hin.gkRush) humanAct(M, { type: 'gkRush', x: L.x, z: L.z }); }
          else if (id === 'gkThrow') { if (b.owner === me && b.held && M.t - t0 > 0.8) { const m = M.teams[0].on.find((q) => q !== me && Math.hypot(q.x - me.x, q.z - me.z) < 25); if (m) humanAct(M, { type: 'pass', to: m }); } }
        }
        let stick = null;
        if (stickTo && tut.phase === 'go') { const dx = stickTo.x - me.x, dz = stickTo.z - me.z, d = Math.hypot(dx, dz); if (d > 0.6) stick = { x: dx / d, z: dz / d, mag: 0.8, dash: false }; }
        humanInput(M, { stick });
        step(M, 1 / 30);
        tut.frame((1 / 30));
        if (M.t > 400) throw new Error('長すぎる（' + id + '）');
        if (M.clock > 0.01 && M.drill) throw new Error('時計が進んだ');
      }
      done++; total += M.t; if (M.drill) throw new Error('drill が残った');
    } catch (e) { err++; bad++; console.log('ERR', track, g, e.stack.split('\n').slice(0, 3).join(' | ')); }
  }
  console.log(`== ${track}（${MODE}）: 最後まで ${done}/${N}、エラー ${err}、平均 ${(total / Math.max(1, done)).toFixed(1)} 秒（ゲームの時間）`);
  for (const s of TRACKS[track]) { const r = per[s.id]; if (!r) { console.log(`  ${s.id}: なし`); continue; } console.log(`  ${s.id.padEnd(8)} できた ${r.n}  平均 ${(r.t / Math.max(1, r.n)).toFixed(1)} 秒  やりなおし ${r.retry}  ${Object.entries(r.ok).map(([k, v]) => `${k} ${v}`).join('・')}`); }
}
if (bad) { console.log('NG'); process.exit(1); } else console.log('ALL OK');
