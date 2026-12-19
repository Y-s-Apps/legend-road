// 試合エンジン（画面なし。node でもブラウザでも動く）。1コマ DT 秒ずつ進める
// createMatch(cfg) → M。step(M, dt) で進め、M.phase === 'end' で終わり。summary(M) で結果・記録・評価点
// 3D は M.teams[i].on の各選手（x, z, vx, vz, fx, fz, state, kick）と M.ball（x, y, z, owner, held）を見て描く。M.events に出来事
//   state：run（ふつう）／kick（蹴る構え。kick.at が当たる時刻）／rec（蹴った後）／feint（1対1の仕掛け）／stun（抜かれた・取られた）／down（倒れた）／dive（GK）
//   events：kickStart（at に当たる）・kick・shot・save・goal・tackle・beat・foul・yellow・red・offside・restart・sub・block・post・halftime・fulltime など
// 操作：cfg.me（チーム0の選手の id）があると、その選手は人が動かす（下の「操作」。humanInput・humanAct）。ほかは AI
// 難易度 cfg.difficulty（'easy'|'normal'|'hard'。人の試合の相手チームだけ。const.js の DIFFICULTY）、天気 cfg.weather（'sun'|'cloud'|'rain'|'snow'。WEATHER_FX）、
//   自分のスキル cfg.meSkills（career/skills.js の id。下の「スキル」）。ナイター cfg.night は見た目だけ（matchview.js）
import { makeRng, normal } from '../career/rng.js';
import { HX, HZ, GOAL_HW, GOAL_H, POST_R, BOX_D, BOX_HW, SIX_D, SPOT, CIRCLE, BALL_R, DT, TUNE, BALLP, DIFFICULTY, WEATHER_FX } from './const.js';
import { makeBall, stepBall, predict, groundV0, groundT, loftV0, loftFor, aim, setSurface } from './ball.js';
// セットプレーで人が蹴るもの（キックオフ・ゴールキックは AI のまま）
export const HUMAN_SET = new Set(['corner', 'fk', 'penalty', 'throw', 'goalkick']);   // ゴールキックは自分が GK のとき（キッカーはいつも GK）
import { FORMATIONS, styleOf, shapeTarget, autoLineup } from './team.js';
import { teamAI, decide, tf, ab, sk, vmax, accel, reachT, pressure, xgEst, passSigma, beatP, WINDUP, offLine, intercept, segDist, passTo } from './ai.js';
import { pstats, tstats, counts, rate } from './stats.js';

export { autoLineup, FORMATIONS };
const DELAY = { kickoff: 1.4, throw: 0.8, goalkick: 1.4, corner: 2.0, fk: 1.5, penalty: 2.6 };

// ---- 作る ----
// cfg：{ teams: [{ club, name, formation, style, xi:[{p, role}], bench:[p], home }, {...}], halfMin, seed, focus（評価点を見る選手の id）, difficulty, trace }
export function createMatch(cfg) {
  const M = {
    r: makeRng(cfg.seed ?? 1), t: 0, n: 0, half: 1, clock: 0, halfStart: 0, halfLen: (cfg.halfMin ?? 4) * 60, at: [null, null], stop: [0, 0],
    phase: 'dead', restart: null, ball: makeBall(), teams: [], events: [], pass: null, poss: -1, possT: 0, offside: null, shot: null,
    focus: cfg.focus ?? null, trace: cfg.trace ? [] : null, cfg, goals: [], plog: cfg.plog ? [] : null, dlog: cfg.plog ? [] : null, slog: cfg.plog ? [] : null,
    dif: [null, cfg.me != null ? DIFFICULTY[cfg.difficulty] || null : null], wx: WEATHER_FX[cfg.weather] || null,   // 難易度（チームごと。ふつうは null）と天気（晴れ・くもりは null）
  };
  setSurface(M.wx);
  cfg.teams.forEach((c, i) => {
    const T = { i, k: i === 0 ? 1 : -1, club: c.club, name: c.name ?? c.club, formation: c.formation, st: styleOf(c.style), on: [], bench: [], subs: 0, windows: 0, score: 0, home: !!c.home, stats: tstats(), lossBy: null, gone: [] };
    for (const { p, role } of c.xi) T.on.push(mkPlayer(M, T, p, role));
    for (const p of c.bench || []) T.bench.push(mkPlayer(M, T, p, null));
    M.teams.push(T);
  });
  const kt = cfg.kickoff ?? (M.r() < 0.5 ? 0 : 1);   // キックオフのチームを先に決めて、その並びで立たせる（前は いつもチーム0 の並びだった）
  evenOut(M, cfg.even ?? 0, cfg.me);
  if (cfg.me != null) {
    M.me = M.teams[0].on.find((p) => p.id === cfg.me) || M.teams[0].bench.find((p) => p.id === cfg.me) || null;
    // 操作の状態：stick（向きと強さ）・moveTo（かんたん操作の行き先）・last（最後に操作した時刻）・press・chase・call・queue（ダイレクトの予約）・assist（自動の位置どり）
    M.hin = { stick: null, moveTo: null, last: -9, press: null, chase: null, call: 0, queue: null, assist: cfg.assist === true, gkOff: null, gkRush: null, gkPre: null };   // 自動の位置どりは既定で切る（ゆうてぃー「操作してないのに勝手に歩かなくていい」）
    if (M.me && cfg.meSkills?.length) M.me.skills = new Set(cfg.meSkills);
  }
  setRestart(M, 'kickoff', kt, 0, 0);
  placeKickoff(M);
  M.firstKick = M.restart.team;
  return M;
}
// 1試合の中では、クラブの戦力の差を小さく見せる（ゆうてぃー「Jリーグは、対戦すると戦力差をそれほど感じない」）：
// 両チームの先発の総合の平均の差を、even の割合だけ縮める（チームの中の差＝エースと控えの差は、そのまま）。自分の選手は動かさない
function evenOut(M, even, meId) {
  if (!(even > 0)) return;
  const avg = (T) => { const o = T.on.filter((p) => p.id !== meId); return o.reduce((s, p) => s + (p.ovr || 60), 0) / Math.max(1, o.length); };
  const m = M.teams.map(avg), mid = (m[0] + m[1]) / 2;
  M.teams.forEach((T, i) => {
    const d = -(m[i] - mid) * even;
    for (const p of [...T.on, ...T.bench]) {
      if (p.id === meId) continue;
      for (const k of Object.keys(p.a)) if (typeof p.a[k] === 'number') p.a[k] = Math.max(25, Math.min(99, p.a[k] + d));
      p.ovr = (p.ovr || 60) + d;
    }
  });
  M.even = { even, before: m.map((x) => +x.toFixed(1)) };
}
// ---- スキル（career/skills.js の 15。自分の選手だけが持つ：cfg.meSkills → p.skills）----
// 効き目は控えめ（能力の 5〜10 ぶんほど）。効いたときに出来事 'skill'（画面に「★ スキルの名前」。同じスキルは 8 秒に1回まで、よく出るトラップ・スルーパス・フィードは 25 秒に1回）
const has = (p, id) => !!p?.skills?.has(id);
const SKILL_GAP = { trap: 25, through: 25, feed: 25 };
function skillEv(M, p, id) { const T = (p.skillT ||= {}); if (M.t - (T[id] ?? -99) < (SKILL_GAP[id] ?? 8)) return; T[id] = M.t; ev(M, 'skill', { id: p.id, skill: id }); }
// 利き足：'R'（右）・'L'（左）・'B'（両足。逆足がない）。データは「右」「左」「両」か R・L・B
export const footOf = (f) => (f === '左' || f === 'L' ? 'L' : f === '両' || f === 'B' ? 'B' : 'R');
function mkPlayer(M, T, d, role) {
  return {
    id: d.id, name: d.name, num: d.num, pos: d.pos_detail, ovr: d.ovr, a: { ...d.attrs }, foot: footOf(d.foot), height: d.height ?? 178,
    role, team: T.i, x: 0, z: T.k * 20, vx: 0, vz: 0, fx: 0, fz: -T.k, sta: 1, cond: d.cond ?? 3, mult: 1, state: 'run', st: 0,
    tx: 0, tz: 0, run: 1, task: 'shape', cdB: 0, cdT: 0, on: !!role, onAt: role ? 0 : null, offAt: null, yellow: 0, red: false, inj: false,
    nextDecide: 0, kick: null, carry: null, stats: pstats(), recvFrom: null, recvT: 0,
  };
}

// ---- 進める ----
export function step(M, dt) {
  setSurface(M.wx);   // 芝の状態はボールの式（ball.js）が持つので、試合ごとに入れなおす
  M.acc = (M.acc || 0) + dt;
  while (M.acc >= DT && M.phase !== 'end') { M.acc -= DT; tick(M); }
}
export function simulate(cfg) {
  const M = createMatch(cfg);
  let guard = 0;
  setSurface(M.wx);
  while (M.phase !== 'end' && guard++ < 200000) tick(M);
  return M;
}

function tick(M) {
  M.t += DT; M.n++;
  // 3D がコマのあいだをなめらかにつなぐための、1コマ前の位置
  for (const T of M.teams) for (const p of T.on) { p.px = p.x; p.pz = p.z; }
  { const b = M.ball; b.px = b.x; b.py = b.y; b.pz = b.z; }
  if (!M.drill) clockTick(M);   // チュートリアル（drill）のあいだは時計を止める
  if (M.phase === 'half' || M.phase === 'end') return;
  for (const T of M.teams) for (const p of T.on) {
    p.mult = (0.88 + 0.12 * p.sta) * (1 + (p.cond - 3) * 0.015) * (T.home ? 1 + TUNE.homeAdv : 1) * (p.inj ? 0.85 : 1);
    p.cdB = Math.max(0, p.cdB - DT); p.cdT = Math.max(0, p.cdT - DT);
    if (p.st > 0) { p.st -= DT; if (p.st <= 0 && ['stun', 'down', 'dive', 'feint', 'rec', 'slide'].includes(p.state)) { if (p.state === 'feint') resolveTakeOn(M, p); else if (p.state === 'slide') { p.state = 'down'; p.st = 0.45; } else p.state = 'run'; } }
  }
  if (M.phase === 'dead') { deadTick(M); M.deadT = (M.deadT || 0) + DT; M.act = M.t; }
  else {
    if (M.n % 3 === 0) teamAI(M, M.teams[0]);
    if (M.n % 3 === 1) teamAI(M, M.teams[1]);
    else if (M.dif[1]?.quick && !M.ball.owner && M.ball.lastTeam === 0 && M.ball.pathT > (M.teams[1].aiAt ?? -9)) teamAI(M, M.teams[1]);   // 難易度（むずかしい）：蹴られたらすぐ動きなおす
    ownerTick(M);
    if (M.me) humanTick(M);
  }
  for (const T of M.teams) for (const p of T.on) move(M, p);
  separate(M);
  if (M.phase === 'play') {
    kicksTick(M);
    ballTick(M);
    if (M.phase === 'play') { gkPlanTick(M); contacts(M); tackles(M); }
    // 見張り：ボールに誰もさわらない時間が長い（動きが止まっている）
    if (M.ball.owner && M.ball.owner !== M.lastOwner) { M.lastOwner = M.ball.owner; M.act = M.t; }
    if (Math.hypot(M.ball.vx, M.ball.vz) > (M.ball.owner ? 2 : 0.5)) M.act = M.t;   // 運んでいる（2 m/s より速い）あいだも止まってはいない（長いドリブルを「止まり」と数えない）
    if (M.t - (M.act ?? 0) > 15) { (M.anom ||= []).push({ t: +M.t.toFixed(1), what: 'stuck', bx: +M.ball.x.toFixed(1), bz: +M.ball.z.toFixed(1), owner: M.ball.owner?.id ?? null }); M.act = M.t; }
    if (M.poss >= 0) {
      const P = M.teams[M.poss], zt = P.k * M.ball.z, zone = zt > 17.5 ? 0 : zt > -17.5 ? 1 : 2;
      P.stats.possT += DT; P.stats.zone[zone] += DT;
      if (zone === 2 && P.lastZone !== 2) P.stats.entries++;
      P.lastZone = zone;
    } else M.dead = (M.dead || 0);

  }
  if (M.trace && M.n % 3 === 0) M.trace.push(snap(M));
}

// ---- 時計：前後半それぞれ halfLen 秒で 45 分。アディショナルタイムは止まった回数から ----
function clockTick(M) {
  if (M.phase === 'end') return;
  if (M.phase === 'half') { if (M.t >= M.halfResume) secondHalf(M); return; }
  const base = M.half === 1 ? 0 : 45;
  if (M.phase === 'dead' && M.restart?.ready) M.halfStart += DT;   // 人がセットプレーをねらっているあいだは、時計を止める
  M.clock = base + 45 * (M.t - M.halfStart) / M.halfLen;
  const h = M.half - 1;
  if (M.clock >= base + 45 && M.at[h] == null) {
    const s = M.stop[h];
    M.at[h] = Math.max(1, Math.min(h === 0 ? 3 : 5, Math.round((h === 0 ? 0.6 : 2.2) + s * 0.22 + M.r() * 1.2)));
    ev(M, 'added', { min: M.at[h] });
  }
  if (M.at[h] != null && M.clock >= base + 45 + M.at[h]) {
    const b = M.ball, mid = Math.abs(b.z) < 30;
    if (M.phase === 'dead' || mid || M.clock >= base + 45 + M.at[h] + 1.5) {
      if (M.half === 1) { M.phase = 'half'; M.halfResume = M.t + 1.0; ev(M, 'halftime'); }
      else { endMatch(M); }
    }
  }
}
function secondHalf(M) {
  M.half = 2; M.halfStart = M.t; M.clock = 45;
  for (const T of M.teams) for (const p of T.on) { p.sta = Math.min(1, p.sta + 0.08); p.state = 'run'; p.kick = null; }
  setRestart(M, 'kickoff', 1 - M.firstKick, 0, 0);
  placeKickoff(M);
  ev(M, 'kickoff2');
}
function endMatch(M) {
  M.phase = 'end';
  for (const T of M.teams) for (const p of T.on) p.offAt = 90 + (M.at[1] || 0);
  ev(M, 'fulltime');
}

// ---- 出来事 ----
function ev(M, type, o = {}) { M.events.push({ type, t: M.t, min: Math.floor(M.clock), ...o }); }
function snap(M) {
  const b = M.ball;
  return { t: +M.t.toFixed(2), c: +M.clock.toFixed(1), ph: M.phase, b: [+b.x.toFixed(2), +b.y.toFixed(2), +b.z.toFixed(2)], o: b.owner ? `${b.owner.num}:${b.owner.lastAct || ''}` : null,
    p: M.teams.map((T) => T.on.map((p) => [+p.x.toFixed(2), +p.z.toFixed(2), p.num, p.state[0], p.task[0], p.role.g])) };
}

