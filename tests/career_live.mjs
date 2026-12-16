// キャリアの試合を試合エンジンで行う流れ（career/live.js → engine → playRound）を、画面なしで試す
// node tests/career_live.mjs [試合数] [ポジション] [idle|bot]
// 練習 → メンバー発表 → liveSetup → エンジン（自分はボットか何もしない）→ liveResult → playRound。記録・信頼度・成長ポイントが入るか、止まり・エラーがないか
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { setData, club } = await import('../src/career/data.js');
setData({ clubs: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clubs.json'))), players: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/players.json'))), cup: JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/cup_clubs.json'))) });
const C = await import('../src/career/career.js');
const Lv = await import('../src/career/live.js');
const E = await import('../src/match/engine.js');
const { HZ, GOAL_HW } = await import('../src/match/const.js');

const N = +(process.argv[2] || 6), POS = process.argv[3] || 'CF', MODE = process.argv[4] || 'bot';
const s = C.newCareer({ last: '山田', first: '太郎', back: 'YAMADA', pos: POS, foot: 'R', height: 178, origin: 'univ', look: {}, bonus: {} }, 42);
C.join(s, s.offers[0].club, 30);
let played = 0, guard = 0, errs = 0, anom = 0;
const roles = {}, rows = [];
while (played < N && guard++ < 400) {
  if (s.phase === 'week') { C.train(s, 'shoot'); continue; }
  if (s.phase === 'trained') {
    C.announce(s);
    const m = s.week.cur; roles[m.role] = (roles[m.role] || 0) + 1;
    if (!['start', 'bench'].includes(m.role)) { m.role = 'start'; }    // 試すために先発にする
    if (played % 3 === 2) { m.role = 'bench'; s.me.trust = 95; }          // ベンチからの流れも試す（出番が来やすいように信頼度を上げる）
    let set;
    try { set = Lv.liveSetup(s, { halfMin: 4, seed: 100 + played }); } catch (e) { errs++; console.log('準備でエラー', e.stack.split('\n').slice(0, 3).join(' / ')); break; }
    let eng;
    if (!set.cfg) eng = { noEntry: true };
    else {
      const M = E.createMatch(set.cfg), me = M.me;
      if (!me) { errs++; console.log('自分がいない'); break; }
      if (set.cfg.teams[0].xi.filter((x) => x.p.id === 'me').length !== (m.role === 'start' ? 1 : 0)) { errs++; console.log('先発に自分が入っていない'); }
      let next = 0;
      while (M.phase !== 'end') {
        if (MODE === 'bot' && me.on && M.phase === 'play' && M.t >= next) {
          next = M.t + 0.3;
          if (M.ball.owner === me && me.state === 'run') {
            const dg = Math.hypot(me.x, me.z + HZ);
            if (dg < 24) E.humanAct(M, { type: 'shot', tx: (M.r() < 0.5 ? -1 : 1) * (GOAL_HW - 0.6), ty: 0.5, power: 0.9 });
            else { const mt = M.teams[0].on.filter((q) => q !== me && q.role.g !== 'GK').sort((a, b) => a.z - b.z)[0]; E.humanAct(M, { type: 'pass', to: mt }); }
          } else if (M.ball.owner && M.ball.owner.team === 1 && Math.hypot(M.ball.owner.x - me.x, M.ball.owner.z - me.z) < 10) E.humanAct(M, { type: 'press', on: M.ball.owner });
          else if (M.r() < 0.05) E.humanAct(M, { type: 'call' });
        }
        E.humanInput(M, { stick: null });
        E.step(M, 1 / 30);
        if (M.t > 1500) { errs++; console.log('終わらない'); break; }
      }
      anom += (M.anom || []).length;
      eng = Lv.liveResult(s, E.summary(M), set.info);
    }
    const before = { apps: s.me.season.apps + s.me.cup.apps, gp: s.me.gpTotal };
    const r = C.playRound(s, eng);
    const opp = club(r.opp)?.short;
    rows.push(`${r.label.padEnd(16)} ${opp?.padEnd(6) ?? ''} ${r.home ? 'H' : 'A'} ${r.hg}-${r.ag}  ${C.ROLE[r.role]} ${r.min}分 評価 ${r.rating ?? '-'} G${r.g} A${r.a} 信頼 ${r.dTrust >= 0 ? '+' : ''}${r.dTrust} 成長 +${r.gp}${r.live ? '' : '（簡易）'}`);
    if (r.min > 0 && s.me.season.apps + s.me.cup.apps !== before.apps + 1) { errs++; console.log('出場が記録されていない'); }
    played++;
    continue;
  }
  if (s.phase === 'played') { C.next(s); continue; }
  if (s.phase === 'done') { if (s.pending?.length) for (let i = s.pending.length - 1; i >= 0; i--) C.decide(s, i, 0); C.nextWeek(s); continue; }
  if (s.phase === 'seasonEnd') break;
  C.next(s);
}
for (const x of rows) console.log(x);
console.log(`メンバー発表：${Object.entries(roles).map(([k, v]) => `${C.ROLE[k]} ${v}`).join('、')}`);
console.log(`記録：J1 ${s.me.season.apps}試合 ${s.me.season.g}点、カップ ${s.me.cup.apps}試合、止まり ${anom}、エラー ${errs}`);
process.exit(errs ? 1 : 0);
