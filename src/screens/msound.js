// 試合の音（試合をする・試合を見るで共通）：蹴る音・ポスト・主審の笛と、観客の声（ざわめきの熱さと反応）
import { audio } from '../audio.js';
import { HZ } from '../match/const.js';

// 聞いている場所（試合をする＝自分の選手、試合を見る＝カメラが追うボール）から遠いほど小さく
const near = (M, ref) => { if (!ref) return 1; const b = M.ball; return Math.max(0.3, Math.min(1, 1 - Math.hypot(b.x - ref.x, b.z - ref.z) / 70)); };
const jitter = () => 0.94 + Math.random() * 0.12;

export function matchSound(type, e, M, ref = null) {
  if (type === 'kick') {   // ボールに足が当たった瞬間（v は蹴り出しの速さ m/s）
    const hard = (e.v || 0) > 17;
    audio.play(hard ? 'kick' : 'kick_soft', (hard ? 0.8 : 0.5) * near(M, ref), jitter());
  } else if (type === 'header') audio.play('kick_soft', 0.4 * near(M, ref), 1.15);
  else if (type === 'post') audio.play('post', 0.9);
  else if (type === 'foul' || type === 'offside') audio.play('whistle_short', 0.55);
  else if (type === 'restart' && e.kind === 'kickoff') audio.play('whistle_short', 0.5);
  else if (type === 'halftime' || type === 'fulltime') audio.play('whistle_long', 0.6);
}

