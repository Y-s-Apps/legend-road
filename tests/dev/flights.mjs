// 開発用：蹴る種類ごとの軌道（最高点・飛ぶ時間・落ちる角度と速さ）を数字で出す。node tests/dev/flights.mjs
// 実際の目安：30m の浮き球 20 m/s 前後・最高 4〜5m、50m のロング 26 m/s 前後・最高 10m、60m のゴールキック 28〜30 m/s・最高 13〜16m、クロス 20〜25 m/s・最高 3〜5m、強いシュート 27〜30 m/s
import { predict, loftFor, aim } from '../../src/match/ball.js';
import { BALL_R } from '../../src/match/const.js';
function fly(name, v0, el, top = 0, spin = 0) {
  const p = predict({ x: 0, y: BALL_R, z: 0, vx: 0, vy: v0 * Math.sin(el), vz: -v0 * Math.cos(el), spin, top }, 8, 0.01);
  let apex = 0, i = 1; for (; i < p.length; i++) { apex = Math.max(apex, p[i].y); if (p[i].y <= BALL_R + 0.001 && p[i - 1].y > BALL_R + 0.01) break; }
  const L = p[Math.min(i, p.length - 1)], Q = p[Math.max(0, i - 2)];
  const vy = (L.y - Q.y) / (L.t - Q.t), vh = Math.hypot(L.x - Q.x, L.z - Q.z) / (L.t - Q.t);
  return `${name.padEnd(16)} ${v0.toFixed(1).padStart(5)} m/s ${(el * 57.3).toFixed(0).padStart(2)}° | 最高 ${apex.toFixed(1).padStart(4)}m  ${(-L.z).toFixed(0).padStart(3)}m に ${L.t.toFixed(2)}秒  落ちる角度 ${(Math.atan2(-vy, vh) * 57.3).toFixed(0)}°  落ちる速さ ${Math.hypot(vy, vh).toFixed(1)}`;
}
for (const [k, ds] of [['loft', [20, 30, 40, 50]], ['long', [45, 55, 65]], ['cross', [20, 30, 40]]]) for (const d of ds) { const s = loftFor(k, d); console.log(fly(`${k} ${d}m`, s.v0, s.el, s.top)); }
for (const [d, ty, v] of [[11, 0.4, 26.5], [20, 1.8, 26.5], [28, 1.8, 26.5], [28, 1.8, 30.5]]) { const a = aim({ x: 0, y: BALL_R, z: 0 }, 2.8, ty, -d, v); console.log(fly(`shot ${d}m 高さ${ty}`, Math.hypot(a.vx, a.vy, a.vz), Math.atan2(a.vy, Math.hypot(a.vx, a.vz)))); }
