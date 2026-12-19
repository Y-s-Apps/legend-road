// 人の操作（humanInput・humanAct）を、画面なしのボットで試す：node tests/human_sim.mjs [回数] [idle|bot|easy|mix] [ポジション]
// idle＝何もしない、bot＝人らしく操作する（スタンダード：スティック＋なぞる）、easy＝かんたん操作（スティックなし：タップで移動 move・なぞった道 path・長押しのダッシュ）、
// mix＝idle と bot を半分ずつ。止まる・エラー・極端な点と、自分の選手の記録を見る。easy は「操作していないのに自分で動いた距離」も数える（0 のはず。§2）
// GK：node tests/human_sim.mjs 回数 bot|idle|ai GK（bot＝弾いて跳ぶ・クロスはタップ・1対1 で寄せる・持ったら投げる／蹴る、idle＝立っているだけ、ai＝自分を置かずに AI の GK。くらべる用）
// 環境変数：DIFF=easy|normal|hard（難易度）、WX=sun|cloud|rain|snow（天気）、SKILLS=all か id,id（自分のスキル。career/skills.js）、HALF（前後半の分。既定 4）
import { readFileSync } from 'fs';
import { createMatch, step, humanInput, humanAct, summary, penWait, crossLanding } from '../src/match/engine.js';
import { exhibition } from '../src/match/setup.js';
import { HZ, GOAL_HW, BOX_D, BOX_HW } from '../src/match/const.js';
import { SKILLS as SKILL_LIST } from '../src/career/skills.js';

const N = +(process.argv[2] || 20), MODE = process.argv[3] || 'bot', POS = process.argv[4] || 'CF';
const DIFF = process.env.DIFF || null, WX = process.env.WX || null, HALF = +(process.env.HALF || 4);
const MY_SKILLS = process.env.SKILLS === 'all' ? SKILL_LIST.map((s) => s.id) : process.env.SKILLS ? process.env.SKILLS.split(',') : null;
const ex = { onT: 0, offside: 0, crosses: 0, air: 0, airLost: 0, intc: 0, lost: 0, save: 0, sta: 0, oppTkl: 0, oppTklAtt: 0, skill: {}, conceded: 0, oppShots: 0 };
const clubs = JSON.parse(readFileSync(new URL('../src/data/clubs.json', import.meta.url))), players = JSON.parse(readFileSync(new URL('../src/data/players.json', import.meta.url)));
const ids = clubs.map((c) => c.id);
const GROUP = { CF: ['CF'], WG: ['WG'], AM: ['AM'], CM: ['CM'], SB: ['SB'], CB: ['CB'], GK: ['GK'] }[POS] || ['CF'];
const gk = { saves: 0, conceded: 0, onT: 0, dives: 0, rush: 0, claim: 0, smother: 0, throws: 0, punts: 0, pk: 0, pkSaved: 0, held: 0, auto: 0, gks: 0, gkAll: 0 };