// ============ 止まっているボール（キックオフ・スローイン・ゴールキック・コーナー・FK・PK） ============
// o.out：ボールがラインの外へ出た（スローイン・CK・ゴールキック）。すぐには置かず、外へ転がっていくのを 0.9 秒見せてから、再開の場所に置く
function setRestart(M, type, ti, x, z, o = {}) {
  const b = M.ball;
  M.phase = 'dead'; M.pass = null; M.offside = null; M.shot = null;
  if (o.out) Object.assign(b, { owner: null, held: false, frozen: true, path: null, pin: null, spin: 0, top: 0 });
  else Object.assign(b, { x, y: BALL_R, z, vx: 0, vy: 0, vz: 0, spin: 0, top: 0, owner: null, held: false, frozen: true, path: null, pin: null });
  M.fkWall = null; M.penSave = null; M.penDive = null;
  if (M.hin) { M.hin.moveTo = null; M.hin.press = null; M.hin.chase = null; M.hin.queue = null; }   // 止まったら、かんたん操作の行き先・寄せる・ダイレクトの予約は消す
  for (const T of M.teams) for (const p of T.on) { p.kick = null; p.carry = null; p.duel = null; p.feintDuel = null; if (p.state === 'kick' || p.state === 'feint') p.state = 'run'; p.gkPlan = null; p.running = false; }
  const T = M.teams[ti];
  M.restart = { type, team: ti, x, z, at: M.t + DELAY[type] + (o.extra || 0), ...o };
  if (o.out) { M.restart.placeAt = M.t + 0.9; M.restart.at = Math.max(M.restart.at, M.restart.placeAt + 0.35); }
  if (type !== 'kickoff') M.stop[M.half - 1] += type === 'throw' ? 0.3 : 1;
  subsWindow(M);
  meSub(M);
  M.restart.taker = pickTaker(M, T, type, x, z);
  M.poss = ti;
}
// キッカーの選び方：CK＝カーブ、PK＝シュート＋落ち着き、直接ねらう FK＝カーブ＋シュート、クロスの FK＝カーブ＋ロングパス、スローイン・ふつうの FK＝いちばん近い選手
// 自分（cfg.me）も候補に入る（仕様書「キック精度と信頼度で選ばれる」）。cfg.meSet：'auto'（既定。能力＋監督の信頼度 cfg.meTrust）・'all'（練習試合：攻めのセットプレーはいつも自分）
const TAKER = { corner: (p) => ab(p, 'crv') * 2, penalty: (p) => ab(p, 'sht') + ab(p, 'cmp'), direct: (p) => ab(p, 'crv') + ab(p, 'sht'), cross: (p) => ab(p, 'crv') + ab(p, 'lpa') };
// キックオフのキッカー：FW（いなければトップ下、ウイング、中盤）のうち、センターにいちばん近い選手。自分（cfg.me）も入る（蹴るのは AI）。DF・GK は蹴らない
const KICKOFF_ORDER = [['CF'], ['AM'], ['WG'], ['CM']];
function kickoffTaker(M, T) {
  const all = T.on.filter((p) => p.role.g !== 'GK' && p.state !== 'down' && !p.red), d = (p) => Math.hypot(p.x, p.z);
  for (const gs of KICKOFF_ORDER) { const c = all.filter((p) => gs.includes(p.role.g)); if (c.length) return c.sort((a, b) => d(a) - d(b))[0]; }
  return all.sort((a, b) => d(a) - d(b))[0];
}
function pickTaker(M, T, type, x, z) {
  const f = T.on.filter((p) => p.role.g !== 'GK' && p.state !== 'down' && p !== M.me);
  const by = (fn) => f.slice().sort((a, b) => fn(b) - fn(a))[0];
  const near = (p) => Math.hypot(p.x - x, p.z - z) + (p.role.g === 'CB' ? 8 : 0);   // GK とセンターバックはなるべく避ける
  if (type === 'goalkick') return T.on.find((p) => p.role.g === 'GK') || f[0];
  if (type === 'kickoff') return kickoffTaker(M, T);
  const R = M.restart, kind = type === 'fk' ? (R?.direct ? 'direct' : R?.cross ? 'cross' : null) : type === 'corner' || type === 'penalty' ? type : null;
  const ai = kind ? by(TAKER[kind]) : f.slice().sort((a, b) => near(a) - near(b))[0];
  const me = M.me;
  if (!me || !me.on || !M.hin || me.team !== T.i || me.role.g === 'GK' || me.state === 'down' || me.inj || !HUMAN_SET.has(type)) return ai;
  const mode = M.cfg.meSet || 'auto', fwd = tf(T, { x, z }).z;   // 攻める向きの前後（−HZ が相手のゴール）
  if (!kind) {                                      // スローイン・ふつうの FK：いちばん近い（練習試合は、攻めの3分の2で 14m 以内なら自分）
    if (mode === 'all' && fwd < 17.5 && Math.hypot(me.x - x, me.z - z) < 14) return me;
    return !ai || near(me) <= near(ai) ? me : ai;
  }
  if (mode === 'all') return me;
  const bonus = Math.max(-6, Math.min(10, ((M.cfg.meTrust ?? 50) - 50) * 0.2));
  return !ai || TAKER[kind](me) + bonus >= TAKER[kind](ai) ? me : ai;
}
// 試合の始めと後半：全員をキックオフの立ち位置に置く（キッカーはボールの後ろ）
function placeKickoff(M) {
  const R = M.restart;
  for (const T of M.teams) for (const p of T.on) { const s = p === R.taker ? { x: 0, z: T.k * 0.6 } : kickoffSpot(M, T, p, R.team); p.x = p.tx = s.x; p.z = p.tz = s.z; p.vx = p.vz = 0; }
}
function kickoffSpot(M, T, p, kickTeam) {
  if (p.role.g === 'GK') return { x: 0, z: T.k * (HZ - 1) };
  const R = CIRCLE + 0.8, def = T.i !== kickTeam;
  const spot = (q) => {
    const s = shapeTarget(q.role, false, { x: 0, z: 0 }, -HZ, T.st);
    let x = s.x, z = Math.max(1.2, s.z * 0.9);
    if (def && Math.hypot(x, z) < CIRCLE + 0.5) { const d = Math.hypot(x, z) || 1; x = (x / d) * R; z = Math.max(1.2, (z / d) * R); }
    return { x, z };
  };
  let { x, z } = spot(p);
  // ほぼ同じ点になる味方（円の外へ押し出された2トップなど）とは分ける（重なって2人いっしょに動かないように）
  const idx = T.on.indexOf(p);
  for (const q of T.on) {
    if (q === p || q.role.g === 'GK') continue;
    const r = spot(q); if (Math.abs(r.x - x) > 2 || Math.abs(r.z - z) > 2) continue;
    const dir = T.on.indexOf(q) < idx ? 1 : -1;
    if (def && Math.abs(Math.hypot(x, z) - R) < 0.3) { const th = Math.atan2(x, z) + dir * 0.4; x = R * Math.sin(th); z = R * Math.cos(th); }
    else x += dir * 3;
    break;
  }
  return { x: T.k * x, z: T.k * z };
}
// 止まっているあいだの立ち位置
function deadTick(M) {
  const R = M.restart, b = M.ball, T = M.teams[R.team], O = M.teams[1 - R.team];
  if (R.net && M.t > R.at - 1.0) { R.net = false; Object.assign(b, { x: 0, y: BALL_R, z: 0, vx: 0, vy: 0, vz: 0, px: 0, py: BALL_R, pz: 0 }); }
  else if (R.net) netTick(b);
  if (R.out) {                                     // 外へ出たボール：少し転がって（広告の板の手前で止まる）、0.9 秒たったら再開の場所へ
    if (M.t >= R.placeAt) { R.out = false; Object.assign(b, { x: R.x, y: BALL_R, z: R.z, vx: 0, vy: 0, vz: 0, px: R.x, py: BALL_R, pz: R.z }); }
    else {
      b.vy -= 9.81 * DT; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
      if (b.y < BALL_R) { b.y = BALL_R; b.vy = b.vy < -1 ? -b.vy * 0.5 : 0; b.vx *= 0.8; b.vz *= 0.8; }
      if (b.y <= BALL_R + 0.01) { b.vx *= 0.95; b.vz *= 0.95; }
      if (Math.abs(b.x) > HX + 4) { b.x = Math.sign(b.x) * (HX + 4); b.vx *= -0.3; }
      if (Math.abs(b.z) > HZ + 5) { b.z = Math.sign(b.z) * (HZ + 5); b.vz *= -0.3; }
    }
  }
  const spot = { x: R.x, z: R.z };                 // 再開の場所（ボールはまだ外にあることがある）
  for (const U of M.teams) for (const p of U.on) {
    const att = U.i === R.team, bp = tf(U, spot);
    let s;
    if (R.type === 'kickoff') s = tf(U, kickoffSpot(M, U, p, R.team));
    else if (p.role.g === 'GK') s = R.type === 'goalkick' && att ? { x: R.gx ?? 0, z: HZ - SIX_D } : R.wall && !att ? { x: -Math.max(-1.2, Math.min(1.2, bp.x * 0.12)), z: HZ - 0.8 } : { x: Math.max(-2, Math.min(2, bp.x * 0.1)), z: HZ - 1 };   // 直接 FK：壁と反対の側
    else s = shapeTarget(p.role, att, bp, Math.min(offLine(M, U), 0, bp.z), U.st);
    p.task = 'shape';
    if (R.type === 'corner' || (R.type === 'fk' && R.cross)) s = setPieceSpot(M, U, p, att, bp, s);
    if (R.type === 'penalty' && p !== R.taker && p.role.g !== 'GK') { const lim = HZ - BOX_D - 1.5; if (att) s = { x: s.x * 0.6, z: Math.max(-lim, -HZ + BOX_D + 1.5) }; else s = { x: s.x * 0.6, z: Math.min(lim, s.z) }; }
    const w = { x: U.k * s.x, z: U.k * s.z };
    p.tx = w.x; p.tz = w.z; p.run = 1.2;
    // 相手のボールから 9.15m（スローは 2m）
    if (!att && R.type !== 'kickoff') { const lim = R.type === 'throw' ? 2 : CIRCLE; const d = Math.hypot(p.tx - spot.x, p.tz - spot.z); if (d < lim) { const k = lim / (d || 1); p.tx = spot.x + (p.tx - spot.x) * k; p.tz = spot.z + (p.tz - spot.z) * k; } }
    // ゴールキック：相手はペナルティエリアの外へ（競技規則）
    if (!att && R.type === 'goalkick') { const q = tf(T, { x: p.tx, z: p.tz }); if (q.z > HZ - BOX_D - 1 && Math.abs(q.x) < BOX_HW + 1) { q.z = HZ - BOX_D - 1.5; p.tx = T.k * q.x; p.tz = T.k * q.z; } }
    // 遠くにいる選手（ゴールのあと・相手陣から戻る）は走って戻る
    if (Math.hypot(p.tx - p.x, p.tz - p.z) > 12) p.run = 2;
  }
  // 壁
  if (R.wall) R.wall.forEach((p, i) => { const g = { x: 0, z: HZ }, bp = tf(O, b), dx = g.x - bp.x, dz = g.z - bp.z, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d; const q = { x: bp.x + ux * CIRCLE + (-uz) * (i - (R.wall.length - 1) / 2) * 0.62, z: bp.z + uz * CIRCLE + ux * (i - (R.wall.length - 1) / 2) * 0.62 }; p.tx = O.k * q.x; p.tz = O.k * q.z; p.task = 'wall'; });
  // キックオフのキッカーは、そのときセンターにいちばん近い前の選手（ゴールのあと、自陣の深くにいる FW を待たない）。3m より近い選手が出たときだけ代える
  if (R.type === 'kickoff') { const c = kickoffTaker(M, T), d = (p) => Math.hypot(p.x, p.z); if (c && c !== R.taker && (!R.taker || !R.taker.on || (c.role.g === R.taker.role.g && d(c) < d(R.taker) - 3))) R.taker = c; }
  const k = R.taker; if (!k) return;
  if (R.out) { k.tx = R.x; k.tz = R.z; k.run = 2; k.task = 'taker'; return; }   // ボールを取りに行く
  const human = k === M.me && HUMAN_SET.has(R.type);
  // 人の PK は助走ぶん下がって、利き足と逆へ少しずれて立つ（右利きは左から入る）
  const gkWait = R.type === 'penalty' && humanGK(M, O.on.find((q) => q.role.g === 'GK'));   // 人の GK が守る PK：AI のキッカーも助走ぶん下がる
  const back = tf(T, { x: b.x, z: b.z }), bt = R.type === 'penalty' ? (human || gkWait ? { x: back.x + (k.foot === 'L' ? 0.9 : -0.9), z: back.z + 2.4 } : { x: back.x, z: back.z + 1.6 }) : { x: back.x, z: back.z + 0.6 };
  const w = { x: T.k * bt.x, z: T.k * bt.z };
  if (R.type === 'throw') { w.x = Math.sign(b.x) * (HX + 0.3); w.z = b.z; }
  k.tx = w.x; k.tz = w.z; k.run = 2; k.task = 'taker';
  // キックオフ：全員が自分の陣地に戻り、相手はセンターサークルの外。ゴールキック：相手はペナルティエリアの外。そろうまで待つ（まだの選手は走って戻る。6 秒すぎたら立ち位置へ）
  const placed = (p) => R.type === 'kickoff' ? (p === k || (tf(M.teams[p.team], p).z > -0.3 && (p.team === R.team || Math.hypot(p.x, p.z) > CIRCLE - 0.3)))
    : R.type === 'goalkick' && p.team !== R.team ? (() => { const q = tf(T, p); return !(q.z > HZ - BOX_D - 0.3 && Math.abs(q.x) < BOX_HW + 0.3); })() : true;
  const wait = R.type === 'kickoff' || R.type === 'goalkick';
  const ready = !wait || M.teams.every((U) => U.on.every(placed));
  if (M.t >= R.at && wait && !ready) for (const U of M.teams) for (const p of U.on) if (!placed(p)) { p.run = 2; if (M.t >= R.at + 6) { p.x = p.tx; p.z = p.tz; p.vx = p.vz = 0; M.snaps = (M.snaps || 0) + 1; } }   // 急いで戻る。6 秒すぎても戻れない選手は立ち位置へ
  if (human) {                                     // 自分がキッカー：着いたら、なぞるのを待つ（時計は止まる。15 秒なにもしなければ AI がかわりに蹴る）。ゴールキックは相手が箱の外へ出てから
    if (!R.ready && ((M.t >= R.at && Math.hypot(k.x - w.x, k.z - w.z) < 1.2 && ready) || M.t >= R.at + (wait ? 6 : 4))) {
      if (Math.hypot(k.x - w.x, k.z - w.z) >= 1.2) { k.x = w.x; k.z = w.z; }
      k.vx = k.vz = 0; R.ready = true; R.readyAt = M.t;
      ev(M, 'setpiece', { kind: R.type, direct: !!R.direct, cross: !!R.cross, id: k.id });
    }
    if (R.ready) {                                 // その場で、ねらう向き（スローインはピッチの内へ、ほかは相手のゴールの真ん中）を向いて待つ
      k.x = w.x; k.z = w.z; k.vx = k.vz = 0;
      const fx = R.type === 'throw' ? -Math.sign(b.x) : -b.x, fz = R.type === 'throw' ? -T.k * 0.6 : -T.k * HZ - b.z, fl = Math.hypot(fx, fz) || 1;
      k.fx = fx / fl; k.fz = fz / fl;
    }
    if (R.ready && M.t >= R.readyAt + 15) doRestart(M);
    return;
  }
  if (M.t >= R.at && (ready || M.t >= R.at + 6) && Math.hypot(k.x - w.x, k.z - w.z) < 1.2) doRestart(M);
  else if (M.t >= R.at + (wait ? 6 : 4)) { k.x = w.x; k.z = w.z; doRestart(M); }
}
// ゴールの中のボール：ネット（奥 2m・横・屋根）に当たると、ほとんどの勢いを吸われて落ちる
function netTick(b) {
  const sz = Math.sign(b.z) || 1, back = HZ + 1.9;
  b.vy -= 9.81 * DT; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
  if (Math.abs(b.z) > back) { b.z = sz * back; b.vz = -b.vz * 0.12; b.vx *= 0.4; b.vy *= 0.5; }
  if (Math.abs(b.z) < HZ + BALL_R) { b.z = sz * (HZ + BALL_R); b.vz = Math.abs(b.vz) * sz * 0.2; }
  if (Math.abs(b.x) > GOAL_HW - BALL_R) { b.x = Math.sign(b.x) * (GOAL_HW - BALL_R); b.vx = -b.vx * 0.15; b.vz *= 0.5; }
  if (b.y > GOAL_H - BALL_R) { b.y = GOAL_H - BALL_R; b.vy = -Math.abs(b.vy) * 0.1; b.vx *= 0.5; b.vz *= 0.5; }
  if (b.y < BALL_R) { b.y = BALL_R; b.vy = b.vy < -1 ? -b.vy * 0.4 : 0; b.vx *= 0.7; b.vz *= 0.7; }
  if (b.y <= BALL_R + 0.01) { b.vx *= 0.92; b.vz *= 0.92; }
}
// コーナー・クロスの FK：攻める側は背の高い選手から箱へ、守る側はマーク
function setPieceSpot(M, U, p, att, bp, s) {
  const sx = Math.sign(bp.x) || 1;
  const spots = att ? [[sx * 2.5, -HZ + 5.5], [0, -HZ + 8], [-sx * 3.5, -HZ + 6.5], [sx * 1, -HZ + 11], [-sx * 5, -HZ + 12], [sx * 8, -HZ + 17]] : null;
  const list = U.on.filter((q) => q.role.g !== 'GK' && q !== M.restart.taker);
  if (att) {
    const order = list.slice().sort((a, b) => (b.height + ab(b, 'hed') * 0.3) - (a.height + ab(a, 'hed') * 0.3));
    const i = order.indexOf(p);
    if (i >= 0 && i < spots.length) return { x: spots[i][0], z: spots[i][1] };
    return { x: s.x * 0.5, z: Math.max(s.z, -8) };
  }
  // 守る側：相手の箱の中の選手に一人ずつ（チームの向き：自分のゴールは +z）
  const O = M.teams[1 - U.i], foes = O.on.filter((q) => q.role.g !== 'GK').map((q) => tf(U, q)).filter((q) => q.z > HZ - 18).sort((a, b) => b.z - a.z);
  const order = list.slice().sort((a, b) => (b.height + ab(b, 'hed') * 0.3) - (a.height + ab(a, 'hed') * 0.3)), i = order.indexOf(p);
  if (i < 0) return s;
  if (i === 0) return { x: sx * 1.5, z: HZ - 1.5 };                 // ニアポスト
  if (i - 1 < foes.length) { const f = foes[i - 1]; return { x: f.x * 0.9, z: f.z + 0.9 }; }
  if (i < 9) return { x: (i % 2 ? 1 : -1) * 6, z: HZ - 12 };
  return { x: s.x, z: 8 };
}
// 止まっていたボールを動かしはじめる（キッカーが持つ。蹴るまでボールはその場所に置いたまま＝pin）
function beginRestart(M) {
  const R = M.restart, k = R.taker, b = M.ball;
  M.phase = 'play'; b.frozen = false; M.restart = null;
  ev(M, 'restart', { kind: R.type, team: R.team, human: k === M.me || undefined });
  M.lastSP = { type: R.type, team: R.team, t: M.t };
  if (R.wall) { M.fkWall = { ps: R.wall.filter((p) => p.on), t: M.t }; for (const p of M.fkWall.ps) p.wallUntil = M.t + 1.4; }   // 壁は蹴るまで動かない
  if (!k) return R;
  b.owner = k; b.last = k; b.lastTeam = k.team; M.poss = k.team; b.pin = { x: b.x, z: b.z };
  return R;
}
function doRestart(M) {
  const R = beginRestart(M), k = R.taker, b = M.ball, T = M.teams[R.team];
  if (!k) return;
  const pr = 0, me = tf(T, k);
  if (R.type === 'penalty') return penalty(M, k);
  if (R.type === 'kickoff') {
    const m = T.on.filter((p) => p !== k && p.role.g !== 'GK').sort((a, c) => Math.hypot(a.x, a.z) - Math.hypot(c.x, c.z))[0];
    return startKick(M, k, { type: 'pass', kind: 'ground', to: m, P: { x: m.x, z: m.z }, restart: true });
  }
  if (R.type === 'corner' || (R.type === 'fk' && R.cross)) {
    T.stats.crosses++;
    const sx = Math.sign(me.x) || 1, zones = [[sx * 2.5, -HZ + 5.5], [0, -HZ + 9], [-sx * 3.5, -HZ + 6.5], [0, -HZ + 11.5]], zn = zones[Math.floor(M.r() * zones.length)];
    const m = T.on.filter((p) => p !== k && p.role.g !== 'GK').sort((a, c) => Math.hypot(tf(T, a).x - zn[0], tf(T, a).z - zn[1]) - Math.hypot(tf(T, c).x - zn[0], tf(T, c).z - zn[1]))[0];
    return startKick(M, k, { type: 'pass', kind: 'cross', to: m, P: { x: T.k * zn[0], z: T.k * zn[1] }, restart: R.type === 'corner', setPiece: true });
  }
  if (R.type === 'fk' && R.direct) return startKick(M, k, { type: 'shot', fk: true });
  if (R.type === 'goalkick') {
    const act = decide(M, k);
    if (act.type === 'pass' && act.ps > 0.75 && Math.hypot(act.to.x - k.x, act.to.z - k.z) >= 11 && M.r() < (T.st.direct < 1.05 ? 0.8 : 0.45)) return startKick(M, k, { ...act, type: 'pass', restart: true });   // 短くつなぐのは 11m 以上先の味方へ
    // 長く蹴る：前線の選手の近く
    const fw = T.on.filter((p) => ['CF', 'WG', 'AM'].includes(p.role.g)).sort(() => M.r() - 0.5)[0] || k;
    const q = tf(T, fw), P = { x: T.k * q.x * 0.8, z: T.k * Math.max(q.z, -18) };
    return startKick(M, k, { type: 'pass', kind: 'loft', to: fw, P, restart: true, long: true });
  }
  if (R.type === 'throw') {
    const act = throwChoice(M, k, T);
    return startKick(M, k, { ...act, type: 'pass', kind: 'throw', restart: true });
  }
  // ふつうの FK・そのほか：すぐに判断（自分がキッカーで、なぞらないまま時間が過ぎたときは、AI がかわりにパスを出す）
  if (k === M.me) {
    const act = decide(M, k);
    if (act.type === 'pass' || act.type === 'shot') return startKick(M, k, act);
    const m = T.on.filter((p) => p !== k && p.role.g !== 'GK').sort((a, c) => Math.hypot(a.x - k.x, a.z - k.z) - Math.hypot(c.x - k.x, c.z - k.z))[0];
    const a2 = m && passTo(M, k, m); if (a2) return startKick(M, k, a2);
  }
  k.nextDecide = M.t;
}
function throwChoice(M, k, T) {
  let best = null, bv = -1e9;
  for (const m of T.on) {
    if (m === k || m.role.g === 'GK') continue;
    const d = Math.hypot(m.x - k.x, m.z - k.z); if (d > 24 || d < 4 || Math.abs(m.x) > HX - 2.5) continue;
    let near = 9; for (const o of M.teams[1 - T.i].on) near = Math.min(near, Math.hypot(o.x - m.x, o.z - m.z));
    const q = tf(T, m), v = near * 0.5 - q.z * 0.05 - d * 0.05 + M.r();
    if (v > bv) { bv = v; best = m; }
  }
  best = best || T.on.find((p) => p !== k);
  return { to: best, P: { x: best.x + best.vx * 0.4, z: best.z + best.vz * 0.4 } };
}

// ============ ボールを持った選手 ============
function ownerTick(M) {
  const b = M.ball, c = b.owner;
  if (!c || c.state === 'kick' || c.state === 'feint') return;
  if (c.state === 'stun' || c.state === 'down') return;
  const D = M.drill;
  if (D && D.hold === c) {                                      // チュートリアル：ボールを持ったまま待つ。人が「パスをちょうだい」と呼んだら出す（call）
    c.tx = c.x; c.tz = c.z; c.run = 0.5;
    if (D.call && M.me?.on && c !== M.me && c.team === M.me.team && M.hin.call > M.t) { const a = passTo(M, c, M.me); if (a) { M.hin.call = 0; D.hold = null; b.held = false; return startKick(M, c, a); } }
    return;
  }
  const T = M.teams[c.team];
  if (b.held) {                                                 // GK がボールを手に持っている
    c.tx = c.x; c.tz = c.z; c.run = 0.5;
    if (M.t < c.holdUntil + (humanGK(M, c) ? 5 : 0)) return;     // 人の GK：なぞって投げる・蹴るのを待つ（5 秒なにもしなければ AI がかわりに）
    b.held = false;
    const act = decide(M, c);
    if (act.type === 'pass' && act.ps > 0.6 && act.d < 38) return startKick(M, c, { ...act, kind: act.d < 28 ? 'throw' : act.kind });
    const fw = T.on.filter((p) => ['CF', 'WG', 'AM'].includes(p.role.g)).sort(() => M.r() - 0.5)[0];
    const q = tf(T, fw); return startKick(M, c, { type: 'pass', kind: 'loft', to: fw, P: { x: T.k * q.x * 0.8, z: T.k * Math.max(q.z, -12) }, long: true, punt: true });
  }
  if (c === M.me) return;                                        // 人が持っている：動きは humanTick、蹴るのは humanAct
  if (M.t >= c.nextDecide) {
    const pr = pressure(M, c);
    c.nextDecide = M.t + TUNE.decide * (0.7 + 0.6 * M.r()) / (pr > 0.5 ? 1.6 : 1) * (M.dif[c.team]?.decide ?? 1);
    let act = decide(M, c);
    // 人が「パスをちょうだい」と呼んだ：通る見込みがあれば出す
    if (M.me && M.me.on && c.team === M.me.team && M.hin.call > M.t && act.type !== 'shot') { const a2 = passTo(M, c, M.me); if (a2 && a2.ps > 0.42) { act = a2; M.hin.call = 0; } }
    c.lastAct = act.type === 'pass' ? act.kind : act.type;
    if (M.dlog) { const zt = M.teams[c.team].k * c.z, zn = zt < -HZ + 20 ? 'F' : zt < -HZ + 35 ? 'A' : 'M'; M.dlog.push(`${zn}:${act.type === 'pass' ? act.kind : act.type}`); if (zn !== 'M') { M.xlog = M.xlog || []; M.xlog.push(act.alt); } }
    if (act.type === 'pass') return startKick(M, c, act);
    if (act.type === 'shot') return startKick(M, c, act);
    if (act.type === 'clear') return startKick(M, c, { type: 'clear' });
    if (act.type === 'takeon') { c.state = 'feint'; c.st = 0.3; c.feint = act.def; c.stats.drb++; return; }
    if (act.type === 'carry') c.carry = { dx: act.dx, dz: act.dz };
    else c.carry = null;
  }
  if (c.carry) { c.tx = c.x + c.carry.dx * 5; c.tz = c.z + c.carry.dz * 5; c.run = 1.8; }
  else { c.tx = c.x; c.tz = c.z; c.run = 0.5; }
}
function resolveTakeOn(M, c) {
  c.state = 'run';
  const d = c.feint, D = c.feintDuel; c.feint = null; c.feintDuel = null;
  if (M.ball.owner !== c || !d || Math.hypot(d.x - c.x, d.z - c.z) > (D ? 4.5 : 2.8) || d.state !== 'run') { c.stats.drbOk++; if (D && M.ball.owner === c) duelGo(M, c, D, d, true); return; }
  const p = Math.min(0.88, Math.max(0.12, beatP(c, d) + (c.feintBonus || 0))), hd = c.feintDir, fs = c.feintSkill; c.feintDir = null; c.feintBonus = 0; c.feintSkill = null;
  if (M.r() < p) {
    c.stats.drbOk++; d.state = 'stun'; d.st = 0.8; d.cdT = 1.2;
    if (fs) skillEv(M, c, fs);
    if (D) return duelGo(M, c, D, d);
    const T = M.teams[c.team], side = Math.sign(tf(T, c).x - tf(T, d).x) || (M.r() < 0.5 ? 1 : -1);
    const dir = hd || { x: T.k * side * 0.55, z: -T.k * 0.84 }; c.vx += dir.x * 1.6; c.vz += dir.z * 1.6; if (!hd) c.carry = { dx: dir.x, dz: dir.z }; c.nextDecide = M.t + 0.35;
    ev(M, 'beat', { id: c.id, by: d.id });
  } else {
    d.stats.tkl++; d.stats.tklAtt++; c.stats.lost++;
    lossMark(M, c);
    c.state = 'stun'; c.st = 0.4;
    if (M.r() < 0.6) setOwner(M, d); else loose(M, d, 4);
    ev(M, 'tackle', { id: d.id, on: c.id, duel: D ? D.side : undefined });
  }
}
// 決断スローで選んだ 1対1 に勝った：選んだ向き（縦＝外を大きく、中＝内へ短く）へボールを持ち出して追う
function duelGo(M, c, D, d, free = false) {
  const b = M.ball, H = M.hin, dir = D.dir, v = D.side === 'line' ? 6.8 + 0.03 * (ab(c, 'spd') - 60) : 5.0 + 0.02 * (ab(c, 'drb') - 60);
  b.owner = null; b.held = false; b.vx = dir.x * v; b.vz = dir.z * v; b.vy = 0; b.y = BALL_R; b.spin = 0; b.top = 0;
  b.last = c; b.lastTeam = c.team; b.kind = 'loose'; b.path = predict(b, 4); b.pathT = M.t; c.cdB = 0.15; M.pass = null; gkPlan(M);
  c.vx += dir.x * 1.4; c.vz += dir.z * 1.4; c.fx = dir.x; c.fz = dir.z; c.carry = null;
  if (H && c === M.me) { H.chase = { until: M.t + 1.6 }; H.stick = null; }
  ev(M, 'beat', { id: c.id, by: d?.id, duel: D.side, free: free || undefined });
}

