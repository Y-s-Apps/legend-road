// セットプレー（CK・FK・PK・スローイン）を画面なしで確かめる：node tests/setpiece_sim.mjs [ai|bot|idle] [回数] [ポジション]
//   ai  ＝AI どうしの試合で、直接 FK（壁・決まる割合）・PK・CK の数字
//   bot ＝自分（cfg.me、練習試合と同じ meSet 'all'）がキッカーになったら、ボットがなぞる。種類ごとの回数と結果
//   idle＝自分がキッカーになっても何もしない（15 秒で AI がかわりに蹴る。止まらないこと）
//   lab ＝決めた場所の FK・PK・CK を何度も蹴る（testSetPiece）。ねらいごとの割合と、AI のキッカーとの比べ。回数は1つの場面あたり
// 自分の直接 FK はねらい（高い・低い・壁の側・GK の側）ごとに、壁に当たる・枠に飛ぶ・決まる割合を出す
import { readFileSync } from 'fs';
import { createMatch, step, humanInput, humanAct, simulate, testSetPiece } from '../src/match/engine.js';
import { exhibition } from '../src/match/setup.js';
import { HX, HZ, GOAL_HW } from '../src/match/const.js';

const MODE = process.argv[2] || 'bot', N = +(process.argv[3] || 30), POS = process.argv[4] || 'CF';
const clubs = JSON.parse(readFileSync(new URL('../src/data/clubs.json', import.meta.url))), players = JSON.parse(readFileSync(new URL('../src/data/players.json', import.meta.url)));
const ids = clubs.map((c) => c.id);
const pair = (g) => { const h = ids[g % ids.length], a0 = ids[(g * 7 + 3) % ids.length]; return [h, a0 === h ? ids[(g + 1) % ids.length] : a0]; };
const pct = (a, b) => (b ? ((100 * a) / b).toFixed(0) + '%' : '-');

// 出来事から、FK・PK・CK の結果を数える（team：数えるチーム。-1 ならどちらも）
function tally(M, o, team = -1, onlyHuman = false) {
  const E = M.events;
  const teamOf = (id) => M.teams.findIndex((T) => [...T.on, ...T.gone, ...T.bench].some((p) => p.id === id));
  for (let i = 0; i < E.length; i++) {
    const e = E[i];
    if (e.type === 'shot' && (e.fk || e.pen)) {
      if (team >= 0 && teamOf(e.id) !== team) continue;
      if (onlyHuman && !e.human) continue;
      const k = e.pen ? 'pk' : e.wall ? 'fkWall' : 'fkFar';
      const r = (o[k] ||= { n: 0, onT: 0, goal: 0, save: 0, block: 0 }); r.n++; if (e.onT) r.onT++;
      for (let j = i + 1; j < E.length && E[j].t < e.t + 3.5; j++) { const t = E[j].type; if (t === 'goal') { r.goal++; break; } if (t === 'save') { r.save++; break; } if (t === 'block') { r.block++; break; } if (t === 'restart') break; }
    }
    if (e.type === 'restart' && e.kind === 'corner' && (team < 0 || e.team === team) && (!onlyHuman || e.human)) {
      const r = (o.ck ||= { n: 0, shot: 0, goal: 0 }); r.n++;
      for (let j = i + 1; j < E.length && E[j].t < e.t + 8; j++) { const t = E[j].type; if (t === 'shot') r.shot++; if (t === 'goal') { if (E[j].team === e.team) r.goal++; break; } if (t === 'restart') break; }
    }
  }
}

if (MODE === 'ai') {
  const o = {}; let goals = 0;
  for (let g = 0; g < N; g++) { const [h, a] = pair(g); const M = simulate(exhibition(clubs, players, h, a, { seed: 700 + g, halfMin: 4 })); tally(M, o); goals += M.teams[0].score + M.teams[1].score; }
  console.log(`AI どうし ${N}試合（1試合の得点 ${(goals / N).toFixed(2)}）`);
  for (const [k, r] of Object.entries(o)) console.log(`  ${k.padEnd(7)} ${r.n}本（1試合 ${(r.n / N).toFixed(2)}）  枠内 ${pct(r.onT ?? r.shot, r.n)}  ゴール ${pct(r.goal, r.n)}${r.block != null ? `  ブロック ${pct(r.block, r.n)}  セーブ ${pct(r.save, r.n)}` : ''}`);
  process.exit(0);
}

