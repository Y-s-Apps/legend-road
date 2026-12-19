// スタジアム：ピッチ、ゴール、一周のスタンドと観客、屋根と照明、広告ボード、光、空と天気（opt.night・opt.weather。試合の画面だけ。ほかはいつものナイター）
// 座標：x が左右（−34〜34）、z が前後（−52.5〜52.5、攻撃方向は −z）、y が高さ（m）
import * as THREE from 'three';
import { rnd, canvas2d, canvasTex } from './util.js';

export const PITCH = { W: 68, L: 105 };

// 空と光（仕様書「晴れ・曇り・雨・雪。18時以降のキックオフはナイター」）：sky＝空の上・中・下の色、fog＝霧の色と始まり・終わり、hemi＝空と地面の照り返し、sun＝主な光（昼は太陽、夜は照明）、
//   lamps＝屋根の照明の光り方（0＝消える。昼の雨・雪は試合の照明をつける）、wet＝ぬれた芝（つやと暗さ）
const SKY = {
  night: { sky: ['#0a1630', '#142a52', '#27406e'], fog: [0x0a1222, 90, 300], hemi: [0xcfe0ff, 0x24402c, 1.25], sun: [0xffffff, 2.1], fill: 0.7, lamps: 1 },
  'night-cloud': { sky: ['#0b1220', '#18233a', '#2a3650'], fog: [0x0e1422, 80, 280], hemi: [0xcfdcf2, 0x24402c, 1.2], sun: [0xffffff, 2.0], fill: 0.7, lamps: 1 },
  'night-rain': { sky: ['#070b14', '#101828', '#1e2a40'], fog: [0x141c2a, 45, 210], hemi: [0xc0cee6, 0x223a2a, 1.1], sun: [0xf4f7ff, 1.9], fill: 0.6, lamps: 1, wet: 1 },
  'night-snow': { sky: ['#0d1322', '#1d2638', '#36415a'], fog: [0x2a3244, 40, 200], hemi: [0xdfe6f4, 0x3a4a44, 1.35], sun: [0xf4f7ff, 1.9], fill: 0.7, lamps: 1 },
  sun: { sky: ['#2f6fc4', '#6ea6e4', '#c4dcf2'], fog: [0xb4cbe6, 140, 420], hemi: [0xe2eeff, 0x3c5a30, 1.15], sun: [0xfff0d8, 2.7], fill: 0.45, lamps: 0 },
  cloud: { sky: ['#6f7b8a', '#9aa4b1', '#c3c9d1'], fog: [0xaab2bc, 110, 360], hemi: [0xe8edf3, 0x3c5034, 1.6], sun: [0xf2f4f8, 1.0], fill: 0.55, lamps: 0, soft: 1 },
  rain: { sky: ['#465060', '#646e7c', '#868f9b'], fog: [0x6e7784, 50, 240], hemi: [0xd2dae6, 0x34482e, 1.45], sun: [0xeef2f8, 0.8], fill: 0.5, lamps: 0.55, soft: 1, wet: 1 },
  snow: { sky: ['#8c96a3', '#b6bec8', '#dde1e6'], fog: [0xcdd2d9, 45, 220], hemi: [0xf0f3f8, 0x5a6a60, 1.7], sun: [0xf4f6fa, 0.9], fill: 0.55, lamps: 0.55, soft: 1 },
};
export const skyKey = (night, weather) => (night ? (weather && weather !== 'sun' ? `night-${weather}` : 'night') : weather && SKY[weather] ? weather : 'sun');