// ============ キック ============
// runup：助走の秒数（人の PK）。助走のあいだは走ってボールへ寄り、蹴る動き（kickStart）は当たる WINDUP 秒前から
function startKick(M, p, act) {
  const w = act.type === 'shot' ? WINDUP.shot : act.kind === 'loft' || act.kind === 'cross' ? WINDUP.loft : act.type === 'clear' ? WINDUP.clear : act.kind === 'throw' ? 0.45 : WINDUP.pass;
  const run = act.runup || 0;
  p.state = 'kick'; p.kick = { ...act, at: M.t + run + w * (act.oneTouch ? 0.3 : 1), ...pickFoot(M, p, act) }; p.carry = null;
  if (run) p.kick.evAt = M.t + run;
  else ev(M, 'kickStart', { id: p.id, kind: act.type === 'shot' ? 'shot' : act.kind || act.type, at: p.kick.at, foot: p.kick.foot });
}
// 蹴る足を、蹴りはじめ（kickStart）に決める。3D の蹴る動きと、ずれ（逆足は 1.35 倍）の両方がこの足を使う。
// 送る向きが体の右なら左足（インサイド）が、左なら右足が自然。逆足が自然なときは、横へ大きいほど逆足で蹴る（20〜65%）。そうでなければ体を開いて利き足で。
// 両足（'B'）は いつも自然な足で、まっすぐ前はどちらでも。逆足のずれはない
const KICK_ST = 0.2;
function pickFoot(M, p, act) {
  if (act.kind === 'throw') return { foot: null, weak: false };
  const dom = p.foot === 'L' ? 'L' : 'R', T = M.teams[p.team];
  if (act.pen || act.header || act.type === 'clear') return { foot: dom, weak: false };
  let tx, tz;
  if (act.type === 'shot') { tx = T.k * (act.human?.tx ?? 0); tz = -T.k * HZ; }
  else { const P = act.P || act.to; if (!P) return { foot: dom, weak: false }; tx = P.x; tz = P.z; }
  const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1, s = (p.fx * dz - p.fz * dx) / d;   // 送る向き：＋が体の右
  const nat = s > KICK_ST ? 'L' : s < -KICK_ST ? 'R' : null, r = M.r();
  if (p.foot === 'B') return { foot: nat || (r < 0.5 ? 'R' : 'L'), weak: false };
  const pw = !nat ? 0.1 : nat === dom ? 0.04 : 0.2 + 0.45 * Math.min(1, (Math.abs(s) - KICK_ST) / 0.6);
  const foot = r < pw ? (dom === 'R' ? 'L' : 'R') : dom;
  return { foot, weak: foot !== dom };
}
function kicksTick(M) {
  for (const T of M.teams) for (const p of T.on) {
    if (p.state === 'kick' && p.kick?.runup && p !== M.me && M.ball.pin) { const s = (p.kick.foot || p.foot) === 'L' ? 1 : -1; p.tx = M.ball.pin.x + T.k * s * 0.22; p.tz = M.ball.pin.z + T.k * 0.32; p.run = 1.5; }   // AI の PK の助走（人の GK のとき）
    if (p.state === 'kick' && p.kick?.evAt != null && M.t >= p.kick.evAt) { p.kick.evAt = null; ev(M, 'kickStart', { id: p.id, kind: p.kick.type === 'shot' ? 'shot' : p.kick.kind || p.kick.type, at: p.kick.at, foot: p.kick.foot }); }
    if (p.state !== 'kick' || M.t < p.kick.at) continue;
    if (M.ball.owner === p) doKick(M, p);
    else { p.state = 'run'; p.kick = null; }
  }
}
function doKick(M, p) {
  const k = p.kick, T = M.teams[p.team], b = M.ball;
  p.kick = null; p.state = 'rec'; p.st = 0.22;
  const pr = pressure(M, p), r = M.r;
  const fwdOf = (P) => (T.k * (p.z - P.z));            // 前へ進んだ距離
  if (k.type === 'shot') return shoot(M, p, k, pr);
  if (k.type === 'clear') {
    const ang = (r() - 0.5) * 1.2, v = 22 + 0.1 * (ab(p, 'pow') - 50), el = 0.55 + r() * 0.2;
    const dx = Math.sin(ang) * T.k * (Math.abs(p.x) > 20 ? -Math.sign(p.x) * 0.3 + 1 : 1), dz = -T.k * Math.cos(ang);
    const d = Math.hypot(dx, dz);
    launch(M, p, (dx / d) * v * Math.cos(el), v * Math.sin(el), (dz / d) * v * Math.cos(el), 0, { type: 'clear' });
    return;
  }
  // パス：狙いの点
  const lead = k.to ? Math.max(0.3, Math.min(1.3, Math.hypot(k.to.x - p.x, k.to.z - p.z) / 13 + 0.2)) : 0;
  const P = k.to && k.kind !== 'through' && k.kind !== 'loft' && !k.setPiece && !k.long ? { x: k.to.x + k.to.vx * lead, z: k.to.z + k.to.vz * lead } : k.P;
  p.weak = !!k.weak;   // 逆足（蹴りはじめに pickFoot で決めた足）
  // スキル：一本のスルーパス・ピンポイントクロス・正確なフィード（GK のゴールキック・スロー・パント）はずれが小さい
  const sks = k.kind === 'through' && has(p, 'through') ? 'through' : k.kind === 'cross' && has(p, 'cross') ? 'cross' : p.role?.g === 'GK' && has(p, 'feed') && (k.kind === 'loft' || k.kind === 'throw' || k.long || k.punt) ? 'feed' : null;
  const sig = passSigma(p, k.kind === 'throw' ? 'pass' : k.kind, pr) * (k.kind === 'throw' ? 1.4 : 1) * (sks ? (sks === 'through' ? 0.6 : 0.55) : 1);
  if (sks) skillEv(M, p, sks);
  const dx0 = P.x - b.x, dz0 = P.z - b.z, d = Math.max(1, Math.hypot(dx0, dz0));
  const yaw = normal(r) * sig * (k.kind === 'loft' || k.kind === 'cross' ? 1.4 : 1), cs = Math.cos(yaw), sn = Math.sin(yaw);
  const ux = (dx0 * cs - dz0 * sn) / d, uz = (dx0 * sn + dz0 * cs) / d;
  let vx, vy, vz, spin = 0, top = 0;
  if (k.kind === 'loft' || k.kind === 'cross') {
    // 人のクロス（CK・FK）：なぞる速さ（power）で弾道を変える。ゆっくり＝高く浮かせる（0.52）、速く＝低く速い（0.3）
    const lk = k.kind === 'cross' ? 'cross' : k.long || k.punt ? 'long' : 'loft', sol = loftFor(lk, d, k.el), el = sol.el; top = sol.top;
    const v = sol.v0 * (1 + normal(r) * sig * 1.6), e = el + normal(r) * sig;
    vx = ux * v * Math.cos(e); vy = v * Math.sin(e); vz = uz * v * Math.cos(e);
    if (k.kind === 'cross') { spin = k.human ? 0 : (r() < 0.5 ? 1 : -1) * 0.35 * sk(p, 'crv'); p.stats.crosses++; T.stats.crosses++; }
  } else if (k.kind === 'throw') {
    const e = 0.3, v = Math.min(15, Math.sqrt((9.81 * Math.max(3, d - 1.5)) / Math.sin(2 * e)) * 0.92);
    vx = ux * v * Math.cos(e); vy = v * Math.sin(e); vz = uz * v * Math.cos(e); b.y = 1.9;
    T.stats.throws++;
  } else {
    const va = Math.min(10.5, TUNE.passArrive + 0.08 * d), v0 = k.kind === 'through' ? k.v0 : groundV0(d, va);
    const v = v0 * (1 + normal(r) * sig * 1.2);
    vx = ux * v; vy = 0; vz = uz * v; b.y = BALL_R;
  }
  // 人が線をふくらませた：曲がるぶんだけ逆へ向けて蹴り、狙った点の近くへ曲がりながら届く
  if (k.human && k.spin && k.kind !== 'throw') {
    spin = Math.max(-2.5, Math.min(2.5, k.spin * (k.kind === 'cross' ? 0.6 + 0.6 * sk(p, 'crv') : 1)));   // クロスの曲がりはカーブの能力で
    const hs = Math.hypot(vx, vz), t = k.kind === 'cross' ? loftFor('cross', d, k.el).t : k.kind === 'loft' ? loftFor('loft', d).t : d / Math.max(4, hs * 0.75);
    const lat = 0.5 * spin * BALLP.curve * hs * 0.8 * t * t, a = -Math.max(-0.35, Math.min(0.35, lat / d)), ca = Math.cos(a), sa = Math.sin(a);
    [vx, vz] = [vx * ca - vz * sa, vx * sa + vz * ca];
  }
  const fwd = fwdOf(P);
  launch(M, p, vx, vy, vz, spin, { type: 'pass', kind: k.kind, to: k.to, fwd, restart: !!k.restart, cross: k.kind === 'cross', ps: k.ps, top });
}
function launch(M, p, vx, vy, vz, spin, info) {
  const b = M.ball, T = M.teams[p.team];
  // 蹴る瞬間にボールを動かさない（前は足もとの 0.45〜0.95m 前から 0.35m へ瞬間移動して見えた）。蹴る構えのあいだに足もとへ寄せてある（ballTick）
  b.pin = null; b.owner = null; b.held = false; b.vx = vx; b.vy = vy; b.vz = vz; b.spin = spin; b.top = info.top || 0; b.last = p; b.lastTeam = p.team; b.kind = info.type;
  (M.lastTouch ||= [])[p.team] = { p, t: M.t };
  b.path = predict(b, 5); b.pathT = M.t;
  p.cdB = 0.3; p.stats.touches++;
  M.pass = null; M.offside = null;
  if (info.type === 'pass') {
    p.stats.passes++; T.stats.passes++;
    const forward = info.fwd >= 5 && !info.restart;
    if (forward) p.stats.fwd++;
    M.pass = { by: p, team: p.team, to: info.to, t: M.t, kind: info.kind, fwd: forward, done: false, restart: info.restart, fx: M.ball.x, fz: M.ball.z, ps: info.ps };
    if (!info.restart) offsideSnap(M, p);
  }
  if (info.type === 'clear') { M.pass = { by: p, team: p.team, to: null, t: M.t, kind: 'clear', done: false, clear: true }; }
  p.recvFrom = null;
  gkPlan(M);
  ev(M, 'kick', { id: p.id, kind: info.type === 'pass' ? info.kind : info.type, v: Math.hypot(vx, vy, vz), restart: info.restart || undefined });
}
// オフサイドの位置にいる味方を覚える（パスが出た瞬間）
function offsideSnap(M, p) {
  if (M.drill) { M.offside = null; M.offSaved = null; return; }   // チュートリアル：オフサイドはなし（ほかの選手を遠くに置くため）
  const T = M.teams[p.team], line = Math.min(offLine(M, T), 0), bz = T.k * M.ball.z, ids = new Set(), saved = new Set();
  for (const m of T.on) {
    if (m === p) continue;
    const z = T.k * m.z, tol = has(m, 'runner') ? 0.6 : 0;   // スキル「裏への抜け出し」：線を 0.6m までこえていても、飛び出すタイミングがよい（オフサイドにならない）
    if (z < line - 0.15 - tol && z < bz - 0.15) ids.add(m.id);
    else if (tol && z < line - 0.15 && z < bz - 0.15) saved.add(m.id);   // 受けたら「★ 裏への抜け出し」（touch）
  }
  M.offSaved = saved.size ? saved : null;
  if (ids.size) M.offside = { team: p.team, ids };
}

