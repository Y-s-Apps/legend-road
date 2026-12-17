// 試合の操作（スタンダード）：指の動き（gesture.js）を、エンジンへの指示（humanInput・humanAct）に変える
// - スティック（左下）：移動。カメラは −z を見ているので、上に倒すと −z（画面の奥）
// - なぞる：線の終わりがゴールの枠ならシュート、味方の近くならその味方へパス、ほかはスペースへパス。ふくらみ＝カーブ、速く描く＝浮き球（ゴールならループ）
//   なぞっている間はスロー 0.5倍（最長 1.5秒）。ボールが届く前に描くと、届いた瞬間に蹴る（ダイレクト）
// - タップ：味方＝すぐパス（持っているとき）、自分・だれもいない所＝パスをちょうだい（味方が持っているとき。右の指だけでできるように）、相手＝寄せる
// - スティックは左下の決まった場所（gesture.js。円の外はぜんぶ右の指のジェスチャー）
// - 弾く：持っているとき 後ろ＝切り返し・横＝またぎ・前＝持ち出し。守りで相手へ＝スライディング
// - ダブルタップ：持ち出して加速
// - 決断スロー（duel.js）：相手ゴールから 30m 以内で DF 1人と向き合うと 0.25倍。足元に「縦へ」「中へ」の矢印。行きたい方へ弾くと実時間で勝負、
//   行きたい方の矢印（文字）をタップでも選べる。なぞればパス・シュート。抜いたら「決断の後の一手」で 0.35倍（1秒）。スローの強さは設定（標準・控えめ・なし）
// - セットプレー（自分がキッカー。CK・FK・PK・スローイン）：ボールの所へ着くと時計が止まり、なぞる・タップで蹴る（engine.js の humanRestart）。
//   スティックはなし（画面のどこからでもなぞれる）、なぞってもスローにしない。なぞる速さ＝強さ（power）、ふくらみ＝カーブ。
//   PK は助走から蹴るまで 0.3倍（仕様書）、蹴ったあとも 0.5 秒（実時間）だけ 0.3倍
import { createGestures } from './gesture.js';
import { createDirector, slowK } from './duel.js';
import { settings } from '../settings.js';
import { toGround, toScreen, lineToGround, toPlaneZ } from './ground.js';
import { humanInput, humanAct, HUMAN_SET } from '../match/engine.js';
import { HZ, GOAL_HW, GOAL_H } from '../match/const.js';

export const SLOW = { draw: 0.5, drawMax: 1.5, pk: 0.3, pkAfter: 0.5 };

