// 1対1 の決断スロー（仕様書「スローと音の演出」）：画面なし（node でも動く）。controls.js と tests/duel_sim.mjs で使う
// - 条件：自分がボールを持ち、相手ゴールから約 30m 以内で、相手 DF 1人と向き合ったとき（前 1.8〜9m、ななめ前も。ほかの相手は近くにいない）
// - 選択肢：縦へ（外を抜いてクロスを狙う）・中へ（切り込んでシュートを狙う）。足元から伸びる矢印で芝の上に描く
// - 成否：ドリブル・スピード・加速 対 守備意識・ボール奪取（beatP）＋ 操作のタイミング（DF との距離）＋ DF が空けている側
import { HZ } from '../match/const.js';

export const DUEL = {
  range: 30,        // 相手ゴールからの距離（m）
  ahead: [1.8, 9.0],// DF が前にいる距離（m）。選んでいるあいだ DF はタックルしない（M.duelHold）ので、近くても 1.8m まで。2026-12-19 に [2.5, 7.5] から
  side: [3.0, 0.3], // DF が横にずれていてよい幅：side[0]＋side[1]×前の距離（m）。ななめ前の DF とも向き合う。2026-12-19 に 2.4＋0.25×前 から
  alone: 4.0, cover: 2.5,   // ほかの相手（GK と、もう抜いた後ろの相手を除く）が自分から 4m、DF から 2.5m より近くにいたら 1対1 ではない
  slow: 0.25, max: 2.0,        // 決断スロー：0.25 倍、最長 2.0 秒（実時間）。落ち着きで 0.8〜1.2 倍
  follow: 0.35, followMax: 1.0, followPerAttack: 2,   // 決断の後の一手：0.35 倍、最長 1.0 秒、1回の攻撃で 2回まで
  cooldown: 4,      // 攻撃が終わってから次の決断スローまで（秒、実時間）
};
// 設定「スローの強さ」：標準＝仕様書どおり、控えめ＝等速に近く、なし＝等速（選ぶ時間と矢印はそのまま）
export const SLOW_LEVEL = { normal: 1, soft: 0.5, off: 0 };
export const slowK = (k, level = 'normal') => 1 - (1 - k) * (SLOW_LEVEL[level] ?? 1);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const unit = (x, z) => { const l = Math.hypot(x, z) || 1; return { x: x / l, z: z / l }; };

// 落ち着き（cmp）で決断スローの長さが 0.8〜1.2 倍
export const calmK = (p) => clamp(0.8 + 0.4 * (((p?.a?.cmp ?? 60) - 40) / 55), 0.8, 1.2);

