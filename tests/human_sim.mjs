// 人の操作（humanInput・humanAct）を、画面なしのボットで試す：node tests/human_sim.mjs [回数] [idle|bot|mix] [ポジション]
// idle＝何もしない（自動の位置どりだけ）、bot＝人らしく操作する、mix＝半分ずつ。止まる・エラー・極端な点と、自分の選手の記録を見る
import { readFileSync } from 'fs';
import { createMatch, step, humanInput, humanAct, summary } from '../src/match/engine.js';
import { exhibition } from '../src/match/setup.js';
import { HZ, GOAL_HW } from '../src/match/const.js';

const N = +(process.argv[2] || 20), MODE = process.argv[3] || 'bot', POS = process.argv[4] || 'CF';
const clubs = JSON.parse(readFileSync(new URL('../src/data/clubs.json', import.meta.url))), players = JSON.parse(readFileSync(new URL('../src/data/players.json', import.meta.url)));
const ids = clubs.map((c) => c.id);
const GROUP = { CF: ['CF'], WG: ['WG'], AM: ['AM'], CM: ['CM'], SB: ['SB'], CB: ['CB'] }[POS] || ['CF'];

let tot = { goals: [0, 0], me: { touches: 0, passes: 0, passOk: 0, shots: 0, goals: 0, ast: 0, drb: 0, drbOk: 0, tkl: 0, rating: 0 }, acts: {}, anom: 0, err: 0, n: 0, wins: 0, draws: 0 };
for (let g = 0; g < N; g++) {
  const h = ids[g % ids.length], a = ids[(g * 7 + 3) % ids.length] === h ? ids[(g + 1) % ids.length] : ids[(g * 7 + 3) % ids.length];
  const cfg = exhibition(clubs, players, h, a, { seed: 1000 + g, halfMin: 4 });
  const mine = cfg.teams[0].xi.find((x) => GROUP.includes(x.role.g)) || cfg.teams[0].xi[9];
  cfg.me = mine.p.id;
  let M;
  try {
    M = createMatch(cfg);
    const me = M.me, mode = MODE === 'mix' ? (g % 2 ? 'bot' : 'idle') : MODE;
    let next = 0, stickT = 0, stick = null;
    const act = (c) => { const r = humanAct(M, c); tot.acts[c.type + ':' + r] = (tot.acts[c.type + ':' + r] || 0) + 1; return r; };
    while (M.phase !== 'end') {
      if (mode === 'bot' && M.phase === 'play' && me.on && M.t >= next) {
        next = M.t + 0.25;
        const b = M.ball, T = M.teams[0], O = M.teams[1];
        if (b.owner === me && me.state === 'run') {
          const dg = Math.hypot(me.x, me.z + HZ);
          const opp = O.on.reduce((m, o) => Math.min(m, Math.hypot(o.x - me.x, o.z - me.z)), 99);
          if (dg < 24 && M.r() < 0.6) { const s = M.r() < 0.5 ? -1 : 1; act({ type: 'shot', tx: s * (GOAL_HW - 0.6), ty: M.r() < 0.5 ? 0.4 : 1.6, power: 0.85, spin: M.r() < 0.3 ? -s * 0.4 : 0, chip: dg < 14 && M.r() < 0.1 }); stick = null; }
          else if (opp < 2.6 && M.r() < 0.35) act({ type: M.r() < 0.5 ? 'cut' : 'stepover', dir: { x: M.r() < 0.5 ? -1 : 1, z: M.r() < 0.5 ? -0.5 : 0.3 } });
          else if (opp > 7 && M.r() < 0.15) act({ type: 'burst', dir: { x: -me.x * 0.02, z: -1 } });
          else if (M.r() < 0.45) {
            const mates = T.on.filter((m) => m !== me && m.role.g !== 'GK').map((m) => ({ m, f: me.z - m.z - Math.abs(m.x - me.x) * 0.2 })).sort((x, y) => y.f - x.f);
            const m = mates[Math.floor(M.r() * Math.min(3, mates.length))].m, d = Math.hypot(m.x - me.x, m.z - me.z);
            if (M.r() < 0.25) act({ type: 'pass', P: { x: m.x + (M.r() - 0.5) * 4, z: m.z - 6 }, loft: d > 25 }); else act({ type: 'pass', to: m, loft: d > 28, spin: M.r() < 0.2 ? 0.3 : 0 });
            stick = null;
          } else { stick = { x: -me.x * 0.03 + (M.r() - 0.5) * 0.4, z: -1, mag: 0.8, dash: M.r() < 0.3 }; const l = Math.hypot(stick.x, stick.z); stick.x /= l; stick.z /= l; stickT = M.t + 0.8; }
        } else if (b.owner && b.owner.team === 1) {
          const d = Math.hypot(b.owner.x - me.x, b.owner.z - me.z);
          if (d < 2.2 && M.r() < 0.12) act({ type: 'slide', dir: { x: b.owner.x - me.x, z: b.owner.z - me.z } });
          else if (d < 12 && M.r() < 0.4) act({ type: 'press', on: b.owner });
          stick = null;
        } else if (b.owner && b.owner.team === 0 && b.owner !== me) {
          if (M.r() < 0.06) act({ type: 'call' });
          if (M.r() < 0.1) { stick = { x: (M.r() - 0.5) * 0.6, z: -1, mag: 1, dash: true }; const l = Math.hypot(stick.x, stick.z); stick.x /= l; stick.z /= l; stickT = M.t + 1.2; }
        } else if (!b.owner && M.pass?.to === me && Math.hypot(me.x, me.z + HZ) < 20 && M.r() < 0.3) {
          act({ type: 'shot', tx: (M.r() - 0.5) * 5, ty: 0.6, power: 0.9 });       // ダイレクト
        }
        if (stick && M.t > stickT) stick = null;
      }
      humanInput(M, { stick });
      step(M, 1 / 30);
      if (M.t > 1200) throw new Error('長すぎる');
    }
    const S = summary(M), mp = S.players.find((p) => p.id === me.id);
    tot.goals[0] += M.teams[0].score; tot.goals[1] += M.teams[1].score; tot.n++;
    if (M.teams[0].score > M.teams[1].score) tot.wins++; else if (M.teams[0].score === M.teams[1].score) tot.draws++;
    const st = me.stats;
    for (const k of ['touches', 'passes', 'passOk', 'shots', 'drb', 'drbOk', 'tkl']) tot.me[k] += st[k] || 0;
    tot.me.goals += S.goals.filter((x) => x.by === me.id).length; tot.me.ast += S.goals.filter((x) => x.assist === me.id).length;
    tot.me.rating += mp?.rating || 0;
    tot.anom += (M.anom || []).length;
  } catch (e) { tot.err++; console.log('エラー', g, e.stack.split('\n').slice(0, 3).join(' / ')); }
}
const n = tot.n || 1, f = (v) => (v / n).toFixed(2);
console.log(`${MODE}・${POS}・${n}試合：得点 ${f(tot.goals[0])} - ${f(tot.goals[1])}、勝ち ${(100 * tot.wins / n).toFixed(0)}%・分け ${(100 * tot.draws / n).toFixed(0)}%`);
console.log(`自分（1試合あたり）：タッチ ${f(tot.me.touches)}、パス ${f(tot.me.passOk)}/${f(tot.me.passes)}、シュート ${f(tot.me.shots)}、ゴール ${f(tot.me.goals)}、アシスト ${f(tot.me.ast)}、仕掛け ${f(tot.me.drbOk)}/${f(tot.me.drb)}、タックル ${f(tot.me.tkl)}、評価点 ${f(tot.me.rating)}`);
console.log('指示：', Object.entries(tot.acts).sort().map(([k, v]) => `${k} ${v}`).join('、'));
console.log(`止まり ${tot.anom}、エラー ${tot.err}`);
process.exit(tot.err ? 1 : 0);