// ---- シュート ----
const SHOT_V = 24.5;
function shoot(M, p, k, pr) {
  const T = M.teams[p.team], O = M.teams[1 - p.team], r = M.r, b = M.ball, me = tf(T, b);
  const gk = O.on.find((q) => q.role.g === 'GK'), gq = gk ? tf(T, gk) : { x: 0, z: -HZ };
  const header = !!k.header, fk = !!k.fk, H = k.human;
  // 狙い：GK のいない側に寄せる。低く・高く（人のシュートは、なぞった線で決めた点 H.tx・H.ty。ピッチの座標）
  const side = gq.x > me.x * 0.2 ? -1 : 1, s2 = r() < 0.72 ? side : -side;
  // AI のねらい：ポストぎわ（中心から 2.8〜3.3m）から、体勢が悪いほど内側へ（寄せ・ダイレクト・シュート力と落ち着きが低い）。内側ほど GK が届く
  const aimQ = Math.max(0, Math.min(1, 0.55 * sk(p, 'sht') + 0.45 * sk(p, 'cmp') - 0.25 * Math.min(1, pr) - (k.oneTouch ? 0.12 : 0) - (header ? 0.15 : 0)));
  const tx = H ? T.k * H.tx : k.pen ? k.tx : s2 * Math.max(0.3, GOAL_HW - 0.35 - r() * (0.55 + (fk ? 0 : TUNE.aimIn * (1 - aimQ)))), ty = H ? H.ty : k.pen ? k.ty : header ? 0.3 + r() * 0.6 : fk ? 1.55 + r() * 0.65 : r() < 0.55 ? 0.25 + r() * 0.45 : 1.15 + r() * 0.95;
  const dist = Math.hypot(me.x - tx, me.z + HZ), finesse = !H && !header && dist < 24 && sk(p, 'crv') > 0.7 && r() < 0.35;
  // FK：人はなぞる速さ（power）で 20〜27 m/s。AI は 23 m/s 前後
  // 速さ：ふつうのシュートは 24〜30 m/s（キック力 50→80。前は 21〜26 で、遠くからは山なりのループに見えた）。巻いてねらうシュートは 5 m/s 遅い
  // スキル：ミドルシュート（エリアの外から 2.5 m/s 速く、ずれ 0.7 倍）・コントロールショット（巻いたシュートのずれ 0.6 倍）・冷静なフィニッシュ（決定機であわてない。ずれ 0.75 倍）
  const mid = !header && !fk && !k.pen && dist > BOX_D + 2 && has(p, 'middle');
  const sv = SHOT_V + 0.2 * (ab(p, 'pow') - 50) + (mid ? 2.5 : 0);
  let v = H && fk ? 20 + 7 * (H.power ?? 0.5) + 0.06 * (ab(p, 'pow') - 50) : header ? 10 + 0.08 * (ab(p, 'hed') - 50) + (H ? 2 * (H.power ?? 0.6) : 0) : H ? sv * (0.8 + 0.25 * (H.power ?? 0.8)) : fk ? 23 + 0.06 * (ab(p, 'pow') - 50) : sv - (finesse ? 5 : 0);
  const spin = H && !header ? Math.max(-4.5, Math.min(4.5, (H.spin || 0) * (0.6 + 0.6 * sk(p, 'crv')))) * T.k : fk ? (me.x > 0 ? 1 : -1) * 0.5 * sk(p, 'crv') : finesse ? s2 * -0.55 * T.k : 0;
  let sol, top = 0;
  const wall = fk && M.fkWall && M.t - M.fkWall.t < 4 ? M.fkWall.ps.filter((w) => w.on) : null;
  if (H && H.chip && !header) {           // ループ：高く上げて、GK の頭をこえて落とす
    const dx = T.k * tx - b.x, dz = T.k * -HZ - b.z, d = Math.hypot(dx, dz), el = 0.82, L = loftV0(d, el, Math.max(0.5, Math.min(2.1, ty)));
    sol = { vx: (dx / d) * L.v0 * Math.cos(el), vy: L.v0 * Math.sin(el), vz: (dz / d) * L.v0 * Math.cos(el), t: L.t };
  } else if (fk && !k.pen) {   // FK：壁を越えてから落ちる弾道（順回転）を探す
    const f = fkSolve(M, p, b, T.k * tx, ty, T.k * -HZ, v, spin * T.k, wall || []);
    if (f) { sol = f.sol; top = f.top; }
  } else sol = aim(b, T.k * tx, ty, T.k * -HZ, v, spin * T.k);
  if (!sol) return;
  // ずれ：シュート力・落ち着き・寄せ・利き足
  const xg = xgEst(me.x, me.z) * (header ? 0.55 : 1) * (1 - 0.25 * Math.min(1, pr));
  const big = xg > 0.28;
  const curl = !header && !k.pen && (finesse || Math.abs(H?.spin || 0) >= 0.3 || (fk && !H)) && has(p, 'curl'), fin = big && !header && has(p, 'finish');
  const skm = (curl ? 0.6 : 1) * (mid ? 0.7 : 1) * (fin ? 0.75 : 1);
  p.weak = !header && !!k.weak;   // 逆足（蹴りはじめに pickFoot で決めた足）
  // ずれ。FK は技術（カーブ・シュート）で決まる止まったボールなので、ふつうのシュートより小さい。人の PK は強く蹴るほど大きい
  const fkTech = (sk(p, 'crv') + sk(p, 'sht')) / 2, pw = H?.power ?? 0.6;
  const sig = k.pen && H ? 0.008 + 0.022 * (1 - sk(p, 'sht')) + 0.012 * (1 - sk(p, 'cmp')) + 0.02 * Math.max(0, pw - 0.55) / 0.45
    : fk ? (H ? 0.012 : 0.02) + 0.035 * (1 - fkTech) * (p.weak ? 1.3 : 1)
    : ((header ? (H ? 0.075 : 0.1) : H ? (H.chip ? 0.045 : 0.032) : 0.05) + 0.09 * (1 - sk(p, header ? 'hed' : 'sht')) * (1 + 0.8 * Math.min(1, pr)) * (p.weak ? 1.35 : 1) * (big && !fin ? 1 + 0.6 * (1 - sk(p, 'cmp')) : 1)) * (H ? 1 : TUNE.shotErr);   // AI のシュートのずれ（人の操作のシュートはそのまま）
  const sigS = sig * skm;
  if (skm < 1) skillEv(M, p, fin ? 'finish' : mid ? 'middle' : 'curl');
  const still = k.pen && !H;   // AI の PK は結果を先に決めてある（penalty）
  const yaw = still ? 0 : normal(r) * sigS, el = still ? 0 : normal(r) * sigS * 0.8 + (ty > 1.2 && !fk ? 0.01 : 0), vv = 1 + normal(r) * (fk || k.pen ? 0.025 : 0.04);
  const hs = Math.hypot(sol.vx, sol.vz), cy = Math.cos(yaw), sy = Math.sin(yaw), e0 = Math.atan2(sol.vy, hs) + el, hv = Math.hypot(sol.vx, sol.vy, sol.vz) * vv;
  const ux = (sol.vx * cy - sol.vz * sy) / hs, uz = (sol.vx * sy + sol.vz * cy) / hs;
  const fv = [ux * hv * Math.cos(e0), hv * Math.sin(e0), uz * hv * Math.cos(e0)];
  M.penSave = k.pen ? k.save : null; M.penDive = k.pen ? k.dive ?? null : null;
  if (k.pen && H && gk) {      // 人の PK：GK の読み（山をはる向き）と、コース・高さ・強さで止めるかを決める
    const P = predict({ x: b.x, y: b.y, z: b.z, vx: fv[0], vy: fv[1], vz: fv[2], spin: spin * T.k, top: 0 }, 2, 0.01), c = P.find((q) => Math.abs(q.z) >= HZ - 0.05);
    const res = penSave(M, gk, c ? T.k * c.x : 9, c ? c.y : 9, pw);
    M.penSave = res.save; M.penDive = T.k * res.dive;
  }
  p.stats.shots++; T.stats.shots++; p.stats.xg += xg; T.stats.xg += xg;
  M.shot = { by: p, team: p.team, xg, t: M.t, big, onT: false, done: false, header, fk, pen: !!k.pen, human: !!H, wall: !!wall?.length, x: b.x, z: b.z };
  if (p.recvFrom && M.t - p.recvT < 6 && xg >= 0.07) { p.recvFrom.stats.key++; M.shot.keyBy = p.recvFrom; }
  // テスト用の記録（tests/match_sim.mjs shots）：場所（チームの向き）・どこから来たか・結果
  if (M.slog) { const sp = M.lastSP && M.lastSP.team === p.team && M.t - M.lastSP.t < 8 ? M.lastSP.type : null; M.slog.push(M.shot.log = { x: me.x, z: me.z, xg, header, fk, pen: !!k.pen, one: !!k.oneTouch, sp, from: p.recvFrom && p.recvFrom.team === p.team && M.t - p.recvT < 6 ? p.recvKind : null, role: p.role.g, how: null }); }
  launch(M, p, fv[0], fv[1], fv[2], spin * T.k, { type: 'shot', top });
  // 壁：ジャンプした頭より低いと当たる（直接 FK）。跳んだあと 0.5 秒で動き出す
  if (wall?.length) {
    for (const w of wall) w.wallUntil = M.t + 0.5;
    const c = overWall(b, wall, { vx: b.vx, vy: b.vy, vz: b.vz }, b.spin, b.top);
    if (c.margin < 0 && M.r() < 0.92) { M.shot.blockAt = M.t + c.t; M.shot.blocker = c.w; }
  }
  // ブロック：シュートの通り道に、相手の守備の選手が体や足を入れる（GK はのぞく。PK はなし）。
  //   道すじ（0.05 秒ごとの点）の線分と選手との近さで見る（前は点だけで見ていて、速いシュートは 1.2m おきの点の間をすり抜けていた）。
  //   体の正面（0.45m）を通れば当たりやすい。それより遠くても、振りかぶりを見てからボールが来るまでに時間があれば、足を伸ばす・体を投げ出す（反応のあと 3.5 m/s、最大 TUNE.blockReach）。
  //   腰より上（1.1m〜）は胸・頭で 0.35m まで、頭の上（1.9m〜）は届かない。打った選手の足もと（0.7m）では当たらない
  const path = b.path;
  if (!M.shot.blockAt && !k.pen) {
    const cand = [], read = header ? 0 : k.oneTouch ? 0.15 : 0.3;   // 振りかぶりを見て動ける時間（ヘディングはなし、ダイレクトは短い）
    for (const o of O.on) {
      if (o.role.g === 'GK' || o.state === 'down' || o.state === 'stun' || wall?.includes(o)) continue;   // 壁は overWall で見た
      if (Math.hypot(o.x - p.x, o.z - p.z) > 30) continue;
      let dm = 9, ts = 0, sy = 0, px = 0, pz = 0;
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1], c = path[i];
        if (a.t > 0.9) break;
        const L = Math.hypot(c.x - a.x, c.z - a.z) || 1e-6, f = Math.max(0, Math.min(1, ((o.x - a.x) * (c.x - a.x) + (o.z - a.z) * (c.z - a.z)) / (L * L)));
        const qx = a.x + (c.x - a.x) * f, qz = a.z + (c.z - a.z) * f, d = Math.hypot(o.x - qx, o.z - qz);
        if (d < dm && Math.hypot(qx - p.x, qz - p.z) > 0.7) { dm = d; ts = a.t + (c.t - a.t) * f; sy = a.y + (c.y - a.y) * f; px = qx; pz = qz; }
      }
      if (dm > 0.45 + TUNE.blockReach || sy > 1.9) continue;
      const lunge = 0.25 + Math.max(0, read + ts - 0.15) * 3.5, reach = 0.45 + Math.min(sy > 1.1 ? 0.35 : TUNE.blockReach, lunge);
      if (dm > reach) continue;
      const q = (dm < 0.45 ? 0.85 : 0.78 - 0.5 * (dm - 0.45) / Math.max(0.05, reach - 0.45)) * (1 + 0.008 * (ab(o, 'def') - 60));
      cand.push({ o, ts, q, dm, sy, px, pz });
    }
    cand.sort((x, y) => x.ts - y.ts);
    for (const c of cand) if (M.r() < c.q) { M.shot.blockAt = M.t + c.ts; M.shot.blocker = c.o; blockSlide(M, c); break; }
  }
  // 枠に飛んでいるか（GK なしで）
  const cross = path.find((s) => Math.abs(s.z) >= HZ - 0.05);
  M.shot.onT = !M.shot.blockAt && !!cross && Math.abs(cross.x) < GOAL_HW && cross.y < GOAL_H;
  ev(M, 'shot', { id: p.id, xg: +xg.toFixed(3), onT: M.shot.onT, fk: fk || undefined, pen: k.pen || undefined, header: header || undefined, wall: wall?.length ? wall.map((w) => w.id) : undefined, human: H ? true : undefined });
}
// 遠くへ足を伸ばして当てる（1m より遠い・足もとの高さ・時間がある）ときは、通り道へすべりこむ（見た目は試合の slide の動き。タックルにはしない。
// すべったあとは倒れる）。人が操作している選手とチュートリアルの場面ではすべらせない（体を伸ばすだけ）
function blockSlide(M, c) {
  const o = c.o;
  if (o === M.me || M.drill || c.dm < 1.0 || c.sy > 1.1 || c.ts < 0.12 || o.state !== 'run') return;
  const dx = c.px - o.x, dz = c.pz - o.z, d = Math.hypot(dx, dz) || 1, D = Math.max(0, d - 0.55), n = Math.max(3, Math.round(c.ts / DT));
  const v = Math.min(9, (D * 0.1) / DT / (1 - Math.pow(0.9, n)));   // slide は 1コマごとに 0.9 倍になる（slideTick の前の move）
  o.state = 'slide'; o.st = Math.max(0.4, c.ts + 0.15); o.vx = (dx / d) * v; o.vz = (dz / d) * v; o.fx = dx / d; o.fz = dz / d; o.slideHit = true;
  ev(M, 'slide', { id: o.id, block: true });
}
// ---- 直接 FK の弾道 ----
export const FK_REACT = 0.15;   // 壁でボールが見えるのが遅れるぶん（tests/setpiece_sim.mjs lab：うまくねらった上隅で 2〜4割、AI のキッカーは 1割前後）
// 壁の選手がジャンプしたときの、ボールの中心が越えなければいけない高さ
const wallTop = (w) => (w.height || 178) / 100 + 0.6 * jumpH(w) + BALL_R;
// 弾道（from から速さ v＝{vx,vy,vz}・曲がり spin・順回転 top）が壁の上を何 m 余って越えるか（margin。負なら当たる）、当たる選手と時刻
function overWall(from, wall, v, spin, top) {
  const P = predict({ x: from.x, y: from.y, z: from.z, vx: v.vx, vy: v.vy, vz: v.vz, spin, top }, 1.2, 0.01);
  let margin = 9, w0 = null, t0 = 0;
  for (const w of wall) {
    const dw = Math.hypot(w.x - from.x, w.z - from.z), s = P.find((q) => Math.hypot(q.x - from.x, q.z - from.z) >= dw);
    if (!s || Math.hypot(s.x - w.x, s.z - w.z) > 0.36) continue;   // 壁の横を通る（体の半分＋ボール）
    const m = s.y - wallTop(w);
    if (m < margin) { margin = m; w0 = w; t0 = s.t; }
  }
  return { margin, w: w0, t: t0 };
}
// (tx, ty, tz) をねらう FK：速いほうから、順回転を強めながら、壁を 12cm 余って越えるものを探す（越えられなければ、いちばん越えに近いもの）
// 順回転の強さはカーブの能力まで（0.4〜1.6）。高いところをねらうほど、壁を越えてから落ちる弾道になる
function fkSolve(M, p, b, tx, ty, tz, v0, spin, wall) {
  const topMax = 0.4 + 1.2 * sk(p, 'crv');
  let best = null;
  for (const dv of [0, -1.5, -3, -4.5]) {
    const v = v0 + dv; if (v < 17.5) break;
    for (const f of [0.5, 0.8, 1]) {
      const top = topMax * f, sol = aim(b, tx, ty, tz, v, spin, top); if (!sol) continue;
      const m = wall.length ? overWall(b, wall, sol, spin, top).margin : 9;
      if (!best || Math.min(m, 0.3) > best.m + 1e-6) best = { sol, top, m: Math.min(m, 0.3) };
      if (m >= 0.12) return best;
    }
  }
  return best;
}
// 人の PK：GK は蹴る前に山をはる（左 41%・右 41%・まんなか 18%）。読みが当たれば、隅・高い・強いほど止めにくい
// cx・cy：ゴールの面を通る点（蹴る側から見た x）。戻り値 { save, dive（蹴る側から見た、GK が飛ぶ x） }
function penSave(M, gk, cx, cy, pw) {
  const r = M.r(), g = r < 0.41 ? -1 : r < 0.82 ? 1 : 0, side = Math.abs(cx) < 0.7 ? 0 : Math.sign(cx);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  let ps = 0;
  if (Math.abs(cx) > GOAL_HW + 0.1 || cy > GOAL_H + 0.1) ps = 0;                       // 枠の外
  else if (g === 0) ps = Math.abs(cx) < 1.2 && cy < 1.9 ? 0.88 : 0;                   // まんなかに残った
  else if (g === side) ps = 0.8 - 0.42 * clamp01((Math.abs(cx) - 1.6) / 2) - 0.32 * clamp01((cy - 1.3) / 1.0) - 0.15 * pw + 0.004 * (ab(gk, 'gkr') - 60);
  else if (side === 0) ps = 0.12;                                                      // 飛んだ足に当たる
  return { save: M.r() < ps, dive: g * 2.6 };
}
function finishShot(M, how) {
  const s = M.shot; if (!s || s.done) return; s.done = true;
  if (s.log) s.log.how = how;
  const p = s.by;
  if (how === 'goal') { p.stats.onT++; M.teams[s.team].stats.onT++; return; }
  if (how === 'saved') { p.stats.onT++; M.teams[s.team].stats.onT++; }
  else if (how === 'blocked') p.stats.blocked++;
  else p.stats.offT++;
  if (s.big) p.stats.bigMiss++;
}

// ---- PK ----
function penalty(M, k) {
  const T = M.teams[k.team], O = M.teams[1 - k.team], gk = O.on.find((q) => q.role.g === 'GK'), r = M.r;
  if (humanGK(M, gk)) {                            // 人の GK：助走（1 秒。画面は 0.3倍）のあいだに弾いて読む。止めるかは、跳んだ手の位置で（gkHumanSave）
    const aimS = r() < 0.42 ? -1 : r() < 0.72 ? 1 : 0, miss = Math.max(0.03, Math.min(0.12, 0.07 - 0.0008 * (ab(k, 'sht') - 60) - 0.0005 * (ab(k, 'cmp') - 60))), off = r() < miss;
    const tx = aimS * (GOAL_HW - 0.5 - r() * 0.4) + (off ? aimS * 1.4 || 1.2 : 0), ty = r() < 0.6 ? 0.4 : 1.6 + (off ? 1.2 : 0);
    M.hin.gkPre = M.hin.gkPre || null;
    return startKick(M, k, { type: 'shot', pen: true, tx, ty, runup: 1.0 });
  }
  const aimS = r() < 0.42 ? -1 : r() < 0.72 ? 1 : 0, guess = r() < 0.45 ? -1 : r() < 0.82 ? 1 : 0;
  const miss = Math.max(0.03, Math.min(0.12, 0.07 - 0.0008 * (ab(k, 'sht') - 60) - 0.0005 * (ab(k, 'cmp') - 60)));
  const off = r() < miss;
  const tx = aimS * (GOAL_HW - 0.5 - r() * 0.4) + (off ? aimS * 1.4 || 1.2 : 0), ty = r() < 0.6 ? 0.4 : 1.6 + (off ? 1.2 : 0);
  const save = !off && !!gk && guess === aimS && r() < (aimS === 0 ? 0.8 : 0.5) + 0.004 * (ab(gk, 'gkr') - 60) - 0.003 * (ab(k, 'sht') - 60);
  startKick(M, k, { type: 'shot', pen: true, tx, ty, save, dive: T.k * guess * 2.6 });
}

// ============ GK：飛んできたシュートを止める ============
function gkPlan(M) {
  const b = M.ball, path = b.path;
  for (const T of M.teams) { const g = T.on.find((q) => q.role.g === 'GK'); if (g) g.gkPlan = null; }
  if (!['shot', 'block', 'touch', 'parry', 'clear', 'loose'].includes(b.kind)) return;   // パス・クロスは手で取りに行く（contacts）
  const cr = path.find((s) => Math.abs(s.z) >= HZ - 0.05); if (!cr) return;
  const T = M.teams[cr.z > 0 ? 0 : 1], g = T.on.find((q) => q.role.g === 'GK'); if (!g) return;
  if (Math.abs(cr.x) > GOAL_HW + 0.6 || cr.y > GOAL_H + 0.4) return;
  if (b.last && b.last.team === T.i && b.kind !== 'clear') return;   // 味方からのボール
  // ボールが GK の前後の位置を通るとき
  const gzT = T.k * g.z;
  let at = path.find((s) => T.k * s.z >= gzT - 0.2) || cr;
  const t = at.t, dx = at.x - g.x, y = at.y;
  const near = !!M.shot && !M.shot.done && Math.hypot(M.shot.x - g.x, M.shot.z - g.z) < 14, rfx = has(g, 'reflex') && near;   // 反応セーブ：14m より近いシュートに速く反応して、手が少し遠くまで届く
  // 人の GK：止めるかは決めない。弾いて跳ぶ（gkDive）のを待ち、ボールが来たときの手の位置で決める（gkHumanSave）。相手の PK で先に読んでいたら、蹴った瞬間に跳ぶ
  if (humanGK(M, g)) {
    g.gkPlan = { human: true, t: M.t + t, x: at.x, y, z: at.z, onFrame: Math.abs(cr.x) < GOAL_HW + 0.15 && cr.y < GOAL_H + 0.1, pathT: b.pathT, t0: M.t, shot: b.kind === 'shot', speed: Math.hypot(b.vx, b.vy, b.vz), rfx };
    if (b.kind === 'shot' && M.shot?.pen && M.hin.gkPre) { gkDiveGo(M, g, M.hin.gkPre); M.hin.gkPre = null; }
    return;
  }
  const react = (0.31 - 0.0026 * (ab(g, 'gkr') - 50)) * (M.dif[T.i]?.gk ?? 1) - (rfx ? 0.06 : 0) + (b.kind !== 'shot' ? 0.12 : 0) + (M.shot?.wall && b.kind === 'shot' ? FK_REACT : 0);   // FK は壁でボールが見えるのが少し遅れる
  const tau = t - react;
  let req = Math.abs(dx); if (y > 1.85) req += (y - 1.85) * 0.9; if (y < 0.35 && Math.abs(dx) > 1) req += 0.25;
  // 届く範囲：立ったまま 0.75m、時間があれば横へ動いてから飛ぶ（最大 3.6m）
  const reach = TUNE.gkReach + (rfx ? 0.35 : 0) + Math.min(3.5, (4.1 + 0.03 * (ab(g, "gkr") - 50)) * Math.max(0, tau));
  let ps = 1 / (1 + Math.exp(-(reach - req) / 0.33));
  if (Math.abs(dx) < 0.55 && y < 2.0) ps = Math.max(ps, 0.9);
  ps *= 0.9 + 0.002 * (ab(g, "gkr") - 60);
  const onFrame = Math.abs(cr.x) < GOAL_HW && cr.y < GOAL_H;
  let save = M.r() < ps;
  let px = at.x;
  if (M.penSave != null && b.kind === 'shot') { save = M.penSave; M.penSave = null; if (M.penDive != null && !save) px = M.penDive; M.penDive = null; }   // PK：読みがはずれたら、はった向きへ飛ぶ
  const speed = Math.hypot(b.vx, b.vy, b.vz);
  const catchP = Math.max(0.1, Math.min(0.9, 0.8 - 0.035 * Math.max(0, speed - 12) + 0.006 * (ab(g, 'gkc') - 60) - (req > 1.2 ? 0.35 : 0) - (M.wx?.catch ?? 0)));   // 雨・雪：ぬれたボールははじきやすい
  g.gkPlan = { t: M.t + t, save: save && (onFrame || M.r() < 0.5), catch: M.r() < catchP, x: px, y, z: at.z, onFrame, req, pathT: b.pathT, diveAt: M.t + Math.max(0, t - 0.45), rfx };
  g.tx = px; g.tz = g.z; g.run = 2;
}
function gkPlanTick(M) {
  for (const T of M.teams) {
    const g = T.on.find((q) => q.role.g === 'GK'); if (!g || !g.gkPlan) continue;
    const P = g.gkPlan, b = M.ball;
    if (P.human) { gkHumanSave(M, T, g, P); continue; }
    if (b.owner || b.pathT !== P.pathT) { g.gkPlan = null; if (g.state === 'dive') g.st = Math.min(g.st, 0.3); continue; }
    // 飛びつく：最後の 0.45 秒で飛ぶ。それまでは横へ動く
    if (M.t >= P.diveAt && g.state !== 'dive') { g.state = 'dive'; g.st = 1.1; g.diveX = P.x - g.x || (b.x - g.x); g.diveP = { x: P.x, y: P.y, z: P.z, t: P.t, save: P.save }; }   // diveX・diveP：飛ぶ向き・ボールが来る所と時刻・止めるか（3D の横っ飛び）
    if (g.state === 'dive') { const dx = P.x - g.x; g.x += Math.sign(dx) * Math.min(Math.abs(dx), 5 * DT); }
    else { g.tx = P.x; g.tz = g.z; g.run = 2; }
    // 決めた時刻か、ボールが GK の前後の位置まで来たとき（道すじは 0.05 秒ごとなので、時刻だけだとゴールラインを先に越えることがある）
    if (M.t < P.t && T.k * b.z < T.k * g.z - 0.25) continue;
    g.gkPlan = null;
    if (!P.save) { if (Math.abs(b.x - g.x) < 3 && M.shot && !M.shot.done) ev(M, 'beaten', { id: g.id }); continue; }
    const s = M.shot;
    g.stats.save++; T.stats.saves++; if (s && s.xg >= 0.25) g.stats.bigSave++;
    if (P.rfx) skillEv(M, g, 'reflex');
    finishShot(M, 'saved');
    if (P.catch) { b.x = g.x; b.z = g.z - T.k * 0.4; b.y = 1.0; setOwner(M, g); b.held = true; g.holdUntil = M.t + 1.4 + M.r(); g.state = 'run'; ev(M, 'save', { id: g.id, catch: true }); }
    else {
      // はじく：前へ（こぼれ球）か、バーの上・ポストの外へ（CK）。ゴールの中へは はじかない
      const behind = M.r() < 0.55, side = Math.sign(b.x - g.x) || Math.sign(b.x) || 1;
      if (behind) { b.vx = side * (2 + M.r() * 3); b.vz = T.k * (2 + M.r() * 2); b.vy = 7.5 + M.r() * 2; }
      else { b.vx = side * (4 + M.r() * 5); b.vz = -T.k * (2 + M.r() * 6); b.vy = 1 + M.r() * 3; } b.spin = 0; b.top = 0; b.last = g; b.lastTeam = g.team; b.kind = 'parry';
      b.path = predict(b, 5); b.pathT = M.t; g.cdB = 0.5; M.pass = null; M.poss = -1;
      ev(M, 'save', { id: g.id, catch: false });
    }
  }
}