if (MODE === 'lab') {
  // 場面：直接 FK（真ん中 20m・右 24m・左 27m）、PK、CK（右）。ねらい：shot＝(tx, ty)、spin、power。me＝自分が蹴る / ai＝AI のキッカー
  const FK = [{ name: 'FK 真ん中20m', x: 0, z: -HZ + 20 }, { name: 'FK 右24m', x: 9, z: -HZ + 22 }, { name: 'FK 左27m', x: -7, z: -HZ + 26 }];
  const AIMS = [
    { name: '壁の側の上隅', f: (b) => ({ tx: (Math.sign(b.x) || 1) * 3.2, ty: 2.05, spin: -(Math.sign(b.x) || 1) * 1.4, power: 0.5 }) },
    { name: 'GKの側の上隅', f: (b) => ({ tx: -(Math.sign(b.x) || 1) * 3.2, ty: 2.05, spin: (Math.sign(b.x) || 1) * 1.4, power: 0.5 }) },
    { name: '強く上隅', f: (b) => ({ tx: (Math.sign(b.x) || 1) * 3.0, ty: 2.1, spin: 0, power: 1 }) },
    { name: '低く', f: (b) => ({ tx: (Math.sign(b.x) || 1) * 2.8, ty: 0.4, spin: 0, power: 0.6 }) },
    { name: 'まんなか高く', f: () => ({ tx: 0, ty: 2.1, spin: 0, power: 0.4 }) },
  ];
  const run = (setup, act, k) => {
    const o = { n: 0, goal: 0, save: 0, block: 0, off: 0, post: 0, clear: [] };
    for (let i = 0; i < k; i++) {
      const [h, a] = pair(i); const cfg = exhibition(clubs, players, h, a, { seed: 3000 + i * 7, halfMin: 4 });
      const mine = cfg.teams[0].xi.find((x) => x.role.g === 'CF'); if (act) { cfg.me = mine.p.id; cfg.meSet = 'all'; }   // AI のキッカーと比べるときは、操作する選手なし
      const M = createMatch(cfg); while (M.phase === 'dead') { humanInput(M, { stick: null }); step(M, 1 / 30); }
      const R = setup(M); if (!R) continue;
      const t0 = M.t; let shotT = null;
      if (act) { const r = humanAct(M, act(M.ball)); if (r !== 'ok') { console.log('no', R.type, r); continue; } }
      let res = null, e0 = M.events.length;
      while (M.t < t0 + 8 && M.phase !== 'end') {
        humanInput(M, { stick: null }); step(M, 1 / 30);
        for (; e0 < M.events.length; e0++) { const e = M.events[e0]; if (e.type === 'shot' && shotT == null) shotT = e.t; if (e.type === 'post') o.post++; if (['goal', 'save', 'block'].includes(e.type) && shotT != null && !res) res = e.type; if (e.type === 'restart' && shotT != null && !res) res = 'off'; }
        if (res) break;
      }
      o.n++; o[res || 'off']++;
    }
    return o;
  };
  const line = (name, o) => console.log(`  ${name.padEnd(16)} ${o.n}本  ゴール ${pct(o.goal, o.n)}  壁・ブロック ${pct(o.block, o.n)}  セーブ ${pct(o.save, o.n)}  外 ${pct(o.off, o.n)}  ポスト ${o.post}`);
  const only = process.env.LAB || 'fk,pk,ck';
  if (only.includes('fk')) for (const S of FK) {
    console.log(S.name);
    for (const A of AIMS) line('自分 ' + A.name, run((M) => testSetPiece(M, 'fk', S.x, S.z, { taker: M.me }), (b) => ({ type: 'shot', ...A.f(b) }), N));
    line('AI のキッカー', run((M) => testSetPiece(M, 'fk', S.x, S.z), null, N));
  }
  if (only.includes('pk')) {
  console.log('PK');
  for (const [nm, f] of [['隅・低く ふつう', () => ({ tx: 3.0, ty: 0.4, power: 0.5 })], ['隅・高く 強く', () => ({ tx: -3.1, ty: 2.0, power: 1 })], ['真ん中', () => ({ tx: 0, ty: 1.0, power: 0.5 })], ['ぎりぎり', () => ({ tx: 3.45, ty: 1.2, power: 0.6 })]])
    line('自分 ' + nm, run((M) => testSetPiece(M, 'penalty', 0, -(HZ - 11), { taker: M.me }), () => ({ type: 'shot', ...f() }), N));
  line('AI のキッカー', run((M) => testSetPiece(M, 'penalty', 0, -(HZ - 11)), null, N));
  }
  if (only.includes('ck')) {
  console.log('CK（右）：8 秒以内のゴール');
  for (const [nm, f] of [['ニアへ低く速く', () => ({ P: { x: 2.5, z: -HZ + 5.5 }, power: 0.9 })], ['ファーへ高く', () => ({ P: { x: -3.5, z: -HZ + 7 }, power: 0.1 })], ['真ん中', () => ({ P: { x: 0, z: -HZ + 10 }, power: 0.5, spin: 2 })]])
    line('自分 ' + nm, run((M) => testSetPiece(M, 'corner', HX - 0.4, -(HZ - 0.4), { taker: M.me }), () => ({ type: 'pass', space: true, ...f() }), N));
  line('AI のキッカー', run((M) => testSetPiece(M, 'corner', HX - 0.4, -(HZ - 0.4)), null, N));
  }
  process.exit(0);
}

