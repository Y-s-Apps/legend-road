// 試合エンジンを画面なしで回す：node tests/match_sim.mjs one [ホーム] [アウェイ] [シード] | many 回数 | strength 回数 | rating 回数 | trace ホーム アウェイ シード 出力.json
import fs from 'fs';
import { setData, roster, club, D } from '../src/career/data.js';
import { createMatch, simulate, summary, autoLineup } from '../src/match/engine.js';
import { EVEN } from '../src/match/setup.js';

const J = (f) => JSON.parse(fs.readFileSync(new URL(`../src/data/${f}`, import.meta.url)));
setData({ clubs: J('clubs.json'), players: J('players.json'), cup: J('cup_clubs.json') });
for (const p of D.players) p.share = Math.min(1, (p.min_cur || 0) / 1620);

const [mode = 'one', ...args] = process.argv.slice(2);
export function cfgFor(h, a, seed, o = {}) {
  const side = (id, home) => { const c = club(id), L = autoLineup(roster(id), c.formation); return { club: id, name: c.short, formation: c.formation, style: c.style, xi: L.xi, bench: L.bench, home }; };
  // EVEN：1試合の中での戦力差の縮め方（ゲームと同じ既定は setup.js の EVEN。EVEN=0 で縮めない）
  return { teams: [side(h, true), side(a, false)], seed, halfMin: o.halfMin ?? +(process.env.HALF || 4), trace: o.trace, even: process.env.EVEN != null ? +process.env.EVEN : EVEN };
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
function line(S) {
  const [A, B] = S.teams;
  return `${A.club} ${S.score[0]}-${S.score[1]} ${B.club}  シュート ${A.shots}(${A.onT})-${B.shots}(${B.onT})  xG ${A.xg.toFixed(2)}-${B.xg.toFixed(2)}  パス ${A.passes}(${pct(A.passOk, A.passes)}%)-${B.passes}(${pct(B.passOk, B.passes)}%)  保持 ${pct(A.possT, A.possT + B.possT)}%  CK ${A.corners}-${B.corners}  反則 ${A.fouls}-${B.fouls}  警告 ${A.yellow}-${B.yellow}  退場 ${A.red}-${B.red}  OF ${A.offsides}-${B.offsides}`;
}
if (mode === 'one') {
  const t0 = Date.now(); const M = simulate(cfgFor(args[0] || 'kashima', args[1] || 'urawa', +(args[2] || 1)));
  const S = summary(M); console.log(line(S), `（${Date.now() - t0}ms）`);
  for (const g of S.goals) console.log(`  ${g.min}' ${S.teams[g.team].club} ${g.by ? D.byId.get(g.by)?.name : `OG(${g.og})`}${g.assist ? `（${D.byId.get(g.assist)?.name}）` : ''} xG${g.xg.toFixed(2)}`);
  const evs = {}; for (const e of S.events) evs[e.type] = (evs[e.type] || 0) + 1; console.log(evs);
}
if (mode === 'many' || mode === 'strength' || mode === 'rating') {
  const n = +(args[0] || 50), off = +(process.env.OFF || 0), ids = D.clubs.map((c) => c.id), tot = { g: 0, sh: 0, on: 0, pa: 0, pok: 0, w: 0, d: 0, l: 0, fouls: 0, y: 0, r: 0, of: 0, ck: 0, xg: 0, pen: 0 };
  const rat = []; const t0 = Date.now(); let sw = { s: 0, d: 0, w: 0 };
  for (let i = 0; i < n; i++) {
    let h = ids[(i * 7) % 20], a = ids[(i * 13 + 5) % 20]; if (h === a) a = ids[(i * 13 + 6) % 20];
    if (mode === 'strength') { const s = [...D.clubs].sort((x, y) => y.strength - x.strength); h = s[i % 3].id; a = s[17 + (i % 3)].id; if (i % 2) [h, a] = [a, h]; }
    const S = summary(simulate(cfgFor(h, a, 1000 + off + i)));
    const [A, B] = S.teams; tot.g += S.score[0] + S.score[1]; tot.sh += A.shots + B.shots; tot.on += A.onT + B.onT; tot.pa += A.passes + B.passes; tot.pok += A.passOk + B.passOk;
    tot.fouls += A.fouls + B.fouls; tot.y += A.yellow + B.yellow; tot.r += A.red + B.red; tot.of += A.offsides + B.offsides; tot.ck += A.corners + B.corners; tot.xg += A.xg + B.xg;
    tot.w += S.score[0] > S.score[1]; tot.d += S.score[0] === S.score[1]; tot.l += S.score[0] < S.score[1];
    if (mode === 'strength') { const strong = club(h).strength > club(a).strength ? 0 : 1, my = S.score[strong], op = S.score[1 - strong]; sw.s += my > op; sw.d += my === op; sw.w += my < op; }
    for (const p of S.players) { if (p.min >= 80 && p.rating != null) rat.push(p); for (const k of ['tklAtt', 'tkl', 'drb', 'drbOk', 'intc', 'air', 'lost', 'foul', 'save', 'blocked']) tot['p_' + k] = (tot['p_' + k] || 0) + p.stats[k]; }
    if (n <= 12) console.log(line(S));
  }
  const m = (x) => (x / n).toFixed(2);
  console.log(`${n}試合（${((Date.now() - t0) / n).toFixed(0)}ms/試合）：得点 ${m(tot.g)}  シュート/チーム ${(tot.sh / n / 2).toFixed(1)}（枠内 ${(tot.on / n / 2).toFixed(1)}）  xG ${m(tot.xg)}  パス/チーム ${(tot.pa / n / 2).toFixed(0)}・成功 ${pct(tot.pok, tot.pa)}%  反則 ${m(tot.fouls)}  警告 ${m(tot.y)}  退場 ${m(tot.r)}  OF ${m(tot.of)}  CK ${m(tot.ck)}  ホーム ${pct(tot.w, n)}・${pct(tot.d, n)}・${pct(tot.l, n)}%`);
  console.log(`ブロック ${pct(tot.p_blocked, tot.sh)}%（シュートのうち）`);
  console.log('1試合あたり', Object.entries(tot).filter(([k]) => k.startsWith('p_')).map(([k, v]) => `${k.slice(2)} ${(v / n).toFixed(1)}`).join('  '));
  if (mode === 'strength') console.log(`強い側（戦力差 ${(D.clubs.map((c) => c.strength).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b) / 3 - D.clubs.map((c) => c.strength).sort((a, b) => a - b).slice(0, 3).reduce((a, b) => a + b) / 3).toFixed(1)}）：勝ち ${pct(sw.s, n)}%・分け ${pct(sw.d, n)}%・負け ${pct(sw.w, n)}%`);
  // 評価点：ポジション・総合力ごと
  const by = {}; for (const p of rat) { const k = `${p.pos}`; (by[k] ||= []).push(p.rating); }
  console.log('評価点（80分以上）', Object.entries(by).map(([k, v]) => `${k} ${(v.reduce((a, b) => a + b) / v.length).toFixed(2)}(${v.length})`).join('  '));
  const band = (lo, hi) => { const v = rat.filter((p) => p.ovr >= lo && p.ovr < hi).map((p) => p.rating); return v.length ? (v.reduce((a, b) => a + b) / v.length).toFixed(2) : '-'; };
  console.log('総合力ごと', [[60, 66], [66, 70], [70, 74], [74, 78], [78, 90]].map(([a, b]) => `${a}-${b}: ${band(a, b)}`).join('  '));
}
if (mode === 'passes') {
  const n = +(args[0] || 10), agg = {}, dec = {};
  for (let i = 0; i < n; i++) {
    const c = cfgFor(D.clubs[i % 20].id, D.clubs[(i * 7 + 3) % 20].id, 50 + i); c.plog = true;
    const M = simulate(c);
    for (const x of M.plog) { const k = x.kind; (agg[k] ||= { n: 0, ok: 0, opp: 0, out: 0, self: 0, d: 0, ps: 0, pn: 0 }); const a = agg[k]; a.n++; a[x.why === 'ok' ? 'ok' : x.why]++; a.d += x.d; if (x.ps != null) { a.ps += x.ps; a.pn++; } }
    for (const x of M.dlog) dec[x] = (dec[x] || 0) + 1;
    if (i === 0) { const xs = (M.xlog || []).filter(Boolean).slice(0, 40); for (const a of xs) console.log('  ', Object.entries(a).map(([k, v]) => `${k}:${v.toFixed(3)}`).join(' ')); }
  }
  for (const [k, a] of Object.entries(agg)) console.log(k.padEnd(8), `${(a.n / n).toFixed(1)}/試合  成功${pct(a.ok, a.n)}%  相手${pct(a.opp, a.n)}%  外${pct(a.out, a.n)}%  自分${pct(a.self, a.n)}%  距離${(a.d / a.n).toFixed(1)}  予想${a.pn ? pct(a.ps, a.pn) : '-'}%`);
  console.log('判断', Object.entries(dec).sort().map(([k, v]) => `${k} ${(v / n).toFixed(1)}`).join('  '));
}
if (mode === 'shots') {
  // シュートの場所と、どこから来たか（チームの向き。−z が相手のゴール）。箱＝ペナルティエリア、6m＝ゴールエリア
  const n = +(args[0] || 40), L = [], P = [], ids = D.clubs.map((c) => c.id); let goals = 0;
  for (let i = 0; i < n; i++) {
    let h = ids[(i * 7) % 20], a = ids[(i * 13 + 5) % 20]; if (h === a) a = ids[(i * 13 + 6) % 20];
    const c = cfgFor(h, a, 1000 + i); c.plog = true; const M = simulate(c);
    L.push(...M.slog); P.push(...M.plog); goals += M.teams[0].score + M.teams[1].score;
  }
  const HZ = 52.5, zone = (s) => (s.z < -HZ + 5.5 && Math.abs(s.x) < 9.16 ? '6m' : s.z < -HZ + 16.5 && Math.abs(s.x) < 20.16 ? '箱' : '外');
  const per = (k) => (k / n / 2).toFixed(1), g = (a) => a.filter((s) => s.how === 'goal').length;
  const row = (name, a) => `${name.padEnd(10)} ${per(a.length)}本/チーム（${pct(a.length, L.length)}%）  ゴール ${per(g(a))}（${pct(g(a), a.length)}%）  枠内 ${pct(a.filter((s) => s.how === 'goal' || s.how === 'saved').length, a.length)}%  xG ${(a.reduce((t, s) => t + s.xg, 0) / Math.max(1, a.length)).toFixed(3)}  距離 ${(a.reduce((t, s) => t + Math.hypot(s.x, s.z + HZ), 0) / Math.max(1, a.length)).toFixed(1)}m`;
  const op = L.filter((s) => !s.pen && !s.fk);
  console.log(`${n}試合：シュート ${per(L.length)}/チーム、ゴール ${(goals / n).toFixed(2)}/試合（シュートからでないもの＝オウンゴールなど ${per(goals - g(L))}/チーム）`);
  console.log('— 場所（PK・直接FK をのぞく）'); for (const z of ['6m', '箱', '外']) console.log(row(z, op.filter((s) => zone(s) === z)));
  console.log(row('PK', L.filter((s) => s.pen))); console.log(row('直接FK', L.filter((s) => s.fk)));
  console.log('— どこから（PK・直接FK をのぞく）');
  const src = (s) => (s.header ? 'ヘディング' : s.sp && s.sp !== 'throw' ? 'セットプレー' : s.from === 'cross' ? 'クロス' : s.from === 'through' ? 'スルーパス' : s.from === 'header' ? '頭で落とし' : s.from && s.held < 1.2 ? `${s.from}をすぐ` : s.from ? 'パス→運んで' : 'こぼれ・奪って');
  const by = {}; for (const s of op) (by[src(s)] ||= []).push(s);
  for (const [k, a] of Object.entries(by).sort((x, y) => y[1].length - x[1].length)) console.log(row(k, a), `箱の中 ${pct(a.filter((s) => zone(s) !== '外').length, a.length)}%`);
  console.log('— ポジション'); const br = {}; for (const s of op) (br[s.role] ||= []).push(s);
  console.log(Object.entries(br).sort((x, y) => y[1].length - x[1].length).map(([k, a]) => `${k} ${per(a.length)}（箱 ${pct(a.filter((s) => zone(s) !== '外').length, a.length)}%）`).join('  '));
  const kinds = {}; for (const x of P) { const k = kinds[x.kind] ||= { n: 0, ok: 0 }; k.n++; k.ok += x.why === 'ok'; }
  console.log('— パス/チーム', Object.entries(kinds).map(([k, v]) => `${k} ${per(v.n)}（${pct(v.ok, v.n)}%）`).join('  '));
}
if (mode === 'flow') {
  const n = +(args[0] || 6); let z = [0, 0, 0], ent = 0, sh = 0, dead = 0, pos = 0;
  for (let i = 0; i < n; i++) { const M = simulate(cfgFor(D.clubs[i % 20].id, D.clubs[(i * 7 + 3) % 20].id, 70 + i)); for (const T of M.teams) { T.stats.zone.forEach((v, k) => (z[k] += v)); ent += T.stats.entries; sh += T.stats.shots; pos += T.stats.possT; } dead += M.deadT || 0; }
  console.log(`1試合：止まっている ${(dead / n).toFixed(0)}秒、保持 ${(pos / n).toFixed(0)}秒（自陣 ${(z[0] / n).toFixed(0)}・中盤 ${(z[1] / n).toFixed(0)}・敵陣 ${(z[2] / n).toFixed(0)}）、敵陣3分の1へ入る ${(ent / n / 2).toFixed(1)}回/チーム、シュート ${(sh / n / 2).toFixed(1)}/チーム`);
}
if (mode === 'check') {
  // 何試合も回して、おかしなこと（止まる・エラー・極端な点差・シュート0）を探す
  const n = +(args[0] || 100), ids = D.clubs.map((c) => c.id); let bad = 0; const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const h = ids[(i * 3) % 20], a = ids[(i * 11 + 7) % 20] === h ? ids[(i * 11 + 8) % 20] : ids[(i * 11 + 7) % 20];
    try {
      const M = simulate({ ...cfgFor(h, a, 5000 + i), halfMin: [2, 3, 4, 5][i % 4] }); const S = summary(M);
      const probs = [...(M.anom || []).map((x) => `${x.what}@${x.t}(${x.bx},${x.bz}) ${x.owner || ''}`)];
      if (S.score[0] + S.score[1] >= 8) probs.push(`点 ${S.score}`);
      if (S.teams.some((t) => t.shots === 0)) probs.push(`シュート0 ${S.teams.map((t) => t.shots)}`);
      if (M.phase !== 'end') probs.push('終わらない');
      if (probs.length) { bad++; console.log(`#${i} ${h}-${a} 前後半${[2, 3, 4, 5][i % 4]}分: ${probs.join(' / ')}`); }
    } catch (e) { bad++; console.log(`#${i} ${h}-${a} エラー`, e.stack.split('\n').slice(0, 3).join(' ')); }
  }
  console.log(`${n}試合、気になる試合 ${bad}（${((Date.now() - t0) / n).toFixed(0)}ms/試合）`);
}
if (mode === 'trace') {
  const M = simulate(cfgFor(args[0] || 'kashima', args[1] || 'urawa', +(args[2] || 1), { trace: true }));
  const S = summary(M);
  fs.writeFileSync(args[3] || '/tmp/trace.json', JSON.stringify({ trace: M.trace, events: S.events, teams: S.teams.map((t) => club(t.club).short), score: S.score }));
  console.log(line(S), M.trace.length, 'frames');
}