// ============ 人の GK（§0 の 5。仕様書「GK」の操作の表） ============
// 立ち位置は自動（gkAI の gkAuto）＋スティックでずらす（gkOff。離すと 2.5 秒でもとへ）。シュートは跳ぶ向きへ弾く（gkDive。長さ＝距離、画面の上ほど高く。練習のセービングと同じ）、
// クロスは落ちる所をタップ（gkRush）、1対1 は相手へなぞる・タップ（press。GK は手で押さえる）、持ったら味方へなぞる（近ければ投げる、速くなぞると蹴る）
export const humanGK = (M, g) => !!g && g === M.me && !!M.hin && g.role?.g === 'GK';
const gk01 = (g, a) => Math.max(0, Math.min(1, (ab(g, a) - 35) / 60));   // 練習の attr01 と同じ（35 → 0、95 → 1）
// 相手の PK を待っている（蹴るまで）：弾いた向きを覚えて、蹴った瞬間に跳ぶ
export function penWait(M, g) {
  if (!humanGK(M, g)) return false;
  const R = M.restart, c = M.ball.owner;
  if (M.phase === 'dead' && R?.type === 'penalty' && R.team !== g.team) return true;
  return M.phase === 'play' && !!c && c.team !== g.team && c.state === 'kick' && !!c.kick?.pen;
}
// 跳ぶ：d＝{ dx（手が行く横の距離。GK から）, y（手の高さ） }。0.1 秒で踏み切り、横へ v m/s。手は体の 0.6m 先。0.6m より近いのは立ったまま手を出す
// 向きが合っていれば、飛んでくる所へ少し寄せる（指の線の長さは大まかでよい。寄せる量は反応で 0.4〜0.55。山をはる PK は寄せない）
function gkDiveGo(M, g, d) {
  const r = gk01(g, 'gkr'), max = 2.25 + 1.4 * r, P0 = g.gkPlan?.human ? g.gkPlan : null;
  let dx0 = d.dx || 0, y0 = d.y ?? 1;
  if (P0 && !d.pre) { const bd = P0.x - g.x, k = 0.4 + 0.15 * r; if (Math.sign(bd) === Math.sign(dx0) && Math.abs(bd - dx0) < 2.2) dx0 += (bd - dx0) * k; y0 += (P0.y - y0) * k; }
  const dx = Math.max(-max, Math.min(max, dx0)), y = Math.max(0.2, Math.min(GOAL_H, y0));
  const hx = Math.max(-(GOAL_HW + 1.2), Math.min(GOAL_HW + 1.2, g.x + dx)), side = Math.sign(dx) || 1, far = Math.abs(dx) >= 0.6, v = 6.2 + 3 * r;
  g.gkDive = { hx, y, side, far, t0: M.t, v, x0: g.x };
  if (far) {
    g.state = 'dive'; g.st = 1.1; g.diveX = dx; g.vz = 0;
    const P = g.gkPlan, reachT = M.t + 0.1 + Math.max(0, Math.abs(dx) - 0.6) / v + 0.12;
    g.diveP = { x: hx, y, z: g.z, t: Math.max(P?.t ?? reachT, reachT), save: true };   // 3D の横っ飛び：手が hx に届く時刻（ボールより遅れたら、遅れて届く）
  }
  M.hin.gkDived = M.t;
  ev(M, 'gkDive', { id: g.id, dx: +dx.toFixed(2), y: +y.toFixed(2), far });
  return true;
}
function gkDiveAct(M, g, c) {
  if (!humanGK(M, g) || !g.on || ['down', 'stun', 'dive'].includes(g.state)) return 'no';
  if (M.ball.owner === g) return 'no';
  const d = { dx: c.dx || 0, y: c.y ?? 1 };
  if (penWait(M, g)) { M.hin.gkPre = { ...d, pre: true }; ev(M, 'gkGuess', { id: g.id, dx: +d.dx.toFixed(2) }); return 'ok'; }
  if (M.phase !== 'play' || !g.gkPlan?.human) return 'no';
  return gkDiveGo(M, g, d) ? 'ok' : 'no';
}
// 横っ飛びのあいだの体：踏み切り（0.1 秒）のあと、手が hx に届く所まで横へ
function gkDiveMove(M, g) {
  const D = g.gkDive, bx = D.hx - D.side * 0.6;
  if (M.t - D.t0 > 0.1) { const dx = bx - g.x, st = Math.min(Math.abs(dx), D.v * DT); g.x += Math.sign(dx) * st; g.vx = (Math.sign(dx) * st) / DT; } else g.vx *= 0.8;
  g.vz *= 0.8; g.z += g.vz * DT;
}
// ボールが GK の前後の位置まで来たら、手の位置で止めるかを決める（跳んでいなければ、体の正面だけ）
function gkHumanSave(M, T, g, P) {
  const b = M.ball;
  if (b.owner || b.pathT !== P.pathT) { g.gkPlan = null; return; }
  if (M.t < P.t && T.k * b.z < T.k * g.z - 0.25) return;
  g.gkPlan = null;
  const D = g.gkDive && M.t - g.gkDive.t0 < 1.5 ? g.gkDive : null, r = gk01(g, 'gkr'), rf = P.rfx ? 0.15 : 0;
  let dist, R;
  if (D && D.far) {
    const ext = Math.max(0, Math.min(1, (M.t - D.t0 - 0.08) / 0.25)), hx = g.x + D.side * 0.6 * ext;
    dist = Math.hypot(b.x - hx, (b.y - D.y) * 0.7); R = 0.62 + 0.3 * r + rf;
  } else {
    dist = b.y < 2.15 ? Math.abs(b.x - g.x) : 9; R = 0.5 + 0.25 * r + (D ? 0.2 : 0) + rf;   // 立ったまま（近くへ弾いたら少し広く）
  }
  const ps = (1 / (1 + Math.exp(-(R - dist) / 0.12))) * (0.92 + 0.003 * (ab(g, 'gkr') - 60));
  if (!P.onFrame || !(M.r() < ps)) { if (Math.abs(b.x - g.x) < 3 && M.shot && !M.shot.done) ev(M, 'beaten', { id: g.id }); return; }
  const s = M.shot;
  g.stats.save++; T.stats.saves++; if (s && s.xg >= 0.25) g.stats.bigSave++;
  if (P.rfx) skillEv(M, g, 'reflex');
  finishShot(M, 'saved');
  const speed = Math.hypot(b.vx, b.vy, b.vz), reachK = D && D.far ? Math.min(1, Math.abs(b.x - D.x0) / 3.2) : 0;   // 遠くへ跳んだほど はじきやすい
  const catchP = Math.max(0.1, Math.min(0.9, 0.82 - 0.035 * Math.max(0, speed - 12) + 0.006 * (ab(g, 'gkc') - 60) - 0.35 * reachK - (dist > R * 0.75 ? 0.25 : 0) - (M.wx?.catch ?? 0)));
  if (M.r() < catchP) { b.x = g.x; b.z = g.z - T.k * 0.4; b.y = 1.0; setOwner(M, g); b.held = true; g.holdUntil = M.t + 1.4 + M.r(); g.state = 'run'; ev(M, 'save', { id: g.id, catch: true }); return; }
  const behind = M.r() < 0.55, side = Math.sign(b.x - g.x) || Math.sign(b.x) || 1;
  if (behind) { b.vx = side * (2 + M.r() * 3); b.vz = T.k * (2 + M.r() * 2); b.vy = 7.5 + M.r() * 2; }
  else { b.vx = side * (4 + M.r() * 5); b.vz = -T.k * (2 + M.r() * 6); b.vy = 1 + M.r() * 3; }
  b.spin = 0; b.top = 0; b.last = g; b.lastTeam = g.team; b.kind = 'parry';
  b.path = predict(b, 5); b.pathT = M.t; g.cdB = 0.5; M.pass = null; M.poss = -1;
  ev(M, 'save', { id: g.id, catch: false });
}
// 相手の浮き球（クロス・ロングボール）が自分のペナルティエリアのあたりに落ちる所：{ x, z, t（何秒後） }。人の GK の「落ちる所をタップ」の目印
export function crossLanding(M, g) {
  const b = M.ball; if (!g || b.owner || !b.path || b.lastTeam === g.team) return null;
  const T = M.teams[g.team], now = M.t - b.pathT;
  let prev = null;
  for (const q of b.path) {
    if (q.t < now) { prev = q; continue; }
    if (prev && q.y < prev.y && q.y < 2.3 && prev.y >= 2.3) { const w = tf(T, q); return w.z > HZ - BOX_D - 2 && Math.abs(w.x) < BOX_HW + 2 ? { x: q.x, z: q.z, t: q.t - now } : null; }
    prev = q;
  }
  return null;
}
// ボールを手に持った人の GK：味方へなぞる。近く（32m まで）はふつう投げる、速くなぞった・遠いと蹴る（パント）
function gkDistribute(M, g, c) {
  const T = M.teams[g.team], b = M.ball;
  let to = c.to && c.to.on && c.to !== g && c.to.team === g.team ? c.to : null;
  let P = c.P ? { x: c.P.x, z: c.P.z } : to ? { x: to.x, z: to.z } : c.type === 'shot' ? { x: T.k * (c.tx || 0) * 2, z: 0 } : null;
  if (!P) return 'no';
  P.x = Math.max(-HX + 1, Math.min(HX - 1, P.x)); P.z = Math.max(-HZ + 1, Math.min(HZ - 1, P.z));
  const d = Math.hypot(P.x - b.x, P.z - b.z);
  if (!to) to = receiverFor(M, T, P, g);
  b.held = false; H_last(M);
  if (!c.loft && d <= 32) startKick(M, g, { type: 'pass', kind: 'throw', to, P, human: true, ps: 0.7 });
  else startKick(M, g, { type: 'pass', kind: 'loft', to, P, human: true, long: true, punt: true, ps: 0.6 });
  return 'ok';
}

// ============ ボール ============
function ballTick(M) {
  const b = M.ball;
  if (b.pin && (!b.owner || b.owner.state !== 'kick')) b.pin = null;   // セットプレー：蹴るまでボールは置いた場所（AI がドリブルを選んだら外す）
  if (b.owner && b.pin) { b.x = b.pin.x; b.z = b.pin.z; b.y = BALL_R; b.vx = b.vy = b.vz = 0; return; }
  if (b.owner) {
    const p = b.owner, sp = Math.hypot(p.vx, p.vz);
    if (b.held) { b.x = p.x + p.fx * 0.3; b.z = p.z + p.fz * 0.3; b.y = 1.0; }
    else {
      // ドリブル中は速さに応じて前（0.45〜1m）。蹴る構えに入ったら、当たる時刻までに足もと（0.5m）へ寄せる
      let d = 0.45 + 0.07 * sp;
      if (p.state === 'kick' && p.kick) { const k = Math.max(0, Math.min(1, (p.kick.at - M.t) / 0.3)); p.kickD ??= d; d = 0.5 + (p.kickD - 0.5) * k; } else p.kickD = null;
      b.x = p.x + p.fx * d; b.z = p.z + p.fz * d; b.y = BALL_R;
    }
    b.vx = p.vx; b.vz = p.vz; b.vy = 0;
    // 外へ出そう：内へ戻す
    if (Math.abs(b.x) > HX - 0.3) b.x = Math.sign(b.x) * (HX - 0.3);
    if (Math.abs(b.z) > HZ - 0.3 && !b.held) b.z = Math.sign(b.z) * (HZ - 0.3);
    return;
  }
  // シュートのブロック
  if (M.shot && M.shot.blockAt && M.t >= M.shot.blockAt) {
    const o = M.shot.blocker; M.shot.blockAt = null; finishShot(M, 'blocked');
    const sp = Math.hypot(b.vx, b.vz) * (0.3 + M.r() * 0.3), keep = M.r() < 0.4, a = Math.atan2(b.vx, b.vz) + turn(M.r() - 0.5, keep ? 1.2 : 3.4);
    b.vx = Math.sin(a) * sp; b.vz = Math.cos(a) * sp; b.vy = M.r() * 5; b.top = 0; b.last = o; b.lastTeam = o.team; b.kind = 'block';
    b.path = predict(b, 5); b.pathT = M.t; o.cdB = 0.3; gkPlan(M); M.poss = -1;
    // 当てた選手をボールのほうへ寄せる（足を出して当てたのが見えるように。0.75m より遠くで当てたとき）
    { const dx = b.x - o.x, dz = b.z - o.z, dd = Math.hypot(dx, dz); if (dd > 0.75) { const k = (dd - 0.6) / dd; o.x += dx * k * 0.6; o.z += dz * k * 0.6; } }
    ev(M, 'block', { id: o.id, x: b.x, y: b.y, z: b.z });
  }
  const e = stepBall(b, DT);
  // 予測の道すじと本物がずれたら作りなおす
  if (b.path && M.n % 6 === 0) { const t = M.t - b.pathT, s = b.path.find((q) => q.t >= t) || b.path[b.path.length - 1]; if (Math.hypot(s.x - b.x, s.z - b.z) > 0.5) { const old = b.pathT; b.path = predict(b, 4); b.pathT = M.t; for (const T of M.teams) for (const q of T.on) if (q.gkPlan && q.gkPlan.pathT === old) q.gkPlan.pathT = M.t; } }
  if (!e) return;
  if (e.type === 'post') { ev(M, 'post'); b.path = predict(b, 5); b.pathT = M.t; gkPlan(M); return; }
  if (e.type === 'goal') return goal(M, e.side > 0 ? 1 : 0);
  // 外
  if (M.shot && !M.shot.done) finishShot(M, 'out');
  if (M.pass && !M.pass.done) passDone(M, null);
  const by = b.last, how = !by ? null : b.kind === 'parry' ? 'gk' : b.kind === 'clear' || b.kind === 'block' ? b.kind : b.kind === 'touch' || b.kind === 'loose' ? 'touch' : 'kick';   // 最後に触った形（GK がはじいた・クリア・ブロック・ふれた・蹴った）
  if (e.line === 'side') { const ti = 1 - b.lastTeam; setRestart(M, 'throw', ti, e.x, Math.max(-HZ + 0.5, Math.min(HZ - 0.5, e.z)), { out: true }); ev(M, 'out', { kind: 'throw', by: by?.id, team: b.lastTeam, how }); return; }
  // ゴールライン：守る側（+z ならチーム0）が最後に触れたらコーナー
  const def = e.side > 0 ? 0 : 1;
  if (b.lastTeam === def) {
    const sx = Math.sign(e.x) || 1; M.teams[1 - def].stats.corners++;
    setRestart(M, 'corner', 1 - def, sx * (HX - 0.4), e.side * (HZ - 0.4), { out: true });
    ev(M, 'out', { kind: 'corner', by: by?.id, team: def, how });   // だれが最後に触ったか（画面の帯で「◯◯に当たってCK」）
  } else { const gx = (Math.sign(e.x) || 1) * 5; setRestart(M, 'goalkick', def, gx, e.side * (HZ - SIX_D), { out: true }); M.teams[def].stats.gks++; M.restart.gx = 0; ev(M, 'out', { kind: 'goalkick', by: by?.id, team: 1 - def, how }); }
}
function goal(M, ti) {
  const b = M.ball, T = M.teams[ti], O = M.teams[1 - ti];
  T.score++; T.stats.goals++;
  const s = M.shot; let scorer = b.last, og = false;
  // 守る側に当たって入ったシュート・クロスは、4秒以内なら攻めた選手の得点（大きく向きが変わったものだけオウンゴール）
  if (scorer && scorer.team !== ti) {
    const A = M.lastTouch?.[ti];
    if (A && M.t - A.t < 4 && M.r() < 0.85) scorer = A.p; else { og = true; scorer.stats.owngoal++; }
  }
  if (!scorer) og = true;
  if (s && !s.done) finishShot(M, 'goal');
  let assist = null;
  if (!og) {
    scorer.stats.goal++;
    if (scorer.recvFrom && scorer.recvFrom.team === ti && scorer.recvFrom !== scorer && M.t - scorer.recvT < 8) { assist = scorer.recvFrom; assist.stats.assist++; }
  }
  // GK
  const g = O.on.find((q) => q.role.g === 'GK');
  if (g) { g.stats.conceded++; if (s && s.xg < 0.06 && !og) g.stats.avoidable++; }
  // 失点に直結するミス
  const L = O.lossBy; if (L && M.t - L.t < 10 && L.z > 15 && L.p.on) L.p.stats.error++;
  O.lossBy = null;
  M.goals.push({ team: ti, by: og ? null : scorer.id, og: og ? scorer?.id : null, assist: assist?.id ?? null, min: Math.min(Math.floor(M.clock) + 1, M.half === 1 ? 45 + (M.at[0] || 0) : 90 + (M.at[1] || 0)), half: M.half, xg: s?.xg ?? 0, t: M.t });
  M.stop[M.half - 1] += 1.5;
  ev(M, 'goal', { team: ti, id: og ? null : scorer.id, assist: assist?.id ?? null, og });
  // ボールはネットの中で動きつづけ、奥のネットに当たって落ちる（deadTick の R.net）。前は 0.8m 奥へ移して止めていた
  const nv = { x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz };
  for (const U of M.teams) for (const p of U.on) { const k = kickoffSpot(M, U, p, 1 - ti); p.tx = k.x; p.tz = k.z; }
  setRestart(M, 'kickoff', 1 - ti, 0, 0, { extra: 3.6, net: true });   // ゴールのあと：喜ぶ・戻る時間（全員がそろうまで、さらに最大 4 秒待つ）
  Object.assign(b, nv);
}

// こぼれ球にする（触った選手の向きへ少し）
function loose(M, p, sp) {
  const b = M.ball, a = Math.atan2(p.fx, p.fz) + (M.r() - 0.5) * 1.6;
  b.owner = null; b.held = false; b.vx = Math.sin(a) * sp; b.vz = Math.cos(a) * sp; b.vy = M.r() * 1.2; b.spin = 0; b.top = 0; b.last = p; b.lastTeam = p.team; b.kind = 'loose';
  b.path = predict(b, 4); b.pathT = M.t; p.cdB = 0.35; M.pass = null; M.poss = -1; gkPlan(M);
}
function lossMark(M, p) { const T = M.teams[p.team]; T.lossBy = { p, t: M.t, z: tf(T, p).z }; }
function setOwner(M, p) {
  const b = M.ball, T = M.teams[p.team];
  if (M.poss !== p.team) T.lossBy = null;
  b.owner = p; b.held = false; b.last = p; b.lastTeam = p.team; b.path = null; b.spin = 0; b.top = 0;
  M.poss = p.team; p.stats.touches++; p.carry = null;
  p.nextDecide = M.t + 0.12 + M.r() * 0.1;
  if (M.shot && !M.shot.done && p.team !== M.shot.team) finishShot(M, M.shot.onT ? 'saved' : 'out');
}
function passDone(M, p) {
  const P = M.pass; if (!P || P.done) return; P.done = true;
  const T = M.teams[P.team];
  if (M.plog) { const k = M.teams[P.team].k; M.plog.push({ kind: P.kind, ok: !!(p && p.team === P.team && p !== P.by), why: !p ? 'out' : p.team !== P.team ? 'opp' : p === P.by ? 'self' : 'ok', ps: P.ps, d: Math.hypot(M.ball.x - P.fx, M.ball.z - P.fz), dt: M.t - P.t, fx: k * P.fx, fz: k * P.fz, ex: k * M.ball.x, ez: k * M.ball.z, restart: !!P.restart }); }
  if (P.clear) return;
  if (p && p.team === P.team && p !== P.by) {
    P.by.stats.passOk++; T.stats.passOk++; if (P.fwd) P.by.stats.fwdOk++;
    p.recvFrom = P.by; p.recvT = M.t; p.recvKind = P.kind;
  } else {
    if (p && p.team !== P.team) { p.stats.intc++; lossMark(M, P.by); }
    if (!p) lossMark(M, P.by);
  }
}

