// 選手の体：1枚のスキンメッシュ（関節でなめらかに曲がる）。形はここで数値から作る（外部の3Dデータは使わない）
// 基準は身長1.80m、−z 向き、腕を真下に下ろした姿勢。色はすべてテクスチャ（kit.js）から取るので、形は全選手で共有できる
import * as THREE from 'three';

// 骨：[名前, 親の番号, 親からの位置 x, y, z]
export const SKELETON = [
  ['hips', -1, 0, 0.96, 0], ['spine', 0, 0, 0.12, 0], ['chest', 1, 0, 0.17, 0], ['neck', 2, 0, 0.27, 0], ['head', 3, 0, 0.075, 0],
  ['armL', 2, -0.18, 0.215, 0], ['foreL', 5, 0, -0.30, 0], ['handL', 6, 0, -0.265, 0],
  ['armR', 2, 0.18, 0.215, 0], ['foreR', 8, 0, -0.30, 0], ['handR', 9, 0, -0.265, 0],
  ['legL', 0, -0.092, -0.045, 0], ['shinL', 11, 0, -0.42, 0], ['footL', 12, 0, -0.415, 0],
  ['legR', 0, 0.092, -0.045, 0], ['shinR', 14, 0, -0.42, 0], ['footR', 15, 0, -0.415, 0],
];
const BI = Object.fromEntries(SKELETON.map((b, i) => [b[0], i]));

// テクスチャの割り付け（kit.js と model-spec/ の仕様書と共有）。画像の左上を原点として：
//   上半分＝シャツを一周（合わせ目は右わき。左から 右わき→前の中心(0.25)→左わき(0.5)→背中の中心(0.75)→右わき）
//   その下の左半分＝頭を一周（顔の正面が真ん中、合わせ目は後頭部）、右半分＝予備、いちばん下＝色見本（8×2マス）
export const PALETTE = ['skin', 'hair', 'shorts', 'socks', 'boots', 'sleeve', 'cuff', 'upperArm', 'forearm', 'hand', 'shortsTrim', 'sockTrim', 'ear', 'bootSole', 'bootAccent', 'spare'];
const PI = Object.fromEntries(PALETTE.map((n, i) => [n, i]));
export const SHIRT_Y = [0.875, 1.535];   // シャツのすそ〜えり（m）
export const HEAD_Y = [1.572, 1.803];    // あご〜頭のてっぺん（m）
export const GUTTER = 8 / 1024;          // 区画のさかい目のすき間（となりの区画の色がにじまないように）
const palUV = (name) => { const i = PI[name]; return [((i % 8) + 0.5) / 8, i < 8 ? 0.1875 : 0.0625]; };

