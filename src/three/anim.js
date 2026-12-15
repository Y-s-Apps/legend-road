// 選手の動き：立つ・歩く・走る・止まる・蹴る・構える。関節の角度をその場で計算する（モーションデータは持たない）
// 使い方：毎フレーム anim.update(dt, 速さ m/s)。向きと位置は呼ぶ側が root に入れる。蹴るときは anim.kick({ type, foot, power })
import { Matrix4 } from 'three';
const M = new Matrix4();
const CH = ['hipsRx', 'hipsRy', 'hipsRz', 'spineRx', 'spineRy', 'spineRz', 'chestRx', 'chestRy', 'chestRz', 'neckRx', 'neckRy', 'headRx', 'headRy',
  'armLx', 'armLy', 'armLz', 'foreL', 'armRx', 'armRy', 'armRz', 'foreR',
  'legLx', 'legLy', 'legLz', 'shinL', 'footL', 'flatL', 'legRx', 'legRy', 'legRz', 'shinR', 'footR', 'flatR'];
const I = Object.fromEntries(CH.map((n, i) => [n, i])), N = CH.length;
const SWAP = [['armLx', 'armRx'], ['armLy', 'armRy'], ['armLz', 'armRz'], ['foreL', 'foreR'], ['legLx', 'legRx'], ['legLy', 'legRy'], ['legLz', 'legRz'], ['shinL', 'shinR'], ['footL', 'footR'], ['flatL', 'flatR']];
const NEG = ['hipsRy', 'hipsRz', 'spineRy', 'spineRz', 'chestRy', 'chestRz', 'neckRy', 'headRy'];
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// 歩き〜全力疾走の走り方（速さ m/s ごとの目安。あいだは線でつなぐ）
const KNOT = [0.9, 3.2, 6.0, 8.6];
const GAIT = {
  thA: [0.34, 0.46, 0.62, 0.70],   // ももの振り幅
  thO: [0.02, 0.12, 0.22, 0.28],   // ももを前寄りに振る量
  knS: [1.00, 1.35, 1.80, 2.10],   // 浮いている脚のひざの曲げ
  knT: [0.12, 0.30, 0.38, 0.44],   // 着いている脚のひざの曲げ
  lean: [0.03, 0.10, 0.17, 0.25],  // 前傾
  arA: [0.30, 0.55, 0.85, 1.05],   // 腕の振り幅
  elb: [0.35, 1.25, 1.50, 1.55],   // ひじの曲げ
  pY: [0.07, 0.10, 0.14, 0.17],    // 腰のひねり
  air: [0, 0.015, 0.03, 0.04],     // 両足が浮いているあいだの山の高さ
  heel: [1, 0.6, 0.2, 0],          // かかとから着く度合い
  fs: [0, 0.26, 0.35, 0.40],       // 足が着くタイミング（ももが前に振り切ってから、どれだけ戻ったところで着くか。×π）
  ft: [1.12, 1.0, 0.97, 0.95],     // 足が離れるタイミング（×π）。歩きは両足が着いている時間がある
};
function gait(s, out) {
  let k = 0; while (k < 2 && s > KNOT[k + 1]) k++;
  const t = clamp((s - KNOT[k]) / (KNOT[k + 1] - KNOT[k]), 0, 1);
  for (const n in GAIT) out[n] = lerp(GAIT[n][k], GAIT[n][k + 1], t);
  return out;
}
export const stride = (s) => 1.25 + 0.37 * s;   // 2歩ぶんの長さ（m）