const GROUP = { CF: ['CF'], WG: ['WG'], AM: ['AM'], CM: ['CM'], SB: ['SB'], CB: ['CB'] }[POS] || ['CF'];
const tot = { by: {}, wait: [], err: 0, stuck: 0, timeouts: 0, goals: [0, 0], acts: {} }, o = {}, aims = {};
for (let g = 0; g < N; g++) {
  const [h, a] = pair(g);
  const cfg = exhibition(clubs, players, h, a, { seed: 900 + g, halfMin: 4 });
  const mine = cfg.teams[0].xi.find((x) => GROUP.includes(x.role.g)) || cfg.teams[0].xi[9];
  cfg.me = mine.p.id; cfg.meSet = 'all';
  try {
    const M = createMatch(cfg), me = M.me;
    let readyT = null, think = 0, pend = null, holdT = null;
    while (M.phase !== 'end') {
      const R = M.restart;
      if (M.phase === 'dead' && R?.ready && R.taker === me) {
        if (readyT == null) { readyT = M.t; think = 0.6 + ((g * 13 + M.n) % 10) / 10; (tot.by[R.type] ||= 0); tot.by[R.type]++; }
        if (MODE === 'bot' && M.t - readyT >= think) {
          const T = M.teams[0], b = M.ball, r = M.r;
          let c;
          if (R.type === 'penalty') { const s = r() < 0.5 ? -1 : 1; c = { type: 'shot', tx: s * (2.6 + r() * 0.7), ty: 0.3 + r() * 1.6, power: 0.45 + r() * 0.4 }; }
          else if (R.type === 'fk' && R.direct) {
            // ねらい：壁の側（ボールと同じ側）の上 / GK の側 / 低く
            const kind = ['wallHigh', 'wallHigh', 'gkSide', 'low'][(g + M.n) % 4], near = Math.sign(b.x) || 1;
            const tx = kind === 'gkSide' ? -near * (GOAL_HW - 0.45) : near * (GOAL_HW - 0.45), ty = kind === 'low' ? 0.5 : 1.9 + r() * 0.35;
            c = { type: 'shot', tx, ty, power: 0.35 + r() * 0.45, spin: -near * (0.8 + r() * 1.2) };
            pend = { kind, t: M.t };
          } else if (R.type === 'corner' || (R.type === 'fk' && R.cross)) { const zs = [[2.5, -HZ + 5.5], [0, -HZ + 9], [-3.5, -HZ + 6.5], [0, -HZ + 11.5]], z = zs[Math.floor(r() * zs.length)], sx = Math.sign(b.x) || 1; c = { type: 'pass', P: { x: sx * z[0], z: z[1] }, power: r(), spin: (r() - 0.5) * 3, space: true }; }
          else { const m = T.on.filter((q) => q !== me && q.role.g !== 'GK').sort((x, y) => Math.hypot(x.x - b.x, x.z - b.z) - Math.hypot(y.x - b.x, y.z - b.z))[0]; c = { type: 'pass', to: m }; }
          const res = humanAct(M, c); tot.acts[`${R.type}:${res}`] = (tot.acts[`${R.type}:${res}`] || 0) + 1;
          if (res === 'ok') { tot.wait.push(M.t - readyT); readyT = null; }
          if (res !== 'ok') pend = null;
        }
      } else if (readyT != null) { if (!(M.phase === 'dead' && R?.taker === me)) { tot.timeouts++; readyT = null; } }
      // 自分の直接 FK の結果を、ねらいごとに
      if (pend) {
        const E = M.events; for (let j = E.length - 1; j >= 0 && E[j].t >= pend.t; j--) {
          const t = E[j].type;
          if (['goal', 'save', 'block', 'restart'].includes(t) && E[j].t > pend.t + 0.05) { const A = (aims[pend.kind] ||= { n: 0, goal: 0, block: 0, save: 0, off: 0 }); A.n++; if (t === 'goal') A.goal++; else if (t === 'save') A.save++; else if (t === 'block') A.block++; else A.off++; pend = null; break; }
        }
        if (pend && M.t - pend.t > 4) { (aims[pend.kind] ||= { n: 0, goal: 0, block: 0, save: 0, off: 0 }).n++; aims[pend.kind].off++; pend = null; }
      }
      // ふつうのプレーでボールを持ったら、0.5 秒で前の味方へパス（止まらないように。ここではセットプレーだけを見る）
      if (MODE === 'bot' && M.phase === 'play' && M.ball.owner === me && me.state === 'run') {
        holdT ??= M.t;
        if (M.t - holdT > 0.5) { const T = M.teams[0], m = T.on.filter((q) => q !== me && q.role.g !== 'GK').sort((x, y) => (x.z - me.z) - (y.z - me.z))[0]; humanAct(M, { type: 'pass', to: m }); holdT = null; }
      } else holdT = null;
      humanInput(M, { stick: null });
      step(M, 1 / 30);
      if (M.t > 1500) { tot.stuck++; break; }
    }
    tally(M, o, 0, MODE === 'bot');
    tot.goals[0] += M.teams[0].score; tot.goals[1] += M.teams[1].score;
    if (M.anom?.length) tot.stuck += M.anom.filter((x) => x.what === 'stuck' && x.owner !== me.id).length;   // 自分が持ったまま（idle）は数えない
  } catch (e) { tot.err++; console.error(e); }
}
console.log(`${MODE}・${POS}・${N}試合（練習試合と同じ：攻めのセットプレーは自分）  得点 ${(tot.goals[0] / N).toFixed(2)} - ${(tot.goals[1] / N).toFixed(2)}`);
console.log('  自分がキッカー：' + Object.entries(tot.by).map(([k, v]) => `${k} ${(v / N).toFixed(2)}/試合`).join('  '));
if (tot.wait.length) console.log(`  なぞるまでの時間 平均 ${(tot.wait.reduce((a, b) => a + b, 0) / tot.wait.length).toFixed(2)} 秒（時計は止まる）`);
console.log('  指示の結果：' + JSON.stringify(tot.acts));
for (const [k, r] of Object.entries(o)) console.log(`  ${k.padEnd(7)} ${r.n}本  枠内 ${pct(r.onT ?? r.shot, r.n)}  ゴール ${pct(r.goal, r.n)}${r.block != null ? `  壁・ブロック ${pct(r.block, r.n)}  セーブ ${pct(r.save, r.n)}` : ''}`);
for (const [k, A] of Object.entries(aims)) console.log(`  直接FK ねらい ${k.padEnd(8)} ${A.n}本  ゴール ${pct(A.goal, A.n)}  壁 ${pct(A.block, A.n)}  セーブ ${pct(A.save, A.n)}  外 ${pct(A.off, A.n)}`);
console.log(`  AI がかわりに蹴った ${tot.timeouts}  止まり ${tot.stuck}  エラー ${tot.err}`);
if (tot.err || tot.stuck) { console.log('NG'); process.exit(1); }
console.log('OK');
