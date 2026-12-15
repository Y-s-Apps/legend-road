// キャリアを画面なしで回して、数字を確かめる（node tests/career_sim.mjs [check|rating|season|offers] [回数]）
//   check  ：総合力の式がデータの総合力と合うか
//   rating ：決まった総合力の選手を、ポジションごとに先発90分で何試合も回して、評価点・ゴール・アシストの平均
//   season ：新規作成から第38節まで自動で遊ぶ（練習は能力の高いメニュー、成長は総合力に効く能力へ）。出場・評価点・成長、順位
//   offers ：オファーの出方と出場の見込み
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { setData, D } = await import('../src/career/data.js');
setData({ clubs: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clubs.json'))), players: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/players.json'))), cup: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/cup_clubs.json'))) });
const C = await import('../src/career/career.js');
const { overall, weightOf, costFor, shownAttrs, POSITIONS } = await import('../src/career/attrs.js');
const { playOwnMatch } = await import('../src/career/match.js');
const { makeRng } = await import('../src/career/rng.js');
const { strengthOf } = await import('../src/career/league.js');

const mode = process.argv[2] || 'season', N = +(process.argv[3] || 0);
const mean = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
const f2 = (x) => (x == null ? '-' : x.toFixed(2));

if (mode === 'check') {
  const diffs = {};
  for (const p of D.players) { const d = overall(p.attrs, p.pos_detail) - p.ovr; (diffs[p.pos_detail] ||= []).push(d); }
  for (const [k, v] of Object.entries(diffs)) console.log(k.padEnd(4), '平均の差', f2(mean(v)), '最大', Math.max(...v.map(Math.abs)), `(${v.length}人)`);
}

const profile = (pos, origin = 'hs', extra = {}) => ({ last: '山田', first: '太郎', back: 'YAMADA', pos, foot: 'R', height: pos === 'GK' ? 188 : pos === 'CB' ? 184 : 176, origin, look: {}, bonus: {}, ...extra });

if (mode === 'rating') {
  const r = makeRng(11), n = N || 400;
  for (const ov of [62, 68, 74]) {
    console.log(`--- 総合力 ${ov}・先発 ---`);
    for (const { id } of POSITIONS) {
      const s = C.newCareer(profile(id, 'univ'), 5); const me = s.me;
      const k = ov - me.ovr; for (const a in me.attrs) me.attrs[a] += k; me.ovr = overall(me.attrs, id); me.club = 'kyoto'; me.cond = 3;
      const fx = { r: 1, date: '2026-08-08', h: 'kyoto', a: 'urawa' };
      const res = Array.from({ length: n }, (_, i) => playOwnMatch(r, { me, fx: i % 2 ? fx : { ...fx, h: 'urawa', a: 'kyoto' }, myStr: 72, oppStr: 72, role: 'start', trust: 60 }));
      const rt = res.filter((x) => x.rating != null).map((x) => x.rating);
      const hat = res.filter((x) => x.g >= 3).length;
      console.log(id.padEnd(4), '評価点', f2(mean(rt)), `(${f2(Math.min(...rt))}〜${f2(Math.max(...rt))})`, 'ゴール/試合', f2(mean(res.map((x) => x.g))), 'アシスト/試合', f2(mean(res.map((x) => x.a))), `ハットトリック ${(hat / n * 34).toFixed(2)}回/34試合`, '7.0以上', `${Math.round(rt.filter((x) => x >= 7).length / rt.length * 100)}%`);
    }
  }
}

if (mode === 'offers') {
  for (const { id } of POSITIONS) for (const o of ['hs', 'univ']) {
    const s = C.newCareer(profile(id, o), 100 + id.length);
    console.log(id.padEnd(4), o.padEnd(4), '総合', s.me.ovr, s.offers.map((x) => `${D.clubById.get(x.club).short}(${x.strength}) ${C.OUTLOOK[x.outlook]} 番号${x.nums.slice(0, 4).join(',')}`).join(' / '));
  }
}

