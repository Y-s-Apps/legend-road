// 選手の動き：立つ・歩く・走る・止まる・蹴る・構える。関節の角度をその場で計算する。
// それに重ねて、public/motions の動き（モーションキャプチャと手作りのキーフレーム。clip.js）を anim.play で再生できる（§0 の 5）
// 使い方：毎フレーム anim.update(dt, 速さ m/s)。向きと位置は呼ぶ側が root に入れる。蹴るときは anim.kick({ type, foot, power })
//   anim.play('gk_dive_r', { from, rate, blendIn, blendOut, hold, rootScale, root, lock, onEvent })：動きを再生（読み終わっていなければ null。先に preloadMotions）。
//   再生中は anim.update が進める。腰の前後左右の動き（root）は root の位置に足すので、呼ぶ側は毎コマ root の位置を入れなおしてから update を呼ぶ
import { Matrix4, Vector3, Quaternion } from 'three';
import { playClip, tickAuto, stopClips, fadeClips, isClipPlaying, clipNow, preloadClips } from './clip.js';
export { preloadClips as preloadMotions };
const M = new Matrix4(), V = new Vector3();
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

// 蹴る動き：[時間（秒）, 値] を並べ、あいだを単調な3次曲線でつなぐ（Fritsch–Butland）。
// キーの所で止まらず（当たる瞬間がいちばん速い）、行きすぎもしない。山と谷のキー、最初と最後のキーでは速さ 0
const slope = (ks, j) => {
  if (j <= 0 || j >= ks.length - 1) return 0;
  const h0 = ks[j][0] - ks[j - 1][0], h1 = ks[j + 1][0] - ks[j][0], d0 = (ks[j][1] - ks[j - 1][1]) / h0, d1 = (ks[j + 1][1] - ks[j][1]) / h1;
  if (d0 * d1 <= 0) return 0;
  const w0 = 2 * h1 + h0, w1 = h1 + 2 * h0;
  return (w0 + w1) / (w0 / d0 + w1 / d1);
};
const key = (t, ks) => {
  const n = ks.length;
  if (t <= ks[0][0]) return ks[0][1];
  if (t >= ks[n - 1][0]) return ks[n - 1][1];
  let i = 1; while (ks[i][0] < t) i++;
  const [t0, v0] = ks[i - 1], [t1, v1] = ks[i], h = t1 - t0, u = (t - t0) / h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * h * slope(ks, i - 1) + (-2 * u3 + 3 * u2) * v1 + (u3 - u2) * h * slope(ks, i);
};
// 蹴り方（右足で書く。左足は左右を入れ替える）。時間はすべて秒（蹴り始め＝0）。
// ground：その時間から、どの足が地面に着いているか（'L'・'R'＝その足だけ。腰の高さをその足で決め、足は地面に固定してすべらせない／
//   'air'＝両足が浮く（hop の高さで山なり）／'both'＝いつもどおり）。最初の項目より前は走りのまま
// 走りながら蹴るときは、軸足（左）が前へ振り出されるところ（gate）まで走りを続けてから蹴り始める（足の運びをつなぐため）
const KICKS = {
  // インステップ（シュート、ロングボール）：最後の一歩を大きく踏み込み、軸足をボールの横へ。
  // 蹴り足を大きく振りかぶり（ももを後ろ・ひざを深く）、逆の腕を高く開いて体を弓のようにしならせる。
  // 振り出しはももが先、ひざは当たる直前に鞭のように伸ばす。当たる瞬間は足首を伸ばして固め、上半身はボールにかぶせる。
  // 振り抜きは高く。勢いで軸足が地面を離れ（小さく跳ぶ）、蹴り足で着地する
  shot: (P) => ({
    dur: 0.92, hit: 0.33, gate: 1.45,
    ground: [[0.05, 'air', 0.025], [0.13, 'L'], [0.45, 'air', 0.045 * P], [0.6, 'R'], [0.76, 'both']],
    k: {
      legRx: [[0, 0.2], [0.08, -0.35], [0.13, -0.55], [0.22, -0.65 - 0.2 * P], [0.28, -0.1], [0.33, 0.5], [0.44, 0.85 + 0.75 * P], [0.52, 1.1], [0.6, 0.32], [0.76, 0.1], [0.92, 0.15]],
      shinR: [[0, 0.3], [0.08, 0.5], [0.13, 1.0], [0.22, 1.5 + 0.45 * P], [0.28, 1.75], [0.33, 1.1], [0.44, 0.4], [0.52, 0.55], [0.6, 0.35], [0.76, 0.45], [0.92, 0.3]],
      footR: [[0, 0], [0.08, -0.5], [0.22, -0.6], [0.28, -0.55], [0.33, -0.25], [0.38, -0.4], [0.44, -0.55], [0.52, -0.3], [0.6, 0.12], [0.7, 0]],
      flatR: [[0.56, 0], [0.62, 1]],
      legRz: [[0, 0.03], [0.22, 0.12], [0.33, 0.02], [0.44, -0.1], [0.6, 0.03]], legRy: [[0, 0], [0.22, 0.15], [0.33, 0.05], [0.6, 0]],
      legLx: [[0, 0.45], [0.08, 0.55], [0.13, 0.42], [0.22, 0.25], [0.33, 0.05], [0.44, -0.15], [0.52, -0.4], [0.6, -0.35], [0.76, 0.25], [0.92, 0.1]],
      shinL: [[0, 0.9], [0.08, 0.35], [0.13, 0.15], [0.22, 0.38], [0.33, 0.38], [0.44, 0.3], [0.52, 0.9], [0.6, 1.0], [0.76, 1.2], [0.92, 0.4]],
      footL: [[0, -0.2], [0.08, 0.15], [0.13, 0.1], [0.18, 0], [0.38, 0], [0.5, -0.45], [0.6, -0.5], [0.76, -0.2], [0.92, 0]],
      flatL: [[0.11, 0], [0.17, 1], [0.38, 1], [0.48, 0]], legLz: [[0, 0.05]], legLy: [[0, 0.12]],
      hipsRy: [[0, -0.05], [0.13, -0.2], [0.22, -0.35 * P], [0.28, -0.05], [0.33, 0.18], [0.44, 0.42 * P], [0.6, 0.2], [0.92, 0]],
      hipsRx: [[0, 0], [0.13, 0.04], [0.22, 0.02], [0.33, -0.05], [0.44, -0.03], [0.92, 0]], hipsRz: [[0, 0], [0.22, 0.06], [0.33, 0.08], [0.6, 0], [0.92, 0]],
      spineRx: [[0, -0.05], [0.13, 0.04], [0.22, 0.05], [0.33, -0.07], [0.44, -0.03], [0.6, -0.06], [0.92, -0.04]],
      chestRx: [[0, -0.05], [0.13, 0.03], [0.22, 0.04], [0.33, -0.05], [0.44, -0.02], [0.6, -0.05], [0.92, -0.04]],
      spineRy: [[0, 0], [0.22, -0.06], [0.33, 0.04], [0.44, 0.08], [0.6, 0.03], [0.92, 0]], chestRy: [[0, 0], [0.22, -0.12], [0.33, 0.08], [0.44, 0.15], [0.6, 0.05], [0.92, 0]],
      spineRz: [[0, 0], [0.22, -0.06], [0.33, -0.08], [0.6, 0], [0.92, 0]], chestRz: [[0, 0], [0.22, -0.05], [0.33, -0.04], [0.6, 0]],
      neckRx: [[0, 0.1], [0.13, -0.15], [0.22, -0.25], [0.33, -0.32], [0.44, -0.18], [0.6, 0.05], [0.92, 0.1]], headRx: [[0, 0.04], [0.22, -0.1], [0.33, -0.12], [0.5, 0], [0.92, 0.04]], neckRy: [[0, 0]], headRy: [[0, 0]],
      armLx: [[0, -0.3], [0.13, -0.1], [0.22, -0.2], [0.33, 0.15], [0.44, -0.35], [0.6, -0.2], [0.76, 0.2], [0.92, 0]],
      armLz: [[0, 0.2], [0.13, 0.8], [0.22, 1.3], [0.33, 0.95], [0.44, 0.6], [0.6, 0.45], [0.92, 0.18]],
      armLy: [[0, 0]], foreL: [[0, 1.2], [0.13, 0.6], [0.22, 0.35], [0.33, 0.5], [0.44, 0.7], [0.6, 0.9], [0.92, 1.0]],
      armRx: [[0, 0.3], [0.13, -0.2], [0.22, -0.45], [0.33, -0.25], [0.44, 0.35], [0.6, 0.25], [0.76, -0.2], [0.92, 0]],
      armRz: [[0, 0.15], [0.22, 0.35], [0.33, 0.3], [0.44, 0.25], [0.92, 0.15]], armRy: [[0, 0]], foreR: [[0, 1.2], [0.22, 0.5], [0.33, 0.55], [0.44, 0.8], [0.92, 1.0]],
    },
  }),
  // インサイド（短いパス）：軸足をボールの横へ。蹴り足は外へ開いて（股関節を外へひねる）足首を固め、
  // ひざは軽く曲げたまま、ももから小さく振る。上半身はボールの上、跳ばずにそのまま次の一歩へ
  pass: (P) => ({
    dur: 0.66, hit: 0.24, gate: 1.45,
    ground: [[0.04, 'air', 0.015], [0.11, 'L'], [0.4, 'both']],
    k: {
      legRx: [[0, 0.2], [0.06, -0.15], [0.11, -0.3], [0.18, -0.3 - 0.15 * P], [0.24, 0.2], [0.34, 0.3 + 0.25 * P], [0.48, 0.2], [0.66, 0.15]],
      shinR: [[0, 0.3], [0.06, 0.5], [0.11, 0.6], [0.18, 0.62], [0.24, 0.56], [0.34, 0.45], [0.48, 0.38], [0.66, 0.3]],
      footR: [[0, 0], [0.11, 0.1], [0.18, 0.2], [0.34, 0.2], [0.44, 0.05], [0.66, 0]], flatR: [[0.36, 0], [0.42, 1]],
      legRy: [[0, 0.05], [0.11, 0.3], [0.18, 0.95], [0.3, 1.0], [0.4, 0.85], [0.5, 0.2], [0.66, 0.05]], legRz: [[0, 0.03], [0.18, 0.15], [0.24, 0.12], [0.34, 0.06], [0.5, 0.03]],
      legLx: [[0, 0.45], [0.06, 0.5], [0.11, 0.35], [0.18, 0.18], [0.24, 0.05], [0.34, -0.05], [0.48, -0.15], [0.66, 0.05]],
      shinL: [[0, 0.9], [0.06, 0.3], [0.11, 0.18], [0.18, 0.3], [0.24, 0.3], [0.34, 0.28], [0.48, 0.4], [0.66, 0.3]],
      footL: [[0, -0.2], [0.06, 0.12], [0.11, 0.1], [0.16, 0], [0.4, 0], [0.48, -0.2], [0.66, 0]], flatL: [[0.09, 0], [0.15, 1]], legLz: [[0, 0.04]], legLy: [[0, 0.1]],
      hipsRy: [[0, -0.03], [0.11, -0.1], [0.18, -0.18], [0.24, 0.05], [0.34, 0.2], [0.5, 0.08], [0.66, 0]], hipsRx: [[0, 0], [0.24, -0.05], [0.66, 0]], hipsRz: [[0, 0], [0.24, 0.05], [0.66, 0]],
      spineRx: [[0, -0.05], [0.24, -0.08], [0.66, -0.03]], chestRx: [[0, -0.05], [0.24, -0.07], [0.66, -0.03]],
      spineRy: [[0, 0], [0.18, -0.04], [0.34, 0.06], [0.66, 0]], chestRy: [[0, 0], [0.18, -0.06], [0.34, 0.08], [0.66, 0]],
      spineRz: [[0, 0]], chestRz: [[0, 0]], neckRx: [[0, 0.08], [0.11, -0.15], [0.24, -0.3], [0.4, -0.05], [0.66, 0.06]], headRx: [[0, 0.03], [0.24, -0.1], [0.4, 0], [0.66, 0.03]], neckRy: [[0, 0]], headRy: [[0, 0]],
      armLx: [[0, -0.3], [0.11, 0], [0.18, 0.1], [0.34, -0.2], [0.66, 0]], armLz: [[0, 0.2], [0.11, 0.45], [0.18, 0.6], [0.34, 0.45], [0.66, 0.18]], armLy: [[0, 0]], foreL: [[0, 1.2], [0.18, 0.5], [0.66, 0.9]],
      armRx: [[0, 0.3], [0.11, -0.1], [0.18, -0.25], [0.34, 0.2], [0.66, 0]], armRz: [[0, 0.15], [0.18, 0.35], [0.34, 0.25], [0.66, 0.15]], armRy: [[0, 0]], foreR: [[0, 1.2], [0.18, 0.55], [0.66, 0.9]],
    },
  }),
};

