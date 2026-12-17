// 指の動きを「タップ・ダブルタップ・弾く・なぞる・長押し」とスティックに分ける。試合と練習で共通（仕様書「試合の操作」の初期値）
// three.js も試合エンジンも使わない。座標はすべて画面の px（clientX / clientY）。
//
// 使い方：
//   const g = createGestures(el, { stick: true });
//   g.on('tap', (e) => …)            e = { x, y, t }
//   g.on('doubletap', (e) => …)      2回目のタップのときに tap のあとで出る。e = { x, y, t }
//   g.on('flick', (e) => …)          e = { x0, y0, x1, y1, dx, dy, dist, dur }（0.2秒未満で 12〜80px 動かして離した）
//   g.on('swipeStart', (e) => …)     なぞり始め（80px 以上動いたか、12px 以上動いて 0.2 秒たった）。e = { x0, y0, pts }。スローはここから
//   g.on('swipeMove', (e) => …)      e = { pts }
//   g.on('swipe', (e) => …)          離したとき。e = { pts, x0, y0, x1, y1, len, dur, speed, loft, bulge }
//                                    speed＝線の長さ÷時間（画面の短辺を 1 とする）、loft＝speed が 2.3 以上（速く描いた＝浮き球）
//                                    bulge＝線が始点と終点を結ぶ直線からいちばん離れた量（短辺を 1 とする）。正は進む向きの右へふくらむ
//   g.on('swipeCancel', () => …)     なぞっている途中で指が消えた（電話など）
//   g.on('down', (e) => …)           ジェスチャーの指が触れた（スティック以外）。e = { x, y, t }
//   g.on('longpress', (e) => …)      動かさずに 0.4 秒。e = { x, y }。離すと 'longpressEnd'。長押しのまま指を動かすと、なぞるに変わる
//                                    （longpressEnd の e.toSwipe が true、そのあとの swipeStart・swipe の e.long が true。かんたん操作：ダッシュで道を走る）
//   g.on('stick', (s) => …)          スティックが動いた。s = { x, y, mag, dash, cx, cy, px, py }（x は右が＋、y は上が＋。mag は 0〜1。cx・cy は中心＝決まった場所）
//   g.on('stickEnd', () => …)
//   g.stick      いまのスティック { active, x, y, mag, dash, cx, cy, px, py }
//   g.setStick(true|false)   スティックの範囲を使うか（かんたん操作はスティックなし＝画面のどこでもジェスチャー。セットプレー・練習のメニューによっても切り替える）
// スティックの出方は2つ：
//   固定（opt.fixed か opt.center。試合。2026-12-17、ゆうてぃー「固定の方が良かった」）：左下の決まった場所。中心は opt.center()（画面の部品の位置。なければ el の左から 72px・下の安全域から 96px）。
//     中心から fixZone の円の中に触れるとスティック。ほかはぜんぶジェスチャー（右の指）
//   置いた所に出る（練習のミニゲーム。Gemini の作業中なので、練習もそろえるのはその PR のあと）：画面の左 40%・下 45% のどこでも
//   g.destroy()
export const G = {
  tapT: 0.2, tapD: 12,          // タップ：0.2秒未満・12px未満（少し長くても、動かさずに 0.4 秒までならタップにする）
  dblT: 0.3, dblD: 40,          // ダブルタップ：0.3秒以内に 40px 以内で2回
  flickT: 0.2, flickD: 80,      // 弾く：0.2秒未満で 12〜80px
  longT: 0.4,                   // 長押し
  loft: 2.3,                    // 浮き球：なぞる速さが毎秒 2.3 以上（短辺を 1 とする。LEGEND GOALS と同じ）
  stickR: 56, dash: 0.7,        // スティック：半径 56px、70% 以上でダッシュ
  fixX: 72, fixY: 96,           // スティックの中心：左から 72px、下（安全域の上）から 96px（style.css の .play .stick と同じ）
  fixZone: 100,                 // 中心からこの半径の中に触れるとスティック
  zoneX: 0.4, zoneY: 0.45,      // 置いた所に出るときの範囲：画面の左 40%・下 45%
};
// 下の安全域（iPhone のホームバー）の高さ：env() を CSS で測る
let sbPx = null;
function safeBottom() {
  if (sbPx != null) return sbPx;
  try { const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;height:env(safe-area-inset-bottom,0px)'; document.body.append(d); sbPx = d.getBoundingClientRect().height || 0; d.remove(); } catch (e) { sbPx = 0; }
  return sbPx;
}

export function createGestures(el, opt = {}) {
  const fns = {}, ptrs = new Map();
  let useStick = opt.stick !== false, lastTap = null, stickId = null;
  const now = opt.now || (() => performance.now() / 1000);
  const stick = { active: false, x: 0, y: 0, mag: 0, dash: false, cx: 0, cy: 0, px: 0, py: 0 };
  const emit = (t, e) => { for (const f of fns[t] || []) f(e); };
  const short = () => { const r = el.getBoundingClientRect(); return Math.max(1, Math.min(r.width, r.height)); };
  const center = () => { const c = opt.center?.(); if (c) return c; const r = el.getBoundingClientRect(); return { x: r.left + G.fixX, y: r.top + r.height - safeBottom() - G.fixY }; };
  const fixed = !!(opt.fixed || opt.center);
  const inZone = (x, y) => {
    if (fixed) { const c = center(); return Math.hypot(x - c.x, y - c.y) <= G.fixZone; }
    const r = el.getBoundingClientRect(); return x - r.left < r.width * G.zoneX && y - r.top > r.height * (1 - G.zoneY);
  };
  const aim = (x, y) => {                          // 中心からの向きと強さ
    let dx = x - stick.cx, dy = y - stick.cy; const d = Math.hypot(dx, dy);
    if (d > G.stickR) { dx *= G.stickR / d; dy *= G.stickR / d; }
    stick.x = dx / G.stickR; stick.y = -dy / G.stickR; stick.mag = Math.min(1, d / G.stickR); stick.dash = stick.mag >= G.dash; stick.px = x; stick.py = y;
  };

  function down(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    ev.preventDefault();
    try { el.setPointerCapture(ev.pointerId); } catch (e) { /* 古い端末 */ }
    const t = now(), x = ev.clientX, y = ev.clientY;
    if (useStick && stickId === null && inZone(x, y)) {
      stickId = ev.pointerId;
      const c = fixed ? center() : { x, y };
      Object.assign(stick, { active: true, x: 0, y: 0, mag: 0, dash: false, cx: c.x, cy: c.y, px: x, py: y });
      aim(x, y);
      emit('stick', { ...stick });
      return;
    }
    const p = { id: ev.pointerId, x0: x, y0: y, t0: t, pts: [{ x, y, t }], swipe: false, long: false, max: 0, timer: 0 };
    p.timer = setTimeout(() => { if (!p.swipe && p.max < G.tapD && ptrs.has(p.id)) { p.long = true; emit('longpress', { x: p.x0, y: p.y0 }); } }, G.longT * 1000);
    ptrs.set(ev.pointerId, p);
    emit('down', { x, y, t });
  }
  function move(ev) {
    const x = ev.clientX, y = ev.clientY, t = now();
    if (ev.pointerId === stickId) { aim(x, y); emit('stick', { ...stick }); return; }
    const p = ptrs.get(ev.pointerId); if (!p) return;
    const last = p.pts[p.pts.length - 1];
    if (Math.hypot(x - last.x, y - last.y) < 2) return;
    p.pts.push({ x, y, t });
    p.max = Math.max(p.max, Math.hypot(x - p.x0, y - p.y0));
    if (!p.swipe && !p.long && p.max >= G.tapD && (p.max >= G.flickD || t - p.t0 >= G.flickT)) { p.swipe = true; emit('swipeStart', { x0: p.x0, y0: p.y0, pts: p.pts }); }
    else if (!p.swipe && p.long && p.max >= G.tapD) { p.long = false; p.wasLong = true; emit('longpressEnd', { toSwipe: true }); p.swipe = true; emit('swipeStart', { x0: p.x0, y0: p.y0, pts: p.pts, long: true }); }
    if (p.swipe) emit('swipeMove', { pts: p.pts });
  }
  function up(ev, cancel = false) {
    if (ev.pointerId === stickId) { stickId = null; Object.assign(stick, { active: false, x: 0, y: 0, mag: 0, dash: false }); emit('stickEnd', {}); return; }
    const p = ptrs.get(ev.pointerId); if (!p) return;
    ptrs.delete(ev.pointerId); clearTimeout(p.timer);
    const t = now(), x = ev.clientX ?? p.pts[p.pts.length - 1].x, y = ev.clientY ?? p.pts[p.pts.length - 1].y;
    if (Math.hypot(x - p.pts[p.pts.length - 1].x, y - p.pts[p.pts.length - 1].y) >= 2) p.pts.push({ x, y, t });
    const dur = Math.max(1e-3, t - p.t0), dx = x - p.x0, dy = y - p.y0, dist = Math.hypot(dx, dy);
    if (cancel) { if (p.swipe) emit('swipeCancel', {}); if (p.long) emit('longpressEnd', { cancel: true }); return; }
    if (p.swipe) { emit('swipe', { ...summarize(p.pts, dur, short()), long: !!p.wasLong }); return; }
    if (p.long) { emit('longpressEnd', {}); return; }
    if (p.max < G.tapD) {
      emit('tap', { x: p.x0, y: p.y0, t });
      if (lastTap && t - lastTap.t <= G.dblT && Math.hypot(p.x0 - lastTap.x, p.y0 - lastTap.y) <= G.dblD) { emit('doubletap', { x: p.x0, y: p.y0, t }); lastTap = null; }
      else lastTap = { x: p.x0, y: p.y0, t };
      return;
    }
    if (dur < G.flickT && dist < G.flickD) { emit('flick', { x0: p.x0, y0: p.y0, x1: x, y1: y, dx, dy, dist, dur }); return; }
    emit('swipe', summarize(p.pts, dur, short()));   // 速く大きく動かした（0.2秒未満で 80px 以上）＝なぞる
  }
  const cancel = (ev) => up(ev, true);
  el.style.touchAction = 'none';
  el.addEventListener('pointerdown', down, { passive: false });
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', cancel);
  const block = (e) => e.preventDefault();
  el.addEventListener('contextmenu', block);
  return {
    stick,
    on(type, fn) { (fns[type] ||= []).push(fn); return () => { fns[type] = fns[type].filter((f) => f !== fn); }; },
    setStick(v) { useStick = !!v; if (!v && stickId !== null) { stickId = null; Object.assign(stick, { active: false, x: 0, y: 0, mag: 0, dash: false }); emit('stickEnd', {}); } },
    destroy() {
      for (const p of ptrs.values()) clearTimeout(p.timer);
      ptrs.clear();
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', cancel); el.removeEventListener('contextmenu', block);
    },
  };
}

// なぞった線のまとめ：長さ・速さ・浮き球か・ふくらみ（カーブ）
export function summarize(pts, dur, S) {
  const a = pts[0], b = pts[pts.length - 1];
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  const cx = b.x - a.x, cy = b.y - a.y, cl = Math.hypot(cx, cy) || 1;
  let bulge = 0;
  for (const p of pts) { const d = ((p.x - a.x) * cy - (p.y - a.y) * cx) / cl; if (Math.abs(d) > Math.abs(bulge)) bulge = d; }   // 画面は y が下向きなので、正＝進む向きの右
  const speed = len / S / dur;
  return { pts, x0: a.x, y0: a.y, x1: b.x, y1: b.y, len, dur, speed, loft: speed >= G.loft, bulge: -bulge / S };
}