const wrap2 = (ph) => (((ph % TAU) + TAU) % TAU) / Math.PI;       // 位相を 0〜2（×π）に
const inStance = (u, g) => u >= g.fs && u <= g.ft;
function leg(p, side, ph, g, extraKnee) {
  const u = wrap2(ph);
  if (inStance(u, g)) {     // 地面に着いている：ももは前から後ろへ
    const w = (u - g.fs) / (g.ft - g.fs);
    p[I['leg' + side + 'x']] = g.thO + g.thA * Math.cos(Math.PI * u);
    p[I['shin' + side]] = 0.5 * g.knT + 0.5 * g.knT * Math.sin(Math.PI * w) + extraKnee;
    p[I['flat' + side]] = 1;
    p[I['foot' + side]] = 0.3 * g.heel * (1 - smooth(0, 0.18, w)) - 0.7 * smooth(0.6, 1, w);
  } else {                  // 浮いている：ひざをたたんで、ももを素早く前へ
    const v = (u > g.ft ? u - g.ft : u + 2 - g.ft) / (2 + g.fs - g.ft), lift = 1 - smooth(0, 0.2, v), land = smooth(0.78, 1, v);
    const uu = u > g.ft ? u : u + 2, warp = uu + 0.16 * Math.sin(Math.PI * clamp((uu - g.ft) / (2 - g.ft), 0, 1));
    p[I['leg' + side + 'x']] = g.thO + g.thA * Math.cos(Math.PI * warp);
    p[I['shin' + side]] = 0.5 * g.knT + g.knS * Math.sin(Math.PI * v ** 0.72) + extraKnee * land;
    p[I['flat' + side]] = lift + land;
    p[I['foot' + side]] = -0.7 * lift - 0.35 * (1 - lift) * (1 - land) + 0.3 * g.heel * land;
  }
}