let tot = { goals: [0, 0], me: { touches: 0, passes: 0, passOk: 0, shots: 0, goals: 0, ast: 0, drb: 0, drbOk: 0, tkl: 0, rating: 0 }, acts: {}, anom: 0, err: 0, n: 0, wins: 0, draws: 0, dist: 0, drift: 0, path: { n: 0, dev: 0, done: 0 }, hd: { cross: 0, n: 0, shot: 0 } };
// かんたんのボット：なぞった道（前へ、左右に少しふくらむ）
const pathAhead = (M, p, len, side) => { const pts = [{ x: p.x, z: p.z }]; for (let i = 1; i <= 6; i++) { const u = i / 6; pts.push({ x: p.x + side * Math.sin(Math.PI * u) * len * 0.18 + side * u * len * 0.1, z: p.z - u * len }); } return pts; };
for (let g = 0; g < N; g++) {
  const h = ids[g % ids.length], a = ids[(g * 7 + 3) % ids.length] === h ? ids[(g + 1) % ids.length] : ids[(g * 7 + 3) % ids.length];
  const cfg = exhibition(clubs, players, h, a, { seed: 1000 + g, halfMin: HALF });
  cfg.difficulty = DIFF; cfg.weather = WX; cfg.meSkills = MY_SKILLS;
  const mine = cfg.teams[0].xi.find((x) => GROUP.includes(x.role.g)) || cfg.teams[0].xi[9];
  if (MODE !== 'ai') cfg.me = mine.p.id;
  let M;
  try {
    M = createMatch(cfg);
    const me = M.me || M.teams[0].on.find((q) => q.id === mine.p.id), mode = MODE === 'mix' ? (g % 2 ? 'bot' : 'idle') : MODE;
    let gkSeen = null, gkAt = 0, gkPk = false, holdT = null, gkT = null;
    let next = 0, stickT = 0, stick = null;
    const act = (c) => { const r = humanAct(M, c); tot.acts[c.type + ':' + r] = (tot.acts[c.type + ':' + r] || 0) + 1; return r; };
    let lastX = me.x, lastZ = me.z, idleFrom = null, follow = null;
    let lastCross = null, crossW = null;
    while (M.phase !== 'end') {
      if (M.pass && M.pass.kind === 'cross' && M.pass.to === me && M.pass !== lastCross) { lastCross = M.pass; tot.hd.cross++; crossW = { ev: M.events.length, y: M.ball.y }; }
      if (crossW) {
        if (M.pass === lastCross && !lastCross.done) { crossW.y = M.ball.y; if (process.env.XDBG && M.ball.y < 2.4) { const d = Math.hypot(M.ball.x - me.x, M.ball.z - me.z); if (d < (crossW.md ?? 99)) { crossW.md = d; crossW.my = M.ball.y; } } }
        else {
          const evs = M.events.slice(crossW.ev), hd = evs.find((e) => e.id === me.id && (e.type === 'header' || (e.type === 'shot' && e.header)));
          const k = hd ? 'head' : M.ball.owner === me || evs.some((e) => e.type === 'shot' && e.id === me.id) ? (crossW.y < 0.75 ? 'foot' : crossW.y < 1.45 ? 'chest' : 'high') : 'other';
          tot.hd[k] = (tot.hd[k] || 0) + 1;
          if (process.env.XDBG && k === 'other') console.log('other', (crossW.md ?? 99).toFixed(2), 'y', crossW.my?.toFixed(2), 'task', me.task, evs.slice(0, 3).map((e) => e.type + (e.id === me.id ? '*' : '') + (e.kind ? ':' + e.kind : '')).join(' '));
          crossW = null;
        }
      }
      if (mode === 'easy' && M.phase === 'play' && me.on && M.t >= next) {
        next = M.t + 0.25;
        const b = M.ball, T = M.teams[0], O = M.teams[1], H = M.hin, dg = Math.hypot(me.x, me.z + HZ);
        if (b.owner === me && me.state === 'run') {
          const opp = O.on.reduce((m, o) => Math.min(m, Math.hypot(o.x - me.x, o.z - me.z)), 99);
          if (dg < 24 && M.r() < 0.6) { const s = M.r() < 0.5 ? -1 : 1; act({ type: 'shot', tx: s * (GOAL_HW - 0.6), ty: M.r() < 0.5 ? 0.4 : 1.6, power: 0.9, spin: 0 }); }
          else if (opp < 2.6 && M.r() < 0.3) act({ type: M.r() < 0.5 ? 'cut' : 'stepover', dir: { x: M.r() < 0.5 ? -1 : 1, z: M.r() < 0.5 ? -0.5 : 0.3 } });
          else if (M.r() < 0.4) {                                          // 味方をタップ・スペースへなぞる（スルーパス）
            const mates = T.on.filter((m) => m !== me && m.role.g !== 'GK').map((m) => ({ m, f: me.z - m.z - Math.abs(m.x - me.x) * 0.2 })).sort((x, y) => y.f - x.f);
            const m = mates[Math.floor(M.r() * Math.min(3, mates.length))].m;
            if (M.r() < 0.25) act({ type: 'pass', P: { x: m.x + (M.r() - 0.5) * 4, z: m.z - 6 }, space: true }); else act({ type: 'pass', to: m });
          } else if (!H.moveTo) {                                          // なぞった道のとおりにドリブル（30m まで）
            const path = pathAhead(M, me, 8 + M.r() * 14, M.r() < 0.5 ? -1 : 1);
            if (act({ type: 'move', path, x: 0, z: 0 }) === 'ok') follow = { path, dev: 0 };
          }
        } else if (b.owner && b.owner.team === 1) {
          const d = Math.hypot(b.owner.x - me.x, b.owner.z - me.z);
          if (d < 2.2 && M.r() < 0.12) act({ type: 'slide', dir: { x: b.owner.x - me.x, z: b.owner.z - me.z } });
          else if (d < 12 && M.r() < 0.4) act({ type: 'press', on: b.owner });
          else if (!H.moveTo && M.r() < 0.15) act({ type: 'move', x: (b.owner.x + me.x) / 2, z: (b.owner.z + me.z) / 2 + 4 });   // 戻る（タップ）
        } else if (b.owner && b.owner.team === 0 && b.owner !== me) {
          if (M.r() < 0.06) act({ type: 'call' });                         // 自分をタップ
          else if (!H.moveTo && M.r() < 0.1) {                             // 前へなぞって走る（ときどき長押しから＝ダッシュ）
            const path = pathAhead(M, me, 10 + M.r() * 14, M.r() < 0.5 ? -1 : 1);
            if (act({ type: 'move', path, x: 0, z: 0, dash: M.r() < 0.4 }) === 'ok') follow = { path, dev: 0 };
          } else if (!H.moveTo && M.r() < 0.05) act({ type: 'move', x: me.x + (M.r() - 0.5) * 10, z: me.z - 4 - M.r() * 8, dash: M.r() < 0.3 });   // タップ・長押し
        } else if (!b.owner && M.pass?.to === me && dg < 20 && M.r() < 0.3) {
          act({ type: 'shot', tx: (M.r() - 0.5) * 5, ty: 0.6, power: 0.9 });       // ダイレクト
        } else if (!b.owner && !M.pass && Math.hypot(b.x - me.x, b.z - me.z) < 10 && M.r() < 0.5) act({ type: 'move', x: b.x, z: b.z });   // こぼれ球をタップ
      }
      if (mode === 'easy' && M.phase === 'play' && me.on) {
        // 道からのずれ（なぞった道をどれだけたどれたか）と、操作していないのに動いた距離
        if (follow) {
          if (M.hin.moveTo?.path === follow.path || M.hin.moveTo?.path && follow.path && M.hin.moveTo.path.length === follow.path.length) {
            let bd = 99; const P = M.hin.moveTo.path; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1], dx = c.x - a.x, dz = c.z - a.z, L2 = dx * dx + dz * dz || 1e-6, u = Math.max(0, Math.min(1, ((me.x - a.x) * dx + (me.z - a.z) * dz) / L2)); bd = Math.min(bd, Math.hypot(a.x + dx * u - me.x, a.z + dz * u - me.z)); }
            follow.dev = Math.max(follow.dev, bd);
          } else { tot.path.n++; tot.path.dev += follow.dev; const E = follow.path[follow.path.length - 1]; if (Math.hypot(E.x - me.x, E.z - me.z) < 1.5) tot.path.done++; follow = null; }
        }
        const H = M.hin, busy = H.moveTo || H.press || H.chase || H.queue || me.state !== 'run' || M.ball.owner === me || (M.pass && !M.pass.done && M.pass.to === me) || me.duel;
        // 止まってから、自分の足で動いた距離（速さ×時間）を数える。再開の前に戻っていた勢い・指示をやめた直後の勢い、ほかの選手に押された分（重なりよけ）は数えない
        if (!busy && M.t - H.last > 0.8) { if (!idleFrom) { if (Math.hypot(me.vx, me.vz) < 1) idleFrom = { run: 0 }; } else { idleFrom.run += Math.hypot(me.vx, me.vz) / 30; tot.drift = Math.max(tot.drift, idleFrom.run); } } else idleFrom = null;
        tot.dist += Math.hypot(me.x - lastX, me.z - lastZ);
      } else idleFrom = null;
      lastX = me.x; lastZ = me.z;
      if (POS === 'GK' && mode === 'bot' && me.on && M.me) {
        const b = M.ball, T = M.teams[0], O = M.teams[1], P = me.gkPlan;
        if (penWait(M, me) && !gkPk) { gkPk = true; const r = M.r(); if (r < 0.8) act({ type: 'gkDive', dx: (r < 0.4 ? -1 : 1) * (2.3 + M.r() * 0.8), y: 0.5 + M.r() * 1.2 }); }
        if (!penWait(M, me)) gkPk = false;
        if (M.phase === 'dead' && M.restart?.ready && M.restart.taker === me && M.restart.type === 'goalkick') {   // ゴールキック：少し待って、空いた近くの味方か前線へ
          gkT ??= M.t + 0.5 + M.r() * 1.5;
          if (M.t > gkT) { gkT = null; gk.gks++; const mates = T.on.filter((m) => m !== me).map((m) => ({ m, d: Math.hypot(m.x - me.x, m.z - me.z), f: O.on.reduce((x, o) => Math.min(x, Math.hypot(o.x - m.x, o.z - m.z)), 99) })).filter((x) => x.f > 6);
            const near = mates.filter((x) => x.d > 11 && x.d < 30).sort((a, c) => c.f - a.f)[0]; if (near && M.r() < 0.45) act({ type: 'pass', to: near.m }); else { const fw = T.on.filter((m) => ['CF', 'WG', 'AM'].includes(m.role.g))[0] || mates[0]?.m; if (fw) act({ type: 'pass', to: fw, loft: true }); } }
        } else gkT = null;
        if (M.phase === 'play') {
          if (P?.human && gkSeen !== P.pathT) { gkSeen = P.pathT; gkAt = M.t + 0.1 + M.r() * 0.1; }   // 気づいて弾くまで（画面は 0.3倍なので、ゲームの時間では短い）
          if (P?.human && gkSeen === P.pathT && gkAt && M.t >= gkAt && me.state !== 'dive') {
            gkAt = 0; const dx = P.x + (M.r() - 0.5) * 0.9 - me.x, y = P.y + (M.r() - 0.5) * 0.8;
            if (Math.abs(dx) > 0.5) act({ type: 'gkDive', dx: dx * 1.1, y });
          }
          if (M.t >= next) {
            next = M.t + 0.2;
            if (b.owner === me && b.held) { holdT ??= M.t + 0.8 + M.r(); if (M.t > holdT) { holdT = null; const mates = T.on.filter((m) => m !== me).map((m) => ({ m, d: Math.hypot(m.x - me.x, m.z - me.z), f: O.on.reduce((x, o) => Math.min(x, Math.hypot(o.x - m.x, o.z - m.z)), 99) })).filter((x) => x.f > 5);
              const near = mates.filter((x) => x.d > 8 && x.d < 30).sort((a, c) => c.f - a.f)[0]; if (near && M.r() < 0.6) act({ type: 'pass', to: near.m }); else { const fw = T.on.filter((m) => ['CF', 'WG', 'AM'].includes(m.role.g))[0] || mates[0]?.m; if (fw) act({ type: 'pass', to: fw, loft: true }); } } }
            else if (b.owner === me && !b.held && me.state === 'run') { const m = T.on.filter((q) => q !== me).sort((a, c) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(c.x - me.x, c.z - me.z))[1]; if (m) act({ type: 'pass', to: m, loft: Math.hypot(m.x - me.x, m.z - me.z) > 28 }); }
            else if (b.owner && b.owner.team === 1) {
              const c = b.owner, inBox = c.z > HZ - BOX_D && Math.abs(c.x) < BOX_HW, d = Math.hypot(c.x - me.x, c.z - me.z), cover = T.on.some((q) => q !== me && q.z > c.z + 0.5 && Math.abs(q.x - c.x) < 3);
              if (inBox && !cover && d < 11 && !M.hin.press && M.r() < 0.5) act({ type: 'press', on: c });
            } else if (!M.hin.gkRush && !P) {   // クロス：落ちる所（ゴールから 11m 以内）をタップ
              const land = crossLanding(M, me);
              if (land && land.z > HZ - 11 && Math.abs(land.x) < 9 && land.t > 0.3 && M.r() < 0.5) act({ type: 'gkRush', x: land.x, z: land.z });
            }
          }
        }
      }
      if (POS !== 'GK' && mode === 'bot' && M.phase === 'play' && me.on && M.t >= next) {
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
    for (const k of ['onT', 'offside', 'crosses', 'air', 'airLost', 'intc', 'lost', 'save']) ex[k] += st[k] || 0;
    ex.sta += me.sta; ex.oppShots += M.teams[1].stats.shots; ex.tp = (ex.tp || 0) + M.teams[0].stats.passes; ex.tpo = (ex.tpo || 0) + M.teams[0].stats.passOk; ex.myShots = (ex.myShots || 0) + M.teams[0].stats.shots;
    for (const e of M.events) { if (e.id === me.id && e.type === 'header') tot.hd.n++; if (e.id === me.id && e.type === 'shot' && e.header) tot.hd.shot++; }
    for (const e of M.events) { if (e.type === 'skill') ex.skill[e.skill] = (ex.skill[e.skill] || 0) + 1; if (e.type === 'tackle' && e.on === me.id) ex.oppTkl++; }
    for (const o of M.teams[1].on.concat(M.teams[1].gone || [])) ex.oppTklAtt += o.stats?.tklAtt || 0;
    tot.anom += (M.anom || []).length;
    if (POS === 'GK') {
      gk.gkAll += M.teams[0].stats.gks || 0;
      gk.saves += me.stats.save || 0; gk.conceded += M.teams[1].score; gk.onT += M.teams[1].stats.onT || 0;
      for (const e of M.events) { if (e.type === 'gkDive') gk.dives++; if (e.type === 'gkRush') gk.rush++; if (e.type === 'claim' && e.id === me.id) gk.claim++; if (e.type === 'tackle' && e.id === me.id) gk.smother++; if (e.type === 'kick' && e.id === me.id && !e.restart) { if (e.kind === 'throw') gk.throws++; else if (e.kind === 'loft') gk.punts++; } if (e.type === 'shot' && e.pen && M.teams[1].on.concat(M.teams[1].gone || []).some((q) => q.id === e.id)) gk.pk++; }
      for (let i = 0; i < M.events.length; i++) { const e = M.events[i]; if (e.type === 'shot' && e.pen && e.id && !M.teams[0].on.some((q) => q.id === e.id)) { const nx = M.events.slice(i + 1).find((x) => x.type === 'save' || x.type === 'goal' || x.type === 'out'); if (nx?.type === 'save') gk.pkSaved++; } }
    }
  } catch (e) { tot.err++; console.log('エラー', g, e.stack.split('\n').slice(0, 3).join(' / ')); }
}
const n = tot.n || 1, f = (v) => (v / n).toFixed(2);
console.log(`${MODE}・${POS}・${n}試合：得点 ${f(tot.goals[0])} - ${f(tot.goals[1])}、勝ち ${(100 * tot.wins / n).toFixed(0)}%・分け ${(100 * tot.draws / n).toFixed(0)}%`);
console.log(`自分（1試合あたり）：タッチ ${f(tot.me.touches)}、パス ${f(tot.me.passOk)}/${f(tot.me.passes)}、シュート ${f(tot.me.shots)}、ゴール ${f(tot.me.goals)}、アシスト ${f(tot.me.ast)}、仕掛け ${f(tot.me.drbOk)}/${f(tot.me.drb)}、タックル ${f(tot.me.tkl)}、評価点 ${f(tot.me.rating)}`);
console.log('指示：', Object.entries(tot.acts).sort().map(([k, v]) => `${k} ${v}`).join('、'));
if (DIFF || WX || MY_SKILLS) {
  console.log(`条件：難易度 ${DIFF || 'ふつう'}・天気 ${({ rain: '雨', snow: '雪' })[WX] || '晴れ'}・スキル ${MY_SKILLS ? MY_SKILLS.length : 0}`);
  console.log(`自分（くわしく）：枠内 ${f(ex.onT)}、オフサイド ${f(ex.offside)}、クロス ${f(ex.crosses)}、空中戦 ${f(ex.air)}勝/${f(ex.airLost)}負、パスカット ${f(ex.intc)}、失う ${f(ex.lost)}、相手に奪われた ${f(ex.oppTkl)}、終わりのスタミナ ${f(ex.sta)}`);
  console.log(`相手：タックルの試み ${f(ex.oppTklAtt)}、シュート ${f(ex.oppShots)}。自分のチーム：シュート ${f(ex.myShots)}、パス成功 ${(100 * ex.tpo / Math.max(1, ex.tp)).toFixed(0)}%`);
  if (MY_SKILLS) console.log('スキルが効いた回数：', Object.entries(ex.skill).sort().map(([k, v]) => `${k} ${v}`).join('、') || 'なし');
}
if (MODE === 'easy') console.log(`かんたん：走った距離 ${(tot.dist / n).toFixed(0)}m/試合、なぞった道 ${tot.path.n}本（終わりまで着いた ${Math.round(100 * tot.path.done / Math.max(1, tot.path.n))}%・道からのずれ 平均 ${(tot.path.dev / Math.max(1, tot.path.n)).toFixed(2)}m）、操作していないのに自分で動いた距離 最大 ${tot.drift.toFixed(2)}m`);
if (POS === 'GK') console.log(`GK（1試合あたり）：失点 ${f(gk.conceded)}、相手の枠内 ${f(gk.onT)}、セーブ ${f(gk.saves)}（止めた割合 ${Math.round(100 * gk.saves / Math.max(1, gk.saves + gk.conceded))}%）、跳んだ ${f(gk.dives)}、飛び出し ${f(gk.rush)}・キャッチ ${f(gk.claim)}・押さえた ${f(gk.smother)}、投げた ${f(gk.throws)}・蹴った ${f(gk.punts)}、相手の PK ${gk.pk}本（止めた ${gk.pkSaved}）、ゴールキック ${f(gk.gkAll)}（ボットが蹴った ${f(gk.gks)}）`);
if (POS !== 'GK') console.log(`クロス（自分あて）${f(tot.hd.cross)}：頭 ${tot.hd.head || 0}・胸 ${tot.hd.chest || 0}・足 ${tot.hd.foot || 0}・ほか ${tot.hd.other || 0}。ヘディング ${f(tot.hd.n + tot.hd.shot)}（シュート ${f(tot.hd.shot)}）`);
console.log(`止まり ${tot.anom}、エラー ${tot.err}`);
process.exit(tot.err ? 1 : 0);