// いま 1対1 の場面か。戻り値 { def, d, fwd, out, lanes: { line, in }, open } か null
export function duelSpot(M) {
  const p = M.me, b = M.ball;
  if (!p?.on || M.phase !== 'play' || b.owner !== p || b.held || p.state !== 'run') return null;
  const T = M.teams[p.team], O = M.teams[1 - p.team];
  const fz = -T.k;                       // 攻める向き（z）。チーム0 は −z
  const gz = fz * HZ;
  if (Math.hypot(p.x, p.z - gz) > DUEL.range) return null;
  let def = null, best = 1e9;
  for (const o of O.on) {
    if (o.role.g === 'GK' || o.state === 'down' || o.state === 'stun') continue;
    const ahead = (o.z - p.z) * fz, lat = o.x - p.x, d = Math.hypot(lat, o.z - p.z);
    if (ahead < DUEL.ahead[0] || ahead > DUEL.ahead[1] || Math.abs(lat) > DUEL.side[0] + ahead * DUEL.side[1]) continue;
    if (d < best) { best = d; def = o; }
  }
  if (!def) return null;
  for (const o of O.on) {                // 2人目が近い（カバーがいる）＝1対1 ではない。後ろから追ってくる相手は数えない
    if (o === def || o.role.g === 'GK' || o.state === 'down' || (o.z - p.z) * fz < -1) continue;
    if (Math.hypot(o.x - p.x, o.z - p.z) < DUEL.alone || Math.hypot(o.x - def.x, o.z - def.z) < DUEL.cover) return null;
  }
  // 外（縦）の向き：タッチライン側。まんなか（|x|<3）では利き足で決める（右利きは +x を縦、−x へ切り込む）
  const out = Math.abs(p.x) >= 3 ? Math.sign(p.x) : p.foot === 'L' ? -1 : 1;
  const nearLine = clamp((34 - Math.abs(p.x)) / 6, 0, 1);   // タッチラインのすぐそばでは、縦はほぼまっすぐ
  const lanes = {
    line: unit(out * (0.18 + 0.27 * nearLine), fz),
    in: unit(-out * 0.8, fz * 0.62),
  };
  // DF が外へ寄っていれば中が空いている（＋）、中へ寄っていれば縦が空いている（−）
  const open = clamp(((def.x - p.x) * out) / 1.2, -1, 1);
  return { def, d: best, fwd: fz, out, lanes, open, ...duelText(p.x, out) };
}
// 矢印の文字と、抜いたあとにすること（ゆうてぃー「中央突破してるのにクロスに行くのも違う」）：
// サイド（|x| 10m 以上）＝縦へ突破して抜いてクロス／中へカットインしてシュート。まんなか＝右か左へ抜いてシュート（画面の右＝+x）
export const CENTRAL = 10;
export function duelText(x, out) {
  if (Math.abs(x) >= CENTRAL) return { central: false, text: { line: ['縦へ突破', '抜いてクロス'], in: ['中へカットイン', '切り込んでシュート'] }, after: { line: 'cross', in: 'shot' } };
  const R = out > 0;
  return { central: true, text: { line: [R ? '右へ抜く' : '左へ抜く', '抜いてシュート'], in: [R ? '左へ切り返す' : '右へ切り返す', '抜いてシュート'] }, after: { line: 'shot', in: 'shot' } };
}
// 抜いたあとの一手：ゴールに近い真ん中（ペナルティエリアの幅）ならシュート、サイドの深い所ならクロス
// prefer：選んだ矢印のめあて（縦へ突破＝クロス）。真ん中に来ていればシュート
export function afterHint(p, T, prefer) {
  const gz = -T.k * HZ, depth = Math.abs(p.z - gz);
  if (prefer === 'cross') return Math.abs(p.x) > 9 ? 'cross' : 'shot';
  return Math.abs(p.x) > 15 && depth < 24 ? 'cross' : 'shot';
}

// 選んだ向きの上乗せ（勝つ見込みに足す）：タイミング（DF との距離）と、空いている側
export function duelBonus(spot, side, d = spot.d) {
  const timing = d < 1.6 ? -0.06 : d < 3.2 ? 0.07 : d < 4.5 ? 0.03 : d < 6 ? -0.02 : -0.08;
  const shade = 0.07 * spot.open * (side === 'in' ? 1 : -1);
  return { timing, shade, total: timing + shade };
}

// 弾いた向き → どちらの矢印か（後ろへ弾いたら null＝ふつうの切り返し）
export function pickLane(spot, dir) {
  const fwd = dir.z * spot.fwd;
  if (fwd < -0.3) return null;
  const a = dir.x * spot.lanes.line.x + dir.z * spot.lanes.line.z, c = dir.x * spot.lanes.in.x + dir.z * spot.lanes.in.z;
  return a >= c ? 'line' : 'in';
}

