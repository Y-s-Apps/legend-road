// 試合で芝の上に描くもの：足元のガイド（輪と進む向きの矢印）、なぞった線、受け手の輪、ゴールの照準、近くの相手の印、かんたん操作の行き先（残りの道と輪）
// 線と印だけ。文字は出さない（LEGEND GOALS と同じ考え）。決断スローの矢印の文字（縦へ・中へ）は画面の側（play.js）で出す
import * as THREE from 'three';
import { HZ } from '../match/const.js';

const LIME = 0xc8ff2e, GOLD = 0xf2c94c, WHITE = 0xffffff;
const mat = (c, o = 0.9) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, depthTest: false, side: THREE.DoubleSide });

export function makeOverlay(scene) {
  const all = [];
  const add = (m, order = 6) => { m.renderOrder = order; scene.add(m); all.push(m); return m; };
  // 足元：輪と矢印（スティックの向き）
  const guide = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.74, 48).rotateX(-Math.PI / 2), mat(LIME, 0.85)); ring.position.y = 0.04; guide.add(ring);
  const s = new THREE.Shape(), a = 0.42; s.moveTo(0, a); s.lineTo(a, -a * 0.35); s.lineTo(a * 0.45, -a * 0.35); s.lineTo(0, a * 0.25); s.lineTo(-a * 0.45, -a * 0.35); s.lineTo(-a, -a * 0.35); s.closePath();
  const arrow = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), mat(LIME, 0.9)); arrow.position.set(0, 0.05, -1.2); guide.add(arrow);
  const mark = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 3).rotateX(Math.PI), mat(LIME, 0.95)); mark.position.y = 2.15; guide.add(mark);
  add(guide);
  // 芝の上の帯（点の列を幅 w0〜w1 の帯に）：なぞった線と、かんたん操作の残りの道で使う
  const MAXP = 96;
  const band = (color, o, order) => {
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(MAXP * 2 * 3), idx = [];
    for (let i = 0; i < MAXP - 1; i++) { const a0 = i * 2; idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2); }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); geo.setDrawRange(0, 0);
    const m = add(new THREE.Mesh(geo, mat(color, o)), order); m.frustumCulled = false;
    m.draw = (pts, w0, w1, y) => {
      const n = Math.min(MAXP, pts.length); if (n < 2) { geo.setDrawRange(0, 0); return; }
      const step = pts.length / n;
      for (let i = 0; i < n; i++) {
        const p = pts[Math.min(pts.length - 1, Math.floor(i * step))], q = pts[Math.min(pts.length - 1, Math.floor(Math.min(n - 1, i + 1) * step))], r = pts[Math.max(0, Math.floor(Math.max(0, i - 1) * step))];
        let dx = q.x - r.x, dz = q.z - r.z; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
        const w = w0 + (w1 - w0) * (i / n);
        pos.set([p.x - dz * w, y, p.z + dx * w, p.x + dz * w, y, p.z - dx * w], i * 6);
      }
      geo.attributes.position.needsUpdate = true; geo.setDrawRange(0, (n - 1) * 6); geo.computeBoundingSphere();
    };
    m.hide = () => geo.setDrawRange(0, 0);
    return m;
  };
  // なぞった線
  const line = band(LIME, 0.85, 7), lineMat = line.material;
  // かんたん操作：これから走る道（なぞった道の残り。細く薄い帯）と行き先の輪
  const route = band(LIME, 0.42, 6);
  const dest = add(new THREE.Mesh(new THREE.RingGeometry(0.5, 0.66, 36).rotateX(-Math.PI / 2), mat(LIME, 0.8)), 7); dest.position.y = 0.045; dest.visible = false;
  // 受け手の輪・スペースの点
  const target = add(new THREE.Mesh(new THREE.RingGeometry(0.75, 0.95, 40).rotateX(-Math.PI / 2), mat(LIME, 0.95)), 8); target.position.y = 0.05; target.visible = false;
  const spot = add(new THREE.Mesh(new THREE.CircleGeometry(0.35, 24).rotateX(-Math.PI / 2), mat(LIME, 0.8)), 8); spot.position.y = 0.05; spot.visible = false;
  // ゴールの照準（ゴールの面に立てた輪）
  const aim = add(new THREE.Mesh(new THREE.RingGeometry(0.32, 0.44, 32), mat(GOLD, 0.95)), 9); aim.visible = false;
  // GK：相手のクロスが落ちる所（タップで飛び出す目印。ゆっくり脈打つ白い輪）
  const landM = add(new THREE.Mesh(new THREE.RingGeometry(0.9, 1.08, 40).rotateX(-Math.PI / 2), mat(WHITE, 0.75)), 7); landM.position.y = 0.045; landM.visible = false;
  // チュートリアルのめあて（光る輪と、上の下向きの三角）：行く場所・パスする味方
  const goal = new THREE.Group();
  const goalRing = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.32, 48).rotateX(-Math.PI / 2), mat(LIME, 0.9)); goalRing.position.y = 0.05; goal.add(goalRing);
  const goalFill = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40).rotateX(-Math.PI / 2), mat(LIME, 0.16)); goalFill.position.y = 0.045; goal.add(goalFill);
  const goalCone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.6, 4).rotateX(Math.PI), mat(LIME, 0.95)); goalCone.position.y = 2.9; goal.add(goalCone);
  add(goal, 7); goal.visible = false;
  // 寄せる相手の印
  const foe = add(new THREE.Mesh(new THREE.RingGeometry(0.6, 0.72, 40).rotateX(-Math.PI / 2), mat(WHITE, 0.7)), 6); foe.position.y = 0.04; foe.visible = false;
  // 決断スローの2本の矢印（足元から芝の上に。縦へ＝ライム、中へ＝金。モックと同じ色）。長さ 5.2m、先が三角。下に黒い縁（芝の上で見えやすく）
  const arrowGeo = (m) => {
    const L = 5.2 + m, w = 0.25 + m, hw = 0.78 + m * 1.6, hl = 1.2 + m, q = new THREE.Shape(), y0 = 0.95 - m;
    q.moveTo(-w, y0); q.lineTo(w, y0); q.lineTo(w, L - hl); q.lineTo(hw, L - hl); q.lineTo(0, L); q.lineTo(-hw, L - hl); q.lineTo(-w, L - hl); q.closePath();
    return new THREE.ShapeGeometry(q).rotateX(-Math.PI / 2);   // 形の +y が、寝かせると −z（奥）向き。yaw で回す
  };
  const lane = (c) => { const g = new THREE.Group(); const sh = new THREE.Mesh(arrowGeo(0.09), mat(0x000000, 0.4)); sh.renderOrder = 8; const fg = new THREE.Mesh(arrowGeo(0), mat(c, 0.92)); fg.renderOrder = 9; sh.position.y = 0.045; fg.position.y = 0.05; g.add(sh, fg); g.fg = fg; return add(g, 9); };
  const lanes = { line: lane(LIME), in: lane(GOLD) };
  for (const m of Object.values(lanes)) m.visible = false;
  let fade = 0, pulse = 0;

  return {
    // 足元のガイド：x, z、向き yaw、スティック（矢印を出す向き）
    guide(x, z, stick, on = true) {
      guide.visible = on; guide.position.set(x, 0, z);
      arrow.visible = !!stick;
      if (stick) guide.rotation.y = Math.atan2(-stick.x, -stick.z);
    },
    // 芝の上の点の列 [{x,z}] を帯で描く
    line(pts, color = LIME) {
      fade = 0; lineMat.opacity = 0.85; lineMat.color.setHex(color);
      line.draw(pts, 0.16, 0.26, 0.045);
    },
    // かんたん操作の行き先：pts＝いまの位置からの残りの道（2点なら まっすぐ）、end＝行き先 {x,z}。null で消す
    route(pts, end) {
      if (pts && pts.length > 2) route.draw(pts, 0.11, 0.11, 0.04); else route.hide();
      dest.visible = !!end; if (end) dest.position.set(end.x, 0.045, end.z);
    },
    // 線を少しずつ消す（離したあと）
    release() { fade = 0.45; },
    target(p) { target.visible = !!p; if (p) target.position.set(p.x, 0.05, p.z); },
    spot(p) { spot.visible = !!p; if (p) spot.position.set(p.x, 0.05, p.z); },
    aim(p) { aim.visible = !!p; if (p) aim.position.set(p.x, p.y, -HZ + 0.02); },
    foe(p) { foe.visible = !!p; if (p) foe.position.set(p.x, 0.04, p.z); },
    land(p) { landM.visible = !!p; if (p) landM.position.set(p.x, 0.045, p.z); },
    // チュートリアルのめあて {x,z} か null
    mark(p) { goal.visible = !!p; if (p) goal.position.set(p.x, 0, p.z); },
    // 決断スローの矢印：x, z（自分の足元）、lanes＝{ line:{x,z}, in:{x,z} }（向き）か null。chosen＝選んだ側（残して、もう片方を消す）
    duel(x, z, L, chosen = null) {
      for (const k of ['line', 'in']) {
        const m = lanes[k], d = L?.[k];
        m.visible = !!d && (!chosen || chosen === k);
        if (!m.visible) continue;
        m.position.set(x, 0, z); m.rotation.y = Math.atan2(-d.x, -d.z);
      }
    },
    clear() { line.hide(); target.visible = spot.visible = aim.visible = false; },
    tick(dt) {
      pulse += dt; const o = 0.62 + 0.3 * (0.5 + 0.5 * Math.sin(pulse * 7));
      lanes.line.fg.material.opacity = o; lanes.in.fg.material.opacity = o;
      if (landM.visible) { const k = 1 + 0.12 * Math.sin(pulse * 5); landM.scale.set(k, 1, k); }
      if (goal.visible) { const k = 1 + 0.1 * Math.sin(pulse * 4); goalRing.scale.set(k, 1, k); goalCone.position.y = 2.9 + 0.22 * Math.sin(pulse * 4); goalCone.rotation.y = pulse * 1.5; }
      if (fade > 0) { fade -= dt; lineMat.opacity = Math.max(0, 0.85 * (fade / 0.45)); if (fade <= 0) { line.hide(); target.visible = spot.visible = aim.visible = false; } }
    },
    dispose() { for (const m of all) { scene.remove(m); m.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); } },
  };
}
