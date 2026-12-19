// 試合の操作：指の動き（gesture.js）を、エンジンへの指示（humanInput・humanAct）に変える。操作の型は設定の control（'standard'｜'easy'）
//
// スタンダード（両手）
// - スティック（左下の決まった場所。gesture.js。円の外はぜんぶ右の指のジェスチャー）：移動。カメラは −z を見ているので、上に倒すと −z（画面の奥）
// - なぞる：線の終わりがゴールの枠ならシュート、味方の近くならその味方へパス、ほかはスペースへパス。ふくらみ＝カーブ、速く描く＝浮き球（ゴールならループ）
//   なぞっている間はスロー 0.5倍（最長 1.5秒）。ボールが届く前に描くと、届いた瞬間に蹴る（ダイレクト）
// - タップ：味方＝すぐパス（持っているとき）、自分・だれもいない所＝パスをちょうだい（味方が持っているとき。右の指だけでできるように）、相手＝寄せる
// - 弾く：持っているとき 後ろ＝切り返し・横＝またぎ・前＝持ち出し。守りで相手へ＝スライディング
// - ダブルタップ：持ち出して加速
//
// かんたん（片手。仕様書「かんたん（片手）」。スティックなし＝画面のどこでもジェスチャー）
// - タップ：行きたい所へ走る（ボールを持っていればドリブル）。着いたら止まる。操作していないときは勝手に動かない（§2）
//   味方をタップ＝すぐパス（持っているとき）、自分をタップ＝パスをちょうだい（持っているときは その場で止まる）、ボールを持つ味方をタップ＝パスをちょうだい、相手をタップ＝寄せる
// - 長押し：そこへダッシュ。長押しのまま指を動かすと、なぞった道をダッシュで
// - なぞる（ボールを持っている）：ゴールの枠＝シュート、味方の近く＝パス、あいている所＝その線のとおりにドリブル（30m まで。LEGEND GOALS 型）。
//   ただし、先に着ける味方がいればスルーパス、速くなぞったら浮き球のパス
// - なぞる（持っていない）：その道を走る（裏へ抜ける・戻る）。自分へのパスが飛んでいるあいだは、スタンダードと同じダイレクト
// - 弾く・ダブルタップ：スタンダードと同じ（ダブルタップの持ち出しは、タップした向きへ）
//
// GK（仕様書「GK」の操作の表。かんたんの設定でも、GK はスタンダードと同じ）
// - 立ち位置は自動（エンジンの gkAuto）。スティックでずらせる（離すと少しずつもとへ）
// - 枠へのシュート：0.3倍（最長 0.8 秒）。跳ぶ向きへ弾く・なぞる＝横っ飛び（長いほど遠く、画面の上で離すほど高く。練習のセービングと同じ）。弾かなければ、体の正面だけ止める
// - 相手のクロス：落ちる所に白い輪。そこ（ペナルティエリアのあたり）をタップ＝飛び出す。キャッチかパンチかは自動
// - 1対1：ボールを持つ相手へ弾く・なぞる・タップ＝飛び出して寄せる（箱の中なら手で押さえる）
// - ボールを手に持ったら：味方へなぞる＝近ければ投げる、速くなぞる・遠いと蹴る（パント）。5 秒なにもしなければ自動
// - 相手の PK：助走から蹴るまで 0.3倍。そのあいだに弾いて「読み」（蹴った瞬間に跳ぶ）
//
// どちらの型でも
// - 決断スロー（duel.js）：相手ゴールから 30m 以内で DF 1人と向き合うと 0.25倍。足元に2本の矢印と、矢印の先に「縦へ突破」「中へカットイン」などの文字。
//   文字か矢印をタップ（それ以外の所は、タップした芝の点への向きで近いほうの矢印）、または行きたい方へ弾くと実時間で勝負。なぞればパス・シュート。
//   抜いたら「決断の後の一手」で 0.35倍（1秒）。スローの強さは設定（標準・控えめ・なし）
// - セットプレー（自分がキッカー。CK・FK・PK・スローイン）：ボールの所へ着くと時計が止まり、なぞる・タップで蹴る（engine.js の humanRestart）。
//   スティックはなし（画面のどこからでもなぞれる）、なぞってもスローにしない。なぞる速さ＝強さ（power）、ふくらみ＝カーブ。
//   PK は助走から蹴るまで 0.3倍（仕様書）、蹴ったあとも 0.5 秒（実時間）だけ 0.3倍
import { createGestures } from './gesture.js';
import { createDirector, slowK } from './duel.js';
import { settings } from '../settings.js';
import { toGround, toScreen, lineToGround, toPlaneZ } from './ground.js';
import { humanInput, humanAct, HUMAN_SET, penWait, crossLanding } from '../match/engine.js';
import { HZ, GOAL_HW, GOAL_H, BOX_D, BOX_HW } from '../match/const.js';