// ---- スローの進行（決断スロー → 実時間の勝負 → 決断の後の一手）。実時間 dt で進める。画面なし ----
// emit(type, data)：'decide'（spot, dur）・'decideEnd'（why）・'pick'（side, bonus）・'result'（ok, side）・'follow'（dur）・'followEnd'
// frame(dt, { drawing, level }) の戻り値：試合の時間の倍率（1＝実時間）
export function createDirector(M, emit = () => {}) {
  let phase = 'idle', t = 0, dur = 0, spot = null, now = 0, lastEnd = -1e9, attack = null, pending = null, evi = M.events.length;
  const me = () => M.me;
  const end = (why) => {
    if (phase === 'decide') emit('decideEnd', { why });
    if (phase === 'follow') emit('followEnd', { why });
    phase = 'idle'; t = 0; spot = null;
  };
  const goalDist = () => { const p = me(), T = M.teams[p.team]; return Math.hypot(p.x, p.z + T.k * HZ); };
  function onEvent(e) {
    const p = me(); if (!p) return;
    if (e.type === 'beat' && e.id === p.id) {
      const prefer = pending?.hint;
      if (pending && e.duel) { emit('result', { ok: true, side: e.duel, free: !!e.free }); pending = null; }
      // 抜いた直後のクロス・切り込み・シュート：短くスロー（1回の攻撃で 2回まで）
      if (attack && attack.follows < DUEL.followPerAttack && goalDist() < 36) {
        attack.follows++; attack.slowed = true; end('follow');
        phase = 'follow'; t = 0; dur = DUEL.followMax; emit('follow', { dur, hint: afterHint(p, M.teams[p.team], prefer) });
      }
    } else if (e.type === 'tackle' && e.on === p.id && pending) { emit('result', { ok: false, side: pending.side }); pending = null; }
    // 一手のスローは、蹴った瞬間に終える（シュート・クロスが飛ぶあいだと、ゴールに入るところは実時間。ゆうてぃー「ゴールに入ってからの反応が遅い」）
    if (e.type === 'kick' && e.id === p.id && phase === 'follow') end('kick');
  }
  return {
    get phase() { return phase; },
    get spot() { return spot; },
    get remain() { return Math.max(0, dur - t); },
    get dur() { return dur; },
    // 弾いた向き dir（ピッチの上）で選ぶ。戻り値 { side, bonus, cmd }（humanAct に渡す）か null（決断スロー中でない・後ろへ弾いた）
    pick(dir) {
      if (phase !== 'decide' || !spot) return null;
      return this.pickSide(pickLane(spot, dir));
    },
    // 側を決めて選ぶ（'line'｜'in'）。画面の文字「縦へ突破」「中へカットイン」をタップしたとき
    pickSide(side) {
      if (phase !== 'decide' || !spot || (side !== 'line' && side !== 'in')) return null;
      const s = duelSpot(M) || spot, bonus = duelBonus(s, side, Math.hypot(s.def.x - me().x, s.def.z - me().z));
      const lane = s.lanes[side];
      pending = { side, at: now, hint: s.after[side] };
      emit('pick', { side, bonus, hint: s.after[side], central: s.central });
      end('pick');
      return { side, bonus, cmd: { type: 'duel', side, dir: lane, def: s.def, bonus: bonus.total } };
    },
    cancel(why = 'cancel') { if (phase !== 'idle') end(why); },
    // はじめから（チュートリアルの場面を作りなおしたとき）：攻撃・クールダウンを忘れる
    reset() { end('reset'); attack = null; pending = null; lastEnd = -1e9; evi = M.events.length; },
    frame(dt, o = {}) {
      now += dt;
      for (; evi < M.events.length; evi++) onEvent(M.events[evi]);
      const p = me();
      if (!p) return 1;
      // 攻撃の始まりと終わり（自分のチームがボールを持っているあいだ）
      const ours = M.poss === p.team && M.phase !== 'end';
      if (ours && !attack) attack = { decided: false, follows: 0, slowed: false };
      if (!ours && attack) { if (attack.slowed) lastEnd = now; attack = null; end('lost'); }
      if (pending && now - pending.at > 2.5) pending = null;
      if (phase === 'idle') {
        if (attack && !attack.decided && !o.drawing && now - lastEnd >= DUEL.cooldown && p.on) {
          const s = duelSpot(M);
          if (s) { spot = s; phase = 'decide'; t = 0; dur = DUEL.max * calmK(p); attack.decided = true; attack.slowed = true; M.duelHold = M.t + 0.12; emit('decide', { spot, dur }); }
        }
      } else if (phase === 'decide') {
        t += dt;
        M.duelHold = M.t + 0.12;                 // 選んでいるあいだは、DF はタックルに来ない（エンジンの tackles。一瞬スローになって、そのまま取られないように）
        const s = duelSpot(M);
        if (s && s.def === spot.def) spot = { ...s, central: spot.central, text: spot.text, after: spot.after };   // 文字は出したときのまま（途中で変わらない）
        if (M.ball.owner !== p || M.phase !== 'play') end('lost');
        else if (t >= dur) end('timeout');
      } else if (phase === 'follow') {
        t += dt;
        if (t >= dur || M.phase !== 'play') end('timeout');
      }
      const k = phase === 'decide' ? DUEL.slow : phase === 'follow' ? DUEL.follow : 1;
      return slowK(k, o.level);
    },
  };
}
