// 選手のテクスチャ：シャツ（柄・背番号・名前）、顔と髪の生え際、色見本を1枚に描く
// 割り付けは body.js と共有（上半分＝シャツを一周。x=0 と 1 が右わき、0.25 が前の中心、0.5 が左わき、0.75 が背中の中心）
import * as THREE from 'three';
import { canvas2d, canvasTex } from './util.js';
import { PALETTE, SHIRT_Y, HEAD_Y, GUTTER } from './body.js';
import { BROW_SHAPES, HAIRLINES } from './looks.js';

const FONT = (px, w = 700) => `${w} ${px}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`;
const rgb = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

// 透明つきの画像を、透明なところを中立のグレー（128）にした不透明な画像にする（ソフトライトで重ねるため）
const opq = new WeakMap();
function opaque(img) {
  if (opq.has(img)) return opq.get(img);
  const c = canvas2d(img.width, img.height), g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
  opq.set(img, c); return c;
}

// 髪の毛流れの切り抜き（alphaMap）：色の画像と同じ割り付けの白い画像に、hairtex の区画だけ o.hairStrands の透明度を描く。
// 色の画像は不透明のまま（透明にすると、ふちが黒くにじむ）。毛流れの画像ごとに1枚を全選手で共有する
const strands = new Map();
export function strandAlpha(img, { flipY = false, res = 1024 } = {}) {
  const key = img ? img : 'none'; let by = strands.get(key); if (!by) strands.set(key, (by = new Map()));
  const k2 = `${flipY}|${res}`; if (by.has(k2)) return by.get(k2);
  const c = canvas2d(res, res), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, res, res);
  if (img) {
    const x0 = res / 2, y0 = res / 2, w = res / 4, h = res / 4, t = canvas2d(w, h), tg = t.getContext('2d');
    tg.drawImage(img, 0, 0, w, h); const d = tg.getImageData(0, 0, w, h), a = d.data;
    for (let i = 0; i < a.length; i += 4) { a[i] = a[i + 1] = a[i + 2] = a[i + 3]; a[i + 3] = 255; }
    tg.putImageData(d, 0, 0); g.drawImage(t, x0, y0);
  }
  const tex = new THREE.CanvasTexture(c); tex.flipY = flipY; tex.colorSpace = THREE.NoColorSpace;
  by.set(k2, tex); return tex;
}