// ============ ボールにさわる ============
function jumpH(p) { return 0.25 + 0.5 * sk(p, 'jmp') + (p.height - 178) * 0.006 + (has(p, 'header') ? 0.12 : 0); }   // スキル「打点の高いヘッド」：12cm 高く跳ぶ
function contacts(M) {
  const b = M.ball; if (b.owner || b.frozen) return;
  const cands = [];
  for (const T of M.teams) for (const p of T.on) {
    if (p.cdB > 0 || p.state === 'down' || p.state === 'dive' || p.state === 'stun' || p.gkPlan) continue;
    const dh = Math.hypot(b.x - p.x, b.z - p.z); if (dh > 1.3) continue;
    const isGK = p.role.g === 'GK', q = tf(T, p), inBox = isGK && q.z > HZ - BOX_D && Math.abs(q.x) < BOX_HW;
    const back = b.lastTeam === p.team && M.pass && !M.pass.done && M.pass.by !== p;    // 味方からのパス：手は使えない
    let rr, kind;
    if (inBox && !back && b.y < 2.7) { rr = 1.15 + (b.y > 1.2 && has(p, 'high') ? 0.3 : 0); kind = 'hands'; }   // スキル「ハイボールに強い」：高いボールに 30cm 遠くまで手が届く
    else if (b.y < 0.75) { rr = 0.72; kind = 'foot'; }
    else if (b.y < 1.45) { rr = 0.55; kind = 'chest'; }
    else if (b.y < 1.8 + jumpH(p)) { rr = p === M.me && M.pass && M.pass.to === p && M.pass.kind === 'cross' ? 0.9 : 0.62; kind = 'head'; }   // 自分あてのクロスは、頭を 0.9m まで出す（人は落ちる所へぴったりは入れないため）
    else continue;
    // 速いボール（シュート・強いクロス）に、ねらわれていない選手が足・体を出すとき：反応が間に合うぶんだけ（14 m/s から狭くなり、26 m/s で 0.45m）
    if (kind !== 'hands' && !(M.pass && M.pass.to === p)) { const sp = Math.hypot(b.vx, b.vy, b.vz); if (sp > 14) rr = Math.min(rr, Math.max(0.45, rr - (sp - 14) * 0.022)); }
    // スキル：相手の「一本のスルーパス」は足を出しても届きにくい。自分の「読みの鋭い守備」は相手のパスに 25cm 遠くまで足が届く
    const oppPass = M.pass && !M.pass.done && M.pass.team !== p.team ? M.pass : null;
    if (oppPass && kind === 'foot') { if (oppPass.kind === 'through' && has(oppPass.by, 'through')) rr *= 0.75; if (has(p, 'read')) rr += 0.25; }
    if (dh < rr) cands.push({ p, kind, dh, read: !!oppPass && kind === 'foot' && has(p, 'read') });
  }
  if (!cands.length) return;
  let w = cands[0];
  if (cands.length > 1) {
    const wt = (c) => {
      const p = c.p, same = p.team === b.lastTeam;
      const s = c.kind === 'head' ? ab(p, 'jmp') * 0.5 + ab(p, 'hed') * 0.3 + (p.height - 178) * 0.8 : c.kind === 'hands' ? 85 : same ? ab(p, 'ctl') : (ab(p, 'tkl') + ab(p, 'def')) / 2;
      // スキル：打点の高いヘッド（競り合いに強い）・ピンポイントクロス（味方の頭に合いやすい）
      const skw = (c.kind === 'head' && has(p, 'header') ? 1.5 : 1) * (c.kind === 'head' && same && M.pass?.kind === 'cross' && !M.pass.done && has(M.pass.by, 'cross') ? 1.6 : 1) * (c.read ? 1.5 : 1);
      return (1 / (0.25 + c.dh)) * Math.exp(0.045 * (s - 60) * TUNE.abil) * (M.pass && M.pass.to === p ? 1.3 : 1) * (c.kind === 'hands' ? 2.2 : 1) * skw;
    };
    let sum = 0; const ws = cands.map((c) => { const v = wt(c); sum += v; return v; });
    let x = M.r() * sum; for (let i = 0; i < cands.length; i++) { x -= ws[i]; if (x <= 0) { w = cands[i]; break; } }
    for (const c of cands) if (c !== w) { c.p.cdB = 0.3; if (c.kind === 'head') { c.p.stats.airLost++; w.p.stats.air += 0; } }
    const duel = cands.find((c) => c !== w && c.kind === 'head' && c.p.team !== w.p.team);
    if (w.kind === 'head' && duel) { w.p.stats.air++; if (has(w.p, 'header')) skillEv(M, w.p, 'header'); if (M.r() < 0.05) return foul(M, duel.p, w.p, false); }
  }
  if (w.read) skillEv(M, w.p, 'read');
  touch(M, w.p, w.kind);
}
function touch(M, p, kind) {
  const b = M.ball, T = M.teams[p.team];
  // オフサイド
  if (M.offside && M.offside.team === p.team && M.offside.ids.has(p.id)) {
    M.offside = null; p.stats.offside++; T.stats.offsides++;
    const okind = M.pass && !M.pass.done ? M.pass.kind : 'loose';
    if (M.pass && !M.pass.done) { M.pass.done = true; }
    ev(M, 'offside', { id: p.id, kind: okind });
    return setRestart(M, 'fk', 1 - p.team, p.x, p.z);
  }
  M.offside = null;
  if (M.offSaved) { if (M.offSaved.has(p.id)) skillEv(M, p, 'runner'); M.offSaved = null; }
  if (M.pass && !M.pass.done) passDone(M, p);
  if (M.shot && !M.shot.done && p.team !== M.shot.team && kind !== 'hands') finishShot(M, 'blocked');   // 枠の外へ飛んでいたシュートでも、守備の選手がさわればブロック（記録の数え方。評価点は枠外と同じ）
  const speed = Math.hypot(b.vx, b.vy, b.vz), rel = Math.hypot(b.vx - p.vx, b.vz - p.vz), pr = pressure(M, p);
  const own = tf(T, p);
  if (kind !== 'hands' && p.team !== b.lastTeam && own.z > HZ - 20 && Math.abs(own.x) < 26 && (b.kind === 'shot' || (M.pass && M.pass.kind === 'cross') || b.vy !== 0) && M.r() < 0.45) {
    // 自分のゴール前で、クロスやシュートに足を出す：ゴールラインの外へ出ることも
    const a = Math.atan2(b.vx, b.vz) + turn(M.r() - 0.5, 1.6);
    const sp = Math.max(4, speed * (0.3 + M.r() * 0.4));
    b.vx = Math.sin(a) * sp; b.vz = Math.cos(a) * sp; b.vy = 1 + M.r() * 3; b.spin = 0; b.top = 0; b.last = p; b.lastTeam = p.team; b.kind = 'touch';
    b.path = predict(b, 4); b.pathT = M.t; p.cdB = 0.4; M.poss = -1; M.pass = null; p.stats.touches++; p.stats.intc++; gkPlan(M);
    ev(M, 'block', { id: p.id, x: b.x, y: b.y, z: b.z }); return;
  }
  if (kind === 'hands') {
    const hi = b.y > 1.2 && has(p, 'high'), cp = Math.max(0.2, Math.min(0.97, 0.9 - 0.025 * Math.max(0, speed - 12) + 0.006 * (ab(p, 'gkc') - 60) - 0.6 * (M.wx?.catch ?? 0) + (hi ? 0.12 : 0)));
    if (M.r() < cp) { setOwner(M, p); b.held = true; p.holdUntil = M.t + 1.2 + M.r() * 0.8; ev(M, 'claim', { id: p.id }); if (hi) skillEv(M, p, 'high'); return; }
    return deflect(M, p, 0.4);
  }
  // 人がボールが来る前に線を描いていた（ダイレクト）：届いた瞬間に蹴る
  if (p === M.me && kind !== 'head' && M.hin.queue && M.t < M.hin.queue.until) { const qd = M.hin.queue; M.hin.queue = null; setOwner(M, p); humanKick(M, p, qd, true); return; }
  if (kind === 'head') return header(M, p);
  // ダイレクトでのシュート（ゴール前で浮き球・速いボール。人の選手は自分で蹴る）
  const q = tf(T, p);
  if (kind !== 'head' && p !== M.me && q.z < -HZ + 16 && Math.abs(q.x) < 14 && p.role.g !== 'GK' && (b.y > 0.3 || rel > 9) && M.r() < 0.45) {
    setOwner(M, p); return startKick(M, p, { type: 'shot', oneTouch: true });
  }
  // 止める：ボールコントロール・速さ・胸・寄せ。雨・雪は少し難しい。スキル「吸いつくトラップ」は速いボール・胸・天気の難しさを小さく
  const tr = has(p, 'trap'), hard = rel > 12 || kind === 'chest';
  const pc = Math.max(0.3, Math.min(0.985, 0.955 + 0.003 * (ab(p, 'ctl') - 60) - 0.01 * Math.max(0, rel - 12) * (tr ? 0.4 : 1) - (kind === 'chest' ? (tr ? 0.04 : 0.1) : 0) - 0.06 * Math.min(1, pr) - (M.wx?.ctl ?? 0) * (tr ? 0.4 : 1) + (tr ? 0.015 : 0)));
  if (M.r() < pc) { setOwner(M, p); if (tr && hard) skillEv(M, p, 'trap'); return; }
  p.stats.lost++; if (b.lastTeam !== p.team || M.poss === p.team) lossMark(M, p);
  deflect(M, p, 0.3);
}
// そらす角度：u（−0.5〜0.5）× 幅。小さすぎると、さわったのが見た目でわからないので、少なくとも 0.35 ラジアン（20°）
const turn = (u, w) => { const a = u * w; return Math.abs(a) < 0.35 ? (a < 0 ? -0.35 : 0.35) : a; };
function deflect(M, p, k) {
  const b = M.ball, sp = Math.hypot(b.vx, b.vz), out = Math.max(2, sp * k);
  // ボールの来た向きのまま少しそれる（自分のゴール前ではゴールラインの外へ出やすい）
  const a = Math.atan2(b.vx, b.vz) + turn(M.r() - 0.5, 2.4);
  b.vx = Math.sin(a) * out; b.vz = Math.cos(a) * out; b.vy = Math.max(0, b.vy * 0.3) + M.r() * 1.5; b.spin = 0; b.top = 0;
  b.last = p; b.lastTeam = p.team; b.kind = 'touch'; b.path = predict(b, 4); b.pathT = M.t; p.cdB = 0.35; M.poss = -1; M.pass = null;
  p.stats.touches++; gkPlan(M);
  ev(M, 'touch', { id: p.id, x: b.x, y: b.y, z: b.z });
}
function header(M, p) {
  const b = M.ball, T = M.teams[p.team], q = tf(T, p), r = M.r;
  p.stats.touches++;
  // 人が来る前に線を描いていた（ダイレクト）：シュートはそのねらいへ頭で、パスは味方へ頭で落とす
  const qd = p === M.me && M.hin.queue && M.t < M.hin.queue.until ? M.hin.queue : null;
  if (qd) M.hin.queue = null;
  if (qd?.type === 'shot' && q.z < -HZ + 24) { b.owner = p; p.kick = { type: 'shot', header: true, human: { tx: qd.tx, ty: qd.ty, power: qd.power } }; doKickNow(M, p); return; }
  // ゴール前：シュート
  if (!(qd?.type === 'pass') && q.z < -HZ + 14 && Math.abs(q.x) < 11) { b.owner = p; p.kick = { type: 'shot', header: true }; doKickNow(M, p); return; }
  // 自分のゴール前：クリア。横から来たボール（クロス）は、ペナルティエリアの中ではゴールラインの外へ逃がすこともある（CK）
  if (q.z > HZ - 25) {
    const lat = Math.abs(b.vx) / (Math.hypot(b.vx, b.vz) || 1);
    if (q.z > HZ - BOX_D && Math.abs(q.x) < BOX_HW && lat > 0.35 && r() < TUNE.ckClear * (0.6 + 0.8 * Math.min(1, pressure(M, p)))) {
      const sx = Math.sign(q.x) || (r() < 0.5 ? 1 : -1), tx = sx * (GOAL_HW + 2 + r() * 10), dx = tx - q.x, dz = HZ + 2 - q.z, d = Math.hypot(dx, dz) || 1, v = 9 + r() * 4, el = 0.5;
      b.owner = null; b.vx = T.k * (dx / d) * v * Math.cos(el); b.vz = T.k * (dz / d) * v * Math.cos(el); b.vy = v * Math.sin(el); b.spin = 0; b.top = 0;
      b.last = p; b.lastTeam = p.team; b.kind = 'clear'; b.path = predict(b, 5); b.pathT = M.t; p.cdB = 0.35; M.pass = null; M.poss = -1; gkPlan(M);
      ev(M, 'header', { id: p.id, kind: 'clear' }); return;
    }
    const v = 13 + 0.06 * (ab(p, 'hed') - 50), a = (r() - 0.5) * 1.4, el = 0.6;
    b.owner = null; b.vx = T.k * Math.sin(a) * v * Math.cos(el); b.vz = -T.k * Math.cos(a) * v * Math.cos(el); b.vy = v * Math.sin(el); b.spin = 0; b.top = 0;
    b.last = p; b.lastTeam = p.team; b.kind = 'clear'; b.path = predict(b, 5); b.pathT = M.t; p.cdB = 0.35; M.pass = null; M.poss = -1; gkPlan(M);
    ev(M, 'header', { id: p.id, kind: 'clear' }); return;
  }
  // 味方へ落とす（人がなぞっていたら、その味方・その所へ）
  const mates = T.on.filter((m) => m !== p && m.role.g !== 'GK').map((m) => ({ m, d: Math.hypot(m.x - p.x, m.z - p.z), f: T.k * (p.z - m.z) })).filter((x) => x.d < 16 && x.d > 3).sort((a, c) => c.f - a.f);
  const qm = qd?.type === 'pass' && qd.to && qd.to.on && qd.to !== p ? qd.to : null, qP = qd?.type === 'pass' && !qm && qd.P ? qd.P : null;
  const m = qm || (qP ? null : mates[0]?.m);
  const tx = m ? m.x : qP ? qP.x : p.x, tz = m ? m.z : qP ? qP.z : p.z - T.k * 10, d = Math.hypot(tx - p.x, tz - p.z) || 1, v = 6 + d * 0.45, el = 0.35, sig = 0.12 * (1.2 - sk(p, 'hed'));
  const a = Math.atan2(tx - p.x, tz - p.z) + normal(r) * sig;
  b.owner = null; b.vx = Math.sin(a) * v * Math.cos(el); b.vz = Math.cos(a) * v * Math.cos(el); b.vy = v * Math.sin(el); b.spin = 0; b.top = 0;
  b.last = p; b.lastTeam = p.team; b.kind = 'pass'; b.path = predict(b, 4); b.pathT = M.t; p.cdB = 0.35;
  M.pass = { by: p, team: p.team, to: m || null, t: M.t, kind: 'header', fwd: false, done: false }; p.stats.passes++; T.stats.passes++; M.poss = p.team;
  offsideSnap(M, p); gkPlan(M);
  ev(M, 'header', { id: p.id, kind: 'pass' });
}
function doKickNow(M, p) { p.state = 'kick'; p.kick.at = M.t; doKick(M, p); }

// ============ タックル ============
function tackles(M) {
  const b = M.ball, c = b.owner; if (!c || b.held) return;
  const O = M.teams[1 - c.team];
  if (c === M.me && (c.duel || M.duelHold > M.t)) return;   // 決断スローで選んでいるあいだと、選んだ勝負のあいだは、勝負（feint）でだけ決める
  for (const d of O.on) {
    if (d.cdT > 0 || d.state !== 'run') continue;
    const dist = Math.hypot(d.x - b.x, d.z - b.z); if (dist > 1.3) continue;
    if (d.task !== 'press' && d.task !== 'chase' && dist > 0.9) continue;
    if (M.r() > 0.3 * (M.dif[d.team]?.tackle ?? 1)) continue;         // すぐには出さない（難易度：むずかしいほど足を出す）
    d.cdT = 0.95; d.stats.tklAtt++;
    // 後ろから？（持っている選手の向きに対して）
    const bx = d.x - c.x, bz = d.z - c.z, bd = Math.hypot(bx, bz) || 1, behind = (bx * c.fx + bz * c.fz) / bd < -0.35;
    const gkH = humanGK(M, d) && (() => { const q = tf(M.teams[d.team], d); return q.z > HZ - BOX_D - 0.5 && Math.abs(q.x) < BOX_HW + 0.5; })();   // 人の GK が飛び出して、箱の中で手で押さえる
    const atk = ab(c, 'drb') * 0.6 + ab(c, 'phy') * 0.4, def = gkH ? ab(d, 'gko') * 0.6 + ab(d, 'gkr') * 0.4 : ab(d, 'tkl') * 0.75 + ab(d, 'def') * 0.25;
    let pw = Math.max(0.12, Math.min(0.72, 0.36 + 0.012 * (def - atk) * TUNE.abil)) + (c.state === 'kick' ? 0.12 : 0) + (gkH ? 0.08 : 0);
    const pf = gkH ? 0.07 + (behind ? 0.12 : 0) : 0.13 + (behind ? 0.2 : 0) + (ab(d, 'tkl') < 55 ? 0.05 : 0);
    const x = M.r();
    if (x < pf) return foul(M, d, c, behind);
    if (x < pf + pw) {
      d.stats.tkl++; M.teams[d.team].stats.tkl++; c.stats.lost++; lossMark(M, c);
      if (c.state === 'kick') { c.state = 'run'; c.kick = null; }
      c.state = 'stun'; c.st = 0.35;
      if (gkH) { setOwner(M, d); M.ball.held = true; d.holdUntil = M.t + 1.2; } else if (M.r() < 0.55) setOwner(M, d); else loose(M, d, 3 + M.r() * 3);
      ev(M, 'tackle', { id: d.id, on: c.id });
      return;
    }
    d.state = 'stun'; d.st = 0.3;
  }
}
function foul(M, d, c, behind) {
  const D = M.teams[d.team], A = M.teams[c.team];
  d.stats.foul++; D.stats.fouls++; c.stats.fouled++;
  const cq = tf(A, c), dogso = Math.hypot(cq.x, cq.z + HZ) < 26 && Math.abs(cq.x) < 18 && !D.on.some((p) => p !== d && p.role.g !== 'GK' && tf(A, p).z < cq.z);
  // 決定機の阻止：箱の中（PK になる）は、ボールに行ったものなら警告まで（競技規則の「三重罰」の見直し）。2026-12-17、裏へのパスが増えて退場が倍になったので
  const inBox = cq.z < -HZ + 16.5 && Math.abs(cq.x) < 20.16;
  let card = null;
  if (dogso && M.r() < (inBox ? 0.15 : 0.45)) card = 'red';
  else if (M.r() < (behind ? 0.32 : 0.12) + (dogso ? 0.5 : 0)) card = 'yellow';
  ev(M, 'foul', { id: d.id, on: c.id });
  if (card === 'yellow') { d.yellow++; d.stats.yellow++; D.stats.yellow++; ev(M, 'yellow', { id: d.id }); if (d.yellow >= 2) card = 'red'; }
  if (card === 'red') { d.red = true; d.stats.red++; D.stats.red++; ev(M, 'red', { id: d.id }); sendOff(M, d); }
  if (M.r() < 0.015) { c.inj = true; ev(M, 'injury', { id: c.id }); }
  c.state = 'down'; c.st = 0.9;
  const dq = tf(D, c);
  if (dq.z > HZ - BOX_D && Math.abs(dq.x) < BOX_HW) return setRestart(M, 'penalty', c.team, 0, A.k * -(HZ - SPOT));
  setFK(M, A, D, c.x, c.z);
}
// FK：ゴールに近く、真ん中寄りなら直接ねらう（壁：22m より近ければ4人、ほかは3人）。サイドならクロス
function setFK(M, A, D, x, z) {
  const cq = tf(A, { x, z }), dist = Math.hypot(cq.x, cq.z + HZ);
  const direct = dist < 32 && Math.abs(cq.x) < 20 && cq.z < -HZ + 30, cross = !direct && cq.z < -HZ + 36 && Math.abs(cq.x) > 12;
  setRestart(M, 'fk', A.i, x, z, { direct, cross });
  if (direct) { M.restart.taker = pickTaker(M, A, 'fk', x, z); const n = dist < 22 ? 4 : 3; M.restart.wall = D.on.filter((p) => p.role.g !== 'GK').sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).slice(0, n); }
}
// テスト用：決めた場所のセットプレーにする（tests/setpiece_sim.mjs lab・tests/setpiece.py）。type：'fk'|'corner'|'penalty'|'throw'。
// 選手はすぐに立ち位置へ置く（place）。キッカーを決めたいときは o.taker（選手）
export function testSetPiece(M, type, x, z, o = {}) {
  const team = o.team ?? 0, A = M.teams[team], D = M.teams[1 - team];
  M.phase = 'play';
  if (type === 'fk') setFK(M, A, D, x, z); else setRestart(M, type, team, x, z);
  if (o.taker) M.restart.taker = o.taker;
  const R = M.restart; R.at = M.t + 0.2;
  if (o.place !== false) for (let i = 0; i < 120; i++) { deadTick(M); for (const T of M.teams) for (const p of T.on) { p.x = p.tx; p.z = p.tz; p.vx = p.vz = 0; } if (M.phase !== 'dead' || M.restart?.ready) break; M.t += DT; }
  return R;
}
// テスト用：p にボールを持たせて、すぐ蹴らせる（tests/gk.py）。act は startKick と同じ：
// シュート { type: 'shot', human: { tx, ty, power } }（tx はそのチームから見たゴールの面の横）、クロス { type: 'pass', kind: 'cross', P: { x, z } }
export function testKick(M, p, act) {
  const b = M.ball; M.phase = 'play'; M.restart = null;
  b.pin = null; b.frozen = false; b.owner = p; b.held = false; b.x = p.x; b.z = p.z; b.y = BALL_R; b.vx = b.vy = b.vz = 0; M.poss = p.team;
  p.state = 'run'; p.kick = null; startKick(M, p, act);
}
// ---- チュートリアル（src/screens/tutorial.js）：決めた場面にする ----
// M.drill があるあいだは、時計が止まり、オフサイドはなく、still の選手は動かない（向きだけボールへ）。hold の選手はボールを持ったまま待つ（call なら、人が呼ぶと出す）
// spec：{ place: [[p, x, z]]（置く選手。ほかは遠くに並べる）, ball: p（持たせる）| { x, z }（置く）, held（GK が手に持つ）, hold: p, call, wake: [p]（自分で動く選手）, parkZ（並べる z。既定 34）}
// spec が null ならおしまい（ふつうの試合に戻す）
export function drill(M, spec) {
  if (!spec) { M.drill = null; return; }
  const b = M.ball, placed = new Map((spec.place || []).map(([p, x, z]) => [p, { x, z }]));
  M.phase = 'play'; M.restart = null; M.pass = null; M.shot = null; M.offside = null; M.offSaved = null; M.fkWall = null; M.penSave = null; M.penDive = null; M.duelHold = 0;
  if (M.hin) Object.assign(M.hin, { stick: null, moveTo: null, press: null, chase: null, call: 0, queue: null, gkOff: null, gkRush: null, gkPre: null });
  const pz = spec.parkZ ?? 34;
  for (const T of M.teams) {
    T.lossBy = null;
    const park = T.on.filter((p) => !placed.has(p) && p.role.g !== 'GK');
    park.forEach((p, i) => placed.set(p, { x: -27 + (54 * i) / Math.max(1, park.length - 1), z: pz + T.i * 5 }));
    for (const p of T.on) if (!placed.has(p)) placed.set(p, { x: 0, z: T.k * (HZ - 1.2) });   // GK はゴールに
  }
  for (const T of M.teams) for (const p of T.on) {
    const q = placed.get(p);
    Object.assign(p, { x: q.x, z: q.z, px: q.x, pz: q.z, tx: q.x, tz: q.z, vx: 0, vz: 0, fx: 0, fz: -T.k, state: 'run', st: 0, kick: null, carry: null, duel: null, feint: null, feintDuel: null,
      gkPlan: null, gkDive: null, running: false, wallUntil: 0, cdB: 0, cdT: 0, nextDecide: M.t + 0.4, holdUntil: 0 });
  }
  Object.assign(b, { y: BALL_R, vx: 0, vy: 0, vz: 0, spin: 0, top: 0, owner: null, held: false, frozen: false, path: null, pin: null, kind: null });
  const o = spec.ball && spec.ball.team != null ? spec.ball : null;
  if (o) {
    setOwner(M, o); b.held = !!spec.held; b.x = o.x + o.fx * 0.35; b.z = o.z + o.fz * 0.35;
    if (b.held) { b.y = 1.0; o.holdUntil = M.t + 1e5; }
  } else { const q = spec.ball || { x: 0, z: 0 }; b.x = q.x; b.z = q.z; M.poss = -1; }
  b.px = b.x; b.py = b.y; b.pz = b.z;
  const wake = new Set(spec.wake || []); if (M.me) wake.add(M.me);
  M.drill = { still: new Set(M.teams.flatMap((T) => T.on.filter((p) => !wake.has(p)))), hold: spec.hold || null, call: !!spec.call };
  M.act = M.t; M.lastOwner = null;
}
function sendOff(M, p) {
  const T = M.teams[p.team]; p.on = false; p.offAt = M.clock; T.on = T.on.filter((q) => q !== p); T.gone.push(p);
  if (M.ball.owner === p) { M.ball.owner = null; }
}