// 蹴る動き（右足で書く。左足は左右を入れ替える）。[時間の割合, 値] を並べ、あいだはなめらかにつなぐ
const key = (t, ks) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], smooth(ks[i - 1][0], ks[i][0], t));
  return ks[ks.length - 1][1];
};
const KICKS = {
  // インステップ（シュート、ロングボール）
  shot: (P) => ({
    dur: 0.78, hit: 0.30,
    k: {
      legRx: [[0.08, 0.1], [0.2, -0.75 * P - 0.15], [0.3, 0.5], [0.44, 1.05 * P + 0.25], [0.78, 0.1]],
      shinR: [[0.08, 0.35], [0.2, 1.55 * P + 0.4], [0.3, 0.12], [0.44, 0.3], [0.78, 0.2]],
      footR: [[0.08, -0.2], [0.2, -0.55], [0.3, -0.6], [0.44, -0.4], [0.78, 0]], flatR: [[0, 0]],
      legRz: [[0.08, 0.05], [0.2, 0.16], [0.3, 0.06], [0.44, -0.12], [0.78, 0.03]], legRy: [[0.08, 0], [0.2, 0.2], [0.44, 0.1], [0.78, 0]],
      legLx: [[0.08, 0.5], [0.2, 0.32], [0.3, 0.04], [0.44, -0.3], [0.78, 0]],
      shinL: [[0.08, 0.3], [0.2, 0.42], [0.3, 0.46], [0.44, 0.28], [0.78, 0.15]],
      footL: [[0.3, 0], [0.44, -0.35], [0.78, 0]], flatL: [[0, 1]], legLz: [[0, 0.05]], legLy: [[0, 0.12]],
      hipsRy: [[0.08, -0.1], [0.2, -0.4 * P], [0.3, 0.12], [0.44, 0.45 * P], [0.78, 0]],
      hipsRx: [[0.08, 0], [0.2, 0.06], [0.3, -0.1], [0.44, -0.06], [0.78, 0]], hipsRz: [[0.08, 0], [0.3, 0.1], [0.44, 0.06], [0.78, 0]],
      spineRx: [[0.08, 0], [0.2, 0.1], [0.3, -0.14], [0.44, -0.12], [0.78, -0.02]], chestRx: [[0.08, 0], [0.2, 0.08], [0.3, -0.15], [0.44, -0.12], [0.78, -0.02]],
      spineRy: [[0.08, 0], [0.2, 0.12], [0.3, -0.05], [0.44, -0.2], [0.78, 0]], chestRy: [[0.08, 0], [0.2, 0.14], [0.3, -0.08], [0.44, -0.28], [0.78, 0]],
      spineRz: [[0.08, 0], [0.3, -0.1], [0.78, 0]], chestRz: [[0, 0]],
      neckRx: [[0.08, -0.15], [0.3, -0.3], [0.5, 0.05], [0.78, 0.05]], headRx: [[0.08, -0.05], [0.3, -0.12], [0.5, 0], [0.78, 0]], neckRy: [[0, 0]], headRy: [[0, 0]],
      armLx: [[0.08, 0.1], [0.2, 0.25], [0.3, 0.3], [0.44, -0.55], [0.78, 0]], armLz: [[0.08, 0.3], [0.2, 1.1], [0.3, 0.95], [0.44, 0.6], [0.78, 0.15]], armLy: [[0, 0]], foreL: [[0.08, 0.4], [0.2, 0.55], [0.3, 0.45], [0.44, 0.7], [0.78, 0.3]],
      armRx: [[0.08, -0.2], [0.2, -0.75], [0.3, -0.35], [0.44, 0.35], [0.78, 0]], armRz: [[0.08, 0.2], [0.2, 0.4], [0.44, 0.5], [0.78, 0.15]], armRy: [[0, 0]], foreR: [[0.08, 0.5], [0.2, 0.6], [0.44, 0.7], [0.78, 0.3]],
    },
  }),
  // インサイド（短いパス）：足を外に開き、小さく振る
  pass: (P) => ({
    dur: 0.52, hit: 0.2,
    k: {
      legRx: [[0.05, 0.05], [0.13, -0.38 * P - 0.1], [0.2, 0.3], [0.3, 0.5 * P + 0.15], [0.52, 0.05]],
      shinR: [[0.05, 0.3], [0.13, 0.75 * P + 0.3], [0.2, 0.25], [0.3, 0.3], [0.52, 0.15]],
      footR: [[0.05, 0], [0.13, 0.15], [0.3, 0.15], [0.52, 0]], flatR: [[0, 0]],
      legRy: [[0.05, 0.2], [0.13, 1.0], [0.3, 0.9], [0.52, 0]], legRz: [[0.05, 0.05], [0.13, 0.12], [0.3, 0.02], [0.52, 0.03]],
      legLx: [[0.05, 0.32], [0.13, 0.22], [0.2, 0.05], [0.3, -0.15], [0.52, 0]],
      shinL: [[0.05, 0.25], [0.2, 0.36], [0.3, 0.25], [0.52, 0.12]], footL: [[0.2, 0], [0.3, -0.15], [0.52, 0]], flatL: [[0, 1]], legLz: [[0, 0.04]], legLy: [[0, 0.1]],
      hipsRy: [[0.05, 0], [0.13, -0.16], [0.2, 0.05], [0.3, 0.18], [0.52, 0]], hipsRx: [[0.05, 0], [0.2, -0.06], [0.52, 0]], hipsRz: [[0.05, 0], [0.2, 0.06], [0.52, 0]],
      spineRx: [[0.05, 0], [0.2, -0.06], [0.52, 0]], chestRx: [[0.05, 0], [0.2, -0.07], [0.52, 0]], spineRy: [[0.05, 0], [0.13, 0.06], [0.3, -0.08], [0.52, 0]], chestRy: [[0.05, 0], [0.13, 0.08], [0.3, -0.1], [0.52, 0]],
      spineRz: [[0, 0]], chestRz: [[0, 0]], neckRx: [[0.05, -0.1], [0.2, -0.22], [0.36, 0.02], [0.52, 0.02]], headRx: [[0, 0]], neckRy: [[0, 0]], headRy: [[0, 0]],
      armLx: [[0.05, 0.05], [0.13, 0.2], [0.3, -0.25], [0.52, 0]], armLz: [[0.05, 0.2], [0.13, 0.55], [0.3, 0.4], [0.52, 0.15]], armLy: [[0, 0]], foreL: [[0, 0.45]],
      armRx: [[0.05, -0.1], [0.13, -0.35], [0.3, 0.2], [0.52, 0]], armRz: [[0.05, 0.18], [0.3, 0.3], [0.52, 0.15]], armRy: [[0, 0]], foreR: [[0, 0.55]],
    },
  }),
};