const SOLE = [[0, -0.08, 0.066], [0, -0.08, -0.11], [0, -0.058, -0.196]];   // 足の骨から見た、かかと・母指球・つま先の裏

// ---- モーションキャプチャの走り（public/motions/run_jog.json。CMU の 35_17）----
// 手で作る走りの位相（this.phase）に合わせて、CMU のジョグの姿勢を重ねる。足の運び（1周期で進む長さ）は手で作る走りのまま（stride）。
// 位相 0（左のももがいちばん前）＝ CMU の 19 コマめ（左のももがいちばん前）。速さ 1.2〜2.0 m/s で入り、4.5〜5.1 m/s で手で作る速い走りへ戻す（混ぜている間は足がすべりやすいので、短く）
// （CMU の全力疾走 run_sprint は 1周期 11 コマで歩幅が短く、足がすべるので使わない）。
// mocap のコマごとのぶれ（ひざ・足首で 1 コマ 20〜35°）は、読みこんだときに前後のコマと混ぜてならす（ループなので先頭と最後もつなぐ）
export const RUN_MO = { id: 'run_jog', t0: 19 / 30, in: [1.2, 2.0], out: [4.5, 5.1], on: true };
const _qa = new Quaternion(), _qb = new Quaternion(), _qr = new Quaternion();
function runCycle() {
  const c = clipNow(RUN_MO.id); if (!c) return null;
  if (c._sm) return c._sm;
  const n = c.frames, sm = {};
  for (const [bn, arr] of Object.entries(c.rot)) {
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const a = arr[(i - 1 + n) % n], b = arr[i], d = arr[(i + 1) % n];
      // 3 つの重みつき平均（0.25・0.5・0.25）。向きの逆な四元数は符号をそろえてから
      const sa = a.dot(b) < 0 ? -1 : 1, sd = d.dot(b) < 0 ? -1 : 1;
      const q = new Quaternion(0.25 * sa * a.x + 0.5 * b.x + 0.25 * sd * d.x, 0.25 * sa * a.y + 0.5 * b.y + 0.25 * sd * d.y, 0.25 * sa * a.z + 0.5 * b.z + 0.25 * sd * d.z, 0.25 * sa * a.w + 0.5 * b.w + 0.25 * sd * d.w);
      out[i] = q.normalize();
    }
    sm[bn] = out;
  }
  return (c._sm = { rot: sm, n, fps: c.fps, dur: n / c.fps, names: Object.keys(sm) });
}

