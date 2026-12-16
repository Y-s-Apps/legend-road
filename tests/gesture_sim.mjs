// 指の動きの判定（src/play/gesture.js）を、画面なしで確かめる：node tests/gesture_sim.mjs
// 393×852 の画面に見立てた要素へ、時刻つきの pointer の出来事を送り、出てくる判定を数える
import { createGestures, G } from '../src/play/gesture.js';

let T = 0;
const W = 393, H = 852;
function fakeEl() {
  const L = {};
  return {
    style: {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: W, height: H }),
    addEventListener: (t, f) => ((L[t] ||= []).push(f)), removeEventListener: (t, f) => { L[t] = (L[t] || []).filter((x) => x !== f); },
    fire: (t, e) => { for (const f of L[t] || []) f({ preventDefault() {}, pointerType: 'touch', button: 0, ...e }); },
  };
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let ok = 0, ng = 0;
const check = (name, cond, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'}  ${name}${info ? '  ' + info : ''}`); };

async function run(name, steps, expect, test) {
  const el = fakeEl(), got = [];
  const g = createGestures(el, { now: () => T });
  for (const k of ['tap', 'doubletap', 'flick', 'swipeStart', 'swipe', 'longpress', 'longpressEnd', 'stick', 'stickEnd', 'down']) g.on(k, (e) => got.push([k, e]));
  for (const s of steps) {
    if (s.wait) { await wait(s.wait); T += s.wait / 1000; continue; }
    T += s.dt || 0;
    el.fire(s.t, { pointerId: s.id ?? 1, clientX: s.x, clientY: s.y });
  }
  const kinds = got.map((x) => x[0]).filter((k) => !['down', 'stick'].includes(k));
  check(name, JSON.stringify(kinds) === JSON.stringify(expect), JSON.stringify(kinds));
  if (test) test(got);
  g.destroy();
}
// なぞる：始点から終点まで n 点、全体で dur 秒。bend は横へのふくらみ（px）
const draw = (x0, y0, x1, y1, dur, n = 12, bend = 0, id = 1) => {
  const s = [{ t: 'pointerdown', x: x0, y: y0, id }];
  for (let i = 1; i <= n; i++) { const u = i / n, b = Math.sin(Math.PI * u) * bend; const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); s.push({ t: 'pointermove', x: x0 + dx * u + (-dy / l) * b, y: y0 + dy * u + (dx / l) * b, dt: dur / n, id }); }
  s.push({ t: 'pointerup', x: x1, y: y1, dt: 0.001, id });
  return s;
};

await run('タップ', [{ t: 'pointerdown', x: 250, y: 300 }, { t: 'pointerup', x: 252, y: 301, dt: 0.08 }], ['tap']);
await run('ダブルタップ', [{ t: 'pointerdown', x: 250, y: 300 }, { t: 'pointerup', x: 250, y: 300, dt: 0.06 }, { t: 'pointerdown', x: 255, y: 305, dt: 0.15 }, { t: 'pointerup', x: 255, y: 305, dt: 0.06 }], ['tap', 'tap', 'doubletap']);
await run('ダブルタップにならない（間が 0.4 秒）', [{ t: 'pointerdown', x: 250, y: 300 }, { t: 'pointerup', x: 250, y: 300, dt: 0.06 }, { t: 'pointerdown', x: 250, y: 300, dt: 0.4 }, { t: 'pointerup', x: 250, y: 300, dt: 0.06 }], ['tap', 'tap']);
await run('弾く（0.1 秒で 50px 右）', draw(250, 300, 300, 300, 0.1, 4), ['flick'], (g) => { const e = g.find((x) => x[0] === 'flick')[1]; check('  弾く向き', e.dx > 40 && Math.abs(e.dy) < 5, `dx=${e.dx}`); });
await run('なぞる（0.5 秒で 250px 上）', draw(250, 600, 250, 350, 0.5), ['swipeStart', 'swipe'], (g) => {
  const e = g.find((x) => x[0] === 'swipe')[1];
  check('  ゆっくり＝浮き球でない', !e.loft, `speed=${e.speed.toFixed(2)}`);
  check('  まっすぐ＝ふくらみ 0', Math.abs(e.bulge) < 0.01, `bulge=${e.bulge.toFixed(3)}`);
});
await run('速くなぞる（0.12 秒で 300px 上）＝浮き球', draw(250, 650, 250, 350, 0.12, 6), ['swipeStart', 'swipe'], (g) => { const e = g.find((x) => x[0] === 'swipe')[1]; check('  浮き球', e.loft, `speed=${e.speed.toFixed(2)}`); });
await run('右へふくらむ線', draw(250, 650, 250, 300, 0.5, 16, 40), ['swipeStart', 'swipe'], (g) => { const e = g.find((x) => x[0] === 'swipe')[1]; check('  ふくらみは右（正）', e.bulge > 0.08, `bulge=${e.bulge.toFixed(3)}`); });
await run('左へふくらむ線', draw(250, 650, 250, 300, 0.5, 16, -40), ['swipeStart', 'swipe'], (g) => { const e = g.find((x) => x[0] === 'swipe')[1]; check('  ふくらみは左（負）', e.bulge < -0.08, `bulge=${e.bulge.toFixed(3)}`); });
await run('長押し', [{ t: 'pointerdown', x: 250, y: 300 }, { wait: 480 }, { t: 'pointerup', x: 251, y: 300, dt: 0.01 }], ['longpress', 'longpressEnd']);
await run('スティック（左下で押して右上へ）', [{ t: 'pointerdown', x: 80, y: 700 }, { t: 'pointermove', x: 120, y: 670, dt: 0.05 }, { t: 'pointermove', x: 140, y: 640, dt: 0.05 }, { t: 'pointerup', x: 140, y: 640, dt: 0.05 }], ['stickEnd'], (g) => {
  const s = g.filter((x) => x[0] === 'stick').pop()[1];
  check('  向きと強さ', s.x > 0.6 && s.y > 0.6 && s.mag === 1 && s.dash, `x=${s.x.toFixed(2)} y=${s.y.toFixed(2)} mag=${s.mag.toFixed(2)}`);
});
await run('スティックとなぞるを同時に（2本の指）', [{ t: 'pointerdown', x: 80, y: 700, id: 1 }, { t: 'pointermove', x: 100, y: 690, dt: 0.05, id: 1 }, ...draw(300, 600, 300, 350, 0.4, 10, 0, 2), { t: 'pointerup', x: 100, y: 690, dt: 0.05, id: 1 }], ['swipeStart', 'swipe', 'stickEnd']);
await run('スティックの範囲の外（右下）はジェスチャー', [{ t: 'pointerdown', x: 300, y: 760 }, { t: 'pointerup', x: 300, y: 760, dt: 0.08 }], ['tap']);
console.log(ng ? `NG ${ng}件（OK ${ok}）` : `ALL OK（${ok}）`);
process.exit(ng ? 1 : 0);