const SOLE = [[0, -0.08, 0.066], [0, -0.08, -0.11], [0, -0.058, -0.196]];   // 足の骨から見た、かかと・母指球・つま先の裏

export class Anim {
  constructor(root, bones) {
    this.root = root; this.B = bones; this.p = new Float32Array(N); this.q = new Float32Array(N); this.g = {};
    this.phase = 0; this.t = Math.random() * 10; this.v = 0; this.vs = 0; this.acc = 0; this.turn = 0; this.yaw = root.rotation.y;
    this.mode = 'move'; this.jw = 0; this.gw = 0; this.k = null; this.onKick = null; this.y = 0.96; this.yT = 0.96;
    for (const n of ['armL', 'armR', 'legL', 'legR']) bones[n].rotation.order = 'XZY';   // ひねり → 開き → 振り
    bones.hips.rotation.order = 'YXZ';
  }
  // type: 'shot' | 'pass'、foot: 'R' | 'L'、power: 0〜1。戻り値はボールに当たるまでの秒数
  kick({ type = 'shot', foot = 'R', power = 1 } = {}) {
    const d = KICKS[type](clamp(power, 0.3, 1));
    this.k = { t: 0, d, left: foot === 'L', done: false };
    return d.hit;
  }
  get kicking() { return !!this.k; }
  update(dt, speed = 0) {
    const p = this.p, B = this.B;
    if (dt > 0) {
      this.acc += ((speed - this.v) / dt - this.acc) * Math.min(1, dt * 6);
      let dy = this.root.rotation.y - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      this.turn += (clamp(dy / dt, -6, 6) - this.turn) * Math.min(1, dt * 5);
    }
    this.yaw = this.root.rotation.y; this.v = speed; this.t += dt;
    this.vs += (speed - this.vs) * Math.min(1, dt * 8);
    const s = this.vs, t = this.t;
    this.phase += (TAU * speed * dt) / stride(Math.max(speed, 0.6));
    const ph = this.phase, c = Math.cos(ph), sn = Math.sin(ph);
    const brake = smooth(2, 9, -this.acc) * smooth(0.5, 3, s + 1), drive = smooth(2, 7, this.acc);
    const wl = smooth(0.15, 1.1, s), run = smooth(1.6, 5, s);
    const g = gait(s, this.g);
    g.thA *= 1 - 0.3 * brake; g.thO += 0.07 * drive;

    // --- 移動 ---
    p.fill(0);
    leg(p, 'L', ph, g, 0.3 * brake); leg(p, 'R', ph + Math.PI, g, 0.3 * brake);
    const lean = g.lean + 0.16 * drive - 0.2 * brake;
    p[I.hipsRx] = -0.3 * lean; p[I.spineRx] = -0.35 * lean; p[I.chestRx] = -0.35 * lean; p[I.neckRx] = 0.4 * lean; p[I.headRx] = 0.2 * lean;
    p[I.hipsRy] = -g.pY * c; p[I.spineRy] = 0.9 * g.pY * c; p[I.chestRy] = 0.9 * g.pY * c;
    p[I.hipsRz] = -0.035 * sn; p[I.spineRz] = 0.025 * sn;
    const aL = -g.arA * c, aR = g.arA * c;   // 腕は反対側の脚と一緒に前へ
    const fw = 0.45 + 0.3 * smooth(4, 8, s);   // 前への振りは小さめ（手は体の近く）。速いほど大きく
    p[I.armLx] = (aL > 0 ? aL * fw : aL) - 0.1 * run; p[I.armRx] = (aR > 0 ? aR * fw : aR) - 0.1 * run;
    p[I.foreL] = g.elb * (1 + 0.28 * (aL / g.arA)); p[I.foreR] = g.elb * (1 + 0.28 * (aR / g.arA));   // 前でたたみ、後ろで開く
    p[I.armLz] = p[I.armRz] = 0.13 + 0.05 * run + 0.3 * brake;
    p[I.armLy] = 0.3 * run * Math.max(0, aL); p[I.armRy] = 0.3 * run * Math.max(0, aR);

    // --- 立ち（呼吸と小さな重心移動）と混ぜる ---
    if (wl < 1) {
      const q = this.q, br = Math.sin(t * 1.7), sw = Math.sin(t * 0.43);
      q.fill(0);
      q[I.legLx] = 0.05 + 0.01 * sw; q[I.legRx] = -0.02 - 0.01 * sw; q[I.shinL] = 0.1; q[I.shinR] = 0.05; q[I.flatL] = q[I.flatR] = 1; q[I.legLz] = q[I.legRz] = 0.035;
      q[I.legLy] = q[I.legRy] = 0.12;
      q[I.hipsRz] = 0.015 * sw; q[I.spineRz] = -0.012 * sw; q[I.chestRx] = 0.012 * br; q[I.spineRx] = -0.02;
      q[I.neckRy] = 0.1 * Math.sin(t * 0.31); q[I.headRy] = 0.08 * Math.sin(t * 0.31);
      q[I.armLx] = 0.04; q[I.armRx] = -0.02; q[I.armLz] = q[I.armRz] = 0.14 + 0.012 * br; q[I.foreL] = 0.24; q[I.foreR] = 0.2; q[I.armLy] = q[I.armRy] = 0.25;
      for (let i = 0; i < N; i++) p[i] = lerp(q[i], p[i], wl);
    }

    // --- 構え（守備の腰を落とした姿勢／GK） ---
    this.jw += ((this.mode === 'jockey' ? 1 : 0) - this.jw) * Math.min(1, dt * 7 + (dt === 0 ? 1 : 0));
    this.gw += ((this.mode === 'gk' ? 1 : 0) - this.gw) * Math.min(1, dt * 7 + (dt === 0 ? 1 : 0));
    const st = Math.max(this.jw, this.gw);
    if (st > 0.001) {
      const q = this.q, gk = this.gw / (this.jw + this.gw), bob = Math.sin(t * 3.1) * 0.03, step = 0.5 * wl;
      q.fill(0);
      q[I.legLx] = 0.58 + bob + step * 0.3 * c; q[I.legRx] = 0.5 + bob - step * 0.3 * c;
      q[I.shinL] = 0.95 + 2 * bob + step * 0.3 * Math.max(0, -sn); q[I.shinR] = 0.85 + 2 * bob + step * 0.3 * Math.max(0, sn);
      q[I.flatL] = q[I.flatR] = 1; q[I.legLz] = q[I.legRz] = lerp(0.26, 0.34, gk); q[I.legLy] = q[I.legRy] = 0.2;
      q[I.hipsRx] = -0.12; q[I.spineRx] = -0.2; q[I.chestRx] = -0.14; q[I.neckRx] = 0.3; q[I.headRx] = 0.12;
      q[I.armLx] = lerp(0.2, 0.55, gk); q[I.armRx] = lerp(0.3, 0.55, gk); q[I.armLz] = lerp(0.55, 0.5, gk); q[I.armRz] = lerp(0.5, 0.5, gk);
      q[I.foreL] = lerp(0.95, 1.0, gk); q[I.foreR] = lerp(1.0, 1.0, gk); q[I.armLy] = q[I.armRy] = lerp(0.2, -0.2, gk);
      for (let i = 0; i < N; i++) p[i] = lerp(p[i], q[i], st);
    }

    // --- 蹴る ---
    if (this.k) {
      const k = this.k, d = k.d, q = this.q; k.t += dt;
      if (!k.done && k.t >= d.hit) { k.done = true; this.onKick?.(k); }
      const w = smooth(0, 0.09, k.t) * (1 - smooth(d.dur - 0.2, d.dur, k.t));
      for (let i = 0; i < N; i++) q[i] = p[i];
      for (const n in d.k) q[I[n]] = key(k.t, d.k[n]);
      if (k.left) { for (const [a, b] of SWAP) { const x = q[I[a]]; q[I[a]] = q[I[b]]; q[I[b]] = x; } for (const n of NEG) q[I[n]] = -q[I[n]]; }
      // 蹴る前に左右を入れ替えた分は、元の姿勢（p）とは左右そのままで混ぜる
      for (let i = 0; i < N; i++) p[i] = lerp(p[i], q[i], w);
      if (k.t >= d.dur) this.k = null;
    }

    // --- 曲がるときは内側へ傾く ---
    const roll = clamp(this.turn * s * 0.035, -0.32, 0.32);

    // --- 骨へ ---
    B.hips.rotation.set(p[I.hipsRx], p[I.hipsRy], p[I.hipsRz] + roll);
    B.spine.rotation.set(p[I.spineRx], p[I.spineRy], p[I.spineRz]); B.chest.rotation.set(p[I.chestRx], p[I.chestRy], p[I.chestRz] - roll * 0.4);
    B.neck.rotation.set(p[I.neckRx], p[I.neckRy], -roll * 0.4); B.head.rotation.set(p[I.headRx], p[I.headRy], 0);
    B.armL.rotation.set(p[I.armLx], -p[I.armLy], -p[I.armLz]); B.armR.rotation.set(p[I.armRx], p[I.armRy], p[I.armRz]);
    B.foreL.rotation.x = p[I.foreL]; B.foreR.rotation.x = p[I.foreR];
    B.legL.rotation.set(p[I.legLx], p[I.legLy], -p[I.legLz]); B.legR.rotation.set(p[I.legRx], -p[I.legRy], p[I.legRz]);
    B.shinL.rotation.x = -p[I.shinL]; B.shinR.rotation.x = -p[I.shinR];
    // 足首：地面に着いているあいだは足の裏を水平に保つ
    B.footL.rotation.x = p[I.flatL] * (p[I.shinL] - p[I.legLx] - p[I.hipsRx]) + p[I.footL];
    B.footR.rotation.x = p[I.flatR] * (p[I.shinR] - p[I.legRx] - p[I.hipsRx]) + p[I.footR];
    // 腰の高さ：足が着いているあいだは足の裏から決める。両足が浮いているあいだは、離れた高さから次に着く高さへ山なりにつなぐ
    const yp = this.plant(); let y = yp;
    const uL = wrap2(ph), uR = wrap2(ph + Math.PI), fly = wl > 0.5 && st < 0.5 && !this.k && !inStance(uL, g) && !inStance(uR, g);
    if (fly) {
      const uA = uL > g.ft && uL < 1 + g.fs ? uL : uR, uf = clamp((uA - g.ft) / (1 + g.fs - g.ft), 0, 1);
      const ths = g.thO + g.thA * Math.cos(Math.PI * g.fs) + p[I.hipsRx], ys = 0.125 + 0.42 * Math.cos(ths) + 0.415 * Math.cos(ths - 0.5 * g.knT);
      y = Math.max(yp, lerp(this.yT, ys, uf) + g.air * Math.sin(Math.PI * uf));
    } else this.yT = yp;
    this.y = dt > 0 ? Math.max(yp, this.y + (y - this.y) * Math.min(1, dt * 30)) : y;
    B.hips.position.y = this.y;
  }
  // 低いほうの足の裏が地面に着くよう、腰の高さを合わせる
  plant() {
    const B = this.B; let lo = 9;
    B.hips.position.y = 0.96; B.hips.updateMatrix();
    for (const s of ['L', 'R']) {
      const a = B['leg' + s], b = B['shin' + s], f = B['foot' + s];
      a.updateMatrix(); b.updateMatrix(); f.updateMatrix();
      M.multiplyMatrices(B.hips.matrix, a.matrix).multiply(b.matrix).multiply(f.matrix);
      const e = M.elements;
      for (const [x, y, z] of SOLE) lo = Math.min(lo, e[1] * x + e[5] * y + e[9] * z + e[13]);
    }
    return 0.96 - lo;
  }
}
