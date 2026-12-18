// 試合エンジン（src/match）の試合を3Dで描く。cfg.me があると、その選手を操作する試合（カメラは自分の後ろ＝view 'me'）
// エンジンは 1/30 秒ごとに進むので、描くときは1コマ前の位置（px, pz）とのあいだをつなぐ
import * as THREE from 'three';
import { appSize } from '../viewport.js';
import { buildStadium } from './stadium.js';
import { spawnPlayer } from './models.js';
import { randomLook, originOf } from './looks.js';
import { kitFor, teamKits, clubKit } from './kits.js';
import { makeBall } from './ball3d.js';
import { createMatch, step, HUMAN_SET, crossLanding } from '../match/engine.js';
import { DT, HX, HZ } from '../match/const.js';
import { preloadMotions } from './anim.js';

export { kitFor, teamKits, clubKit };

const aspect = () => { const { w, h } = appSize(); return w / h; };
// public/motions の動き（anim.play）：GK の横っ飛びと起き上がり（練習のセービングと同じ）、トラップ（足・胸）、ヘディング、スライディング、ゴールのあとの喜び。
// 読めなければ、前の描き方（GK は横に倒れる、ほかは走りと蹴りだけ）
const MOTIONS = ['gk_dive_r', 'gk_dive_l', 'gk_getup', 'gk_getup_l', 'trap_r', 'trap_l', 'trap_chest', 'header', 'slide_r', 'slide_l', 'celebrate'];
let gkClips = null;
const loadGkClips = () => gkClips || (gkClips = preloadMotions(MOTIONS).then((c) => (gkClips = c)));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
function turnTo(o, yaw, dt, rate) { let d = yaw - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * rate); }

// 選手ごとに決まった見た目（id から）
// d：選手のデータ（birthplace と名前で、肌の色などを出身に合わせる）
function lookOf(id, d) { let x = 2166136261; for (const ch of String(id)) x = Math.imul(x ^ ch.codePointAt(0), 16777619); x >>>= 0; const r = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296); return randomLook(r, {}, d ? originOf(d) || 'jp' : null); }