// ---- 交代（55分から、止まったときに。5人・3回まで） ----
function subsWindow(M) {
  if (M.clock < 55) return;
  for (const T of M.teams) {
    if (T.subs >= 5 || T.windows >= 3 || !T.bench.length) continue;
    // 55〜85分に、疲れた選手・警告を受けた守備の選手・攻めの選手から2人まで（J1 はふつう4〜5人を代える）
    const need = M.clock > 85 ? 0 : M.clock > 75 ? 5 : M.clock > 65 ? 3 : 2;
    if (T.subs >= need) continue;
    const tired = T.on.filter((p) => p.role.g !== 'GK' && (p !== M.me || p.inj || p.sta < 0.3) && (p.sta < 0.8 || p.inj || (p.yellow && ['CB', 'CM'].includes(p.role.g)) || ['CF', 'WG', 'AM'].includes(p.role.g))).sort((a, b) => (a.inj ? -9 : 0) + a.sta - (b.inj ? -9 : 0) - b.sta).slice(0, Math.min(2, need - T.subs));
    if (!tired.length || (M.r() < 0.35 && !tired.some((p) => p.inj))) continue;
    T.windows++;
    for (const out of tired) {
      const g = out.role.g;
      const cand = T.bench.filter((b) => b.pos !== 'GK' && b !== M.me).map((b) => ({ b, v: b.ovr + (b.pos && groupOf(b.pos) === g ? 6 : 0) })).sort((a, c) => c.v - a.v)[0];
      if (!cand) break;
      const inn = cand.b;
      T.bench = T.bench.filter((b) => b !== inn);
      inn.role = out.role; inn.on = true; inn.onAt = M.clock; inn.x = out.x; inn.z = out.z; inn.team = T.i;
      out.on = false; out.offAt = M.clock;
      T.on = T.on.map((q) => (q === out ? inn : q)); T.gone.push(out); T.subs++;
      M.stop[M.half - 1] += 0.5;
      ev(M, 'sub', { team: T.i, out: out.id, in: inn.id });
    }
  }
}
const GROUPS = { GK: 'GK', CB: 'CB', SB: 'SB', DMF: 'CM', CMF: 'CM', OMF: 'AM', SS: 'AM', WG: 'WG', CF: 'CF' };
const groupOf = (pos) => GROUPS[pos];

// ============ 動き ============
const CALM = new Set(['shape', 'mark', 'support', 'cover', 'gk']);
function move(M, p) {
  const b = M.ball;
  if (M.drill?.still.has(p) && p.state !== 'kick') {          // チュートリアル：動かない選手（向きだけボールへ）
    p.vx = p.vz = 0; const bx = b.x - p.x, bz = b.z - p.z, bd = Math.hypot(bx, bz);
    if (bd > 0.5) { const k = Math.min(1, DT * 8); p.fx += (bx / bd - p.fx) * k; p.fz += (bz / bd - p.fz) * k; const fn = Math.hypot(p.fx, p.fz) || 1; p.fx /= fn; p.fz /= fn; }
    return;
  }
  if (p.state === 'dive' && p.gkDive && p === M.me) return gkDiveMove(M, p);   // 人の GK の横っ飛び
  if (p.state === 'down' || (p.state === 'dive' && !p.gkPlan)) { p.vx *= 0.8; p.vz *= 0.8; p.x += p.vx * DT; p.z += p.vz * DT; return; }
  if (p.wallUntil > M.t) { if (M.ball.owner && M.ball.owner.team === p.team) p.wallUntil = 0; else { p.vx = p.vz = 0; return; } }   // FK の壁：蹴るまで（長くて 1.4 秒）その場
  if (p.state === 'slide') { p.vx *= 0.9; p.vz *= 0.9; p.x += p.vx * DT; p.z += p.vz * DT; p.x = Math.max(-HX - 3, Math.min(HX + 3, p.x)); p.z = Math.max(-HZ - 3, Math.min(HZ + 3, p.z)); return; }
  const vm = vmax(p) * (M.wx?.speed ?? 1), a = accel(p);   // 雪は足が少し遅い
  let cap = p.run >= 2 ? vm : p.run >= 1.5 ? vm * 0.85 : p.run >= 1 ? vm * 0.62 : p.run >= 0.5 ? 2.0 : 1.2;
  if (p.state === 'kick' && !p.kick?.runup) cap = Math.min(cap, Math.max(1.5, Math.hypot(p.vx, p.vz) * 0.85));
  if (p.state === 'stun') cap = 1.0;
  if (p.state === 'rec') cap = Math.min(cap, 3);
  const hu = p === M.me, up = hu ? 1.3 : 1, dn = hu ? 3.2 : 1.6;
  const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.hypot(dx, dz), calm = !hu && CALM.has(p.task);
  // 人の選手は指に素早くついてくるように：加速 1.3 倍、止まる・向きを変えるのは 3.2 倍（AI は 1・1.6 倍）
  let want = d < 0.15 ? 0 : Math.min(cap, Math.sqrt(2 * a * (hu ? 3 : 1.4) * Math.max(0, d - 0.1)));
  const sp0 = Math.hypot(p.vx, p.vz);
  // 立ち位置を保つ AI（陣形・マーク・サポート・カバー・GK）は、少しのずれでは動き出さず、近いときはゆっくり寄る（止まる → 小走り → 止まる、を減らす）
  if (calm) want = sp0 < 0.4 && d < 0.7 ? 0 : Math.min(want, 1.6 * d);
  const wx = d > 0 ? (dx / d) * want : 0, wz = d > 0 ? (dz / d) * want : 0;
  // 速さを上げるのは加速の力まで。いまの向きの速さを落とす（止まる・曲がる・切り返す）ほうは、それより強く踏ん張れる
  const along = sp0 > 0.3 ? (wx * p.vx + wz * p.vz) / sp0 : want;
  const braking = hu ? sp0 > 0.5 && (want < sp0 || along < want * 0.85) : want < sp0;
  let ex = wx - p.vx, ez = wz - p.vz; const e = Math.hypot(ex, ez), lim = (braking ? a * dn : a * up) * DT;
  if (e > lim) { ex *= lim / e; ez *= lim / e; }
  p.vx += ex; p.vz += ez; p.x += p.vx * DT; p.z += p.vz * DT;
  p.x = Math.max(-HX - 3, Math.min(HX + 3, p.x)); p.z = Math.max(-HZ - 3, Math.min(HZ + 3, p.z));
  // 向き：走っている向き。遅いときはボールを見る
  const s = Math.hypot(p.vx, p.vz);
  let fx, fz;
  // GK はいつもボールを向く（下がる・横へ動くときも。前は進む向きを見て、ゴールのほうを向いていた）
  if (s > 1.2 && !(p.role?.g === 'GK' && p.state !== 'kick')) { fx = p.vx / s; fz = p.vz / s; } else { const bx = b.x - p.x, bz = b.z - p.z, bd = Math.hypot(bx, bz) || 1; fx = bx / bd; fz = bz / bd; }
  if (p.state === 'kick' && p.kick) { const P = p.kick.human && p.kick.P ? p.kick.P : p.kick.human?.tx != null ? { x: p.kick.human.tx, z: -M.teams[p.team].k * HZ } : p.kick.to ? p.kick.to : p.kick.type === 'shot' ? { x: 0, z: -M.teams[p.team].k * HZ } : null; if (P) { const kx = P.x - p.x, kz = P.z - p.z, kd = Math.hypot(kx, kz) || 1; fx = kx / kd; fz = kz / kd; } }
  const turn = Math.min(1, DT * (p === M.me ? 16 : s > 6 ? 6 : 11));
  p.fx += (fx - p.fx) * turn; p.fz += (fz - p.fz) * turn; const fn = Math.hypot(p.fx, p.fz) || 1; p.fx /= fn; p.fz /= fn;
  // スタミナ（実時間 360 秒で 90 分。全力は多く減る）
  const sprint = s > vm * 0.78 ? 1 : 0;
  p.sta = Math.max(0.2, p.sta - DT * (0.00075 + sprint * 0.0024) * (1.3 - 0.6 * (p.a.sta ?? 60) / 100) * (180 / M.halfLen) * (has(p, 'engine') ? 0.65 : 1));   // スキル「無尽蔵のスタミナ」：減り方 0.65 倍
}
function separate(M) {
  const all = M.teams[0].on.concat(M.teams[1].on);
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j], dx = b.x - a.x, dz = b.z - a.z;
    if (dx > 0.6 || dx < -0.6 || dz > 0.6 || dz < -0.6) continue;
    const d = Math.hypot(dx, dz);
    if (d > 0 && d < 0.6) { const k = (0.6 - d) / 2 / d; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; }
    else if (d === 0) { a.x -= 0.3; b.x += 0.3; }   // ちょうど重なった：左右に分ける
  }
}

// ============ 結果 ============
// 自分がベンチ：決めた時刻（cfg.meSubAt 分）を過ぎた最初の止まったプレーで、同じグループのいちばん疲れた選手と代わる
function meSub(M) {
  const p = M.me, at = M.cfg.meSubAt;
  if (!p || p.on || at == null || M.clock < at || p.onAt != null) return;
  const T = M.teams[p.team], g = groupOf(p.pos);
  const near = { CF: ['CF', 'AM', 'WG'], WG: ['WG', 'AM', 'SB'], AM: ['AM', 'CM', 'WG', 'CF'], CM: ['CM', 'AM', 'CB'], CB: ['CB', 'CM', 'SB'], SB: ['SB', 'WG', 'CB'], GK: ['GK'] }[g] || [g];
  let out = null;
  for (const gg of near) { const c = T.on.filter((q) => q.role.g === gg).sort((a, b) => a.sta - b.sta)[0]; if (c) { out = c; break; } }
  if (!out) return;
  T.bench = T.bench.filter((b) => b !== p);
  p.role = out.role; p.on = true; p.onAt = M.clock; p.x = out.x; p.z = out.z; p.px = out.x; p.pz = out.z; p.team = T.i;
  out.on = false; out.offAt = M.clock;
  T.on = T.on.map((q) => (q === out ? p : q)); T.gone.push(out); T.subs++;
  M.stop[M.half - 1] += 0.5;
  ev(M, 'sub', { team: T.i, out: out.id, in: p.id, me: true });
}