export const SLOW = { draw: 0.5, drawMax: 1.5, pk: 0.3, pkAfter: 0.5, gk: 0.3, gkMax: 0.8 };
// かんたん操作：ドリブルの道は 30m まで（LEGEND GOALS と同じ）、走る道は 40m まで。スルーパスにするのは、先に着ける味方がいるとき（LEGEND GOALS と同じ考え）
export const EASY = { dribMax: 30, runMax: 40, thruMin: 5, thruLate: 1.5, mateV: 7.5 };

// view：matchScene の戻り値。el：指を受ける要素。overlay：makeOverlay。
// on：{ mode＝'standard'|'easy'（なければ設定の control）, act(kind, result, cmd), slow(on, kind＝'draw'|'decide'|'follow'|'pk'), duel(info｜null)＝決断スローの表示（毎コマ）,
//       duelHit(x, y)＝画面の点が決断スローの文字の上なら 'line'|'in', duelResult({ ok, side }), stick(s),
//       setpiece(info｜null)＝自分のセットプレーの案内（{ type:'corner'|'fk'|'penalty'|'throw', direct, cross }。変わったときだけ）,
//       stickCenter()＝スティックの中心（画面の部品の位置。gesture.js へ） }
export function createControls(el, view, overlay, on = {}) {
  const isGK = view.M.me?.role?.g === 'GK';
  const easy = !isGK && (on.mode ?? settings.get('control')) === 'easy';   // GK の操作はスタンダードと同じ（仕様書）
  const M = view.M, cam = view.camera, g = createGestures(el, { stick: !easy, fixed: true, center: on.stickCenter });
  let stick = null, draw = null, chosen = null, chosenT = 0;
  const st = { slowTime: 0, acts: 0, decides: 0, picks: 0, mode: easy ? 'easy' : 'standard' };
  const level = () => settings.get('slow') || 'normal';
  // スローの見た目と音（暗がり・色落ち・こもる観客の声）：設定でスローを「なし」にしたときは出さない（決断の矢印と文字は出す）
  const slowFx = (v, kind) => { if (!v || level() !== 'off') on.slow?.(v, kind); };
  const director = createDirector(M, (type, d) => {
    if (type === 'decide') { st.decides++; chosen = null; slowFx(true, 'decide'); }
    else if (type === 'decideEnd') { slowFx(false, 'decide'); if (d.why !== 'pick') { overlay.duel(0, 0, null); on.duel?.(null); } }
    else if (type === 'pick') { st.picks++; chosen = { side: d.side, lanes: director.spot?.lanes, hint: d.hint, central: d.central }; chosenT = 0; on.duel?.(null); on.duelNext?.({ stage: 'go', hint: d.hint }); }
    else if (type === 'result') { const c = chosen; chosen = null; overlay.duel(0, 0, null); on.duel?.(null); on.duelResult?.({ ...d, central: c?.central }); on.duelNext?.(d.ok ? { stage: 'beat', hint: c?.hint || 'shot' } : null); }
    else if (type === 'follow') { slowFx(true, 'follow'); on.duelNext?.({ stage: 'follow', hint: d.hint }); }
    else if (type === 'followEnd') { slowFx(false, 'follow'); on.duelNext?.(null); }
  });
  const me = () => M.me;
  const own = () => M.ball.owner === M.me && !M.ball.held;
  // 自分のセットプレー：キッカーに選ばれて止まっているあいだ（spWait）、なぞる・タップを受けつける（spReady）
  const spWait = () => M.phase === 'dead' && !!M.restart && M.restart.taker === M.me && HUMAN_SET.has(M.restart.type);
  const spReady = () => spWait() && !!M.restart.ready;
  let spInfo = null, spStick = true, pk = null;
  const posOf = (p) => { const o = view.objOf(p); return o ? o.position : p; };
  // ---- GK ----
  let gkSeen = null, gkSlowT = 0, gkSlowOn = false, gkPkT = null;
  const gkShot = () => isGK && M.phase === 'play' && !!me()?.gkPlan?.human && me().state !== 'dive';   // 枠へ飛んでくる（跳ぶのを待っている）
  const gkPk = () => isGK && penWait(M, me());
  // 弾いた・なぞった線 → 横っ飛び（画面の短辺ぶんで 8m。練習のセービングは 5.6m だが、試合はカメラが遠い。離した所が画面の上ほど高く）。横の向きは、ピッチの +x が画面のどちらか
  function gkDive(x0, y0, x1, y1) {
    const r = el.getBoundingClientRect(), short = Math.max(1, Math.min(r.width, r.height)), q = posOf(me());
    const a = toScreen(cam, el, q.x - 1, 0, q.z), b = toScreen(cam, el, q.x + 1, 0, q.z), ux = b.x - a.x, uy = b.y - a.y, ul = Math.hypot(ux, uy) || 1;
    const along = ((x1 - x0) * ux + (y1 - y0) * uy) / ul;
    const hn = Math.max(0.08, Math.min(0.92, 1 - (y1 - r.top) / Math.max(1, r.height)));
    return act({ type: 'gkDive', dx: (along / short) * 8, y: Math.max(0.22, Math.min(2.38, 0.18 + hn * 2.35)) });
  }
  // 相手のクロスが落ちる所／ボールを持つ相手（1対1）
  const gkLand = () => (isGK && M.phase === 'play' && me()?.on ? crossLanding(M, me()) : null);
  const foeBall = () => { const c = M.ball.owner; return c && c.team !== me()?.team ? c : null; };
  function gkTap(e) {
    const foe = pick(e.x, e.y, 1), c = foeBall();
    if (foe && foe === c) { act({ type: 'press', on: foe }); overlay.foe(posOf(foe)); setTimeout(() => overlay.foe(null), 600); return true; }
    if (c) return false;
    const gp = toGround(cam, el, e.x, e.y); if (!gp) return false;
    const T = M.teams[me().team], qz = T.k * gp.z, qx = T.k * gp.x;   // 自分のゴールから見た位置
    if (qz > HZ - BOX_D - 3 && Math.abs(qx) < BOX_HW + 2 && M.ball.owner?.team !== me().team) return act({ type: 'gkRush', x: gp.x, z: gp.z }) === 'ok';
    return false;
  }
  // 画面の点のいちばん近くの選手（頭の少し下を基準。half 以内）
  function pick(sx, sy, team, half = 44) {
    let best = null, bd = half;
    for (const p of M.teams[team].on) {
      const q = posOf(p), s = toScreen(cam, el, q.x, 1.0, q.z); if (s.behind) continue;
      const d = Math.hypot(s.x - sx, s.y - sy); if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  const act = (c) => { const r = humanAct(M, c); st.acts++; on.act?.(c.type, r, c); return r; };
  const worldDir = (dx, dy) => { const l = Math.hypot(dx, dy) || 1; return { x: dx / l, z: dy / l }; };   // 画面の右＝+x、下＝+z
  // 画面で弾いた向き（dir）が、ピッチの向き（ux, uz）と近いか（GK のカメラは向きが変わるので、画面の上で比べる）
  const toScreenDirOk = (dir, ux, uz) => { const q = posOf(me()), a = toScreen(cam, el, q.x, 0, q.z), b = toScreen(cam, el, q.x + ux * 3, 0, q.z + uz * 3), sx = b.x - a.x, sy = b.y - a.y, sl = Math.hypot(sx, sy) || 1; return (dir.x * sx + dir.z * sy) / sl > 0.6; };

  g.on('stick', (s) => { stick = s.mag > 0.12 ? { x: s.x / (Math.hypot(s.x, s.y) || 1), z: -s.y / (Math.hypot(s.x, s.y) || 1), mag: s.mag, dash: s.dash } : null; on.stick?.(s); });
  g.on('stickEnd', () => { stick = null; on.stick?.(null); });

  // 決断スロー：文字（「縦へ突破」など）か矢印の先をタップ＝その側。ほかの所は、タップした芝の点への向きで近いほうの矢印
  let duelTips = null;
  function duelTap(e) {
    let side = on.duelHit?.(e.x, e.y) || null;
    if (!side && duelTips) { let bd = 64; for (const k of ['line', 'in']) { const t = duelTips[k]; if (!t || t.behind) continue; const d = Math.hypot(t.x - e.x, t.y - e.y); if (d < bd) { bd = d; side = k; } } }
    let r = side ? director.pickSide(side) : null;
    if (!r) { const gp = toGround(cam, el, e.x, e.y), q = posOf(me()); if (gp) r = director.pick({ x: gp.x - q.x, z: gp.z - q.z }); }
    if (r) act(r.cmd);
  }
  // かんたん：タップ・長押しした芝の点へ走る（ボールを持っていればドリブル）
  function moveTo(e, dash) {
    const gp = toGround(cam, el, e.x, e.y); if (!gp) return 'no';
    return act({ type: 'move', x: gp.x, z: gp.z, dash: !!dash });
  }
  g.on('tap', (e) => {
    if (spReady()) {                                // セットプレー：味方をタップ＝その味方へ（PK はなし）
      const mate = pick(e.x, e.y, 0);
      if (mate && mate !== me() && M.restart.type !== 'penalty') act({ type: 'pass', to: mate });
      return;
    }
    if (!me()?.on || M.phase !== 'play') return;
    if (isGK && !own() && M.ball.owner !== me() && gkTap(e)) return;
    if (own() && director.phase === 'decide') { duelTap(e); return; }
    const mate = pick(e.x, e.y, 0), foe = pick(e.x, e.y, 1), c = M.ball.owner, mateHas = !!c && c.team === me().team && c !== me();
    if (mate === me()) {                            // 自分をタップ：パスをちょうだい（かんたん：走っていたら止まって呼ぶ。持っているときは その場で止まる）
      if (easy && (own() || M.hin?.moveTo)) act({ type: 'stop' });
      if (!own()) act({ type: 'call' });
      else if (!easy) act({ type: 'call' });
      return;
    }
    if (own() && mate) { act({ type: 'pass', to: mate }); return; }
    if (foe && !own()) { act({ type: 'press', on: foe }); overlay.foe(posOf(foe)); setTimeout(() => overlay.foe(null), 600); return; }
    if (easy) {
      if (mate && mate === c) { act({ type: 'call' }); return; }   // ボールを持つ味方をタップ＝パスをちょうだい
      moveTo(e, false); return;
    }
    // だれもいない所をタップ：味方が持っていれば「パスをちょうだい」（右の指だけで呼べる）
    if (!own() && !mate && !foe && mateHas) act({ type: 'call' });
  });
  g.on('doubletap', (e) => {
    if (!own() || spWait()) return;
    director.cancel('burst');
    const p = me(); let d = stick ? { x: stick.x, z: stick.z } : { x: p.fx, z: p.fz };
    if (easy) { const gp = toGround(cam, el, e.x, e.y), q = posOf(p); if (gp && Math.hypot(gp.x - q.x, gp.z - q.z) > 1) d = { x: gp.x - q.x, z: gp.z - q.z }; }   // タップした向きへ
    act({ type: 'burst', dir: d });
  });
  // かんたん：長押し＝そこへダッシュ
  g.on('longpress', (e) => {
    if (!easy || spWait() || !me()?.on || M.phase !== 'play') return;
    if (own() && director.phase === 'decide') return;
    if (pick(e.x, e.y, 0) === me()) return;
    moveTo(e, true);
  });
  g.on('flick', (e) => {
    if (isGK && (gkShot() || gkPk())) { gkDive(e.x0, e.y0, e.x1, e.y1); return; }
    if (!me()?.on || M.phase !== 'play' || spWait()) return;
    if (isGK && M.ball.owner === me()) return;               // GK が持っている：弾くのは使わない（なぞって投げる・蹴る）
    if (isGK && foeBall()) {                                  // 1対1：相手へ弾く＝飛び出して寄せる
      const c = foeBall(), q = posOf(me()), cq = posOf(c), dir = worldDir(e.dx, e.dy), dx = cq.x - q.x, dz = cq.z - q.z, d = Math.hypot(dx, dz) || 1;
      if (toScreenDirOk(dir, dx / d, dz / d)) act({ type: 'press', on: c });
      return;
    }
    const dir = worldDir(e.dx, e.dy), p = me();
    if (own() && director.phase === 'decide') {       // 決断スロー：縦へ・中へ（後ろへ弾いたら、ふつうの切り返し）
      const r = director.pick(dir);
      if (r) { act(r.cmd); return; }
      director.cancel('back');
    }
    if (own()) {
      const f = Math.hypot(p.vx, p.vz) > 1 ? { x: p.vx, z: p.vz } : { x: p.fx, z: p.fz }, fl = Math.hypot(f.x, f.z) || 1, dot = (dir.x * f.x + dir.z * f.z) / fl;
      act({ type: dot < -0.4 ? 'cut' : dot > 0.5 ? 'burst' : 'stepover', dir });
      return;
    }
    const c = M.ball.owner;
    if (c && c.team === 1) {
      const dx = c.x - p.x, dz = c.z - p.z, d = Math.hypot(dx, dz);
      if (d < 5 && (dx * dir.x + dz * dir.z) / (d || 1) > 0.6) act({ type: 'slide', dir });
    }
  });

  // ---- なぞる ----
  const groundOf = (pts) => {
    const g0 = lineToGround(cam, el, pts);
    const p = me(), q = posOf(p);
    // 線の始まりを自分（ボール）の位置へずらす：どこから描いても、自分から出る線に見える
    if (!g0.length) return g0;
    const fromBall = M.ball.owner === p || spWait();
    const ox = fromBall ? M.ball.x - g0[0].x : q.x - g0[0].x, oz = fromBall ? M.ball.z - g0[0].z : q.z - g0[0].z;
    return g0.map((s) => ({ x: s.x + ox, z: Math.max(-HZ - 1, s.z + oz) }));
  };
  // 線の意味を決める：{ kind:'shot'|'pass', … }
  function classify(e, final) {
    const end = e.pts[e.pts.length - 1], p = me();
    const gp = toPlaneZ(cam, el, end.x, end.y, -HZ);
    const nearGoal = Math.hypot(M.ball.x, M.ball.z + HZ) < 42;
    if (gp && nearGoal && Math.abs(gp.x) < GOAL_HW + 1.6 && gp.y > -0.6 && gp.y < GOAL_H + 1.4) {
      return { kind: 'shot', tx: Math.max(-(GOAL_HW + 1.2), Math.min(GOAL_HW + 1.2, gp.x)), ty: Math.max(0.12, Math.min(GOAL_H + 0.9, gp.y)) };
    }
    const gl = groundOf(e.pts); if (gl.length < 2) return null;
    const P = gl[gl.length - 1];
    let mate = null, md = 3.2;
    for (const m of M.teams[0].on) { if (m === p || m.role.g === 'GK' && !final) continue; const q = posOf(m), d = Math.hypot(q.x - P.x, q.z - P.z); if (d < md) { md = d; mate = m; } }
    return { kind: 'pass', to: mate, P, gl };
  }
  // かんたん：なぞった線の意味。ボールを持っている＝シュート・パス（味方）・スルーパス・ドリブル、持っていない＝走る（自分へのパスが飛んでいるあいだはダイレクト）
  const incoming = () => !!M.pass && !M.pass.done && M.pass.to === me() && M.ball.owner !== me();
  const pathOf = (gl, max) => {                    // 地面の線 → 走る道：0.6m ごとに間引き、max m で切り、2回ならす（LEGEND GOALS と同じ）
    const out = [gl[0]]; let acc = 0;
    for (let i = 1; i < gl.length; i++) {
      const a = out[out.length - 1], b2 = gl[i], d = Math.hypot(b2.x - a.x, b2.z - a.z); if (d < 0.6) continue;
      if (acc + d > max) { const k = (max - acc) / d; out.push({ x: a.x + (b2.x - a.x) * k, z: a.z + (b2.z - a.z) * k }); break; }
      acc += d; out.push({ x: b2.x, z: b2.z });
    }
    for (let it = 0; it < 2; it++) for (let i = 1; i < out.length - 1; i++) out[i] = { x: (out[i - 1].x + out[i].x * 2 + out[i + 1].x) / 4, z: (out[i - 1].z + out[i].z * 2 + out[i + 1].z) / 4 };
    return out;
  };
  const lenOf = (gl) => { let L = 0; for (let i = 1; i < gl.length; i++) L += Math.hypot(gl[i].x - gl[i - 1].x, gl[i].z - gl[i - 1].z); return L; };
  // スペースの点 P へ、先に着ける味方（スルーパスの受け手）。LEGEND GOALS と同じ：着くまでの時間ぶん味方が走って、1.5m 以内に届くか
  function thruMate(P) {
    const b = M.ball, dS = Math.hypot(P.x - b.x, P.z - b.z); if (dS < EASY.thruMin) return null;
    const T = 0.25 + dS / 12; let best = null, bl = EASY.thruLate;
    for (const m of M.teams[0].on) { if (m === me() || m.role.g === 'GK') continue; const late = Math.hypot(m.x - P.x, m.z - P.z) - EASY.mateV * T; if (late < bl) { bl = late; best = m; } }
    return best;
  }
  function classifyEasy(e, final) {
    if (!own() && incoming()) return classify(e, final);   // ダイレクト
    if (!own()) { const gl = groundOf(e.pts); return gl.length < 2 ? null : { kind: 'run', gl }; }
    const c = classify(e, final); if (!c || c.kind === 'shot' || c.to) return c;
    if (e.loft) return c;                          // 速くなぞった：浮き球のパス
    const th = thruMate(c.P); if (th) return { ...c, through: th };
    if (lenOf(c.gl) <= EASY.dribMax + 6) return { kind: 'dribble', gl: c.gl };
    return c;                                      // 遠い：スペースへのパス
  }
  const classifyAny = (e, final) => (easy && !spWait() ? classifyEasy(e, final) : classify(e, final));
  g.on('swipeStart', (e) => {
    if (gkShot() || gkPk()) { draw = { t0: performance.now() / 1000, sp: true, gk: true }; return; }   // GK：跳ぶ（なぞってもよい）
    if (spWait()) { if (spReady()) draw = { t0: performance.now() / 1000, sp: true }; return; }   // セットプレー：スローにしない
    if (!me()?.on || M.phase !== 'play') return;
    draw = { t0: performance.now() / 1000, long: !!e.long };
    director.cancel('draw');
    slowFx(true, 'draw');
  });
  g.on('swipeMove', (e) => {
    if (!draw || draw.gk) return;
    const c = classifyAny({ pts: e.pts }, false);
    const gl = c?.gl || groundOf(e.pts);
    const walk = c?.kind === 'run' || c?.kind === 'dribble';   // 走る・運ぶ道は白、蹴る線はライム
    overlay.line(walk ? pathOf(gl, c.kind === 'run' ? EASY.runMax : EASY.dribMax) : gl, walk ? 0xffffff : undefined);
    overlay.aim(c?.kind === 'shot' ? { x: c.tx, y: c.ty } : null);
    overlay.target(c?.kind === 'pass' && (c.to || c.through) ? posOf(c.to || c.through) : null);
    overlay.spot(c?.kind === 'pass' && !c.to ? c.P : null);
  });
  const endDraw = () => { const was = draw; draw = null; if (!was?.sp) slowFx(false, 'draw'); overlay.release(); };
  g.on('swipeCancel', () => { overlay.clear(); endDraw(); });
  const spinOf = (e) => (Math.abs(e.bulge) < 0.025 ? 0 : Math.max(-4.5, Math.min(4.5, -e.bulge * 16)));   // 線が右へふくらむ → ボールの道すじも右へふくらむ（左へ曲がって戻る＝spin が負）。前は向きが逆だった   // ふくらみ 0.1 で約 1.6（20m で曲がり約 0.7m）、0.25 で約 4（約 1.8m）。前は 0.7 までで、ほとんど曲がらなかった
  g.on('swipe', (e) => {
    if (draw?.gk || (isGK && !draw && (gkShot() || gkPk()))) {   // GK：なぞった線でも跳ぶ（始まりと終わり）
      const a = e.pts[0], z = e.pts[e.pts.length - 1]; draw = null;
      if (gkShot() || gkPk()) gkDive(a.x, a.y, z.x, z.y);
      return;
    }
    if (isGK && foeBall() && M.ball.owner !== me()) {        // 1対1：相手へなぞる＝飛び出して寄せる
      const c = foeBall(), z = e.pts[e.pts.length - 1], s = toScreen(cam, el, posOf(c).x, 1, posOf(c).z), q = posOf(me()), cq = posOf(c);
      const a = e.pts[0], ok = Math.hypot(s.x - z.x, s.y - z.y) < 90 || toScreenDirOk(worldDir(z.x - a.x, z.y - a.y), (cq.x - q.x) / (Math.hypot(cq.x - q.x, cq.z - q.z) || 1), (cq.z - q.z) / (Math.hypot(cq.x - q.x, cq.z - q.z) || 1));
      overlay.clear(); endDraw();
      if (ok) act({ type: 'press', on: c });
      return;
    }
    if (draw?.sp || (!draw && spWait())) {         // セットプレー
      if (!spReady()) { overlay.clear(); endDraw(); return; }
      const c = classify(e, true), type = M.restart.type;
      const spin = spinOf(e);
      const power = Math.max(0, Math.min(1, (e.speed - 0.6) / 2.4));   // なぞる速さ（短辺/秒）0.6 → 0、3.0 → 1
      let r = 'no';
      if (c?.kind === 'shot') r = act({ type: 'shot', tx: c.tx, ty: c.ty, power, spin });
      else if (c?.kind === 'pass') r = act({ type: 'pass', to: c.to, P: c.to ? null : c.P, power, spin, space: !c.to, loft: e.loft });
      if (r === 'ok' && type === 'penalty') { pk = { kicked: null }; slowFx(true, 'pk'); }
      if (r === 'ok') overlay.clear();
      endDraw();
      return;
    }
    if (!draw) { if (!me()?.on || M.phase !== 'play') return; }
    const c = classifyAny(e, true), spin = spinOf(e);
    if (c?.kind === 'shot') act({ type: 'shot', tx: c.tx, ty: c.ty, power: 0.9, spin, chip: e.loft });
    else if (c?.kind === 'pass') act({ type: 'pass', to: c.to, P: c.to ? null : c.P, loft: e.loft, spin, space: !c.to });
    else if (c?.kind === 'dribble' || c?.kind === 'run') {   // かんたん：その道を走る（長押しから描いた道はダッシュ）
      const path = pathOf(c.gl, c.kind === 'run' ? EASY.runMax : EASY.dribMax);
      if (path.length > 1) act({ type: 'move', path, x: path[path.length - 1].x, z: path[path.length - 1].z, dash: !!(e.long || draw?.long) });
      overlay.clear();
    }
    endDraw();
  });

  return {
    stats: st,
    // 毎フレーム（実時間 dt）：スティックをエンジンへ。スローの倍率を返す
    frame(dt) {
      // セットプレー：スティックを消して、画面のどこからでもなぞれるように。案内は変わったときだけ知らせる
      const w = spWait();
      if (w === spStick) { spStick = !w; g.setStick(!w && !easy); if (w) { stick = null; on.stick?.(null); } }
      const R = M.restart, info = spReady() ? { type: R.type, direct: !!R.direct, cross: !!R.cross } : null;
      if (JSON.stringify(info) !== JSON.stringify(spInfo)) { spInfo = info; on.setpiece?.(info); }
      humanInput(M, { stick });
      const p = me();
      // 足元のガイド：スティックの向き（かんたんは行き先の向き）。かんたんの行き先は、残りの道と輪
      const mv = M.hin?.moveTo;
      if (p?.on && !w) {
        const q = posOf(p); let dir = stick;
        if (!dir && mv) { const dx = mv.x - q.x, dz = mv.z - q.z, d = Math.hypot(dx, dz); if (d > 0.8) dir = { x: dx / d, z: dz / d }; }
        overlay.guide(q.x, q.z, dir, true);
      } else overlay.guide(0, 0, null, false);
      if (p?.on && !w && mv) { const q = posOf(p); overlay.route(mv.path ? [{ x: q.x, z: q.z }, ...mv.path.slice(mv.i + 1)] : null, mv); } else overlay.route(null, null);
      overlay.tick(dt);
      let k = director.frame(dt, { drawing: !!draw && !draw.sp, level: level() });
      if (draw && !draw.sp) { const el2 = performance.now() / 1000 - draw.t0; if (el2 < SLOW.drawMax) k = Math.min(k, slowK(SLOW.draw, level())); }
      if (isGK) {                                  // GK：枠へのシュートは 0.3倍（最長 0.8 秒・跳んだら終わり）。相手の PK は助走から蹴るまで 0.3倍
        const P = p?.gkPlan;
        if (gkShot() && P.pathT !== gkSeen) { gkSeen = P.pathT; gkSlowT = (P.shot || P.onFrame) ? SLOW.gkMax : 0; }
        const want = (gkShot() && gkSlowT > 0) || (gkPk() && M.phase === 'play');
        if (gkPk() && M.phase === 'play') gkPkT = SLOW.pkAfter;
        else if (gkPkT != null && (gkPkT -= dt) <= 0) gkPkT = null;
        if (want || gkPkT != null) { k = Math.min(k, slowK(SLOW.gk, level())); if (gkShot()) gkSlowT -= dt; }
        const on2 = want || gkPkT != null;
        if (on2 !== gkSlowOn) { gkSlowOn = on2; slowFx(on2, gkPk() || gkPkT != null ? 'pk' : 'gk'); if (!on2) on.slow?.(false, 'pk'); }
        on.gk?.({ shot: gkShot() && gkSlowT > 0, pk: gkPk(), hold: M.ball.owner === p && M.ball.held });
        overlay.land(gkLand());
      }
      if (pk) {                                    // PK：助走から蹴るまで 0.3倍、蹴ったあとも少し
        const now = performance.now() / 1000, run = p?.state === 'kick' && p.kick?.pen;
        if (!run && pk.kicked == null) pk.kicked = now;
        if (run || now - pk.kicked < SLOW.pkAfter) k = Math.min(k, slowK(SLOW.pk, level()));
        else { pk = null; slowFx(false, 'pk'); }
      }
      if (k < 1) st.slowTime += dt;
      // 決断スローの矢印と、画面の文字の位置（矢印の先）
      const sp = director.spot;
      if (chosen && ((chosenT += dt) > 1.6 || !p?.on)) { chosen = null; overlay.duel(0, 0, null); on.duelNext?.(null); }   // 選んだ矢印は、勝負がつくまで（長くて 1.6 秒）
      if (p?.on && (sp || chosen?.lanes)) {
        const q = posOf(p); overlay.duel(q.x, q.z, chosen?.lanes || sp.lanes, chosen?.side);
        if (director.phase === 'decide' && sp) {
          const tip = (L) => toScreen(cam, el, q.x + L.x * 5.4, 0, q.z + L.z * 5.4);
          duelTips = { line: tip(sp.lanes.line), in: tip(sp.lanes.in) };
          on.duel?.({ ...duelTips, me: toScreen(cam, el, q.x, 0, q.z), remain: director.remain, dur: director.dur, k, text: sp.text });
        } else duelTips = null;
      }
      return k;
    },
    get stick() { return stick; },
    get mode() { return easy ? 'easy' : 'standard'; },
    // チュートリアルで場面を作りなおしたとき：なぞりかけの線・決断スロー・GK のスロー・PK のスローを消す
    reset() {
      director.reset(); chosen = null; duelTips = null; overlay.duel(0, 0, null); on.duel?.(null); on.duelNext?.(null);
      if (draw) { overlay.clear(); endDraw(); }
      if (pk) { pk = null; slowFx(false, 'pk'); }
      gkSeen = null; gkSlowT = 0; gkPkT = null; if (gkSlowOn) { gkSlowOn = false; slowFx(false, 'gk'); on.slow?.(false, 'pk'); }
    },
    get director() { return director; },
    destroy() { g.destroy(); },
  };
}