export function buildStadium(scene, opt = {}) {
  const q = opt.quality || 'high';
  const K = SKY[skyKey(opt.night !== false, opt.weather)] || SKY.night;
  const home = opt.homeColors || ['#d0111f', '#a80d18', '#e8323c'];
  const S = q === 'low' ? 10 : 20;
  const { W: PW, L: PL } = PITCH;

  // 空（夜空・青空・くもり空）
  {
    const c = canvas2d(8, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, K.sky[0]); gr.addColorStop(0.5, K.sky[1]); gr.addColorStop(1, K.sky[2]);
    g.fillStyle = gr; g.fillRect(0, 0, 8, 512); scene.background = canvasTex(c);
    scene.fog = new THREE.Fog(K.fog[0], K.fog[1], K.fog[2]);
  }

  // ピッチ（芝の刈り目とライン）
  {
    const c = canvas2d(PW * S, PL * S), g = c.getContext('2d');
    for (let i = 0; i < 20; i++) { g.fillStyle = i % 2 ? '#2c8440' : '#34964a'; g.fillRect(0, i * PL * S / 20, PW * S, PL * S / 20 + 1); }
    const n = q === 'low' ? 20000 : 90000;
    for (let i = 0; i < n; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,220,0.05)' : 'rgba(0,30,0,0.07)'; g.fillRect(rnd() * PW * S, rnd() * PL * S, 2, 4); }
    // ライン（競技規則の寸法。線の幅 12cm、寸法は線の外側まで。spot は直径 22cm）
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.fillStyle = 'rgba(255,255,255,0.95)';
    const LW = 0.12 * S, h = LW / 2; g.lineWidth = LW;
    const cx = PW * S / 2, cy = PL * S / 2, X = (m) => cx + m * S;
    const line = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
    const spot = (x, y) => { g.beginPath(); g.arc(x, y, 0.11 * S, 0, 7); g.fill(); };
    g.strokeRect(h, h, PW * S - LW, PL * S - LW);                                   // タッチライン・ゴールライン
    line([[0, cy], [PW * S, cy]]);                                                     // ハーフウェーライン
    g.beginPath(); g.arc(cx, cy, 9.15 * S - h, 0, 7); g.stroke(); spot(cx, cy);         // センターサークル（半径 9.15m）
    for (const [x, y, a] of [[0, 0, 0], [PW * S, 0, Math.PI / 2], [PW * S, PL * S, Math.PI], [0, PL * S, -Math.PI / 2]]) {
      g.beginPath(); g.arc(x, y, 1 * S - h, a, a + Math.PI / 2); g.stroke();           // コーナーアーク（半径 1m）
    }
    const ARC = Math.asin((5.5 * S - h) / (9.15 * S - h));   // ペナルティアーク：スポット（11m）から半径 9.15m。ペナルティエリアの線（16.5m）の真ん中とちょうど交わる角度
    for (const top of [true, false]) {
      const d = top ? 1 : -1, gy = top ? 0 : PL * S, Y = (m) => gy + d * m * S;
      line([[X(-20.16) + h, Y(0)], [X(-20.16) + h, Y(16.5) - d * h], [X(20.16) - h, Y(16.5) - d * h], [X(20.16) - h, Y(0)]]);   // ペナルティエリア 40.32×16.5
      line([[X(-9.16) + h, Y(0)], [X(-9.16) + h, Y(5.5) - d * h], [X(9.16) - h, Y(5.5) - d * h], [X(9.16) - h, Y(0)]]);       // ゴールエリア 18.32×5.5
      spot(cx, Y(11));
      g.beginPath(); g.arc(cx, Y(11), 9.15 * S - h, top ? ARC : Math.PI + ARC, top ? Math.PI - ARC : -ARC); g.stroke();
    }
    // ぬれた芝（雨）：少し暗く、つやを出す（照明・空が映ってにぶく光る）
    const wet = K.wet ? { color: 0xc4cdc4, roughness: 0.5, metalness: 0.05 } : { roughness: 0.92 };
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: canvasTex(c), ...wet }));
    pitch.position.y = 0.01; pitch.receiveShadow = true; scene.add(pitch);

    const c2 = canvas2d(256, 256), g2 = c2.getContext('2d'); g2.fillStyle = '#2a7f3d'; g2.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) { g2.fillStyle = rnd() < 0.5 ? 'rgba(255,255,220,0.05)' : 'rgba(0,30,0,0.08)'; g2.fillRect(rnd() * 256, rnd() * 256, 2, 4); }
    const t2 = canvasTex(c2, true); t2.repeat.set(14, 18);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(84, 122).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: t2, ...(K.wet ? { color: 0xc4cdc4, roughness: 0.55 } : { roughness: 0.95 }) }));
    apron.receiveShadow = true; scene.add(apron);

    if (q !== 'low') { // 近くで見たときの芝の細かさ
      const dc = canvas2d(256, 256), dg = dc.getContext('2d');
      for (let i = 0; i < 2600; i++) { dg.fillStyle = rnd() < 0.5 ? 'rgba(210,255,170,0.16)' : 'rgba(0,40,10,0.2)'; dg.fillRect(rnd() * 256, rnd() * 256, 1.5, 5 + rnd() * 5); }
      const dt = canvasTex(dc, true); dt.repeat.set(40, 60);
      const det = new THREE.Mesh(new THREE.PlaneGeometry(84, 122).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false }));
      det.position.y = 0.02; scene.add(det);
    }
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 1 }));
    ground.position.y = -0.02; scene.add(ground);
  }

  // ゴール
  const nets = {};   // ゴールのネットの材質（z の向き：'-'・'+'）。自分が GK のとき、手前のネットを薄くする（setNet）
  const goal = (z, dir) => {
    const grp = new THREE.Group(), wm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    // 内寸 7.32×2.44m（ポストの内側どうし、地面からバーの下まで）。ポストとバーは太さ 12cm で、ゴールラインの上に立つ
    for (const x of [-3.72, 3.72]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 12), wm); m.position.set(x, 1.25, 0); m.castShadow = true; grp.add(m); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 7.56, 12).rotateZ(Math.PI / 2), wm); bar.position.y = 2.5; bar.castShadow = true; grp.add(bar);
    const c = canvas2d(128, 128), x = c.getContext('2d'); x.strokeStyle = 'rgba(255,255,255,0.75)'; x.lineWidth = 3;
    for (let i = 0; i <= 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); }
    const net = (w, h, rx, ry, px, py, pz) => {
      const t = canvasTex(c, true); t.repeat.set(w * 2.2, h * 2.2);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      (nets[z < 0 ? '-' : '+'] ||= []).push(m.material);
      m.rotation.set(rx, ry, 0); m.position.set(px, py, pz); grp.add(m);
    };
    net(7.44, 2.5, 0, 0, 0, 1.25, -2 * dir); net(7.44, 2, Math.PI / 2, 0, 0, 2.5, -1 * dir);
    net(2, 2.5, 0, Math.PI / 2, -3.72, 1.25, -1 * dir); net(2, 2.5, 0, Math.PI / 2, 3.72, 1.25, -1 * dir);
    grp.position.z = z - Math.sign(z) * 0.06; scene.add(grp);   // ゴールラインの真ん中（ピッチの端から 6cm 内側）
  };
  goal(-PL / 2, 1); goal(PL / 2, -1);

  // スタンド：角の丸い長方形を一周する帯を重ねて作る
  const A = 44, B = 62, R = 18, NC = 10;
  const ringPts = (d) => {
    const pts = [], cs = [[A - R, -(B - R), -Math.PI / 2], [A - R, B - R, 0], [-(A - R), B - R, Math.PI / 2], [-(A - R), -(B - R), Math.PI]];
    for (const [cx, cz, a0] of cs) for (let i = 0; i <= NC; i++) { const a = a0 + (i / NC) * Math.PI / 2; pts.push([cx + Math.cos(a) * (R + d), cz + Math.sin(a) * (R + d)]); }
    pts.push(pts[0]); return pts;
  };
  const band = (d0, y0, d1, y1, mat, uScale, vRep) => {
    const p0 = ringPts(d0), p1 = ringPts(d1), pm = ringPts((d0 + d1) / 2), pos = [], uv = [], idx = []; let u = 0;
    for (let i = 0; i < p0.length; i++) {
      if (i) u += Math.hypot(pm[i][0] - pm[i - 1][0], pm[i][1] - pm[i - 1][1]);
      pos.push(p0[i][0], y0, p0[i][1], p1[i][0], y1, p1[i][1]); uv.push(u / uScale, 0, u / uScale, vRep);
      if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); scene.add(m); return m;
  };
  {
    const c = canvas2d(512, 512), g = c.getContext('2d'); g.fillStyle = '#141a26'; g.fillRect(0, 0, 512, 512);
    const cols = [...home, ...home, '#f2f2f2', '#16161a', '#c9a227'], skins = ['#e8c4a0', '#d9a77f', '#f0d2b4', '#b98562'];
    for (let r = 0; r < 26; r++) for (let s = 0; s < 37; s++) {
      if (rnd() < 0.07) continue;
      const x = s * 14 + (r % 2) * 7 + rnd() * 3, y = r * 20 + 4;
      g.fillStyle = cols[(rnd() * cols.length) | 0]; g.fillRect(x, y + 7, 11, 12);
      g.fillStyle = skins[(rnd() * 4) | 0]; g.beginPath(); g.arc(x + 5.5, y + 4, 4, 0, 7); g.fill();
      if (rnd() < 0.5) { g.fillStyle = '#1a1512'; g.beginPath(); g.arc(x + 5.5, y + 2.5, 4, Math.PI, 0); g.fill(); }
    }
    const crowd = (v) => { const t = canvasTex(c, true); t.repeat.set(1, v); return new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, color: 0x9c9c9c }); };
    const dark = new THREE.MeshStandardMaterial({ color: 0x10151f, roughness: 0.9, side: THREE.DoubleSide });
    band(0, 0, 0, 2.2, dark, 20, 1);                 // 最前列の壁
    band(0, 2.2, 15, 10.5, crowd(1.4), 19, 1);       // 1階席
    band(15, 10.5, 15, 13.5, dark, 20, 1);           // 中間の壁
    band(15.5, 13.5, 38, 34, crowd(2.4), 19, 1);     // 2階席
    band(38, 34, 38, 38, dark, 20, 1);               // 外壁
    const rc = canvas2d(256, 64), rg = rc.getContext('2d'); rg.fillStyle = '#3b4658'; rg.fillRect(0, 0, 256, 64);
    rg.fillStyle = '#566379'; rg.fillRect(0, 0, 10, 64); rg.fillRect(128, 0, 10, 64); rg.fillStyle = '#4a566b'; rg.fillRect(0, 28, 256, 5);
    band(21, 40, 39, 37.5, new THREE.MeshBasicMaterial({ map: canvasTex(rc, true), side: THREE.DoubleSide }), 12, 1); // 屋根
    const lc = canvas2d(1024, 32), lg = lc.getContext('2d'); lg.fillStyle = '#b3121f'; lg.fillRect(0, 0, 1024, 32);
    lg.fillStyle = '#fff'; lg.font = 'bold 22px sans-serif';
    for (let i = 0; i < 4; i++) lg.fillText('LEGEND ROAD   ★   WE ARE ONE   ★', 20 + i * 520, 24);
    band(14.9, 11.2, 14.9, 12.6, new THREE.MeshBasicMaterial({ map: canvasTex(lc, true), side: THREE.DoubleSide }), 60, 1); // 帯状のLED
    band(21, 39.7, 22.6, 39.5, new THREE.MeshBasicMaterial({ color: K.lamps ? 0xffffff : 0x9aa3b2, side: THREE.DoubleSide, fog: false }), 20, 1); // 屋根の照明（昼で消えているときは灰色）
    const gc = canvas2d(128, 128), gg = gc.getContext('2d'), rgr = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
    rgr.addColorStop(0, 'rgba(255,255,255,1)'); rgr.addColorStop(0.2, 'rgba(225,235,255,0.55)'); rgr.addColorStop(1, 'rgba(200,220,255,0)');
    gg.fillStyle = rgr; gg.fillRect(0, 0, 128, 128); const gt = canvasTex(gc);
    const ring = ringPts(21.5);
    for (let i = 0; i < ring.length - 1 && K.lamps; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.9 * K.lamps }));
      sp.position.set(ring[i][0], 39.3, ring[i][1]); sp.scale.setScalar(i % 2 ? 9 : 16); scene.add(sp);
    }
  }

  // 広告ボード（架空の名前だけ）
  {
    const c = canvas2d(2048, 64), g = c.getContext('2d'), names = ['LEGEND ROAD', 'SOI SPORTS', 'YUTY DRINK', 'NIGHT GAME TV', 'KICKOFF BANK', 'J CAREER'];
    const bg = ['#0d2d6b', '#ffffff', '#111111', '#0b6b3a', '#ffffff', '#7a0d17'], fg = ['#ffffff', '#b3121f', '#f5c451', '#ffffff', '#0d2d6b', '#ffffff'];
    g.font = 'bold 40px sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center';
    for (let i = 0; i < 6; i++) { g.fillStyle = bg[i]; g.fillRect(i * 341.4, 0, 342, 64); g.fillStyle = fg[i]; g.fillText(names[i], i * 341.4 + 170, 34); }
    const board = (w, x, z, ry) => {
      const t = canvasTex(c, true); t.repeat.set(w / 60, 1);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1), new THREE.MeshBasicMaterial({ map: t }));
      m.position.set(x, 0.5, z); m.rotation.y = ry; scene.add(m);
    };
    board(60, 0, -PL / 2 - 5.5, 0); board(60, 0, PL / 2 + 5.5, Math.PI); board(100, -PW / 2 - 4.5, 0, Math.PI / 2); board(100, PW / 2 + 4.5, 0, -Math.PI / 2);
  }

  // 光（ナイターは照明、昼は太陽。くもり・雨・雪は太陽が弱く、まわりの光が強い＝影がうすい）
  scene.add(new THREE.HemisphereLight(K.hemi[0], K.hemi[1], K.hemi[2]));
  const sun = new THREE.DirectionalLight(K.sun[0], K.sun[1]);
  sun.castShadow = q !== 'low';
  sun.shadow.mapSize.set(q === 'high' ? 2048 : 1024, q === 'high' ? 2048 : 1024);
  Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 200 });
  sun.shadow.bias = -0.0005; sun.shadow.radius = K.soft ? 6 : 3;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe8ff, K.fill); fill.position.set(40, 50, -30); scene.add(fill);
  // 昼の太陽はもっと高く、横から（夕方のように長い影にしない）
  const aimLight = opt.night === false ? (x, z) => { sun.position.set(x - 22, 85, z + 18); sun.target.position.set(x, 0, z); } : (x, z) => { sun.position.set(x - 28, 70, z + 34); sun.target.position.set(x, 0, z); };
  aimLight(0, 0);
  const fx = opt.weather === 'rain' || opt.weather === 'snow' ? makePrecip(scene, opt.weather, q, opt.night !== false) : null;
  const setNet = (side, a) => { for (const m of nets[side] || []) if (m.opacity !== a) m.opacity = a; };
  return { aimLight, setNet, fx: fx ? (dt, cam) => fx(dt, cam) : null };
}