class Builder {
  constructor() { this.pos = []; this.uv = []; this.si = []; this.sw = []; this.idx = []; }
  vert(p, uv, w) {
    this.pos.push(p[0], p[1], p[2]); this.uv.push(uv[0], uv[1]);
    const ws = w.slice(0, 4), sum = ws.reduce((a, b) => a + b[1], 0);
    for (let k = 0; k < 4; k++) { this.si.push(ws[k] ? BI[ws[k][0]] : 0); this.sw.push(ws[k] ? ws[k][1] / sum : 0); }
    return this.pos.length / 3 - 1;
  }
  // 輪を1つ置く。形は g から、色（uv）は c から取る
  ring(g, c, seg, a0, U, V) {
    const first = this.pos.length / 3, cx = g.x || 0, cy = g.y, cz = g.z || 0, e = g.e || 1;
    const rf = g.rf ?? g.rz ?? g.r, rb = g.rb ?? g.rz ?? g.r, rx = g.rx ?? g.r, rxf = g.rxf ?? rx;
    for (let j = 0; j <= seg; j++) {
      const a = a0 + (j / seg) * Math.PI * 2, dx = -Math.sin(a), dz = -Math.cos(a);
      const sx = Math.sign(dx) * Math.abs(dx) ** e, sz = Math.sign(dz) * Math.abs(dz) ** e;
      // rxf：前側の横幅（あご先のように前が細い、卵形の断面）。真横では rx にもどるので形がつながる
      const cu = sx * (dz < 0 ? rx + (rxf - rx) * -dz : rx), cv = sz * (dz < 0 ? rf : rb);
      const p = [cx + U[0] * cu + V[0] * cv, cy + U[1] * cu + V[1] * cv, cz + U[2] * cu + V[2] * cv];
      const uv = c.pal ? palUV(c.pal) : [c.wrap[0] + (c.wrap[1] - c.wrap[0]) * (j / seg), c.v];
      this.vert(p, uv, typeof g.w === 'function' ? g.w(dx, dz) : g.w);
    }
    return first;
  }
  // 輪を順につないで筒にする。色が変わるところは輪を二重にして、境目をくっきりさせる（帯の色＝手前の輪の色）
  tube(rings, seg, o = {}) {
    const a0 = o.a0 || 0, U = o.U || [1, 0, 0], V = o.V || [0, 0, 1];
    const N = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]];
    const A = rings[0], B = rings[rings.length - 1];
    const d = [(B.x || 0) - (A.x || 0), B.y - A.y, (B.z || 0) - (A.z || 0)];
    const flip = d[0] * N[0] + d[1] * N[1] + d[2] * N[2] < 0;
    const key = (r) => r.pal || 'wrap';
    let prev = null;
    rings.forEach((r, i) => {
      const cur = this.ring(r, r, seg, a0, U, V);
      if (prev !== null) this.band(prev, cur, seg, flip);
      prev = cur;
      const n = rings[i + 1];
      if (n && key(n) !== key(r)) { const dupe = this.ring(n, r, seg, a0, U, V); this.band(prev, dupe, seg, flip); prev = null; }
    });
  }
  band(p, c, seg, flip) {
    for (let j = 0; j < seg; j++) {
      const a = p + j, b = p + j + 1, e = c + j, f = c + j + 1;
      if (flip) this.idx.push(a, b, e, b, f, e); else this.idx.push(a, e, b, b, e, f);
    }
  }
  // だ円体（鼻、耳など）
  blob(c, r, w, pal, seg = 8, n = 5) {
    const rings = [];
    for (let k = 0; k <= n; k++) { const t = (Math.PI * k) / n, s = Math.max(0.02, Math.sin(t)); rings.push({ x: c[0], y: c[1] + r[1] * Math.cos(t), z: c[2], rx: r[0] * s, rz: r[2] * s, w, pal }); }
    this.tube(rings, seg);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.sw, 4));
    g.setIndex(this.idx);
    g.computeVertexNormals();
    // 同じ場所にある頂点（筒の合わせ目、色の境目）は法線をそろえて、光の当たり方に線が出ないようにする
    const nrm = g.attributes.normal, map = new Map();
    for (let i = 0; i < nrm.count; i++) {
      const k = `${Math.round(this.pos[i * 3] * 2000)},${Math.round(this.pos[i * 3 + 1] * 2000)},${Math.round(this.pos[i * 3 + 2] * 2000)}`;
      let e = map.get(k); if (!e) map.set(k, (e = { n: [0, 0, 0], ids: [] }));
      e.n[0] += nrm.getX(i); e.n[1] += nrm.getY(i); e.n[2] += nrm.getZ(i); e.ids.push(i);
    }
    for (const e of map.values()) { const l = Math.hypot(...e.n) || 1; for (const i of e.ids) nrm.setXYZ(i, e.n[0] / l, e.n[1] / l, e.n[2] / l); }
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.5);
    g.boundingBox = new THREE.Box3(new THREE.Vector3(-1.2, -0.3, -1.2), new THREE.Vector3(1.2, 2.2, 1.2));
    return g;
  }
}