// 自動で遊ぶ：練習はいちばん良いメニュー、成長は「総合力に効く ÷ 必要ポイント」が大きい能力へ
function autoplay(s, verbose = false) {
  const me = s.me, rows = [];
  const pickTrain = () => Object.entries(C.TRAINING).filter(([k]) => (me.pos === 'GK') === (k === 'gk')).map(([k, t]) => [k, t.keys.reduce((a, x) => a + me.attrs[x], 0)]).sort((a, b) => b[1] - a[1])[0][0];
  const growAll = () => { for (;;) { const ks = shownAttrs(me.pos).map((k) => [k, weightOf(k, me.pos) / costFor(k, me.attrs[k], me.pos)]).sort((a, b) => b[1] - a[1]); if (!C.grow(s, ks[0][0])) break; } };
  while (s.phase !== 'seasonEnd') {
    C.train(s, pickTrain());
    while (s.phase === 'trained') {
      C.announce(s); const m = C.playRound(s); growAll();
      rows.push({ r: s.round, comp: m.comp, label: m.label, role: m.role, min: m.min, rating: m.rating, g: m.g, a: m.a, trust: me.trust, ovr: me.ovr, cond: me.cond, tie: m.tie });
      C.next(s);
    }
    growAll(); C.nextWeek(s);
  }
  return rows;
}

let lastCups = [];
if (mode === 'season') {
  const n = N || 6, all = [];
  for (const { id } of POSITIONS) for (const o of ['hs', 'univ']) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const s = C.newCareer(profile(id, o), 1000 + i * 17 + id.charCodeAt(0));
      const off = s.offers[i % 3]; C.join(s, off.club, off.nums[0]);
      const rows = autoplay(s); const st = s.me.season, t = C.table(s); lastCups = ['levain', 'emperor'].map((c) => { const f = s.cups[c].stages.at(-1).ties?.[0]; return f?.w; });
      const cu = s.me.cup, inj = rows.filter((x) => x.role === 'inj').length, sus = rows.filter((x) => x.role === 'susp').length;
      out.push({ capps: cu.apps, inj, sus, mvp: s.me.awards.filter((a) => a.name.startsWith('月間')).length, apps: st.apps, starts: st.starts, min: st.min, g: st.g, a: st.a, avg: C.avgRating(st), ovr0: s.me.ovr0, ovr: s.me.ovr, trust: s.me.trust, rank: t.find((x) => x.id === s.me.club).rank,
        firstStart: rows.find((x) => x.role === 'start')?.r ?? null, champ: t[0].pts, last: t[19].pts, goals: s.fixtures.reduce((a, f) => a + f.hg + f.ag, 0) / s.fixtures.length });
    }
    all.push(...out);
    const m = (k) => mean(out.map((x) => x[k] ?? 0));
    console.log(id.padEnd(4), (o === 'hs' ? '高卒' : '大卒'), `出場 ${m('apps').toFixed(1)}（先発 ${m('starts').toFixed(1)}）`, `${Math.round(m('min'))}分`, `${m('g').toFixed(1)}G ${m('a').toFixed(1)}A`,
      '平均評価', f2(mean(out.filter((x) => x.avg != null).map((x) => x.avg))), `総合 ${m('ovr0').toFixed(0)}→${m('ovr').toFixed(1)}`, `信頼度 ${m('trust').toFixed(0)}`,
      `初先発 ${mean(out.filter((x) => x.firstStart).map((x) => x.firstStart)).toFixed(0)}節目（${out.filter((x) => x.firstStart).length}/${n}人）`, `カップ ${m('capps').toFixed(1)}試合`, `けが欠場 ${m('inj').toFixed(1)}・停止 ${m('sus').toFixed(1)}`, `月間MVP ${m('mvp').toFixed(2)}`);
  }
  console.log('カップ戦の優勝（最後の1人ぶん）', lastCups.map((c) => D.clubById.get(c)?.short).join('・'));
  console.log('リーグ：優勝の勝点', mean(all.map((x) => x.champ)).toFixed(1), '最下位', mean(all.map((x) => x.last)).toFixed(1), '1試合の得点', mean(all.map((x) => x.goals)).toFixed(2));
}

if (mode === 'trace') {
  const s = C.newCareer(profile(process.argv[4] || 'OMF', process.argv[5] || 'hs'), 77); const off = s.offers[0]; C.join(s, off.club, off.nums[0]);
  console.log(D.clubById.get(off.club).name, '総合', s.me.ovr, '戦力', strengthOf(off.club, s.me).toFixed(1));
  for (const x of autoplay(s)) console.log(x.label.padEnd(16), C.ROLE[x.role].padEnd(5), `${x.min}分`, x.rating == null ? '  -' : x.rating.toFixed(1), x.g ? `${x.g}G` : '', x.a ? `${x.a}A` : '', '信頼度', x.trust, '総合', x.ovr, '調子', C.COND[x.cond]);
}