// ---- 観客の声 ----
// ゲームの観客の音の作り（FIFA・NFL の観客の音と同じ考え）：同じ観客の録音で、ざわめきは強さ2段（bed・bed_hot）を熱さでなめらかに混ぜ、
// 反応（盛り上がり・惜しい・ため息・拍手・ゴール）を上に重ねる。反応のあいだはざわめきを少し下げ、ゴールの余韻は bed_hot へつなぐ。
// スタンドはホームの観客が多い：ホームの攻め・ゴールで盛り上がり、アウェイのゴールはため息と静けさ。中立（決勝）はどちらにも半分ずつ。
// ホームのゴールの余韻には、ゆうてぃーが J1 の観客席で撮った手拍子まじりの歓声（cheer_j）を重ねる（2026-12-17、聞き比べて B に決めた）。
const teamOf = (M, id) => { for (const T of M.teams) if (T.on.some((p) => p.id === id) || T.gone?.some?.((p) => p.id === id)) return T.i ?? M.teams.indexOf(T); return -1; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wall = () => performance.now() / 1000;   // 音は実時間（試合を見るの ×4 でも、歓声の長さは変わらない）

// 聞いている場所＝3D のカメラ（main.js が setEar で渡す）。アウェイ席の左右の向きに使う
let ear = null;
export function setEar(cam) { ear = cam; }
// 芝の上の点（x, y, z）が、カメラから見て左右どちらか：−1（左）〜1（右）。真後ろ・真正面はまんなか（ステレオでは前後はわからない）
function panOf(x, y, z) {
  if (!ear?.matrixWorldInverse) return 0;
  ear.updateMatrixWorld?.();   // 描く前（0.1 秒ごとの tick）でも、いまのカメラの向きで
  const e = ear.matrixWorldInverse.elements;
  const cx = e[0] * x + e[4] * y + e[8] * z + e[12], cz = e[2] * x + e[6] * y + e[10] * z + e[14];
  const d = Math.hypot(cx, cz);
  return d > 1 ? clamp(cx / d, -1, 1) : 0;
}

// アウェイ席（2026-12-17、audio-spec/BRIEF3.md §6）：片方のゴール裏に、アウェイのチームのサポーター数千人。試合のあいだずっと遠くで応援していて（away_bed）、
// アウェイのチームが攻めて相手のゴールに近づくほど少し大きく、アウェイのゴールではホームのため息と静けさのなかで遠くの一角だけが爆発する（away_roar）。
// 席は、アウェイのチームが攻めるゴールの裏（前後半で陣地は替わらない）。左右の向きはカメラから見たその場所。中立（決勝）は、チーム1 のサポーターとして半分の大きさ
const AWAY_END_Y = 9, AWAY_END_BACK = 16;   // ゴールラインの外 16m・高さ 9m（ゴール裏のスタンドの中ほど）

// level：ざわめきの大きさ（1.0 で録音どおり）
export function createCrowd(M, o = {}) {
  const homeIdx = M.teams.findIndex((T) => T.home);   // −1＝中立
  const fan = (ti) => (homeIdx < 0 ? 0.75 : ti === homeIdx ? 1 : 0.4);   // そのチームの出来事への、スタンドの乗り方
  const awayIdx = homeIdx < 0 ? 1 : 1 - homeIdx, AW = M.teams[awayIdx];   // アウェイ席が応援するチーム
  const endZ = -AW.k * (HZ + AWAY_END_BACK);
  let lastShot = null, surge = 0, surgeUntil = 0, hushUntil = 0, h = 0, goalAt = 0, lay = 0;
  let aSurge = 0, aSurgeUntil = 0, aDownUntil = 0, aBed = -1;   // アウェイ席：ゴールの後の盛り上がり・失点の後の静けさ
  audio.crowdBed(o.level ?? 1);
  audio.heat(0.15, 0.3);
  audio.away({ bed: 1, all: homeIdx < 0 ? 0.5 : 1, pan: 0, tau: 0.6 });

  // そのチームが相手のゴールにどれだけ迫っているか（0〜1）：40m から上がり、12m で最大。CK・ゴール前の FK・PK も
  function attack(ti) {
    const t = M.poss >= 0 ? M.poss : M.ball.lastTeam ?? -1;
    if (t !== ti || M.phase === 'half' || M.phase === 'end') return 0;
    const T = M.teams[t], d = HZ + T.k * M.ball.z;
    let c = clamp((40 - d) / 28, 0, 1);
    if (M.phase === 'dead' && M.restart) {
      const R = M.restart;
      if (R.type === 'corner' || (R.type === 'free' && d < 32)) c = Math.max(c, 0.75);
      if (R.type === 'penalty') c = 1;
      if (R.type === 'kickoff' || R.type === 'goalkick') c = Math.min(c, 0.1);
    }
    return c;
  }
  // アウェイ席の応援の大きさ：ふだん 1、アウェイのチームが迫ると最大 1.6（+4 dB）、ホームに攻められると少し小さく。ゴールの後は盛り上がり、失点の後は静か
  function awayTick(now) {
    let v = M.phase === 'half' || M.phase === 'end' ? 0.6 : 1 + 0.6 * attack(awayIdx) - 0.2 * attack(1 - awayIdx);
    if (now < aSurgeUntil) v = Math.max(v, aSurge);
    else if (aSurge > 0) { aSurge = Math.max(0, aSurge - 0.04); v = Math.max(v, aSurge); }
    if (now < aDownUntil) v = Math.min(v, 0.45);
    const pan = 0.75 * panOf(0, AWAY_END_Y, endZ);
    if (Math.abs(v - aBed) > 0.02 || ear) { const tau = v > aBed ? 0.5 : 1.2; aBed = v; audio.away({ bed: v, pan, tau }); }
  }

  // 場所の熱さ：ボールを持つチームが相手のゴールに近いほど熱い（40m から上がり、12m で最大）。アウェイの攻めはホームの観客がざわつく程度
  function field() {
    const t = M.poss >= 0 ? M.poss : M.ball.lastTeam ?? -1;
    if (M.phase === 'half' || M.phase === 'end') return 0.05;
    if (t < 0) return 0.15;
    const T = M.teams[t], d = HZ + T.k * M.ball.z, lat = Math.abs(M.ball.x);
    let c = clamp((40 - d) / 28, 0, 1) * (lat > 26 && d < 20 ? 0.85 : 1);
    if (M.phase === 'dead' && M.restart) {
      const R = M.restart;
      if (R.type === 'corner' || (R.type === 'free' && d < 32)) c = Math.max(c, 0.75);
      if (R.type === 'penalty') c = 1;
      if (R.type === 'kickoff' || R.type === 'goalkick') c = Math.min(c, 0.1);
    }
    return 0.15 + 0.85 * c * fan(t);
  }

  const api = {
    // 0.1 秒ごと（hud と同じ）
    tick() {
      const now = wall();
      // シュートが枠を外れてゴールキック：ため息
      if (lastShot && !lastShot.done && M.phase === 'dead' && M.restart?.type === 'goalkick') {
        lastShot.done = true;
        const f = fan(lastShot.team);
        if (f > 0.5) audio.react('groan', 0.55 + 0.4 * clamp(lastShot.xg / 0.25, 0, 1));
        if (lastShot.team === awayIdx && lastShot.xg > 0.08) audio.awayReact('ooh', 0.45 + 0.4 * clamp(lastShot.xg / 0.25, 0, 1));   // アウェイ席の「あぁ〜っ」
      }
      if (lastShot && M.t - lastShot.t > 6) lastShot = null;
      let target = field();
      if (now < surgeUntil) target = Math.max(target, surge);
      else if (surge > 0) { surge = Math.max(0, surge - 0.06); target = Math.max(target, surge); }   // ゴールの後：ゆっくり冷める
      if (now < hushUntil) target = Math.min(target, 0.05);
      h = target;
      audio.heat(h);
      // ホームのゴールの余韻：3 秒後から Jリーグの観客の声（手拍子まじりの歓声）を重ね、歓声が鳴っているあいだは少し控えめに、冷めるのに合わせて消す
      const lv = goalAt && now - goalAt >= 3 ? 0.8 * (now - goalAt < 9 ? 0.8 : 1) * (now < surgeUntil ? 1 : surge) : 0;
      if (goalAt && now - goalAt >= 3 && !lv) goalAt = 0;
      if (Math.abs(lv - lay) > 0.02) { lay = lv; audio.layer(lv); }
      awayTick(now);
    },
    // 盛り上がりを一時的に上げる（ゴール・1対1で抜いた）
    surge(v, sec) { surge = Math.max(surge, v); surgeUntil = Math.max(surgeUntil, wall() + sec); audio.heat(Math.max(h, v), 0.25); },
    event(type, e) {
      if (type === 'shot') {
        const ti = M.shot?.team ?? teamOf(M, e.id), f = fan(ti);
        lastShot = { team: ti, t: M.t, xg: e.xg || 0, done: false };
        audio.react('swell', clamp((0.45 + 0.5 * clamp((e.xg || 0) / 0.3, 0, 1)) * (f > 0.5 ? 1 : 0.6), 0.3, 1));
      } else if (type === 'save') {
        const gkTeam = teamOf(M, e.id), shooter = 1 - gkTeam; if (lastShot) lastShot.done = true;
        const xg = lastShot?.xg || 0;
        if (fan(shooter) > 0.5) audio.react('ooh', 0.75 + 0.25 * clamp(xg / 0.3, 0, 1));
        else if (gkTeam === homeIdx) audio.react('cheer', e.catch ? 0.55 : 0.7);   // ホームの GK が止めた：拍手
        if (shooter === awayIdx) audio.awayReact('ooh', 0.7 + 0.3 * clamp(xg / 0.3, 0, 1));   // アウェイ席：惜しい
        else if (gkTeam === awayIdx && xg > 0.08) audio.awayReact('cheer', e.catch ? 0.6 : 0.75);   // アウェイ席：自分たちの GK の好セーブ
      } else if (type === 'post') {
        const ti = lastShot?.team ?? M.ball.lastTeam ?? -1; if (lastShot) lastShot.done = true;
        audio.react('ooh', fan(ti) > 0.5 ? 1 : 0.65);
        if (ti === awayIdx) audio.awayReact('ooh', 1);
      } else if (type === 'block') {
        if (lastShot && !lastShot.done && M.t - lastShot.t < 1.2) {
          lastShot.done = true;
          if (fan(lastShot.team) > 0.5) audio.react('ooh', 0.5);
          if (lastShot.team === awayIdx) audio.awayReact('ooh', 0.5);
        }
      } else if (type === 'goal') {
        if (lastShot) lastShot.done = true;
        if (homeIdx >= 0 && e.team !== homeIdx) {   // アウェイのゴール：ホームの観客のため息、しばらく静か。そのなかで遠くのアウェイ席が爆発する
          audio.react('groan', 1);
          hushUntil = wall() + 7; surge = 0; surgeUntil = 0; goalAt = 0; audio.heat(0.05, 0.8); audio.hush(6);
        } else {
          audio.react('roar', homeIdx < 0 ? 0.9 : 1);
          api.surge(1, 14); goalAt = wall();   // 歓声（約 12 秒）の余韻は bed_hot へ。歓声が終わってから少しのあいだ熱いまま、ゆっくり冷める
        }
        if (e.team === awayIdx) { audio.awayReact('roar', 1); aSurge = 1.7; aSurgeUntil = wall() + 9; aDownUntil = 0; }   // 余韻のあとも 9 秒は大きく、ゆっくり戻る
        else { aDownUntil = wall() + 9; aSurge = 0; aSurgeUntil = 0; }   // 失点したアウェイ席は静まる
      } else if (type === 'beat' && !e.duel) {      // ドリブルで抜いた（相手の陣地で）。決断スローの勝負は play.js が鳴らす（0.3 秒で歓声が最大）
        const ti = teamOf(M, e.id), T = M.teams[ti];
        if (ti >= 0 && fan(ti) > 0.5 && T.k * M.ball.z < 0) { audio.react('swell', 0.55, { offset: 1.9 }); api.surge(0.8, 2.5); }
      } else if (type === 'halftime') {
        audio.react('cheer', 0.45);
      } else if (type === 'fulltime') {
        const a = M.teams[0].score, b = M.teams[1].score;
        if (homeIdx < 0 || a === b) audio.react('cheer', 0.7);
        else { const won = (homeIdx === 0) === (a > b); audio.react(won ? 'cheer' : 'groan', won ? 1 : 0.75); }
        const as = M.teams[awayIdx].score, os = M.teams[1 - awayIdx].score;
        if (as > os) audio.awayReact('cheer', 1); else if (as === os) audio.awayReact('cheer', 0.5);   // アウェイ席：勝った・引き分けの拍手
      }
    },
    // 自分たちの好プレー（決断スローで抜いた）：自分のチームがアウェイなら、アウェイ席も沸く（ホームの歓声は play.js が鳴らす）
    cheerFor(ti, level = 0.8) { if (ti === awayIdx) audio.awayReact('cheer', level); },
    get heat() { return h; },
  };
  return api;
}