// ============ 操作（自分の選手。cfg.me） ============
// humanInput(M, { stick })：stick は { x, z（ピッチの上の向き。長さ1）, mag（0〜1）, dash } か null。毎フレーム渡す
// humanAct(M, cmd)：1回きりの指示。戻り値 'ok'（すぐやった）・'queued'（ボールが届いたら蹴る＝ダイレクト）・'no'（いまはできない）
//   { type:'pass', to（味方。なければスペースへ）, P:{x,z}（狙う点）, loft, spin }
//   { type:'shot', tx, ty（ゴールの面の点）, power（0〜1）, spin, chip（ループ） }
//   { type:'cut'|'stepover'|'burst', dir:{x,z} }（切り返し・またぎ・持ち出し）
//   { type:'call' }（パスをちょうだい）・{ type:'press', on（相手） }（寄せる）・{ type:'slide', dir }
//   { type:'move', x, z, dash, path }（かんたん操作：タップした所へ走る。path＝なぞった道 [{x,z}]。ボールを持っていればその道のとおりにドリブル）・{ type:'stop' }（その場で止まる）
const clampX = (x) => Math.max(-HX + 0.3, Math.min(HX - 0.3, x)), clampZ = (z) => Math.max(-HZ + 0.3, Math.min(HZ - 0.3, z));
export function humanInput(M, inp) {
  if (!M.hin) return;
  const s = inp.stick;
  M.hin.stick = s && s.mag > 0.12 ? s : null;
  if (M.hin.stick) M.hin.last = M.t;
}
export function humanAct(M, c) {
  const p = M.me, H = M.hin, b = M.ball;
  if (c.type === 'gkDive') return gkDiveAct(M, p, c);            // GK：跳ぶ（相手の PK は蹴るまで「読み」として覚える）
  if (p && p.on && M.phase === 'dead' && M.restart?.ready && M.restart.taker === p) return humanRestart(M, c);
  if (!p || !p.on || M.phase !== 'play') return 'no';
  H.last = M.t;
  if (c.type === 'gkRush') {                      // GK：クロス・こぼれ球の落ちる所へ飛び出す（ペナルティエリアの少し外まで）
    if (!humanGK(M, p) || b.owner?.team === p.team || p.state === 'dive') return 'no';
    const T = M.teams[p.team], q = tf(T, { x: c.x, z: c.z });
    q.x = Math.max(-(BOX_HW + 2), Math.min(BOX_HW + 2, q.x)); q.z = Math.max(HZ - BOX_D - 3, Math.min(HZ - 0.3, q.z));
    H.gkRush = { x: T.k * q.x, z: T.k * q.z, until: M.t + 2.5 }; H.press = null; H.gkOff = null;
    ev(M, 'gkRush', { id: p.id });
    return 'ok';
  }
  if (c.type === 'call') { if (b.owner === p) return 'no'; H.call = M.t + 2.5; ev(M, 'call', { id: p.id }); return 'ok'; }
  if (c.type === 'move') {
    const path = Array.isArray(c.path) && c.path.length > 1 ? c.path.map((q) => ({ x: clampX(q.x), z: clampZ(q.z) })) : null;
    const end = path ? path[path.length - 1] : { x: clampX(c.x), z: clampZ(c.z) };
    H.moveTo = { x: end.x, z: end.z, dash: !!c.dash, path, i: 0, own: b.owner === p, t: M.t }; H.press = null; H.chase = null; H.stick = null;
    return 'ok';
  }
  if (c.type === 'stop') { H.moveTo = null; H.press = null; H.chase = null; return 'ok'; }
  if (c.type === 'press') { if (!c.on || c.on.team === p.team) return 'no'; H.press = { on: c.on, until: M.t + 2.5 }; H.moveTo = null; return 'ok'; }
  if (['down', 'stun', 'slide', 'dive'].includes(p.state)) return 'no';
  if (c.type === 'slide') return slideStart(M, p, c.dir);
  if (b.held && b.owner === p && (c.type === 'pass' || c.type === 'shot')) return p.state === 'kick' ? 'no' : gkDistribute(M, p, c);   // GK が手に持っている
  const own = b.owner === p && !b.held;
  if (c.type === 'pass' || c.type === 'shot') {
    if (own && p.state !== 'kick') { humanKick(M, p, c, false); return 'ok'; }
    if (!own && (!b.owner || b.owner.team === p.team)) { H.queue = { ...c, until: M.t + 1.6 }; return 'queued'; }
    return 'no';
  }
  if (!own || p.state !== 'run') return 'no';
  if (c.type === 'duel') {                        // 決断スローで選んだ向き：DF に寄っていって、近づいたら仕掛ける（humanTick）。DF が 4.5m より離れていれば勝負なしで抜ける
    const l = Math.hypot(c.dir?.x || 0, c.dir?.z || 0); if (!l || !c.def?.on) return 'no';
    const cut = c.side === 'in' && has(p, 'cut');   // スキル「キレのある切り返し」：中へ切り返す勝負に +8%
    p.duel = { def: c.def, dir: { x: c.dir.x / l, z: c.dir.z / l }, side: c.side, bonus: (c.bonus || 0) + (cut ? 0.08 : 0), until: M.t + 1.2, skill: cut ? 'cut' : null };
    H.moveTo = null; H.press = null; H.chase = null;
    ev(M, 'duel', { id: p.id, side: c.side });
    return 'ok';
  }
  const dl = Math.hypot(c.dir?.x || 0, c.dir?.z || 0);
  if (!dl) return 'no';
  const dir = { x: c.dir.x / dl, z: c.dir.z / dl };
  if (c.type === 'burst') {                       // 大きく前へ持ち出して、追いかける
    const v = 6.4 + 0.03 * (ab(p, 'spd') - 60);
    b.owner = null; b.held = false; b.vx = dir.x * v; b.vz = dir.z * v; b.vy = 0; b.y = BALL_R; b.spin = 0; b.top = 0;
    b.last = p; b.lastTeam = p.team; b.kind = 'loose'; b.path = predict(b, 4); b.pathT = M.t; p.cdB = 0.2; M.pass = null; gkPlan(M);
    p.vx += dir.x * 1.2; p.vz += dir.z * 1.2; p.fx = dir.x; p.fz = dir.z;
    H.chase = { until: M.t + 1.6 }; H.stick = null;
    ev(M, 'burst', { id: p.id });
    return 'ok';
  }
  // 切り返し（cut）・またぎ（stepover）：向きを急に変える。前に相手がいれば 1対1 の勝負
  const O = M.teams[1 - p.team];
  let def = null, dd = 3.0;
  for (const o of O.on) { if (o.state !== 'run' || o.role.g === 'GK') continue; const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < dd) { dd = d; def = o; } }
  const sp = Math.hypot(p.vx, p.vz), keep = c.type === 'cut' ? 0.25 : 0.5;
  p.vx = p.vx * keep + dir.x * (2.2 + sp * 0.3); p.vz = p.vz * keep + dir.z * (2.2 + sp * 0.3); p.fx = dir.x; p.fz = dir.z; p.carry = null;
  const cut = c.type === 'cut' && has(p, 'cut');   // スキル「キレのある切り返し」：切り返しの勝負 +6% → +14%
  if (def) { p.state = 'feint'; p.st = 0.25; p.feint = def; p.feintDir = dir; p.feintBonus = c.type === 'cut' ? (cut ? 0.14 : 0.06) : 0.03; p.feintSkill = cut ? 'cut' : null; p.stats.drb++; }
  ev(M, c.type, { id: p.id });
  return 'ok';
}
// ---- セットプレー（自分がキッカー。deadTick で R.ready になってから） ----
//   CK：なぞった線の終わり＝落ちる点へクロス（なぞる速さで高く浮かせる〜低く速い、ふくらみでカーブ）。近くの味方へ遅くなぞる・タップ＝ショートコーナー
//   FK：ゴールへなぞる＝シュート（壁を越えて落ちる。なぞる速さで強さ）、ほかはパス（相手の箱の中へはクロス）
//   PK：ゴールへなぞる＝コース。助走（0.8 秒）のあとに蹴る。なぞる速さで強さ（強いほど止めにくいが、ずれやすい）
//   スローイン：味方をタップ・なぞる＝投げる（25m まで）
// c：{ type:'pass', to, P, loft, spin, space, power } か { type:'shot', tx, ty, power, spin }
function humanRestart(M, c) {
  const R = M.restart, p = M.me, T = M.teams[p.team], b = M.ball;
  if (c.type !== 'pass' && c.type !== 'shot') return 'no';
  const goalD = Math.hypot(b.x, b.z - T.k * -HZ);
  if (R.type === 'penalty' && c.type !== 'shot') return 'no';
  if (R.type === 'goalkick' && c.type !== 'pass') return 'no';
  let cmd = c;
  // シュートにならないもの：CK とスローインはゴールの面の点をゴール前の芝の点に、遠い FK はパスに
  if (c.type === 'shot' && (R.type === 'corner' || R.type === 'throw' || (R.type === 'fk' && goalD > 38))) cmd = { type: 'pass', P: { x: c.tx, z: T.k * -(HZ - 2.5) }, power: c.power, spin: c.spin, space: true };
  beginRestart(M);
  H_last(M);
  if (R.type === 'penalty') { startKick(M, p, { type: 'shot', pen: true, human: { tx: c.tx, ty: c.ty, power: c.power ?? 0.6, spin: 0 }, runup: 0.8, setp: true }); return 'ok'; }
  if (cmd.type === 'shot') { startKick(M, p, { type: 'shot', fk: true, human: { tx: cmd.tx, ty: cmd.ty, power: cmd.power ?? 0.5, spin: cmd.spin || 0 }, setp: true }); return 'ok'; }
  const to = cmd.to && cmd.to.on && cmd.to !== p ? cmd.to : null;
  let P = cmd.P ? { x: cmd.P.x, z: cmd.P.z } : to ? { x: to.x, z: to.z } : null;
  if (!P) return 'ok';
  P.x = Math.max(-HX + 0.8, Math.min(HX - 0.8, P.x)); P.z = Math.max(-HZ + 0.8, Math.min(HZ - 0.8, P.z));
  let d = Math.hypot(P.x - b.x, P.z - b.z);
  if (R.type === 'throw') {                        // 投げられるのは 25m まで
    if (d > 25) { P = { x: b.x + (P.x - b.x) * 25 / d, z: b.z + (P.z - b.z) * 25 / d }; d = 25; }
    startKick(M, p, { type: 'pass', kind: 'throw', to: to || receiverFor(M, T, P, p), P, restart: true, setp: true });
    return 'ok';
  }
  if (R.type === 'goalkick') {                     // ゴールキック（自分が GK）：味方・なぞった所へ。22m より遠い・速くなぞったら浮き球、35m より遠いのは高く長く
    const far = d > 22 || !!cmd.loft;
    humanKick(M, p, { ...cmd, P: cmd.P ? P : null, to, loft: far }, false, { restart: true, setp: true, long: d > 35 || undefined });
    return 'ok';
  }
  const Pq = tf(T, P), inBox = Pq.z < -HZ + BOX_D + 2 && Math.abs(Pq.x) < BOX_HW + 1;
  const pw = cmd.power ?? 0.4;
  // ゴール前へ：クロス。速くなぞるほど低く速い（0.52 → 0.3）
  if ((R.type === 'corner' || inBox) && d > 13 && !(to && d < 18 && !inBox)) {
    const rcv = to && Math.hypot(to.x - P.x, to.z - P.z) < 3.5 ? to : receiverFor(M, T, P, p);
    startKick(M, p, { type: 'pass', kind: 'cross', to: rcv, P, human: true, spin: cmd.spin || 0, el: 0.52 - 0.22 * pw, restart: R.type === 'corner', setPiece: true, setp: true, ps: 0.6 });
    return 'ok';
  }
  humanKick(M, p, { ...cmd, P: cmd.P ? P : null, to }, false, { restart: R.type === 'corner', setp: true });
  return 'ok';
}
const H_last = (M) => { if (M.hin) { M.hin.last = M.t; M.hin.stick = null; } };
// 人のパス・シュートを蹴りはじめる
function humanKick(M, p, c, oneTouch, extra = {}) {
  const T = M.teams[p.team];
  if (c.type === 'shot') { startKick(M, p, { type: 'shot', human: c, oneTouch }); return; }
  let to = c.to && c.to.on && c.to !== p ? c.to : null;
  let P = c.P ? { x: c.P.x, z: c.P.z } : to ? { x: to.x, z: to.z } : null;
  if (!P) return;
  P.x = Math.max(-HX + 0.5, Math.min(HX - 0.5, P.x)); P.z = Math.max(-HZ + 0.5, Math.min(HZ - 0.5, P.z));
  const d = Math.hypot(P.x - M.ball.x, P.z - M.ball.z), q = tf(T, p), Pq = tf(T, P);
  const cross = c.loft && Math.abs(q.x) > 11 && q.z < -HZ + 32 && Pq.z < -HZ + BOX_D + 2 && Math.abs(Pq.x) < BOX_HW;
  const kind = cross ? 'cross' : c.loft || d > 42 ? 'loft' : to && !c.space ? 'ground' : 'through';
  if (kind === 'loft' && to && !c.P) { const t = loftFor('loft', d).t + WINDUP.loft; P = { x: to.x + to.vx * t * 0.8, z: to.z + to.vz * t * 0.8 }; }
  if (!to || kind === 'through') to = receiverFor(M, T, P, p) || to;   // スペースへ：先に着ける味方が走る
  const act = { type: 'pass', kind, to, P, human: true, spin: c.spin || 0, oneTouch, ps: 0.7, ...extra };
  if (kind === 'through') act.v0 = Math.min(groundV0(Math.max(2, d), 4), 22 + 0.14 * (ab(p, 'pow') - 50));
  startKick(M, p, act);
}
function receiverFor(M, T, P, by) {
  let best = null, bt = 1e9;
  for (const m of T.on) { if (m === by || m.role.g === 'GK' || m.state === 'down') continue; const t = reachT(m, P.x, P.z, 0.1); if (t < bt) { bt = t; best = m; } }
  return best;
}
// なぞった道をたどる：道の上でいまいちばん近い所から 3m 先を目標にする（途中の点で速さを落とさない）。残りが 3m より短ければ終わりの点（そこで止まる）
const PATH_LOOK = 3;
function followPath(p, mv) {
  const P = mv.path; if (!P) return mv;
  // 進んだ所（mv.i）より先で、いちばん近い区間を探す（戻らない）
  let bi = mv.i, bd = 1e9, bu = 0;
  for (let i = mv.i; i < P.length - 1 && i < mv.i + 12; i++) {
    const a = P[i], c = P[i + 1], dx = c.x - a.x, dz = c.z - a.z, L2 = dx * dx + dz * dz || 1e-6;
    const u = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2)), d = Math.hypot(a.x + dx * u - p.x, a.z + dz * u - p.z);
    if (d < bd) { bd = d; bi = i; bu = u; }
  }
  mv.i = bi;
  let left = PATH_LOOK, x = P[bi].x + (P[bi + 1].x - P[bi].x) * bu, z = P[bi].z + (P[bi + 1].z - P[bi].z) * bu;
  for (let i = bi + 1; i < P.length; i++) {
    const d = Math.hypot(P[i].x - x, P[i].z - z);
    if (d >= left) { const k = left / d; return { x: x + (P[i].x - x) * k, z: z + (P[i].z - z) * k }; }
    left -= d; x = P[i].x; z = P[i].z;
  }
  return mv;
}
// 毎コマ：人の選手の行き先と走る強さ（AI の目標の上書き）
function humanTick(M) {
  const p = M.me, H = M.hin, b = M.ball;
  if (!p || !p.on || M.phase !== 'play') return;
  if (p.state === 'slide') return slideTick(M, p);
  if (['down', 'stun', 'feint', 'dive'].includes(p.state)) return;
  if (p.state === 'kick' && p.kick?.runup && b.pin) {   // PK の助走：ボールの横（利き足で蹴れる位置）へ走りこむ
    const T = M.teams[p.team], s = (p.kick.foot || p.foot) === 'L' ? 1 : -1;
    p.tx = b.pin.x + T.k * s * 0.22; p.tz = b.pin.z + T.k * 0.32; p.run = 1.5; p.task = 'human'; return;
  }
  if (H.queue && M.t > H.queue.until) H.queue = null;
  if (H.press && (M.t > H.press.until || b.owner !== H.press.on)) H.press = null;
  if (H.chase && (M.t > H.chase.until || b.owner)) H.chase = null;
  const own = b.owner === p, st = H.stick;
  if (humanGK(M, p)) return gkHumanTick(M, p, H, own, st);
  if (p.duel) {                                   // 決断スローの 1対1：DF の横へ向かって運び、近づいたら（1.2 秒まで）仕掛ける
    const D = p.duel, d = D.def;
    if (!own || !d.on || M.phase !== 'play') p.duel = null;
    else {
      const dist = Math.hypot(d.x - p.x, d.z - p.z);
      if (dist < 2.3 || M.t > D.until || d.state !== 'run') {
        p.duel = null; p.state = 'feint'; p.st = 0.22; p.feint = d; p.feintDir = D.dir; p.feintBonus = D.bonus; p.feintSkill = D.skill; p.feintDuel = D; p.carry = null; p.stats.drb++;
        const sp = Math.hypot(p.vx, p.vz); p.vx = p.vx * 0.5 + D.dir.x * (1.6 + sp * 0.3); p.vz = p.vz * 0.5 + D.dir.z * (1.6 + sp * 0.3); p.fx = D.dir.x; p.fz = D.dir.z;
        return;
      }
      const ux = (d.x - p.x) / dist, uz = (d.z - p.z) / dist;
      p.tx = p.x + (ux * 0.7 + D.dir.x * 0.3) * 4; p.tz = p.z + (uz * 0.7 + D.dir.z * 0.3) * 4; p.run = 1.3; p.task = 'human';
      return;
    }
  }
  if (st) {
    H.moveTo = null; H.press = null; H.chase = null;
    const k = own ? 4 : 6;
    p.tx = p.x + st.x * k; p.tz = p.z + st.z * k;
    p.run = st.dash ? 2 : st.mag > 0.6 ? 1.5 : st.mag > 0.3 ? 1 : 0.5;
    p.task = 'human'; return;
  }
  if (H.moveTo) {
    const mv = H.moveTo;
    // ボールを持った・失った（ドリブルの道の途中でとられた、走っている途中で受けた）ら、その場で止まって次の指示を待つ。
    // 自分あてのパスが、行き先を決めたあとに出たら、受けに行く（下の recv）
    if (mv.own !== own || (M.pass && !M.pass.done && M.pass.to === p && M.pass.t > mv.t)) H.moveTo = null;
    else if (Math.hypot(mv.x - p.x, mv.z - p.z) < (own ? 0.9 : 0.7)) H.moveTo = null;
    else {
      const T = followPath(p, mv);
      p.tx = T.x; p.tz = T.z; p.run = mv.dash ? 2 : 1.5; p.task = 'human'; H.last = M.t; return;
    }
  }
  if (own) { p.tx = p.x; p.tz = p.z; p.run = 0.5; p.task = 'human'; return; }
  if (H.chase) { const ip = intercept(M, p, 0.05); p.tx = ip.x; p.tz = ip.z; p.run = 2; p.task = 'chase'; return; }
  if (H.press) { const o = H.press.on; p.tx = o.x + o.vx * 0.25; p.tz = o.z + o.vz * 0.25; p.run = 2; p.task = 'press'; return; }
  // 自分あてのパス・ダイレクトの予約：受けに行く
  if ((M.pass && !M.pass.done && M.pass.to === p) || H.queue) { const ip = intercept(M, p, 0.05, 1.75 + jumpH(p)); p.tx = ip.x; p.tz = ip.z; p.run = 2; p.task = 'recv'; return; }   // 頭の届く高さより上は待たない（クロスが頭の上を越えて、胸・足でしか受けられなかった）
  if (!H.assist || M.t - H.last < 1.2) { p.tx = p.x; p.tz = p.z; p.run = 0.5; p.task = 'human'; return; }   // 指を離してしばらくは、その場にいる（勝手に動き出さない）
  // 自動の位置どり：AI の目標のまま（ゆっくり）。こぼれ球だけは走る
  if (p.task === 'human') { p.tx = p.x; p.tz = p.z; }
  if (p.task !== 'recv' && p.task !== 'chase') p.run = Math.min(p.run, 1);
}
// 人の GK の毎コマ：スティック（ずらした分は gkOff に覚えて、離すと 2.5 秒でもとへ）→ 持っている → 寄せる（1対1）→ 飛び出す（gkRush）→ 受ける → 自動の立ち位置（gkAuto）
// 手に持っているあいだは、ペナルティエリアの中だけ動ける
function gkHumanTick(M, p, H, own, st) {
  const b = M.ball, T = M.teams[p.team], a = p.gkAuto || { x: p.x, z: p.z, run: 1 };
  if (H.gkRush && (M.t > H.gkRush.until || b.owner)) H.gkRush = null;
  if (H.press && (M.t > H.press.until || b.owner !== H.press.on)) H.press = null;
  if (st) {
    H.gkRush = null; H.press = null;
    let x = p.x + st.x * (own ? 3 : 4), z = p.z + st.z * (own ? 3 : 4);
    if (own && b.held) { const q = tf(T, { x, z }); q.x = Math.max(-(BOX_HW - 0.5), Math.min(BOX_HW - 0.5, q.x)); q.z = Math.max(HZ - BOX_D + 0.5, Math.min(HZ - 0.3, q.z)); x = T.k * q.x; z = T.k * q.z; }
    p.tx = x; p.tz = z; p.run = st.dash ? 2 : st.mag > 0.6 ? 1.5 : 1; p.task = 'human';
    if (!own) { const ox = p.x - a.x, oz = p.z - a.z, ol = Math.hypot(ox, oz) || 1, m = Math.min(1, 6 / ol); H.gkOff = { x: ox * m, z: oz * m }; }
    return;
  }
  if (H.gkOff) { const k = Math.exp(-DT / 2.5); H.gkOff.x *= k; H.gkOff.z *= k; if (Math.hypot(H.gkOff.x, H.gkOff.z) < 0.05) H.gkOff = null; }
  if (own) { p.tx = p.x; p.tz = p.z; p.run = 0.5; p.task = 'human'; return; }
  if (H.press) { const o = H.press.on; p.tx = o.x + o.vx * 0.25; p.tz = o.z + o.vz * 0.25; p.run = 2; p.task = 'press'; return; }
  if (H.gkRush) {                                  // 落ちる所へ。ボールが近くで低くなったら、ボールへ
    if (Math.hypot(b.x - p.x, b.z - p.z) < 4 && b.y < 2.6) { const ip = intercept(M, p, 0.05); p.tx = ip.x; p.tz = ip.z; } else { p.tx = H.gkRush.x; p.tz = H.gkRush.z; }
    p.run = 2; p.task = 'rush'; return;
  }
  if ((M.pass && !M.pass.done && M.pass.to === p) || H.queue) { const ip = intercept(M, p, 0.05, 1.75 + jumpH(p)); p.tx = ip.x; p.tz = ip.z; p.run = 2; p.task = 'recv'; return; }   // 頭の届く高さより上は待たない（クロスが頭の上を越えて、胸・足でしか受けられなかった）
  const o = H.gkOff; p.tx = a.x + (o ? o.x : 0); p.tz = a.z + (o ? o.z : 0); p.run = a.run ?? 1.2; p.task = 'gk';
}
// スライディング：滑りながらボールにさわれば奪う（後ろからは反則になりやすい）
function slideStart(M, p, dir) {
  const dl = Math.hypot(dir?.x || 0, dir?.z || 0); if (!dl || M.ball.owner === p) return 'no';
  const ss = has(p, 'slide'), ux = dir.x / dl, uz = dir.z / dl, v = Math.max(6.5, Math.hypot(p.vx, p.vz) + 2) + (ss ? 0.8 : 0);   // スキル「スライディング」：遠くまで滑る
  p.state = 'slide'; p.st = ss ? 0.65 : 0.55; p.vx = ux * v; p.vz = uz * v; p.fx = ux; p.fz = uz; p.slideHit = false; p.stats.tklAtt++;
  M.hin.press = null; M.hin.moveTo = null; M.hin.chase = null;
  ev(M, 'slide', { id: p.id });
  return 'ok';
}
function slideTick(M, p) {
  if (p.slideHit) return;
  const b = M.ball, c = b.owner;
  const ss = has(p, 'slide');
  if (Math.hypot(b.x - p.x - p.fx * 0.5, b.z - p.z - p.fz * 0.5) > (ss ? 1.4 : 1.1) || b.y > 0.6 || b.held) return;
  p.slideHit = true;
  const poke = (sp) => { const a = Math.atan2(p.fx, p.fz) + (M.r() - 0.5) * 0.9; b.owner = null; b.vx = Math.sin(a) * sp; b.vz = Math.cos(a) * sp; b.vy = 0.3; b.spin = 0; b.top = 0; b.last = p; b.lastTeam = p.team; b.kind = 'touch'; b.path = predict(b, 4); b.pathT = M.t; M.pass = null; M.poss = -1; gkPlan(M); p.stats.touches++; };
  if (!c) { if (M.pass && !M.pass.done) passDone(M, p); poke(4 + M.r() * 3); ev(M, 'tackle', { id: p.id, slide: true }); return; }
  if (c.team === p.team) return;
  const bx = p.x - c.x, bz = p.z - c.z, bd = Math.hypot(bx, bz) || 1, behind = (bx * c.fx + bz * c.fz) / bd < -0.35;
  const atk = ab(c, 'drb') * 0.6 + ab(c, 'phy') * 0.4, def = ab(p, 'tkl') * 0.8 + ab(p, 'def') * 0.2;
  const pw = Math.max(0.3, Math.min(0.85, 0.6 + 0.012 * (def - atk) * TUNE.abil)), pf = (ss ? 0.06 : 0.1) + (behind ? (ss ? 0.25 : 0.45) : 0) + (ab(p, 'tkl') < 55 ? 0.05 : 0);   // スキル：ファウルになりにくい
  const x = M.r();
  if (x < pf) return foul(M, p, c, behind);
  if (x < pf + pw) {
    p.stats.tkl++; M.teams[p.team].stats.tkl++; c.stats.lost++; lossMark(M, c);
    if (c.state === 'kick') { c.state = 'run'; c.kick = null; }
    c.state = 'stun'; c.st = 0.5; poke(4 + M.r() * 3);
    ev(M, 'tackle', { id: p.id, on: c.id, slide: true });
    if (ss) skillEv(M, p, 'slide');
  }
}

export function summary(M) {
  const res = M.teams.map((T) => T.score);
  const players = [];
  for (const T of M.teams) for (const p of [...T.on, ...T.gone, ...T.bench]) {
    if (p.onAt == null) continue;
    const end = p.offAt ?? 90 + (M.at[1] || 0), min = Math.max(0, Math.round(end - p.onAt));
    const my = res[T.i], op = res[1 - T.i];
    const winGoal = my > op ? M.goals.filter((g) => g.team === T.i)[op] : null;
    const c = counts(p, { my, op }, min, winGoal && winGoal.by === p.id);
    const { rating, breakdown } = rate(c, min);
    players.push({ id: p.id, team: T.i, name: p.name, num: p.num, pos: p.pos, ovr: p.ovr, min, rating, breakdown, stats: p.stats, sta: +p.sta.toFixed(2) });
  }
  return {
    score: res, goals: M.goals, at: M.at, players, events: M.events,
    teams: M.teams.map((T) => ({ club: T.club, ...T.stats, poss: Math.round((100 * T.stats.possT) / Math.max(1, M.teams[0].stats.possT + M.teams[1].stats.possT)) })),
  };
}