// cfg：createMatch に渡すもの（teams に colors も）。hooks：{ event(type, e, M), hud(M), minimap(s) }
export function matchScene(quality, cfg, hooks = {}) {
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality, night: cfg.night !== false, weather: cfg.weather });   // 昼・ナイターと天気（cfg に無ければ、いつものナイターの晴れ）
  const M = createMatch(cfg);
  const kits = cfg.teams[0].kit ? cfg.teams.map((t) => t.kit) : teamKits(cfg.teams[0].colors ? cfg.teams[0] : ['#f4f6fa', '#8f0f24'], cfg.teams[1].colors ? cfg.teams[1] : ['#d0111f', '#1a1a1e']);
  const objs = new Map(), data = new Map();
  for (const t of cfg.teams) for (const d of [...(t.xi || []).map((x) => x.p), ...(t.bench || [])]) if (d) data.set(d.id, d);
  for (const T of M.teams) for (const p of [...T.on, ...T.bench]) {
    const gk = p.pos === 'GK', k = gk ? kits[T.i].gk : kits[T.i].field;
    const isMe = p === M.me;
    const o = spawnPlayer({ ...k, num: p.num, ...lookOf(p.id, data.get(p.id)), ...(isMe && cfg.meLook ? cfg.meLook : {}), name: isMe ? cfg.meBack || '' : '', height: (p.height || 178) / 100, build: 0.97 + ((p.num * 37) % 10) / 100 }, isMe ? 'game' : 'far');
    o.visible = p.on; o.position.set(p.x, 0, p.z); o.rotation.order = 'YXZ'; o.rotation.y = yawTo(p.fx, p.fz);   // YXZ：向き（y）のあとに、体の傾き（x＝前後、z＝左右）を体の向きで
    if (gk) o.userData.anim.mode = 'gk';
    scene.add(o); objs.set(p, o);
  }
  const ball = makeBall(scene);
  // ボールの真下の影（高さがわかるように。画質が下がって本物の影が消えても出る）。高いほど大きく薄く
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.15, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
  blob.renderOrder = 1; scene.add(blob);
  // 体の傾き：GK の飛びつき（横へ倒れる）と、ボールにさわった選手の踏みこみ（ボールのほうへ体を伸ばす）。side＝体の右（+1）か左（−1）
  const sideOf = (o, wx, wz) => { const y = o.rotation.y, rx = Math.cos(y), rz = -Math.sin(y), fx = -Math.sin(y), fz = -Math.cos(y); return { side: wx * rx + wz * rz, fwd: wx * fx + wz * fz }; };
  const reachTo = (p, e) => { const o = objs.get(p); if (!o || e.x == null) return; const d = sideOf(o, e.x - o.position.x, e.z - o.position.z), n = Math.hypot(d.side, d.fwd) || 1; o.userData.reach = { t: 0, side: d.side / n, fwd: d.fwd / n }; };
  loadGkClips();
  // GK の横っ飛び（見た目だけ。止めるかどうか・GK の位置はエンジンのまま）。
  // ① 構え：エンジンの GK はシュートの線へ歩いて寄るが、見た目は飛ぶ距離（DIVE_KEEP）を残して止まる（gkSetOff。ずれは 1/12 秒でなめらかに）
  // ② エンジンが dive に入ったら、その位置を anchor にして gk_dive_r/l を再生する（体を動かすのは動きの root）。向きは飛んでくるボールへ、
  //    届く横の距離は rootScale（腰が reach で 1.38m、手はその 0.6m 先。止められない球は手前まで）、ボールが来る時刻に reach を合わせる（練習のセービングと同じ）。
  //    正面（DIVE_MIN 未満）は飛ばない。③ 着地して 0.25 秒で起き上がり（gk_getup）、そのあと 0.3 秒でエンジンの位置へ戻す。phase：'dive' → 'getup' → 'back'
  const DIVE_MIN = 0.7, DIVE_KEEP = 1.5;
  function gkSetOff(p, o, sdt) {
    const U = o.userData, P = p.gkPlan;
    let want = 0;
    if (P && p.state !== 'dive') {
      if (!U.set || U.set.P !== P) U.set = { P, x: U.set ? U.set.x : o.position.x + (U.off || 0) };
      const keep = Math.min(DIVE_KEEP, Math.abs(P.x - U.set.x)), d = P.x - o.position.x;
      if (keep >= DIVE_MIN && Math.abs(d) < keep) want = P.x - Math.sign(P.x - U.set.x) * keep - o.position.x;
    } else U.set = null;
    U.off = (U.off || 0) + (want - (U.off || 0)) * Math.min(1, sdt * 12);
    o.position.x += U.off;
  }
  function gkDiveStart(p, o) {
    const C = gkClips, b = M.ball, P = p.diveP, U = o.userData; if (!C?.gk_dive_r || !C.gk_dive_l || !P) return false;
    const T = M.teams[p.team], bv = Math.hypot(b.vx, b.vz), yaw = bv > 2 ? yawTo(-b.vx, -b.vz) : yawTo(0, -T.k);
    const y0 = o.rotation.y; o.rotation.set(0, yaw, 0);
    const lat = sideOf(o, P.x - o.position.x, P.z - o.position.z).side, R = lat >= 0;
    if (Math.abs(lat) < DIVE_MIN) { o.rotation.y = y0; return false; }   // 正面：飛ばずに構えのまま
    const reach = Math.abs(lat) * (P.save ? 1 : 0.6 + 0.25 * ((p.num * 7 + Math.round(M.t * 10)) % 5) / 4);   // 止められない球は手前まで
    const tA = Math.max(0.05, P.t - M.t), from = clamp(0.6 - tA, 0, 0.34), rate = tA > 0.615 ? clamp(0.6 / tA, 0.62, 1) : 1;
    U.anim.stopClip(); U.mo = null; o.position.y = 0; U.off = 0; U.set = null;
    const h = U.anim.play(R ? 'gk_dive_r' : 'gk_dive_l', { from, rate, blendIn: from > 0.05 ? 0.12 : 0.16, blendOut: 0, hold: 0.45,
      rootScale: [clamp((reach - 0.6) / 1.38, 0.3, 1.6), clamp(1 + Math.max(0, (P.y ?? 1) - 1.05) * 0.52, 1, 1.55), 1] });
    U.gkd = { phase: 'dive', R, h, ax: o.position.x, az: o.position.z, yaw, t: 0 };
    return true;
  }
  // 返り値 true：このコマは横っ飛びの動きで描いた（ふだんの位置・向き・傾きはしない）
  function gkDiveTick(p, o, sdt, v) {
    const U = o.userData, A = U.anim;
    if (p.state === 'dive' && U.lastSt !== 'dive' && (!U.gkd || U.gkd.phase !== 'dive')) gkDiveStart(p, o);   // 新しく飛んだ（起き上がる途中でも、もう一度）
    U.lastSt = p.state;
    const D = U.gkd; if (!D) return false;
    D.t += sdt;
    if (!p.on || Math.hypot(p.x - D.ax, p.z - D.az) > 7 || D.t > 6) { A.stopClip(); U.gkd = null; return false; }
    if (D.phase === 'back') {   // エンジンの位置へ戻す（0.3 秒）
      const k = Math.min(1, (D.t - D.t0) / 0.3), e = k * k * (3 - 2 * k);
      o.position.set(D.ax + (p.x - D.ax) * e, 0, D.az + (p.z - D.az) * e); turnTo(o, yawTo(p.fx, p.fz), sdt, 8); o.rotation.z = o.rotation.x = 0;
      A.mode = 'gk'; A.update(sdt, v);
      if (k >= 1) U.gkd = null;
      return true;
    }
    o.position.set(D.ax, 0, D.az); o.rotation.set(0, D.yaw, 0);
    A.mode = 'gk'; A.update(sdt, 0);   // 動き（横っ飛び・起き上がり）は anim.update が進める
    if (D.phase === 'dive' && D.h.t >= D.h.dur - 1e-3 && (D.hold = (D.hold || 0) + sdt) >= 0.25) {
      // 起き上がる：エンジンの GK がもう動いていれば速く
      // 取ったボールを持っているなら、エンジンの GK が投げる・蹴るまで（holdUntil）に起き上がる
      const w = D.h.worldDelta, hold = M.ball.held && M.ball.owner === p ? (p.holdUntil ?? M.t) - M.t : null;
      D.ax += w.x; D.az += w.z; D.phase = 'getup'; D.rate = hold != null ? clamp(1.07 / Math.max(0.3, hold - 0.35), 1.3, 2.5) : p.state === 'run' ? 1.9 : 1.5;
      D.h = A.play(D.R ? 'gk_getup' : 'gk_getup_l', { blendIn: 0.12, blendOut: 0.3, rate: D.rate });
      o.position.set(D.ax, 0, D.az);
      if (!D.h) { D.phase = 'back'; D.t0 = D.t; }
    } else if (D.phase === 'getup' && !A.playing) { D.phase = 'back'; D.t0 = D.t; }
    return true;
  }
  // ---- フィールドの選手の動き（public/motions。anim.play） ----
  // U.mo：{ id, h, anchor（その場で動きの root を使う：喜ぶ）, d（動きの root の最後のずれ）, back（エンジンの位置へ戻す 0.4 秒） }
  // トラップ・ヘディング・スライディングは、位置はエンジンのまま（root:false）。体の動きだけ重ねる
  const MO_SLOW = 3.4;   // これより速く走っている受け手は、トラップの動きにしない（走りのまま受ける）
  function playMo(p, o, id, opts = {}, anchor = false) {
    const U = o.userData, A = U.anim;
    if (U.gkd || A.kicking) return false;
    const h = A.play(id, { blendIn: 0.1, blendOut: 0.22, ...opts, root: anchor, lock: anchor });
    if (!h) return false;
    U.mo = { id, h, p, anchor: anchor ? { x: o.position.x, z: o.position.z, yaw: o.rotation.y } : null, d: { x: 0, z: 0 }, back: null };
    return true;
  }
  // パスの受け手：ボールが届く 0.4 秒前（トラップの touch）に始める。届く高さで 足（左右）・胸・頭（ヘディングの peak を届く時刻に）
  const _side = (o, x, z) => { const y = o.rotation.y; return (x - o.position.x) * Math.cos(y) - (z - o.position.z) * Math.sin(y); };
  function receiveMo() {
    const b = M.ball, P = M.pass;
    if (!P || P.done || b.owner || !b.path || !P.to || !P.to.on || P.to.role?.g === 'GK') return;
    const p = P.to, o = objs.get(p); if (!o || o.userData.mo || o.userData.moFor === b.pathT) return;
    if (Math.hypot(p.vx, p.vz) > MO_SLOW || p.state !== 'run') return;
    const now = M.t - b.pathT, tx = p.task === 'recv' ? p.tx : p.x, tz = p.task === 'recv' ? p.tz : p.z;
    let s = null; for (const q of b.path) { if (q.t < now) continue; if (q.t - now > 0.7) break; if (Math.hypot(q.x - tx, q.z - tz) < 1.0) { s = q; break; } }
    if (!s) return;
    const eta = s.t - now, y = s.y;
    let id, at;
    if (y > 1.55 && y < 2.7) { id = 'header'; at = 0.833; }
    else if (y > 0.8) { id = 'trap_chest'; at = 0.43; }
    else { const sd = _side(o, s.x, s.z); id = sd > 0.08 ? 'trap_r' : sd < -0.08 ? 'trap_l' : p.foot === 'L' ? 'trap_l' : 'trap_r'; at = 0.4; }
    if (eta > (id === 'header' ? 0.6 : at) + 0.02) return;
    o.userData.moFor = b.pathT;
    playMo(p, o, id, { from: Math.max(0, at - eta), blendIn: id === 'header' ? 0.12 : 0.08 });
  }
  function moTick(p, o, sdt) {
    const U = o.userData, mo = U.mo; if (!mo) return false;
    const A = U.anim;
    if (!p.on || mo.h.done && !mo.anchor) { U.mo = null; return false; }
    if (!mo.anchor && mo.id.startsWith('trap') && Math.hypot(p.vx, p.vz) > 4.6) { A.stopClip(0.12); U.mo = null; return false; }   // 受けながら走りだした（人の選手）：足がすべるので、トラップの動きをやめる
    if (!mo.anchor) return false;                     // その場の動き：ふだんの描き方のまま（anim.update が重ねる）
    if (!mo.back) {
      if (!mo.h.done) {
        o.position.set(mo.anchor.x, 0, mo.anchor.z); o.rotation.set(0, mo.anchor.yaw, 0);
        A.mode = 'move'; A.update(sdt, 0); const w = mo.h.worldDelta; mo.d = { x: w.x, z: w.z };
        return true;
      }
      mo.back = { t: 0, x: mo.anchor.x + mo.d.x, z: mo.anchor.z + mo.d.z };
    }
    const k = Math.min(1, (mo.back.t += sdt) / 0.4), e = k * k * (3 - 2 * k), v = Math.hypot(p.vx, p.vz);
    o.position.set(mo.back.x + (p.x - mo.back.x) * e, 0, mo.back.z + (p.z - mo.back.z) * e); turnTo(o, yawTo(p.fx, p.fz), sdt, 8); o.rotation.x = o.rotation.z = 0;
    A.mode = 'move'; A.update(sdt, v * e);
    if (k >= 1) U.mo = null;
    return true;
  }
  // 横っ飛びで取ったボールは、手のあいだに描く
  const _hL = new THREE.Vector3(), _hR = new THREE.Vector3();
  function ballInHands() {
    const b = M.ball, g = b.held && b.owner, o = g && objs.get(g);
    if (!o || !o.userData.gkd || o.userData.gkd.phase === 'back' || !o.userData.bones?.handL) return null;
    o.updateMatrixWorld(true); o.userData.bones.handL.getWorldPosition(_hL); o.userData.bones.handR.getWorldPosition(_hR);
    return _hL.add(_hR).multiplyScalar(0.5);
  }
  const cam = new THREE.PerspectiveCamera(M.me ? 70 : 60, aspect(), 0.3, 700);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let camYaw = 0, camGoal = 0, camTeam = 0, camHold = 0;   // カメラの向き（0＝−z を見る。チーム1が攻めるときは π）
  let view = M.me ? 'me' : 'wide', speed = 1, slow = 1, ev = 0, hudT = 0;
  const byId = new Map(); for (const T of M.teams) for (const p of [...T.on, ...T.bench]) byId.set(p.id, p);
  // 自分のセットプレーのカメラ：ボールの後ろから、ねらう所（CK＝ゴール前、FK・PK＝ゴール、スローイン＝ピッチの内の前）を見る。
  // キッカーに選ばれて止まっているあいだと、なぞってから蹴るまで（PK の助走も）。蹴ったら 0.4 秒（CK はクロスが落ちるまで 1.6 秒）でふだんのカメラへ戻りはじめる。
  // スティックを倒したら、すぐに戻す（スティックの向きはふだんのカメラが基準）
  let sp = null, spOn = false, fadeT = 1, gkCam = false, gkLand = null;   // gkCam：自分が GK のカメラ（gkLand：相手のクロスの落ちる所）   // fadeT：切り替えてからの秒（0.25 秒で暗転が明ける）
  function setPieceCam() {
    const R = M.restart, me = M.me, b = M.ball;
    if (M.phase === 'dead' && R && R.taker === me && HUMAN_SET.has(R.type)) sp = { type: R.type, x: b.x, z: b.z, until: Infinity };
    else if (sp && sp.until === Infinity) sp.until = me.state === 'kick' && me.kick?.setp ? Infinity : M.t + ({ corner: 5, penalty: 1.8, fk: 1.5 }[sp.type] ?? 0.5);   // 蹴ったボールの行き先を見せてから、切り替える
    if (!sp) return null;
    // CK のあとは、ボールがゴール前（相手のゴールから 30m 以内）にあって、キッカーがまだコーナーの近くにいるあいだ（5 秒まで）CK のカメラのまま
    if (sp.type === 'corner' && sp.until !== Infinity && (b.z > -HZ + 30 || Math.hypot(me.x - sp.x, me.z - sp.z) > 8)) sp.until = Math.min(sp.until, M.t);
    if (M.t > sp.until || (sp.until !== Infinity && M.hin?.stick)) { sp = null; return null; }
    const bx = sp.x, bz = sp.z, unit = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
    let look, back, up, fov = 66;
    if (sp.type === 'penalty') { look = new THREE.Vector3(0, 1.0, -HZ); back = 7.4; up = 2.3; fov = 58; }
    else if (sp.type === 'fk') { const d = Math.hypot(bx, bz + HZ); look = d < 40 ? new THREE.Vector3(0, 1.1, -HZ) : new THREE.Vector3(bx * 0.4, 0, Math.max(-HZ + 8, bz - 30)); back = 7; up = 3.0; fov = d < 40 ? 60 : 66; }
    else if (sp.type === 'corner') { look = new THREE.Vector3(Math.sign(bx) * 2.5, 0.4, -HZ + 5); back = 7; up = 2.7; fov = 64; }   // 後ろは広告の板まで（下で止める）。低めから、ボールとゴール前が入るように
    else { look = new THREE.Vector3(bx * 0.45, 0, Math.max(-HZ + 6, bz - 13)); back = 6.5; up = 3.0; }
    const [ux, uz] = unit(look.x - bx, look.z - bz);
    const pos = new THREE.Vector3(Math.max(-HX - 4, Math.min(HX + 4, bx - ux * back)), up, Math.max(-HZ - 4.8, Math.min(HZ + 5, bz - uz * back)));
    return { pos, look, fov };
  }

  const update = (dt) => {
    const sdt = dt * speed * slow;
    if (M.phase !== 'end') step(M, sdt);
    const a = Math.max(0, Math.min(1, (M.acc || 0) / DT));
    receiveMo();
    // 出来事
    for (; ev < M.events.length; ev++) {
      const e = M.events[ev];
      if (e.type === 'shot' && e.wall) for (const id of e.wall) { const o = objs.get(byId.get(id)); if (o) o.userData.jump = 0; }   // FK の壁：跳ぶ
      if (e.type === 'kickStart' && e.kind === 'throw') { hooks.event?.(e.type, e, M); continue; }   // スローインの動きはまだない（蹴る動きにはしない）
      if ((e.type === 'block' || e.type === 'touch') && byId.get(e.id)) reachTo(byId.get(e.id), e);   // 当てた・さわった選手：ボールのほうへ体を伸ばす
      if (e.type === 'header' || (e.type === 'shot' && e.header)) { const p = byId.get(e.id), o = p && objs.get(p); if (o && o.userData.mo?.id !== 'header') playMo(p, o, 'header', { from: 0.7, blendIn: 0.06 }); }   // 頭に当たった（受け手として先に跳んでいなければ、跳んだところから）
      if (e.type === 'slide') { const p = byId.get(e.id), o = p && objs.get(p); if (o) { o.userData.anim.stopClip(); playMo(p, o, p.foot === 'L' ? 'slide_l' : 'slide_r', { from: 0.12, rate: 1.25, blendIn: 0.08, blendOut: 0.3 }); } }   // エンジンは 0.55 秒すべって 0.45 秒倒れる
      if (e.type === 'goal' && !e.og) { const p = byId.get(e.id), o = p && objs.get(p); if (o && p.role?.g !== 'GK') o.userData.moWait = { id: 'celebrate', until: M.t + 1.5 }; }   // ゴールを決めた選手：蹴る動きが終わったら喜ぶ（その場で動きの root のとおりに走って跳ぶ）
      if (e.type === 'kickStart') { const p = byId.get(e.id), o = p && objs.get(p); if (o) { const kind = e.kind === 'shot' ? 'shot' : 'pass'; o.userData.anim.kick({ type: kind, foot: e.foot || (p.foot === 'L' ? 'L' : 'R'), power: kind === 'shot' ? 1 : e.kind === 'loft' || e.kind === 'cross' || e.kind === 'clear' ? 0.85 : 0.5 }); } }
      hooks.event?.(e.type, e, M);
    }
    // 選手
    const onSet = new Set();
    for (const T of M.teams) for (const p of T.on) {
      const o = objs.get(p); if (!o) continue; onSet.add(o);
      if (!o.visible) { o.visible = true; o.position.set(p.x, 0, p.z); }
      const isGK = p.pos === 'GK' || p.role?.g === 'GK';
      if (isGK && gkDiveTick(p, o, sdt, Math.hypot(p.vx, p.vz))) continue;
      { const U = o.userData, w = U.moWait; if (w && (M.t > w.until || !U.anim.kicking)) { U.moWait = null; if (M.t <= w.until) { U.anim.stopClip(); U.mo = null; playMo(p, o, w.id, { blendIn: 0.25, blendOut: 0.35 }, true); } } }
      if (moTick(p, o, sdt)) continue;
      const ppx = p.px ?? p.x, ppz = p.pz ?? p.z;   // 最初のコマの前は1コマ前の位置がない
      o.position.x = ppx + (p.x - ppx) * a; o.position.z = ppz + (p.z - ppz) * a;
      if (isGK && gkClips?.gk_dive_r) gkSetOff(p, o, sdt);
      const v = Math.hypot(p.vx, p.vz);
      turnTo(o, yawTo(p.fx, p.fz), sdt, p === M.me ? 18 : v > 4 ? 8 : 12);   // 自分の選手は向きの変わりを速く（指についてくるように）
      const A = o.userData.anim;
      if (isGK) A.mode = Math.abs(M.ball.z - T.k * HZ) < 40 ? 'gk' : 'move';
      else A.mode = (p.task === 'press' || p.task === 'mark') && v < 3 && Math.hypot(M.ball.x - p.x, M.ball.z - p.z) < 6 ? 'jockey' : 'move';
      A.update(sdt, v);
      // GK の飛びつき（動きのデータが読めないとき）：エンジンの dive のあいだ、飛ぶ向きへ横に倒れる（0.3 秒で 75°）。終わったら 0.35 秒で起きる
      let lz = 0, lx = 0, ly = 0;
      const U = o.userData;
      if (p.state === 'dive' && isGK && !gkClips?.gk_dive_r) {
        if (!U.dive) U.dive = { t: 0, side: Math.sign(sideOf(o, p.diveX ?? 1, 0).side) || 1 };
        U.dive.t += sdt; const k = Math.min(1, U.dive.t / 0.3), e = k * k * (3 - 2 * k);
        lz = -U.dive.side * 1.3 * e; ly = 0.25 * Math.sin(Math.min(1, U.dive.t / 0.45) * Math.PI) * (1 - 0.6 * e);
        U.rise = 1;
      } else if (U.dive) { U.dive = null; }
      if (!U.dive && U.rise > 0) { U.rise = Math.max(0, U.rise - sdt / 0.35); lz = (U.lastLz || 0) * U.rise; }
      else if (U.dive) U.lastLz = lz;
      // さわった選手の踏みこみ：0.12 秒で伸ばして 0.25 秒で戻る（横は 0.35、前は 0.3 ラジアン）
      if (U.reach && U.mo) U.reach = null;   // 動きの再生中は、体を傾けない
      if (U.reach) { U.reach.t += sdt; const t = U.reach.t, k = t < 0.12 ? t / 0.12 : Math.max(0, 1 - (t - 0.12) / 0.25); lz += -U.reach.side * 0.35 * k; lx += -U.reach.fwd * 0.3 * k; if (t > 0.37) U.reach = null; }
      o.rotation.z = lz; o.rotation.x = lx; if (U.jump == null) o.position.y = ly;
      if (o.userData.jump != null) { const t = (o.userData.jump += sdt); o.position.y = t < 0.55 ? 0.38 * Math.sin((Math.PI * t) / 0.55) : 0; if (t >= 0.55) o.userData.jump = null; }
    }
    for (const o of objs.values()) if (!onSet.has(o)) o.visible = false;
    // ボール
    const b = M.ball, bx = (b.px ?? b.x) + (b.x - (b.px ?? b.x)) * a, by = (b.py ?? b.y) + (b.y - (b.py ?? b.y)) * a, bz = (b.pz ?? b.z) + (b.z - (b.pz ?? b.z)) * a;
    const roll = Math.hypot(b.x - ball.position.x, b.z - ball.position.z);
    { const hp = ballInHands(); if (hp) ball.position.copy(hp); else ball.position.set(bx, Math.max(0.11, by), bz); }
    blob.position.set(ball.position.x, 0.015, ball.position.z); { const h = Math.max(0, ball.position.y - 0.11); blob.scale.setScalar(1 + h * 0.12); blob.material.opacity = 0.36 / (1 + h * 0.3); blob.visible = ball.visible !== false; }
    if (roll > 0.001 && roll < 3) { ball.rotation.x -= Math.sign(b.vz || 1) * roll / 0.11; ball.rotation.z += (b.vx * sdt) / 0.11; }
    // カメラ（自分の選手）：仕様書のビハインド。後ろ 6.5m・高さ 3.4m・視野 70°から、攻める向き（−z）を見る（カメラの試作と同じ）
    const meO = M.me && M.me.on ? objs.get(M.me) : null;
    if (view === 'me' && meO) {
      const px = meO.position.x, pz = meO.position.z, spc = setPieceCam();
      // 相手のゴールラインの近く（CK のあとなど）：前を見るとスタンドばかりなので、少し高くして足もとを見下ろす（向きは −z のまま＝スティックの向きと同じ）
      const nb = Math.max(0, Math.min(1, (-pz - (HZ - 16)) / 12)), nbs = nb * nb * (3 - 2 * nb);
      let want = spc ? spc.pos : new THREE.Vector3(px + 0.35, 3.4 + 3.2 * nbs, Math.min(HZ + 8, pz + 6.5 + 1.5 * nbs)), look = spc ? spc.look : new THREE.Vector3(px * 0.9, 1.7 * (1 - nbs), Math.max(pz - 32 * (1 - 0.7 * nbs), -HZ - 1.5));
      // 自分が GK（仕様書「GK の背後・やや高めから、ペナルティエリアが入るように」）：ゴールの後ろ 5m・高さ 6〜8m から、ボールのほうを見る。
      // 縦長の画面は横がせまい（約 36°）ので、左右はボールを追う。ボールが遠いほど高く・遠くを見る。向きは −z のまま（スティックの向きと同じ）
      gkCam = !spc && M.me.role?.g === 'GK'; gkLand = null;
      if (gkCam) {
        // ゴールの後ろ 5.5m・高さ 5.6〜6.8m から、GK とボールのあいだ（ボール寄り）を見る。見る所は GK の 7〜17m 前まで（GK が画面の下 7割あたりに残る）
        const far = Math.max(0, Math.min(1, (HZ - bz - 8) / 30)), cl = (v, a) => Math.max(-a, Math.min(a, v)), gz = M.me.z;
        gkLand = M.phase === 'play' ? crossLanding(M, M.me) : null;   // クロス：落ちる所（白い輪）を真ん中に
        const fx = gkLand ? gkLand.x * 0.8 + bx * 0.2 : px * 0.25 + bx * 0.75, fz = gkLand ? gkLand.z - 3 : gz * 0.45 + bz * 0.55;
        want = new THREE.Vector3(cl(px * 0.55 + fx * 0.3, 9), 5.6 + 1.2 * far, HZ + 5.5);
        look = new THREE.Vector3(cl(fx, 20), 0, Math.max(gz - 17, Math.min(gz - 7, HZ - 8, fz)));
      }
      st.setNet?.('+', gkCam ? 0.35 : 1);   // 自分が GK：手前（自分のゴール）のネットを薄く
      // セットプレーのカメラに入る・出るときは、なめらかに動かさず切り替える（カット。ゆうてぃー「ぐにゃぐにゃなってる」）。画面は一瞬暗くする（hooks.cut）
      const cut = !!spc !== spOn; spOn = !!spc;
      if (cut || camPos.lengthSq() === 0 || !Number.isFinite(camPos.x)) { camPos.copy(want); camLook.copy(look); cam.fov = spc ? spc.fov : gkCam ? 78 : 70; if (cut) fadeT = 0; }
      if (fadeT < 0.25) { fadeT = Math.min(0.25, fadeT + dt); const u = 1 - fadeT / 0.25; hooks.fade?.(0.85 * u * u); if (fadeT >= 0.25) fadeT = 1; }
      const ck = gkLand ? 6 : 3.5;   // GK：クロスが上がったら、落ちる所へ速く向ける
      camPos.lerp(want, Math.min(1, dt * ck)); camLook.lerp(look, Math.min(1, dt * ck));
      cam.fov += ((spc ? spc.fov : gkCam ? 78 : 70) - cam.fov) * Math.min(1, dt * 3); cam.aspect = aspect(); cam.updateProjectionMatrix(); cam.position.copy(camPos); cam.lookAt(camLook);
      st.aimLight(px, pz - 12); st.fx?.(sdt, cam);
      hudT += dt;
      if (hudT > 0.1) { hudT = 0; hooks.hud?.(M); hooks.minimap?.({ ball: [bx, bz], me: [M.me.x, M.me.z], teams: M.teams.map((T) => T.on.map((p) => [p.x, p.z])) }); }
      return;
    }
    // カメラ：攻めているチームの後ろから、そのチームが攻めるゴールの向きを見る。'wide' は高く広く、'near' は近く低く。
    // ボールを持つチームが 1.2 秒（止まったプレーの再開は 0.3 秒）続けて変わったら、ボールのまわりを ピッチの内側を通って半周する
    // ゴールのあとは、キックオフの 1.5 秒前までゴールを見せたまま（すぐ半周しない）
    const att = M.phase === 'play' ? M.poss : M.restart?.type === 'kickoff' && M.t < M.restart.at - 1.5 ? camTeam : M.restart?.team ?? M.poss;
    if (att >= 0 && att !== camTeam) { camHold += dt; if (camHold > (M.phase === 'play' ? 1.2 : 0.3)) { camTeam = att; camHold = 0; const base = camTeam === 0 ? 0 : Math.PI, k = Math.round((camYaw - base) / (2 * Math.PI)); let g = base + 2 * Math.PI * k; if (Math.abs(g - camYaw) > 3) { const g2 = g + (g > camYaw ? -2 * Math.PI : 2 * Math.PI), mid = (camYaw + g) / 2, mid2 = (camYaw + g2) / 2; g = Math.sin(mid) * bx <= Math.sin(mid2) * bx ? g : g2; } camGoal = g; } } else camHold = 0;
    camYaw += (camGoal - camYaw) * Math.min(1, dt * 2.2);
    const cs = Math.cos(camYaw), sn = Math.sin(camYaw);
    const toW = (lx, ly, lz) => new THREE.Vector3(lx * cs + lz * sn, ly, -lx * sn + lz * cs);   // 見る向きの座標（前が −z）→ ピッチの座標
    const lbx = bx * cs - bz * sn, lbz = bx * sn + bz * cs;                                         // ボールを見る向きの座標に
    const fx = lbx * (view === 'near' ? 0.97 : 0.85);
    // 'near' はボールを追うので、操作選手を追う仕様書の値（6.5m 後ろ・3.4m 上・遠くを見る）より少し引いて見下ろす（ボールを画面の下 3 割に置く）
    const [back, up, ahead, lookY, fov] = view === 'near' ? [8, 3.6, 15, 0, 70] : [17, 10.5, 14, 0, 55];
    // 背中側のゴールに近いとき（ゴールキックなど）は、カメラを少し高くして見下ろし、ゴールラインの少し外で止める（スタンドに入らない）
    const t = Math.min(1, Math.max(0, (lbz - (HZ - 40)) / 28)), tt = t * t * (3 - 2 * t);
    const cz = Math.min(HZ + 6, lbz + back * (1 - 0.35 * tt)), lift = tt * (view === 'near' ? 2.5 : 6) + Math.max(0, lbz + back - (HZ + 6)) * 0.4;
    const want = toW(fx * (1 - 0.3 * tt), up + lift, cz), look = toW(lbx, lookY * (1 - tt) + Math.max(0, by - 1) * 0.5, lbz - ahead * (1 - 0.6 * tt));
    if (camPos.lengthSq() === 0) { camPos.copy(want); camLook.copy(look); }
    // 縦長の画面は横の視野がせまいので、見る先はボールに速く追いつかせる（長いパスで画面の外へ出ないように）
    const kp = Math.min(1, dt * (view === 'near' ? 4.5 : 2.8));
    camPos.x += (want.x - camPos.x) * kp; camPos.y += (want.y - camPos.y) * Math.min(1, dt * 2.6); camPos.z += (want.z - camPos.z) * kp;
    camLook.x += (look.x - camLook.x) * Math.min(1, dt * 9); camLook.y += (look.y - camLook.y) * Math.min(1, dt * 4); camLook.z += (look.z - camLook.z) * Math.min(1, dt * 9);
    // 遅れても ボールに近づきすぎない・横にずれすぎない（見る向きの座標で。ボールが画面の下や横へ抜けないように）
    {
      const minBack = back * (1 - 0.35 * tt) * 0.75, side = view === 'near' ? 2.2 : 10;
      let lx = camPos.x * cs - camPos.z * sn, lz = camPos.x * sn + camPos.z * cs;
      if (lz < lbz + minBack && lbz + minBack < HZ + 6) lz = lbz + minBack;
      lx = Math.min(lbx + side, Math.max(lbx - side, lx));
      camPos.x = lx * cs + lz * sn; camPos.z = -lx * sn + lz * cs;
    }
    cam.fov = fov; cam.aspect = aspect(); cam.updateProjectionMatrix(); cam.position.copy(camPos); cam.lookAt(camLook);
    st.aimLight(bx, bz); st.fx?.(sdt, cam);
    hudT += dt;
    if (hudT > 0.1) {
      hudT = 0; hooks.hud?.(M);
      hooks.minimap?.({ ball: [bx, bz], teams: M.teams.map((T) => T.on.map((p) => [p.x, p.z])) });
    }
  };
  update(0);
  return { scene, camera: cam, update, M, objOf: (p) => objs.get(p), ball, skipEvents() { ev = M.events.length; }, setView(v) { view = v; }, setSpeed(s) { speed = s; }, setSlow(k) { slow = k; }, get slow() { return slow; }, get camState() { return { yaw: camYaw, goal: camGoal, team: camTeam }; } };
}