export class Anim {
  constructor(root, bones) {
    this.root = root; this.B = bones; this.p = new Float32Array(N); this.q = new Float32Array(N); this.g = {};
    this.phase = 0; this.t = Math.random() * 10; this.v = 0; this.vs = 0; this.acc = 0; this.turn = 0; this.yaw = root.rotation.y;
    // 骨の長さは、渡された骨から読む（手作りの体と、MPFB2 から作った体で、腰の高さや脚の長さがちがう）
    const hy = bones.hips.position.y, L0 = -bones.legL.position.y, L1 = -bones.shinL.position.y, L2 = -bones.footL.position.y;
    this.dim = { hy, L1, L2, base: hy - L0 - L1 - L2 + L0 };   // base＝足首の高さ＋腰から股関節までの下がり
    this.mode = 'move'; this.jw = 0; this.gw = 0; this.k = null; this.kw = 0; this.kc = 0; this.wc = 0; this.runMo = RUN_MO.on; this.onKick = null; this.y = hy; this.yT = hy;
    this._slide = new Vector3(); this.lock = null; this.yA = hy;
    for (const n of ['armL', 'armR', 'legL', 'legR']) bones[n].rotation.order = 'XZY';   // ひねり → 開き → 振り
    bones.hips.rotation.order = 'YXZ';
  }
  // public/motions の動き（id か loadClip の戻り値）を再生する。戻り値は clip.js の handle（t・dur・done・worldDelta・stop()）。読めていなければ null
  play(clip, opts = {}) {
    const c = typeof clip === 'string' ? clipNow(clip) : clip;
    if (!c || !this.root.userData?.bones) return null;
    return playClip(this.root, c, { ...opts, auto: true });
  }
  get playing() { return isClipPlaying(this.root); }
  stopClip(fade = 0) { if (fade > 0) fadeClips(this.root, fade); else stopClips(this.root); }
  // type: 'shot' | 'pass'、foot: 'R' | 'L'、power: 0〜1。戻り値はボールに当たるまでの秒数
  // 走っているときは、軸足が前へ振り出されるところまで走りを続けてから蹴り始める（pre 秒。全力疾走で最大 0.17 秒ほど）
  kick({ type = 'shot', foot = 'R', power = 1 } = {}) {
    const d = KICKS[type](clamp(power, 0.3, 1)), left = foot === 'L';
    let pre = 0;
    if (this.vs > 1.2) {
      const u = wrap2(this.phase + (left ? Math.PI : 0));                 // 軸足の位相（0〜2）
      const lo = d.gate - 0.1, hi = d.gate + 0.3;
      if (u < lo || u > hi) pre = ((((d.gate - u) % 2) + 2) % 2) * Math.PI / ((TAU * this.vs) / stride(this.vs));
      if (pre > 0.35) pre = 0;                                            // 待ちすぎるなら、すぐ蹴る
    }
    this.k = { t: -pre, d, left, done: false, seg: -1 };
    this.lock = null;
    fadeClips(this.root, 0.1);   // トラップなどの動きの途中で蹴る：その動きは 0.1 秒で消す
    return pre + d.hit;
  }
  // 蹴っているあいだ、地面に着いている足の「すべり」（ワールド座標。呼ぶ側は root の位置からこれを引く）
  get slide() { return this._slide; }
  // 足の甲（インステップ）のワールド座標。ボールを当てる位置に使う
  instep(side = 'R', out = new Vector3()) {
    this.root.updateMatrixWorld(true);
    return out.set(0, -0.045, -0.1).applyMatrix4(this.B['foot' + side].matrixWorld);
  }
  get kicking() { return !!this.k; }
  update(dt, speed = 0) {
    this.pose(dt, speed);
    tickAuto(this.root, dt);   // anim.play の動き（再生中なら、作った姿勢の上に重ねる）
  }
  pose(dt, speed = 0) {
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
    this.kw = 0;
    if (this.k && (this.k.t += dt) > 0) {
      const k = this.k, d = k.d, q = this.q;
      if (!k.done && k.t >= d.hit) { k.done = true; this.onKick?.(k); }
      const w = smooth(0, 0.09, k.t) * (1 - smooth(d.dur - 0.2, d.dur, k.t)); this.kw = w;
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
    // モーションキャプチャの走りを重ねる（構え・蹴るあいだは、その重みのぶん弱く）
    // 蹴るときは、蹴る動きより少し早く（蹴り始めを待つあいだから 0.15 秒で）ジョグの姿勢を消す（前かがみから蹴る姿勢へ急に変わらないように）
    const kt = this.k ? (this.k.t < this.k.d.dur - 0.2 ? 1 : 1 - smooth(this.k.d.dur - 0.2, this.k.d.dur, this.k.t)) : 0;
    this.kc = kt > this.kc ? Math.min(kt, this.kc + dt / 0.15) : kt;
    const wc = this.runMo ? smooth(RUN_MO.in[0], RUN_MO.in[1], s) * (1 - smooth(RUN_MO.out[0], RUN_MO.out[1], s)) * (1 - st) * (1 - Math.max(this.kw, this.kc)) : 0;
    this.wc = wc;
    if (wc > 0.002) {
      const C = runCycle();
      if (C) {
        const u = (((ph % TAU) + TAU) % TAU) / TAU, f = ((RUN_MO.t0 + u * C.dur) * C.fps) % C.n, i0 = Math.floor(f), i1 = (i0 + 1) % C.n, a = f - i0;
        for (const bn of C.names) { const b = B[bn]; if (!b) continue; _qa.copy(C.rot[bn][i0]).slerp(C.rot[bn][i1], a); b.quaternion.slerp(_qa, wc); }
        if (roll) { _qr.setFromAxisAngle(V.set(0, 0, 1), roll * wc); B.hips.quaternion.multiply(_qr); }   // 曲がるときの内への傾きは残す
      } else this.wc = 0;
    }
    // 腰の高さ：足が着いているあいだは足の裏から決める。両足が浮いているあいだは、離れた高さから次に着く高さへ山なりにつなぐ
    const yp = this.plant(); let y = yp;
    this._slide.set(0, 0, 0);
    const gm = this.k && this.k.t > 0 ? this.groundMode() : null;
    if (gm) {   // 蹴っているとき：決めた足で腰の高さを決め、その足を地面に固定する
      const k = this.k;
      if (gm.side) {
        this.y = y = this.plant(gm.side);
        B.hips.position.y = y; this.footLock(gm.side, gm.i);
      } else if (gm.air) {
        if (k.seg !== gm.i) { k.seg = gm.i; this.yA = this.y; }
        const u = clamp((k.t - gm.t0) / (gm.t1 - gm.t0), 0, 1), yB = gm.next ? this.plant(gm.next) : yp;
        this.y = y = Math.max(yp, lerp(this.yA, yB, smooth(0, 1, u)) + gm.hop * Math.sin(Math.PI * u));
        this.lock = null;
      } else { this.lock = null; this.y = dt > 0 ? Math.max(yp, this.y + (yp - this.y) * Math.min(1, dt * 20)) : yp; }
      if (gm.side) k.seg = gm.i;
      B.hips.position.y = this.y; this.yT = this.y;
      return;
    }
    this.lock = null;
    const uL = wrap2(ph), uR = wrap2(ph + Math.PI), fly = this.wc < 0.5 && wl > 0.5 && st < 0.5 && !(this.k && this.k.t > 0) && !inStance(uL, g) && !inStance(uR, g);   // モーションキャプチャの走りは、低いほうの足の裏で決める
    if (fly) {
      const uA = uL > g.ft && uL < 1 + g.fs ? uL : uR, uf = clamp((uA - g.ft) / (1 + g.fs - g.ft), 0, 1);
      const ths = g.thO + g.thA * Math.cos(Math.PI * g.fs) + p[I.hipsRx], ys = this.dim.base + this.dim.L1 * Math.cos(ths) + this.dim.L2 * Math.cos(ths - 0.5 * g.knT);
      y = Math.max(yp, lerp(this.yT, ys, uf) + g.air * Math.sin(Math.PI * uf));
    } else this.yT = yp;
    this.y = dt > 0 ? Math.max(yp, this.y + (y - this.y) * Math.min(1, dt * 30)) : y;
    B.hips.position.y = this.y;
  }
  // 蹴っているときの、地面に着いている足（右足で書いた ground を、左足のときは入れ替える）
  groundMode() {
    const k = this.k, G = k.d.ground, sw = (x) => (k.left && (x === 'L' || x === 'R') ? (x === 'L' ? 'R' : 'L') : x);
    let i = -1; for (let j = 0; j < G.length; j++) if (k.t >= G[j][0]) i = j;
    if (i < 0) return null;
    const [t0, m, hop = 0] = G[i], t1 = G[i + 1]?.[0] ?? k.d.dur, nx = G[i + 1]?.[1];
    if (m === 'both') return { i, both: true };
    if (m === 'air') return { i, air: true, t0, t1, hop, next: nx === 'L' || nx === 'R' ? sw(nx) : null };
    return { i, side: sw(m) };
  }
  // 足を地面に固定する：着いた瞬間の位置を覚え、そこからずれた分を slide に入れる（呼ぶ側が root を戻す）
  footLock(side, seg) {
    this.root.updateMatrixWorld(true);
    V.set(...SOLE[1]).applyMatrix4(this.B['foot' + side].matrixWorld);
    if (!this.lock || this.lock.seg !== seg) this.lock = { seg, side, x: V.x, z: V.z };
    else this._slide.set(V.x - this.lock.x, 0, V.z - this.lock.z);
  }
  // 低いほうの足の裏が地面に着くよう、腰の高さを合わせる（side を渡すと、その足だけで決める）
  plant(only) {
    const B = this.B; let lo = 9;
    B.hips.position.y = this.dim.hy; B.hips.updateMatrix();
    for (const s of only ? [only] : ['L', 'R']) {
      const a = B['leg' + s], b = B['shin' + s], f = B['foot' + s];
      a.updateMatrix(); b.updateMatrix(); f.updateMatrix();
      M.multiplyMatrices(B.hips.matrix, a.matrix).multiply(b.matrix).multiply(f.matrix);
      const e = M.elements;
      for (const [x, y, z] of SOLE) lo = Math.min(lo, e[1] * x + e[5] * y + e[9] * z + e[13]);
    }
    return this.dim.hy - lo;
  }
}