const cache = new Map();
// hair: 'short'（短髪）| 'buzz'（坊主に近い）| 'volume'（トップにボリューム）
export function bodyGeometry(hair = 'short') {
  if (cache.has(hair)) return cache.get(hair);
  const b = new Builder();
  // v は下から上へ（three.js の向き）。画像の上から：えり 0 → すそ 0.5−すき間、頭のてっぺん 0.5＋すき間 → あご 0.75−すき間
  const sv = (y) => 0.5 + GUTTER + ((0.5 - GUTTER) * (y - SHIRT_Y[0])) / (SHIRT_Y[1] - SHIRT_Y[0]);
  const hv = (y) => 0.25 + GUTTER + ((0.25 - 2 * GUTTER) * (y - HEAD_Y[0])) / (HEAD_Y[1] - HEAD_Y[0]);

  // --- 胴（シャツ）：すそ → えり ---
  const T = (y, rx, rf, rb, w, z = 0) => ({ y, rx, rf, rb, z, w, wrap: [0, 1], v: sv(y), e: 0.92 });
  b.tube([
    T(0.875, 0.186, 0.124, 0.130, [['hips', 1]]),
    T(0.93, 0.180, 0.118, 0.124, [['hips', 0.85], ['spine', 0.15]]),
    T(0.99, 0.166, 0.107, 0.110, [['hips', 0.6], ['spine', 0.4]]),
    T(1.06, 0.153, 0.100, 0.102, [['hips', 0.25], ['spine', 0.75]]),
    T(1.14, 0.156, 0.104, 0.102, [['spine', 0.7], ['chest', 0.3]]),
    T(1.24, 0.168, 0.113, 0.106, [['spine', 0.25], ['chest', 0.75]], -0.004),
    T(1.33, 0.178, 0.121, 0.110, [['chest', 1]], -0.006),
    T(1.41, 0.180, 0.116, 0.110, [['chest', 1]], -0.004),
    T(1.462, 0.170, 0.100, 0.102, [['chest', 1]]),
    T(1.500, 0.128, 0.082, 0.090, [['chest', 0.85], ['neck', 0.15]], 0.004),
    T(1.535, 0.073, 0.069, 0.075, [['chest', 0.5], ['neck', 0.5]], 0.006),
  ], 20, { a0: -Math.PI / 2 });   // 合わせ目を右わきに

  // --- 首と頭：えりの中から頭のてっぺんまで1本の筒（一続きの皮膚）。頭を別の殻にして首を差し込むと、フィギュアのように見える ---
  // 首は色見本の肌、あご（1.572）から上は頭の区画（顔はテクスチャ。正面が真ん中に来るよう、合わせ目は後ろ）。
  // あごの下は、のど（1.556）からあご先へ前に張り出す面。後ろ側はうなじから後頭部へなだらかにつなぐ。
  // 重み：前（あご・顔）は頭に、後ろ（うなじ）は首にも残す。うなずいたとき、のどとうなじがなめらかに伸び縮みする
  const nape = (head) => (dx, dz) => { const t = Math.max(0, dz); return [['head', head + (1 - head) * (1 - t)], ['neck', (1 - head) * t]]; };
  // 引数：高さ、横幅（rx）、前側の横幅（rxf）、前、後ろ、中心の前後、重み
  const N = (y, rx, rxf, rf, rb, z, w) => ({ y, rx, rxf, rf, rb, z, w, pal: 'skin' });
  const H = (y, rx, rxf, rf, rb, z, w = [['head', 1]]) => ({ y, rx, rxf, rf, rb, z, w, wrap: [GUTTER, 0.5 - GUTTER], v: hv(y) });
  b.tube([
    N(1.500, 0.070, 0.070, 0.060, 0.068, 0.008, [['chest', 0.6], ['neck', 0.4]]),   // 付け根ほど太く（首まわり約38cm）
    N(1.530, 0.064, 0.064, 0.056, 0.064, 0.008, [['chest', 0.25], ['neck', 0.75]]),
    N(1.556, 0.058, 0.058, 0.052, 0.060, 0.006, [['neck', 1]]),                      // のど
    N(1.566, 0.060, 0.034, 0.072, 0.062, 0.0, nape(0.45)),                           // あごの下の面（前が細い）
    H(1.572, 0.062, 0.026, 0.088, 0.064, -0.002, nape(0.6)),                         // あご先の下
    H(1.588, 0.066, 0.030, 0.092, 0.068, -0.002, nape(0.75)),                        // あご先。横はえら（首より外へ張り出す）
    H(1.606, 0.068, 0.040, 0.090, 0.074, -0.002, nape(0.9)),
    H(1.632, 0.070, 0.058, 0.090, 0.086, -0.002), H(1.668, 0.074, 0.074, 0.093, 0.094, 0), H(1.706, 0.077, 0.077, 0.096, 0.100, 0.004),
    H(1.744, 0.074, 0.074, 0.092, 0.100, 0.006), H(1.776, 0.060, 0.060, 0.074, 0.084, 0.008), H(1.795, 0.036, 0.036, 0.044, 0.052, 0.008), H(1.803, 0.004, 0.004, 0.004, 0.004, 0.008),
  ], 16, { a0: Math.PI });
  b.blob([0, 1.666, -0.0945], [0.009, 0.017, 0.011], [['head', 1]], 'skin', 6, 4);          // 鼻
  for (const s of [-1, 1]) b.blob([s * 0.077, 1.684, 0.012], [0.009, 0.026, 0.015], [['head', 1]], 'ear', 6, 4); // 耳

  // --- 髪：頭のてっぺん・後ろにかぶさる殻。前が高く、後ろ（えりあし）が低くなるよう傾ける ---
  {
    const st = { short: { off: 0.008, top: 0.008, max: 1.62 }, buzz: { off: 0.003, top: 0, max: 1.6 }, volume: { off: 0.012, top: 0.032, max: 1.64 } }[hair] || {};
    const tau = 0.62, P = [0, Math.cos(tau), Math.sin(tau)], V = [0, -Math.sin(tau), Math.cos(tau)], C = [0, 1.700, 0.006];
    const rings = [], n = 9;
    for (let k = 0; k <= n; k++) {
      const t = Math.max(0.03, (st.max * k) / n), last = k === n, off = last ? 0 : st.off;
      const h = (0.104 + off + st.top * Math.cos(t) ** 2) * Math.cos(t), s = Math.sin(t);
      rings.push({ x: 0, y: C[1] + P[1] * h, z: C[2] + P[2] * h, rx: (0.077 + off) * s, rf: (0.098 + off) * s, rb: (0.100 + off) * s, w: [['head', 1]], pal: 'hair' });
    }
    b.tube(rings, 16, { U: [1, 0, 0], V });
  }

  for (const s of [-1, 1]) {
    const L = s < 0, arm = L ? 'armL' : 'armR', fore = L ? 'foreL' : 'foreR', hand = L ? 'handL' : 'handR';
    const leg = L ? 'legL' : 'legR', shin = L ? 'shinL' : 'shinR', foot = L ? 'footL' : 'footR';
    const ax = s * 0.18;
    // --- 腕：肩（そで）→ 上腕 → ひじ → 前腕 → 手 ---
    b.tube([
      { x: ax - s * 0.03, y: 1.499, r: 0.012, w: [['chest', 0.7], [arm, 0.3]], pal: 'sleeve' },
      { x: ax - s * 0.012, y: 1.491, r: 0.036, w: [['chest', 0.5], [arm, 0.5]], pal: 'sleeve' },
      { x: ax, y: 1.468, r: 0.053, w: [['chest', 0.25], [arm, 0.75]], pal: 'sleeve' },
      { x: ax + s * 0.003, y: 1.43, r: 0.058, w: [[arm, 1]], pal: 'sleeve' },
      { x: ax + s * 0.003, y: 1.37, r: 0.056, w: [[arm, 1]], pal: 'sleeve' },
      { x: ax, y: 1.31, r: 0.054, w: [[arm, 1]], pal: 'cuff' },
      { x: ax, y: 1.295, r: 0.054, w: [[arm, 1]], pal: 'upperArm' },
      { x: ax, y: 1.292, r: 0.049, w: [[arm, 1]], pal: 'upperArm' },
      { x: ax, y: 1.24, r: 0.048, w: [[arm, 1]], pal: 'upperArm' },
      { x: ax, y: 1.195, r: 0.043, w: [[arm, 0.8], [fore, 0.2]], pal: 'upperArm' },
      { x: ax, y: 1.165, r: 0.040, w: [[arm, 0.5], [fore, 0.5]], pal: 'forearm' },
      { x: ax, y: 1.135, r: 0.042, w: [[arm, 0.2], [fore, 0.8]], pal: 'forearm' },
      { x: ax, y: 1.08, r: 0.044, w: [[fore, 1]], pal: 'forearm' },
      { x: ax, y: 0.99, r: 0.036, w: [[fore, 1]], pal: 'forearm' },
      { x: ax, y: 0.915, rx: 0.026, rz: 0.029, w: [[fore, 0.7], [hand, 0.3]], pal: 'hand' },
      { x: ax, y: 0.885, rx: 0.019, rz: 0.036, w: [[hand, 1]], pal: 'hand' },
      { x: ax, y: 0.84, rx: 0.018, rz: 0.043, w: [[hand, 1]], pal: 'hand' },
      { x: ax - s * 0.004, y: 0.79, rx: 0.015, rz: 0.038, z: -0.004, w: [[hand, 1]], pal: 'hand' },
      { x: ax - s * 0.008, y: 0.745, rx: 0.011, rz: 0.026, z: -0.008, w: [[hand, 1]], pal: 'hand' },
      { x: ax - s * 0.010, y: 0.728, rx: 0.003, rz: 0.006, z: -0.01, w: [[hand, 1]], pal: 'hand' },
    ], 10);

    // --- 脚：パンツ → もも → ひざ → すね（ソックス）→ 足首 ---
    const lx = s * 0.092;
    b.tube([
      { x: lx * 0.92, y: 0.93, rx: 0.078, rz: 0.092, w: [['hips', 0.7], [leg, 0.3]], pal: 'shorts' },
      { x: lx, y: 0.86, rx: 0.085, rz: 0.100, w: [['hips', 0.4], [leg, 0.6]], pal: 'shorts' },
      { x: lx, y: 0.78, rx: 0.090, rz: 0.100, w: [[leg, 1]], pal: 'shorts' },
      { x: lx, y: 0.68, rx: 0.087, rz: 0.095, w: [[leg, 1]], pal: 'shortsTrim' },
      { x: lx, y: 0.662, rx: 0.087, rz: 0.095, w: [[leg, 1]], pal: 'skin' },
      { x: lx, y: 0.658, rx: 0.071, rz: 0.079, w: [[leg, 1]], pal: 'skin' },
      { x: lx, y: 0.59, rx: 0.064, rz: 0.071, w: [[leg, 1]], pal: 'skin' },
      { x: lx, y: 0.535, rx: 0.056, rz: 0.061, w: [[leg, 0.8], [shin, 0.2]], pal: 'skin' },
      { x: lx, y: 0.495, rx: 0.053, rz: 0.057, z: -0.003, w: [[leg, 0.5], [shin, 0.5]], pal: 'skin' },
      { x: lx, y: 0.458, rx: 0.049, rz: 0.052, w: [[leg, 0.2], [shin, 0.8]], pal: 'sockTrim' },
      { x: lx, y: 0.425, rx: 0.050, rz: 0.053, w: [[shin, 1]], pal: 'socks' },
      { x: lx, y: 0.35, rx: 0.054, rf: 0.052, rb: 0.064, w: [[shin, 1]], pal: 'socks' },
      { x: lx, y: 0.25, rx: 0.045, rf: 0.046, rb: 0.050, w: [[shin, 1]], pal: 'socks' },
      { x: lx, y: 0.15, rx: 0.036, rz: 0.039, w: [[shin, 1]], pal: 'socks' },
      { x: lx, y: 0.10, rx: 0.034, rz: 0.038, w: [[shin, 0.7], [foot, 0.3]], pal: 'socks' },
      { x: lx, y: 0.07, rx: 0.034, rz: 0.040, w: [[shin, 0.4], [foot, 0.6]], pal: 'socks' },
    ], 12);

    // --- スパイク：かかと → つま先（筒を前後方向に寝かせる。下側は平らな靴底） ---
    const F = (z, y, rx, up, dn) => ({ x: lx, y, z, rx, rf: dn, rb: up, w: [[foot, 1]], pal: 'boots', e: 0.8 });
    b.tube([
      F(0.074, 0.040, 0.010, 0.016, 0.014), F(0.066, 0.046, 0.028, 0.040, 0.038), F(0.04, 0.052, 0.037, 0.052, 0.052), F(0.0, 0.056, 0.041, 0.054, 0.056),
      F(-0.05, 0.048, 0.045, 0.046, 0.048), F(-0.11, 0.036, 0.047, 0.032, 0.036), F(-0.16, 0.029, 0.041, 0.022, 0.029), F(-0.188, 0.024, 0.026, 0.014, 0.022), F(-0.198, 0.02, 0.006, 0.004, 0.006),
    ], 10, { U: [1, 0, 0], V: [0, 1, 0] });
  }

  // --- 腰（パンツの上の部分）と股下 ---
  b.tube([
    { y: 1.0, rx: 0.146, rz: 0.096, w: [['hips', 0.6], ['spine', 0.4]], pal: 'shorts' },
    { y: 0.93, rx: 0.164, rz: 0.104, w: [['hips', 1]], pal: 'shorts' },
    { y: 0.87, rx: 0.160, rz: 0.098, w: (dx) => [['hips', 0.6], [dx < 0 ? 'legL' : 'legR', 0.4]], pal: 'shorts' },
    { y: 0.83, rx: 0.110, rz: 0.080, w: (dx) => [['hips', 0.6], [dx < 0 ? 'legL' : 'legR', 0.4]], pal: 'shorts' },
    { y: 0.808, rx: 0.045, rz: 0.055, w: [['hips', 1]], pal: 'shorts' },
    { y: 0.802, rx: 0.004, rz: 0.004, w: [['hips', 1]], pal: 'shorts' },
  ], 16);

  const g = b.geometry();
  cache.set(hair, g);
  return g;
}

// 骨を作る（選手ごと）
export function makeBones() {
  const list = SKELETON.map(([name, , x, y, z]) => { const bn = new THREE.Bone(); bn.name = name; bn.position.set(x, y, z); return bn; });
  SKELETON.forEach(([, parent], i) => { if (parent >= 0) list[parent].add(list[i]); });
  return { list, by: Object.fromEntries(list.map((bn) => [bn.name, bn])) };
}