// グレーの画像（白＝塗る）を、透明度の画像に直す。大きさごとに一度だけ作って使い回す
const masks = new WeakMap();
// ch：0・1・2 なら その色（赤・緑・青）だけをマスクにする（1枚の画像に3つの形を入れたもの：brows_thin・brows_thick・hairline）
function alphaMask(img, w, h, ch = -1) {
  let by = masks.get(img); if (!by) masks.set(img, (by = new Map()));
  const key = w + 'x' + h + ':' + ch; if (by.has(key)) return by.get(key);
  const c = canvas2d(w, h), g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const v = (ch >= 0 ? a[i + ch] : a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11) * (a[i + 3] / 255); a[i] = a[i + 1] = a[i + 2] = 255; a[i + 3] = v; }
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
  // 文字：胴は横に長く引き伸ばされて巻かれるので、横を 1.2 倍にして描く。
  // 高さ（m）の帯 [m − hM/2, m + hM/2] に、字の本当の上下（measureText）をぴったり合わせる（フォントで字の高さがちがっても、背番号と名前が重ならない）。
  // 幅は maxW（画像の幅に対する割合）まで。長い名前は横だけ詰める
  const text = (str, cx, m, hM, opt = {}) => {
    const y0 = sy(m - hM / 2), band = y0 - sy(m + hM / 2), px = Math.max(8, Math.round(band / 0.72));
    g.save(); g.font = FONT(px); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const sp = opt.spacing && 'letterSpacing' in g ? px * opt.spacing : 0; if (sp) g.letterSpacing = `${sp}px`;
    const mt = g.measureText(str), asc = mt.actualBoundingBoxAscent || px * 0.72, dsc = Math.max(0, mt.actualBoundingBoxDescent || 0);
    const w = Math.max(1, mt.width - sp), k = band / Math.max(1, asc + dsc), sx = Math.min(1.2 * k, opt.maxW ? (opt.maxW * W) / w : Infinity);
    g.translate(cx, y0 - dsc * k); g.scale(sx, k);
    if (o.pattern === 'stripes' || o.pattern === 'hoops' || opt.outline) { g.lineJoin = 'round'; g.lineWidth = px * 0.16; g.strokeStyle = opt.outline || shirt; g.strokeText(str, -w / 2, 0); }
    g.fillStyle = ink; g.fillText(str, -w / 2, 0); g.restore();
  };
  if (o.num != null) {
    text(String(o.num), 0.75 * W, 1.25, 0.19, { maxW: 0.2 });                   // 背番号（1.155〜1.345m）
    text(String(o.num), 0.25 * W, 1.275, 0.085, { maxW: 0.08 });                 // 胸番号
  }
  if (o.name) text(o.name, 0.75 * W, 1.40, 0.046, { spacing: 0.1, maxW: 0.22 }); // 名前（1.377〜1.423m。背番号の上 3cm あける。15文字まで横につめる）
  // 胸のマーク（オリジナルの盾。実在のエンブレムは使わない）
  { const x = 0.312 * W, y = sy(1.385), r = W * 0.011; g.fillStyle = ink; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y - r); g.lineTo(x + r, y + r * 0.3); g.lineTo(x, y + r * 1.3); g.lineTo(x - r, y + r * 0.3); g.closePath(); g.fill(); }

  // ---- 頭（正面が真ん中）----
  const hx0 = 0, hy0 = S / 2, hw = S / 2, hh = S / 4, fx = hx0 + hw / 2;
  const hy = (m) => hy0 + M + (hh - 2 * M) * (1 - (m - HEAD_Y[0]) / (HEAD_Y[1] - HEAD_Y[0]));
  const ax = (a) => fx + (a / (Math.PI * 2)) * (hw - 2 * M);                     // 正面からの角度 → x
  // 地の肌は首（色見本の肌）と同じ色のまま。あごの下に影の帯を描くと、首とのさかい目が「お面のふち」に見えるので描かない（影は形と光で出す）
  g.fillStyle = o.skin; g.fillRect(hx0, hy0, hw, hh);
  // 顔の描き込み：外で作った画像（o.headDetail＝凹凸の明暗をソフトライトで、o.face＝目・まゆ・唇、o.beard＝ひげ）があればそれを重ねる。
  // なければ簡単な目・まゆ・口を描く（遠目でも顔に見える程度）。画像は頭の区画（すき間も含む）にそのまま重なる大きさで作ってある
  const layer = (img, op) => { if (!img) return; g.save(); g.globalCompositeOperation = op; g.drawImage(img, hx0, hy0, hw, hh); g.restore(); };
  // 2026-12-18（ゆうてぃー「肌の細かい影や暗い AO を弱めて、顔全体が明るくクリーンに」）：くぼみの明暗と色ムラは半分の濃さで重ねる
  if (o.headDetail) { g.save(); g.globalAlpha = o.detailAlpha ?? 0.5; g.globalCompositeOperation = 'soft-light'; g.drawImage(o.headDetail, hx0, hy0, hw, hh); g.restore(); }
  if (o.face) {
    layer(o.face, 'source-over');
    if (o.brows) {
      // まゆの作り分け（2026-12-18）：o.brow＝{ shape: 'straight'|'arch'|'down', thick: 0|1, dens: 濃さ（0.6〜1）, dy: 上下（mm。＋で上＝目から遠い） }。なければ いままでの brows.png
      const b = o.brow, src = b && (b.thick ? o.browsThick : o.browsThin), ch = src ? Math.max(0, BROW_SHAPES.indexOf(b.shape)) : -1;
      const m = alphaMask(src || o.brows, hw, hh, ch), t = canvas2d(hw, hh), tg = t.getContext('2d');
      tg.fillStyle = o.browColor || mix(o.hair || '#1c1612', '#17110c', 0.42); tg.fillRect(0, 0, hw, hh);
      tg.globalCompositeOperation = 'destination-in'; tg.drawImage(m, 0, 0);
      const dy = src ? -((b.dy || 0) / 1000) * (hh - 2 * M) / (HEAD_Y[1] - HEAD_Y[0]) : 0;
      g.save(); if (src) g.globalAlpha = Math.max(0.3, Math.min(1, b.dens ?? 1)); g.drawImage(t, hx0, hy0 + dy); g.restore();
    } else {
      const u = hw / 256;
      for (const s of [-1, 1]) {
        g.strokeStyle = o.browColor || mix(o.hair || '#1c1612', '#120c08', 0.35); g.lineWidth = 2.6 * u; g.lineCap = 'round';
        g.beginPath(); g.moveTo(ax(s * 0.19), hy(1.700)); g.quadraticCurveTo(ax(s * 0.40), hy(1.706), ax(s * 0.62), hy(1.698)); g.stroke();
      }
    }
  } else {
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
    // 生え際の形（2026-12-18、ゆうてぃー「全員おでこ全開」）：o.hairline＝'m'|'straight'|'round'。ひたいを 6〜9mm 下げる（地肌に見える髪。3D の髪はそのまま）
    const hi = o.hairlineImg && HAIRLINES.indexOf(o.hairline);
    if (hi >= 0) {
      const hm = alphaMask(o.hairlineImg, hw, hh, hi), u = canvas2d(hw, hh), ug = u.getContext('2d');
      ug.fillStyle = o.hairStyle === 'buzz' ? mix(o.hair, o.skin, 0.2) : o.hair; ug.fillRect(0, 0, hw, hh); ug.globalCompositeOperation = 'destination-in'; ug.drawImage(hm, 0, 0);
      g.save(); g.globalAlpha = o.hairStyle === 'buzz' ? 0.8 : 1; g.drawImage(u, hx0, hy0); g.restore();
    }
  } else {
  // 髪の生え際：ひたい → こめかみ → もみあげ → 耳の後ろ → えりあし
  const line = [[0, 1.758], [0.45, 1.757], [0.8, 1.748], [1.0, 1.722], [1.12, 1.690], [1.2, 1.668], [1.34, 1.664], [1.42, 1.700], [1.62, 1.712], [1.86, 1.690], [2.1, 1.655], [2.5, 1.632], [Math.PI, 1.628]];
  g.fillStyle = o.hairStyle === 'buzz' ? mix(o.hair, o.skin, 0.28) : o.hair;
  g.beginPath(); g.moveTo(hx0, hy0);
  for (let i = line.length - 1; i >= 0; i--) g.lineTo(ax(-line[i][0]), hy(line[i][1]));
  for (let i = 1; i < line.length; i++) g.lineTo(ax(line[i][0]), hy(line[i][1]));
  g.lineTo(hx0 + hw, hy0); g.closePath(); g.fill();
  }

  // 右の真ん中（v1.2）：左半分＝髪の毛流れ（hairtex）、右半分＝目（eyes）
  // 髪の毛流れ：o.hairStrands（グレー＝明暗。128 が髪の色そのまま）を髪の色にソフトライトで重ねる。透けるところは別の画像（strandAlpha）で切り抜く
  {
    const x0 = S / 2, y0 = S / 2, w = S / 4, h = S / 4, hc = o.hairStyle === 'buzz' ? mix(o.hair, o.skin, 0.28) : o.hair;
    g.fillStyle = hc; g.fillRect(x0, y0, w, h);
    if (o.hairStrands) { g.save(); g.globalCompositeOperation = 'soft-light'; g.drawImage(opaque(o.hairStrands), x0, y0, w, h); g.restore(); }
    // 目：o.eyes（白目・虹彩・瞳。そのままの色）。なければ白目の中に茶色の虹彩
    const ex = S * 0.75;
    if (o.eyes) g.drawImage(o.eyes, ex, y0, w, h);
    else {
      // 白目（真っ白にしない。ふちほど少し暗く、赤みを帯びる）、虹彩（こげ茶。ふちが暗い）、瞳。目玉の半径は区画の幅の 0.42
      // 虹彩の半径は区画の幅の IRIS（下）
      const cx = ex + w / 2, cy = y0 + h / 2, R = w * 0.42, r = w * IRIS;
      const sc = g.createRadialGradient(cx, cy, r, cx, cy, R * 1.05); sc.addColorStop(0, '#efebe6'); sc.addColorStop(0.6, '#ddd5ce'); sc.addColorStop(1, '#b89d94');
      g.fillStyle = sc; g.fillRect(ex, y0, w, h);
      // 虹彩（2026-12-18、ゆうてぃー「黒目を大きくはっきり、爽やかで意思のある目元に」）：中は少し明るく、ふち（輪部）は細く暗くくっきり
      // 2026-12-18（ゆうてぃー「明るい茶色の単調な丸で、ビー玉のよう。日本人の自然な深いダークブラウンに、外周をやや暗く締めて」）：色を 3 割ほど深く、外周の暗い輪を太く、瞳は少し小さく
      const ec = mix(o.eyeColor || '#6a4428', '#140a05', 0.30), ir = g.createRadialGradient(cx, cy, r * 0.3, cx, cy, r);
      ir.addColorStop(0, mix(ec, '#9a6a44', 0.14)); ir.addColorStop(0.55, ec); ir.addColorStop(0.80, mix(ec, '#120a06', 0.50)); ir.addColorStop(0.93, '#0c0705'); ir.addColorStop(1, '#0a0604');
      g.fillStyle = ir; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
      g.fillStyle = '#070403'; g.beginPath(); g.arc(cx, cy, r * 0.36, 0, 7); g.fill();
      // 上まぶたのキワの線と影（2026-12-18、ゆうてぃー「上まぶたのキワに細くシャープなアイライン（アーモンド型）」「黒目の上端を まぶたに隠し、上部にうっすら影」）：
      //   頭の画像（円筒に写す。1 画素 約 0.5mm）に描いた線は、まぶたのふちで画素が粗く、ぎざぎざになった。→ 目玉の上のほうを暗くぬる。
      //   見えている所の上のふちは まぶた そのもの（目玉をかくす）なので、線の上のふちは いつも まぶたのふちに沿って、なめらかでくっきりする。
      //   線の下のふちは、正面から見た目のあき（head.py の eye_margins で測った上のふち：中心の上 3.2mm、目じり・目頭へ下がる）より 0.75mm 下。
      //   左右の目で画像は同じ（UV は左右反転しない）なので、左右対称の形にした。目じりの側は あきが高いので線が少し太く、目頭の側は細くなる
      const mm = w * 0.42 / 15.1, edge = (dx) => cy - (3.2 * (1 - Math.pow(Math.min(1, Math.abs(dx) / (10.5 * mm)), 2.2)) - 0.75) * mm;
      const band = (dy) => { g.beginPath(); g.moveTo(ex, y0); for (let i = 0; i <= 64; i++) { const x = ex + (w * i) / 64; g.lineTo(x, edge(x - cx) + dy); } g.lineTo(ex + w, y0); g.closePath(); g.fill(); };
      g.fillStyle = 'rgba(40,22,14,0.09)'; for (let k = 6; k >= 1; k--) band(k * 0.32 * mm);          // 黒目と白目の上のほうに、うっすら影（下へ 2mm ほどで消える）
      g.fillStyle = 'rgba(24,14,10,0.5)'; band(0.12 * mm);                                              // 線（ふちを少しだけぼかす）
      g.fillStyle = 'rgba(22,13,9,0.96)'; band(0);
      // 目の光（上からの光の映りこみ）：これがないと目が死んで見える。左右とも同じ側に入る。くっきりした点と、ぬれたつやの淡い光。
      //   点は粗さの画像の青にも描き、肌のシェーダーが自分で光らせる（2026-12-18、ゆうてぃー「まだ目に光が見えない」：まぶたの影の中で灰色になっていた）
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx + CATCH[0] * r, cy + CATCH[1] * r, CATCH[2] * r, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.40)'; g.beginPath(); g.ellipse(cx + r * 0.34, cy + r * 0.40, r * 0.16, r * 0.08, -0.4, 0, 7); g.fill();
    }
  }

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