// view：matchScene の戻り値。el：指を受ける要素。overlay：makeOverlay。
// on：{ act(kind, result), slow(on, kind＝'draw'|'decide'|'follow'|'pk'), duel(info｜null)＝決断スローの表示（毎コマ）, duelResult({ ok, side }), stick(s),
//       setpiece(info｜null)＝自分のセットプレーの案内（{ type:'corner'|'fk'|'penalty'|'throw', direct, cross }。変わったときだけ）,
//       stickCenter()＝スティックの中心（画面の部品の位置。gesture.js へ） }
export function createControls(el, view, overlay, on = {}) {
  const M = view.M, cam = view.camera, g = createGestures(el, { stick: true, fixed: true, center: on.stickCenter });
  let stick = null, draw = null, chosen = null, chosenT = 0;
  const st = { slowTime: 0, acts: 0, decides: 0, picks: 0 };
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

  g.on('stick', (s) => { stick = s.mag > 0.12 ? { x: s.x / (Math.hypot(s.x, s.y) || 1), z: -s.y / (Math.hypot(s.x, s.y) || 1), mag: s.mag, dash: s.dash } : null; on.stick?.(s); });
  g.on('stickEnd', () => { stick = null; on.stick?.(null); });

  g.on('tap', (e) => {
    if (spReady()) {                                // セットプレー：味方をタップ＝その味方へ（PK はなし）
      const mate = pick(e.x, e.y, 0);
      if (mate && mate !== me() && M.restart.type !== 'penalty') act({ type: 'pass', to: mate });
      return;
    }
    if (!me()?.on || M.phase !== 'play') return;
    // 決断スロー：行きたい方（矢印・文字のあたり）をタップでも選べる。タップした芝の点への向きで、近いほうの矢印
    if (own() && director.phase === 'decide') {
      const gp = toGround(cam, el, e.x, e.y), q = posOf(me());
      if (gp) { const r = director.pick({ x: gp.x - q.x, z: gp.z - q.z }); if (r) { act(r.cmd); return; } }
      return;
    }
    const mate = pick(e.x, e.y, 0), foe = pick(e.x, e.y, 1);
    if (mate === me()) { act({ type: 'call' }); return; }
    if (own() && mate) { act({ type: 'pass', to: mate }); return; }
    if (foe && !own()) { act({ type: 'press', on: foe }); overlay.foe(posOf(foe)); setTimeout(() => overlay.foe(null), 600); return; }
    // だれもいない所をタップ：味方が持っていれば「パスをちょうだい」（右の指だけで呼べる）
    const c = M.ball.owner;
    if (!own() && !mate && !foe && c && c.team === me().team && c !== me()) act({ type: 'call' });
  });
  g.on('doubletap', () => {
    if (!own() || spWait()) return;
    director.cancel('burst');
    const p = me(), d = stick ? { x: stick.x, z: stick.z } : { x: p.fx, z: p.fz };
    act({ type: 'burst', dir: d });
  });
  g.on('flick', (e) => {
    if (!me()?.on || M.phase !== 'play' || spWait()) return;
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
  g.on('swipeStart', (e) => {
    if (spWait()) { if (spReady()) draw = { t0: performance.now() / 1000, sp: true }; return; }   // セットプレー：スローにしない
    if (!me()?.on || M.phase !== 'play') return;
    draw = { t0: performance.now() / 1000 };
    director.cancel('draw');
    slowFx(true, 'draw');
  });
  g.on('swipeMove', (e) => {
    if (!draw) return;
    const c = classify({ pts: e.pts }, false);
    const gl = c?.gl || groundOf(e.pts);
    overlay.line(gl);
    overlay.aim(c?.kind === 'shot' ? { x: c.tx, y: c.ty } : null);
    overlay.target(c?.kind === 'pass' && c.to ? posOf(c.to) : null);
    overlay.spot(c?.kind === 'pass' && !c.to ? c.P : null);
  });
  const endDraw = () => { const was = draw; draw = null; if (!was?.sp) slowFx(false, 'draw'); overlay.release(); };
  g.on('swipeCancel', () => { overlay.clear(); endDraw(); });
  g.on('swipe', (e) => {
    if (draw?.sp || (!draw && spWait())) {         // セットプレー
      if (!spReady()) { overlay.clear(); endDraw(); return; }
      const c = classify(e, true), type = M.restart.type;
      const spin = Math.abs(e.bulge) < 0.025 ? 0 : Math.max(-4.5, Math.min(4.5, -e.bulge * 16));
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
    const c = classify(e, true);
    const spin = Math.abs(e.bulge) < 0.025 ? 0 : Math.max(-4.5, Math.min(4.5, -e.bulge * 16));   // 線が右へふくらむ → ボールの道すじも右へふくらむ（左へ曲がって戻る＝spin が負）。前は向きが逆だった   // ふくらみ 0.1 で約 1.6（20m で曲がり約 0.7m）、0.25 で約 4（約 1.8m）。前は 0.7 までで、ほとんど曲がらなかった
    if (c?.kind === 'shot') act({ type: 'shot', tx: c.tx, ty: c.ty, power: 0.9, spin, chip: e.loft });
    else if (c?.kind === 'pass') act({ type: 'pass', to: c.to, P: c.to ? null : c.P, loft: e.loft, spin, space: !c.to });
    endDraw();
  });

  return {
    stats: st,
    // 毎フレーム（実時間 dt）：スティックをエンジンへ。スローの倍率を返す
    frame(dt) {
      // セットプレー：スティックを消して、画面のどこからでもなぞれるように。案内は変わったときだけ知らせる
      const w = spWait();
      if (w === spStick) { spStick = !w; g.setStick(!w); if (w) { stick = null; on.stick?.(null); } }
      const R = M.restart, info = spReady() ? { type: R.type, direct: !!R.direct, cross: !!R.cross } : null;
      if (JSON.stringify(info) !== JSON.stringify(spInfo)) { spInfo = info; on.setpiece?.(info); }
      humanInput(M, { stick });
      const p = me();
      if (p?.on && !w) { const q = posOf(p); overlay.guide(q.x, q.z, stick, true); } else overlay.guide(0, 0, null, false);
      overlay.tick(dt);
      let k = director.frame(dt, { drawing: !!draw && !draw.sp, level: level() });
      if (draw && !draw.sp) { const el2 = performance.now() / 1000 - draw.t0; if (el2 < SLOW.drawMax) k = Math.min(k, slowK(SLOW.draw, level())); }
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
          on.duel?.({ line: tip(sp.lanes.line), in: tip(sp.lanes.in), me: toScreen(cam, el, q.x, 0, q.z), remain: director.remain, dur: director.dur, k, text: sp.text });
        }
      }
      return k;
    },
    get stick() { return stick; },
    get director() { return director; },
    destroy() { g.destroy(); },
  };
}