// 雨・雪：カメラのまわり（横 ±R m・高さ 0〜H m）に粒を置き、落として、はみ出たら反対側へ戻す。粒は Points（1回の描画）。雨は縦長の筋の絵、雪は丸い粒
function makePrecip(scene, kind, q, night) {
  const rain = kind === 'rain', n = (rain ? { high: 2200, mid: 1400, low: 700 } : { high: 1600, mid: 1000, low: 500 })[q] || 1400, R = 24, H = 20;
  const c = canvas2d(32, 64), g = c.getContext('2d');
  if (rain) { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0.2)'); g.strokeStyle = gr; g.lineWidth = 2.2; g.beginPath(); g.moveTo(18, 0); g.lineTo(14, 64); g.stroke(); }
  else { const gr = g.createRadialGradient(16, 32, 0, 16, 32, 12); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 64); }
  const tex = canvasTex(c), pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() * 2 - 1) * R; pos[i * 3 + 1] = rnd() * H; pos[i * 3 + 2] = (rnd() * 2 - 1) * R; seed[i] = rnd() * 6.28; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ map: tex, size: rain ? 0.55 : 0.3, sizeAttenuation: true, transparent: true, depthWrite: false, opacity: rain ? (night ? 0.58 : 0.5) : 0.95, color: rain ? (night ? 0xc8d6f0 : 0xdfe6ef) : 0xffffff });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  const vy = rain ? 13 : 1.3, vx = rain ? 1.4 : 0.3;
  let t = 0;
  return (dt, cam) => {
    t += dt; const cx = cam.position.x, cz = cam.position.z;
    for (let i = 0; i < n; i++) {
      const k = i * 3; let x = pos[k] + vx * dt + (rain ? 0 : Math.sin(t * 1.3 + seed[i]) * 0.5 * dt), y = pos[k + 1] - vy * dt * (rain ? 1 : 0.7 + 0.3 * Math.sin(seed[i])), z = pos[k + 2];
      if (y < 0) y += H;
      if (x - cx > R) x -= 2 * R; else if (x - cx < -R) x += 2 * R;
      if (z - cz > R) z -= 2 * R; else if (z - cz < -R) z += 2 * R;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

// 選手作成の画面（顔・全身のアップ）の光（2026-12-18、ゆうてぃー「のっぺり」）：スタジアムの太陽は選手の後ろにあるので、
//   顔は空と芝の照り返しだけで照らされ、陰影がなくなっていた。顔を左前の上から照らす暖かい光を足す（太陽は後ろからのふちの光になる）。
//   x・z は選手の位置（−z を向いて立つ）。影は落とさない（軽さのため。くぼみの陰は顔の画像と頂点の陰）
export function portraitLight(scene) {
  //   反対の前からは弱い光（影の側のほおが濁らないように）
  const key = new THREE.DirectionalLight(0xffe6cf, 0), fill = new THREE.DirectionalLight(0xe8eeff, 0);
  scene.add(key, key.target, fill, fill.target);
  return (on, x = 0, z = 0) => {
    key.intensity = on ? 1.15 : 0; key.position.set(x + 2.6, 2.6, z - 2.0); key.target.position.set(x, 1.55, z);
    fill.intensity = on ? 0.45 : 0; fill.position.set(x - 2.4, 1.9, z - 2.4); fill.target.position.set(x, 1.6, z);
  };
}
