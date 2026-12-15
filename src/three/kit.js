// 選手のテクスチャ：シャツ（柄・背番号・名前）、顔と髪の生え際、色見本を1枚に描く
// 割り付けは body.js と共有（上半分＝シャツを一周。x=0 と 1 が右わき、0.25 が前の中心、0.5 が左わき、0.75 が背中の中心）
import * as THREE from 'three';
import { canvas2d, canvasTex } from './util.js';
import { PALETTE, SHIRT_Y, HEAD_Y, GUTTER } from './body.js';

const FONT = (px, w = 700) => `${w} ${px}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`;
const rgb = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

// グレーの画像（白＝塗る）を、透明度の画像に直す。大きさごとに一度だけ作って使い回す
const masks = new WeakMap();
function alphaMask(img, w, h) {
  let by = masks.get(img); if (!by) masks.set(img, (by = new Map()));
  const key = w + 'x' + h; if (by.has(key)) return by.get(key);
  const c = canvas2d(w, h), g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const v = (a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11) * (a[i + 3] / 255); a[i] = a[i + 1] = a[i + 2] = 255; a[i + 3] = v; }
  g.putImageData(d, 0, 0); by.set(key, c); return c;
}

export function paintKit(c, o) {
  const S = c.width, g = c.getContext('2d'), W = S, Hh = S / 2;
  const shirt = o.shirt, shirt2 = o.shirt2 || o.trim, trim = o.trim, ink = o.ink || '#ffffff';
  const M = GUTTER * S;                                                            // 区画のすき間（px）
  const sy = (m) => (Hh - M) * (1 - (m - SHIRT_Y[0]) / (SHIRT_Y[1] - SHIRT_Y[0]));   // 高さ(m) → シャツ上のy
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S);

  // ---- シャツ ----
  g.fillStyle = shirt; g.fillRect(0, 0, W, Hh);
  if (o.pattern === 'stripes') { g.fillStyle = shirt2; const n = 12; for (let i = 0; i < n; i += 2) g.fillRect(((i + 0.5) * W) / n, 0, W / n, Hh); }
  if (o.pattern === 'hoops') { g.fillStyle = shirt2; const h = (Hh - sy(1.44)) / 7; for (let i = 0; i < 7; i += 2) g.fillRect(0, sy(1.44) + h * i, W, h); }
  if (o.pattern === 'yoke') { g.fillStyle = shirt2; g.fillRect(0, 0, W, sy(1.40)); }
  if (o.pattern === 'band') { g.fillStyle = shirt2; g.fillRect(0, sy(1.36), W, sy(1.24) - sy(1.36)); }
  // わきのライン、えり
  g.fillStyle = trim;
  for (const x of [0, 0.5, 1]) g.fillRect(x * W - W * 0.006, sy(1.40), W * 0.012, Hh);
  g.fillRect(0, 0, W, sy(1.515));
  // 布の陰影：わきの下と腰まわりを少し暗く、肩と胸を少し明るく
  for (const x of [0, 0.5, 1]) { const gr = g.createLinearGradient((x - 0.11) * W, 0, (x + 0.11) * W, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect((x - 0.11) * W, sy(1.44), 0.22 * W, Hh); }
  { const gr = g.createLinearGradient(0, 0, 0, Hh); gr.addColorStop(0, 'rgba(255,255,255,0.07)'); gr.addColorStop(0.45, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.13)'); g.fillStyle = gr; g.fillRect(0, 0, W, Hh); }
  // 文字：胴は横に長く引き伸ばされて巻かれるので、横を 1.2 倍にして描く
  const text = (str, cx, m, hM, opt = {}) => {
    const px = ((sy(m - hM / 2) - sy(m + hM / 2)) / 0.72) | 0;
    g.save(); g.translate(cx, sy(m - hM / 2)); g.scale(1.2, 1); g.font = FONT(px); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (opt.spacing && 'letterSpacing' in g) g.letterSpacing = `${px * opt.spacing}px`;
    if (o.pattern === 'stripes' || o.pattern === 'hoops' || opt.outline) { g.lineJoin = 'round'; g.lineWidth = px * 0.16; g.strokeStyle = opt.outline || shirt; g.strokeText(str, 0, 0); }
    g.fillStyle = ink; g.fillText(str, 0, 0); g.restore();
  };
  if (o.num != null) {
    text(String(o.num), 0.75 * W, 1.29, 0.20);                                  // 背番号
    text(String(o.num), 0.25 * W, 1.275, 0.085);                                 // 胸番号
  }
  if (o.name) text(o.name, 0.75 * W, 1.428, 0.036, { spacing: 0.12 });
  // 胸のマーク（オリジナルの盾。実在のエンブレムは使わない）
  { const x = 0.312 * W, y = sy(1.385), r = W * 0.011; g.fillStyle = ink; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y - r); g.lineTo(x + r, y + r * 0.3); g.lineTo(x, y + r * 1.3); g.lineTo(x - r, y + r * 0.3); g.closePath(); g.fill(); }

  // ---- 頭（正面が真ん中）----
  const hx0 = 0, hy0 = S / 2, hw = S / 2, hh = S / 4, fx = hx0 + hw / 2;
  const hy = (m) => hy0 + M + (hh - 2 * M) * (1 - (m - HEAD_Y[0]) / (HEAD_Y[1] - HEAD_Y[0]));
  const ax = (a) => fx + (a / (Math.PI * 2)) * (hw - 2 * M);                     // 正面からの角度 → x
  g.fillStyle = o.skin; g.fillRect(hx0, hy0, hw, hh);
  { const gr = g.createLinearGradient(0, hy(1.66), 0, hy(1.572)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,20,10,0.22)'); g.fillStyle = gr; g.fillRect(hx0, hy(1.66), hw, hy(1.572) - hy(1.66)); }
  // 顔の描き込み：外で作った画像（o.headDetail＝凹凸の明暗をソフトライトで、o.face＝目・まゆ・唇、o.beard＝ひげ）があればそれを重ねる。
  // なければ簡単な目・まゆ・口を描く（遠目でも顔に見える程度）。画像は頭の区画（すき間も含む）にそのまま重なる大きさで作ってある
  const layer = (img, op) => { if (!img) return; g.save(); g.globalCompositeOperation = op; g.drawImage(img, hx0, hy0, hw, hh); g.restore(); };
  layer(o.headDetail, 'soft-light');
  if (o.face) layer(o.face, 'source-over');
  else {
    const u = hw / 256;
    for (const s of [-1, 1]) {
      const ex = ax(s * 0.415), ey = hy(1.703);
      g.fillStyle = '#f4efe9'; g.beginPath(); g.ellipse(ex, ey, 5.0 * u, 2.2 * u, 0, 0, 7); g.fill();
      g.fillStyle = '#2a1a12'; g.beginPath(); g.arc(ex, ey, 2.1 * u, 0, 7); g.fill();
      g.strokeStyle = mix(o.skin, '#1a0f0a', 0.7); g.lineWidth = 1.3 * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - 5.4 * u, ey - 1.4 * u); g.quadraticCurveTo(ex, ey - 3.6 * u, ex + 5.4 * u, ey - 1.4 * u); g.stroke();
      g.strokeStyle = mix(o.hair, '#120c08', 0.3); g.lineWidth = 2.6 * u; g.beginPath(); g.moveTo(ax(s * 0.19), hy(1.722)); g.quadraticCurveTo(ax(s * 0.42), hy(1.731), ax(s * 0.66), hy(1.722)); g.stroke();
    }
    g.strokeStyle = mix(o.skin, '#5a1f1a', 0.55); g.lineWidth = 1.6 * u; g.beginPath(); g.moveTo(ax(-0.21), hy(1.628)); g.quadraticCurveTo(ax(0), hy(1.624), ax(0.21), hy(1.628)); g.stroke();
  }
  layer(o.beard, 'source-over');
  // 地肌に見える髪（刈り上げ・もみあげ・生え際）：髪型ごとの画像（o.scalp：白＝髪の色）があればそれで塗る
  if (o.scalp) {
    const m = alphaMask(o.scalp, hw, hh), t = canvas2d(hw, hh), tg = t.getContext('2d');
    tg.fillStyle = o.hair; tg.fillRect(0, 0, hw, hh); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(m, 0, 0);
    g.drawImage(t, hx0, hy0);
  } else {
  // 髪の生え際：ひたい → こめかみ → もみあげ → 耳の後ろ → えりあし
  const line = [[0, 1.758], [0.45, 1.757], [0.8, 1.748], [1.0, 1.722], [1.12, 1.690], [1.2, 1.668], [1.34, 1.664], [1.42, 1.700], [1.62, 1.712], [1.86, 1.690], [2.1, 1.655], [2.5, 1.632], [Math.PI, 1.628]];
  g.fillStyle = o.hairStyle === 'buzz' ? mix(o.hair, o.skin, 0.28) : o.hair;
  g.beginPath(); g.moveTo(hx0, hy0);
  for (let i = line.length - 1; i >= 0; i--) g.lineTo(ax(-line[i][0]), hy(line[i][1]));
  for (let i = 1; i < line.length; i++) g.lineTo(ax(line[i][0]), hy(line[i][1]));
  g.lineTo(hx0 + hw, hy0); g.closePath(); g.fill();
  }

  // 予備の区画：となりへにじんでも目立たない色で埋めておく
  g.fillStyle = shirt; g.fillRect(S / 2, S / 2, S / 2, S / 4);

  // ---- 色見本 ----
  const gk = !!o.gk, sleeve = o.sleeve || shirt;
  const pal = {
    skin: o.skin, hair: o.hairStyle === 'buzz' ? mix(o.hair, o.skin, 0.28) : o.hair, shorts: o.shorts, socks: o.socks, boots: o.boots || '#f2f2f2',
    sleeve, cuff: trim, upperArm: gk || o.longSleeve ? sleeve : o.skin, forearm: gk || o.longSleeve ? sleeve : o.skin, hand: gk ? (o.glove || '#f4f4f4') : o.skin,
    shortsTrim: o.shortsTrim || o.shorts, sockTrim: o.sockTrim || o.socks, ear: mix(o.skin, '#7a3b2a', 0.12),
    bootSole: o.bootSole || mix(o.boots || '#f2f2f2', '#1a1a1a', 0.55), bootAccent: o.bootAccent || mix(o.boots || '#f2f2f2', '#1a1a1a', 0.25), spare: '#808080',
  };
  PALETTE.forEach((n, i) => { g.fillStyle = pal[n] || '#ff00ff'; g.fillRect(((i % 8) * S) / 8, (i < 8 ? 0.75 : 0.875) * S, S / 8, S / 8); });
  return c;
}

// 背番号の書体（Oswald）が読み込まれる前に描いた分は、読み込み後に描き直す
let fontReady = typeof document === 'undefined' || !document.fonts ? Promise.resolve() : document.fonts.load(FONT(64)).catch(() => {});
let fontLoaded = false; fontReady.then(() => { fontLoaded = true; });

export function kitTexture(o, res = 512) {
  const c = canvas2d(res, res); paintKit(c, o);
  const t = canvasTex(c);
  if (!fontLoaded) fontReady.then(() => { paintKit(c, o); t.needsUpdate = true; });
  return t;
}