// 光り方（粗さ）の画像：割り付けは色の画像と同じ。肌はしっとり、髪とスパイクはつや、目はぬれたつや、ソックスやシャツはつや消し。
// 全選手で共有する（GK の長そでだけ別）。flipY：手作りモデルは true、GLB は false
// 緑＝粗さ（three.js は緑を読む）、赤＝肌の印（gltfPlayer.js の肌のシェーダーが読む：赤い光の回りこみ・暖かい影）。
// face（顔のつやの画像。scripts/model_mpfb/head.py の face_rough.png）があれば、頭の区画に描く（額・鼻すじ・くちびるはややつや、ほお・あごはつや消し）
// 目の光の点：虹彩の中心からの位置と半径（虹彩の半径が 1）。kit の目と、粗さの画像の青（gltfPlayer.js の肌のシェーダーが光らせる）で同じ
const CATCH = [-0.30, -0.24, 0.22];
// 虹彩の半径（区画の幅に対して）：MPFB の目玉は直径 30mm と大きく、0.2 だと 14mm で大きすぎた → 0.165（約 11.6mm）→ 白目が目立って三白眼ぎみに見えた
//   （2026-12-18、ゆうてぃー「黒目が小さく怖い。10〜15% 大きく」）ので 0.187（約 13mm。見える部分が人の黒目の大きさに近い）
//   さらに 0.205（約 14mm。ゆうてぃー「サカつくのような、さわやかでクリーンなセミリアルに」→ 少しアニメ寄りの大きくはっきりした黒目）
const IRIS = 0.205;
const ROUGH = { shirt: 0.74, head: 0.56, hairtex: 0.5, eyes: 0.06, skin: 0.58, hair: 0.5, shorts: 0.68, socks: 0.9, boots: 0.32, sleeve: 0.74, cuff: 0.74, upperArm: 0.58, forearm: 0.58, hand: 0.6, shortsTrim: 0.68, sockTrim: 0.9, ear: 0.56, bootSole: 0.7, bootAccent: 0.4, spare: 0.8 };
const SKIN = new Set(['skin', 'upperArm', 'forearm', 'hand', 'ear']);
const roughCache = new Map();
export function roughnessTexture({ flipY = true, gk = false, longSleeve = false, face = null } = {}) {
  let by = roughCache.get(face || 'none'); if (!by) roughCache.set(face || 'none', (by = new Map()));
  const key = `${flipY}|${gk}|${longSleeve}`; if (by.has(key)) return by.get(key);
  const S = face ? 1024 : 256, c = canvas2d(S, S), g = c.getContext('2d');
  const put = (v, x, y, w, h, skin = 0) => { g.fillStyle = `rgb(${Math.round(skin * 255)},${Math.round(v * 255)},0)`; g.fillRect(x, y, w, h); };
  put(ROUGH.shirt, 0, 0, S, S / 2); put(ROUGH.head, 0, S / 2, S / 2, S / 4, 1); put(ROUGH.hairtex, S / 2, S / 2, S / 4, S / 4); put(ROUGH.eyes, S * 0.75, S / 2, S / 4, S / 4, 0.45);    // 目も肌の半分ほど：空の青い光で白目が青白く見えないように（2026-12-18）
  { const w = S / 4, r = w * IRIS; g.fillStyle = `rgb(0,${Math.round(ROUGH.eyes * 255)},255)`; g.beginPath(); g.arc(S * 0.75 + w / 2 + CATCH[0] * r, S / 2 + w / 2 + CATCH[1] * r, CATCH[2] * r, 0, 7); g.fill(); }   // 青＝目の光（自分で光る）
  if (face) {
    const w = S / 2, h = S / 4, t = canvas2d(w, h), tg = t.getContext('2d'); tg.drawImage(face, 0, 0, w, h);
    const d = tg.getImageData(0, 0, w, h), a = d.data;
    for (let i = 0; i < a.length; i += 4) { a[i + 1] = a[i]; a[i] = 255; a[i + 2] = 0; a[i + 3] = 255; }
    g.putImageData(d, 0, S / 2);
  }
  const covered = (n) => (gk || longSleeve) && (n === 'upperArm' || n === 'forearm') || (gk && n === 'hand');
  const sl = (n) => ((gk || longSleeve) && (n === 'upperArm' || n === 'forearm') ? ROUGH.sleeve : gk && n === 'hand' ? 0.8 : ROUGH[n]);
  PALETTE.forEach((n, i) => put(sl(n), ((i % 8) * S) / 8, (i < 8 ? 0.75 : 0.875) * S, S / 8, S / 8, SKIN.has(n) && !covered(n)));
  const t = new THREE.CanvasTexture(c); t.flipY = flipY; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  by.set(key, t); return t;
}

export function kitTexture(o, res = 512) {
  const c = canvas2d(res, res); paintKit(c, o);
  const t = canvasTex(c);
  if (!fontLoaded) fontReady.then(() => { paintKit(c, o); t.needsUpdate = true; });
  return t;
}
