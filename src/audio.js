// 音：iPhoneでは最初のタップまで音が出せないので、タップで有効にする
import { settings } from './settings.js';

// 本物の録音（Freesound の CC0。audio-spec/LICENSES.md）。slow だけは効果音の合成
// 観客の声（bed・bed_hot・swell・roar・ooh・groan・cheer）は、ぜんぶ同じスタジアム（FC St. Pauli のミラントア）の録音。
// どれも音量 1.0 で鳴らしてつり合うように、大きさをそろえてある（bed −25・bed_hot −21・swell −19・groan −19・ooh −18・cheer −17・roar −15 LUFS）
// cheer_j だけは、ゆうてぃーが J1 の試合の観客席で撮った録音から作った層（手拍子まじりの歓声、−21 LUFS のループ）。ホームのゴールの余韻に重ねる（scripts/audio_user/）
const FILES = {
  bed: 'bed.mp3', bed_hot: 'bed_hot.mp3', cheer_j: 'cheer_j.mp3', cheer: 'cheer_b.mp3', roar: 'roar.mp3', ooh: 'ooh.mp3', groan: 'groan.mp3', swell: 'swell.mp3',
  kick: 'kick.mp3', kick_soft: 'kick_soft.mp3', post: 'post.mp3', whistle_short: 'whistle_short.mp3', whistle_long: 'whistle_long.mp3', slow: 'slow.mp3',
};
// アウェイ席の観客の声（ゴール裏の数千人。モノラルで、遠さの加工ずみ：away_bed −31・away_roar −22・away_ooh −26・away_cheer −25 LUFS。audio-spec/BRIEF3.md）
// 2つの案を聞き比べ中（2026-12-17）：A＝away_*.mp3（YleArkisto、CC BY 4.0）、B＝away_*_b.mp3（ミラントアの同じパック、CC0）。設定の awayVoice（'a'|'b'）で切りかえる。決まったら片方を消す
for (const v of ['', '_b']) for (const n of ['bed', 'roar', 'ooh', 'cheer']) FILES[`away_${n}${v}`] = `away_${n}${v}.mp3`;
const awayFile = (n) => `away_${n}${settings.get('awayVoice') === 'a' ? '' : '_b'}`;
// 観客の反応：強いものが鳴っているあいだは、弱いものを重ねない。duck＝鳴っているあいだ、ざわめきを何倍に下げるか
const REACT = { swell: { pri: 1, duck: 0.8 }, ooh: { pri: 2, duck: 0.7 }, groan: { pri: 2, duck: 0.7 }, cheer: { pri: 2, duck: 0.75 }, roar: { pri: 3, duck: 0.5 } };
// アウェイ席の反応（ホームの反応とは別に鳴る。アウェイのゴールでは、ホームのため息と同時にアウェイ席が爆発する）。duck＝鳴っているあいだ、アウェイ席の応援（away_bed）を何倍に
const AWAY_REACT = { ooh: { pri: 2, duck: 0.6 }, cheer: { pri: 2, duck: 0.7 }, roar: { pri: 3, duck: 0.35 } };

let ctx = null, master = null;
// 観客の声の流れ：[bed → bedG, bed_hot → hotG] → duckG（反応のあいだ下げる）→ moodG（失点のあと静まる）→ levelG（画面ごとの大きさ）→ lp（スローでこもらせる）→ slowG（スローで小さく）→ crowdG（quiet で 0）→ master
//                 反応 → それぞれの g → lp（同じ観客なので、こもり方もいっしょ）
let bedG = null, hotG = null, jG = null, duckG = null, moodG = null, levelG = null, lp = null, slowG = null, crowdG = null, beds = null;
// アウェイ席：[away_bed → awayBedG（応援の大きさ）→ awayDuckG（アウェイ席の反応のあいだ下げる）] と反応 → awayPan（ゴール裏の向き）→ awayG（中立は半分）→ levelG
//   ホームのざわめきのダッキング（duckG）と静けさ（moodG）は受けない：アウェイのゴールのあと、ホームが静まるなかでアウェイ席がはっきり聞こえるように
let awayBedG = null, awayDuckG = null, awayPan = null, awayG = null, awayIn = null, awayBed = null, awayCur = null;
let heat = 0, cur = null, muffled = false;
const buffers = {}, loading = {};
const live = new Set();   // 鳴っている反応・効果音（quiet で止める）

function volume() { return settings.get('muted') ? 0 : settings.get('volume') / 100; }

function load(name) {
  if (buffers[name]) return Promise.resolve(buffers[name]);
  if (!loading[name]) {
    loading[name] = fetch(new URL(`audio/${FILES[name]}`, document.baseURI))
      .then((res) => res.arrayBuffer()).then((ab) => ctx.decodeAudioData(ab))
      .then((buf) => (buffers[name] = buf))
      .catch((e) => { delete loading[name]; throw e; });
  }
  return loading[name];
}
const now = () => ctx.currentTime;
const to = (param, v, tau, at = now()) => { param.cancelScheduledValues(at); param.setTargetAtTime(v, at, tau); };
// 熱さ h（0〜1）→ bed と bed_hot の大きさ。等しいパワーで混ぜる（まんなかでも小さくならない）
const mix = (h) => [Math.cos((h * Math.PI) / 2), Math.sin((h * Math.PI) / 2)];

function graph() {
  if (crowdG) return;
  crowdG = ctx.createGain(); crowdG.connect(master);
  slowG = ctx.createGain(); slowG.connect(crowdG);
  lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 18000; lp.Q.value = 0.5; lp.connect(slowG);
  levelG = ctx.createGain(); levelG.gain.value = 0; levelG.connect(lp);
  moodG = ctx.createGain(); moodG.connect(levelG);
  duckG = ctx.createGain(); duckG.connect(moodG);
  bedG = ctx.createGain(); hotG = ctx.createGain();
  const [a, b] = mix(heat); bedG.gain.value = a; hotG.gain.value = b;
  bedG.connect(duckG); hotG.connect(duckG);
  jG = ctx.createGain(); jG.gain.value = 0; jG.connect(moodG);   // Jリーグの観客の声の層（ざわめきのダッキングは受けない。大きさは layer() で）
}
async function startBeds() {
  if (beds) return beds;
  beds = Promise.all([load('bed'), load('bed_hot'), load('cheer_j')]).then(([b0, b1, b2]) => {
    const t = now() + 0.05;
    for (const [buf, g] of [[b0, bedG], [b1, hotG], [b2, jG]]) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(g); s.start(t); }
    return true;
  }).catch((e) => { beds = null; throw e; });
  return beds;
}
function awayGraph() {
  graph();
  if (awayG) return;
  awayG = ctx.createGain(); awayG.connect(levelG);
  awayPan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;   // 古い Safari にはない：そのときはまんなか
  if (awayPan) awayPan.connect(awayG);
  awayIn = awayPan || awayG;
  awayDuckG = ctx.createGain(); awayDuckG.connect(awayIn);
  awayBedG = ctx.createGain(); awayBedG.gain.value = 0; awayBedG.connect(awayDuckG);
}
// アウェイ席の応援のループ。案（A／B）が変わったら鳴らしなおす
function startAwayBed() {
  const name = awayFile('bed');
  if (awayBed && awayBed.name === name) return awayBed.p;
  if (awayBed?.src) try { awayBed.src.stop(); } catch (e) { /* もう止まっている */ }
  const it = { name, src: null };
  it.p = load(name).then((buf) => {
    if (awayBed !== it) return false;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(awayBedG); src.start(now() + 0.05); it.src = src;
    return true;
  }).catch((e) => { if (awayBed === it) awayBed = null; throw e; });
  awayBed = it;
  return it.p;
}
function stopReact(it, tau = 0.08) {
  if (!it) return;
  try { to(it.g.gain, 0, tau); it.src.stop(now() + tau * 6); } catch (e) { /* もう止まっている */ }
}

export const audio = {
  get ready() { return !!ctx && ctx.state === 'running'; },
  // 最初のタップで呼ぶ
  async unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = volume(); master.connect(ctx.destination);
      settings.onChange((k) => { if ((k === 'volume' || k === 'muted') && master) to(master.gain, volume(), 0.05); });
    }
    if (ctx.state !== 'running') await ctx.resume();
  },

  // ---- 観客の声 ----
  // スタンドのざわめき（ループ）。level：画面ごとの大きさ（試合 1.0、練習は小さく）
  async crowdBed(level = 1) {
    if (!ctx) return;
    graph();
    to(crowdG.gain, 1, 0.05);
    to(levelG.gain, level, 0.6);
    await startBeds();
  },
  // 熱さ（0＝ふだん〜1＝ゴール前で盛り上がっている）。tau：近づく速さ（秒）。既定は、上がるとき 0.6（1〜2 秒で混ざりきる）、冷めるとき 1.4（ゆっくり落ち着く）
  heat(h, tau) {
    h = Math.max(0, Math.min(1, h));
    if (!bedG || Math.abs(h - heat) < 0.01) return;
    tau ??= h > heat ? 0.6 : 1.4;
    heat = h; const [a, b] = mix(h);
    to(bedG.gain, a, tau); to(hotG.gain, b, tau);
  },
  get heatNow() { return heat; },
  // Jリーグの観客の声の層（手拍子まじりの歓声）の大きさ。0〜1。tau：近づく速さ（秒）
  layer(v, tau = 0.7) { if (jG) to(jG.gain, Math.max(0, v), tau); },
  // 静まる（アウェイのゴールのあと）：ざわめきを sec 秒のあいだ 0.6 倍に、そのあと 2 秒ほどで戻す
  hush(sec) {
    if (!moodG) return;
    const t = now(); to(moodG.gain, 0.6, 0.5, t); moodG.gain.setTargetAtTime(1, t + sec, 0.8);
  },
  // 観客の反応（swell・ooh・groan・cheer・roar）。o：{ offset（途中から鳴らす秒）, fade（入りのフェード秒）, layer（いま鳴っているものを止めずに重ねる） }
  async react(name, level = 1, o = {}) {
    if (!ctx || !(level > 0.01) || !REACT[name]) return;
    graph();
    const R = REACT[name];
    if (!o.layer && cur && R.pri < cur.pri && now() < cur.end - 0.6) return;   // もっと強い反応が鳴っている
    const buf = await load(name), off = Math.max(0, Math.min(buf.duration - 0.2, o.offset || 0)), dur = buf.duration - off;
    const src = ctx.createBufferSource(), g = ctx.createGain(), t = now(), fade = o.fade ?? (off > 0 ? 0.04 : 0.01);
    src.buffer = buf; src.connect(g); g.connect(lp);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + fade);
    src.start(t, off);
    const it = { name, pri: R.pri, src, g, end: t + dur };
    live.add(it); src.onended = () => { live.delete(it); if (cur === it) cur = null; };
    if (!o.layer) { if (cur) stopReact(cur, name === 'roar' ? 0.05 : 0.1); cur = it; }
    if (o.layer) return it;
    // 反応のあいだ、ざわめきを少し下げて（ゴールは半分）、終わりに合わせて戻す。ゴールの余韻は最後の 2 秒で bed_hot へつながる
    const depth = 1 - (1 - R.duck) * Math.min(1, level);
    to(duckG.gain, depth, 0.08, t);
    const back = name === 'roar' ? Math.max(t + 0.5, t + dur - 2.6) : Math.max(t + 0.2, t + dur - 0.6);
    duckG.gain.setTargetAtTime(1, back, name === 'roar' ? 0.7 : 0.25);
    return it;
  },

  // ---- アウェイ席（ゴール裏のアウェイのサポーター） ----
  // o：{ bed（応援の大きさ。1.0 で録音どおり）, pan（−1 左〜1 右。カメラから見たゴール裏の向き）, all（アウェイ席ぜんたいの大きさ。中立は 0.5）, tau（近づく速さ） }
  away(o = {}) {
    if (!ctx) return;
    awayGraph();
    const tau = o.tau ?? 0.8;
    if (o.bed != null) { to(awayBedG.gain, Math.max(0, o.bed), tau); if (o.bed > 0) startAwayBed().catch(() => {}); }
    if (o.pan != null && awayPan) to(awayPan.pan, Math.max(-1, Math.min(1, o.pan)), 0.3);
    if (o.all != null) to(awayG.gain, Math.max(0, o.all), 0.3);
  },
  // アウェイ席の反応（roar・ooh・cheer）。強いものが鳴っているあいだは弱いものを重ねない。鳴っているあいだ、アウェイ席の応援を少し下げる
  async awayReact(name, level = 1) {
    if (!ctx || !(level > 0.01) || !AWAY_REACT[name]) return;
    awayGraph();
    const R = AWAY_REACT[name];
    if (awayCur && R.pri < awayCur.pri && now() < awayCur.end - 0.6) return;
    const buf = await load(awayFile(name)), src = ctx.createBufferSource(), g = ctx.createGain(), t = now(), dur = buf.duration;
    src.buffer = buf; src.connect(g); g.connect(awayIn);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.01);
    src.start(t);
    const it = { name, pri: R.pri, src, g, end: t + dur };
    live.add(it); src.onended = () => { live.delete(it); if (awayCur === it) awayCur = null; };
    if (awayCur) stopReact(awayCur, 0.1);
    awayCur = it;
    to(awayDuckG.gain, 1 - (1 - R.duck) * Math.min(1, level), 0.08, t);
    awayDuckG.gain.setTargetAtTime(1, Math.max(t + 0.3, t + dur - (name === 'roar' ? 2.0 : 0.6)), name === 'roar' ? 0.7 : 0.25);   // 余韻のあとは応援に戻る
    return it;
  },

  // 効果音（蹴る・ポスト・笛・スローの音）。観客の声の名前なら react へ（練習のミニゲームはこちらで鳴らす）
  // rate：再生の速さ（キックの音を少しずつ変えて、続けて鳴っても機械っぽくしない）
  async play(name, level = 0.8, rate = 1) {
    if (!ctx || !(level > 0.01)) return;
    if (REACT[name]) return this.react(name, level);
    const buf = await load(name), src = ctx.createBufferSource(), g = ctx.createGain();
    g.gain.value = level; src.buffer = buf; src.playbackRate.value = rate; src.connect(g); g.connect(master); src.start();
    const it = { src, g }; live.add(it); src.onended = () => live.delete(it);
  },
  // スロー：入る瞬間に低い「ドゥン」、観客の声は高い音を削ってこもらせ、大きく下げる（仕様書）。出るときは元へ
  // o：{ doon（ドゥンを鳴らすか。既定 true）, fast（すばやく戻す：決断の結果で歓声が 0.3 秒で上がるように） }
  muffle(on, o = {}) {
    if (!ctx) return;
    graph();
    if (on && !muffled && o.doon !== false) this.play('slow', 0.7);
    muffled = !!on;
    to(lp.frequency, on ? 420 : 18000, on ? 0.05 : o.fast ? 0.04 : 0.2);
    to(slowG.gain, on ? 0.45 : 1, on ? 0.08 : o.fast ? 0.05 : 0.2);
  },
  get muffled() { return muffled; },
  // 静かにする（試合・練習から出たとき、メニューの画面）：ざわめきを下げ、鳴っている反応も止める
  quiet() {
    if (!ctx) return;
    if (levelG) to(levelG.gain, 0, 0.15);
    if (lp) { to(lp.frequency, 18000, 0.1); to(slowG.gain, 1, 0.1); to(duckG.gain, 1, 0.1); to(moodG.gain, 1, 0.1); to(jG.gain, 0, 0.1); }
    if (awayG) { to(awayBedG.gain, 0, 0.1); to(awayDuckG.gain, 1, 0.1); }   // 練習・メニューではアウェイ席は鳴らさない（次の試合の createCrowd がまた上げる）
    muffled = false;
    for (const it of live) { try { to(it.g.gain, 0, 0.08); it.src.stop(now() + 0.4); } catch (e) { /* もう止まっている */ } }
    live.clear(); cur = null; awayCur = null;
    this.heat(0, 0.3);
  },
  // テスト用：いまの音の様子
  debug() {
    if (!ctx || !bedG) return null;
    const aw = awayG ? { awayBed: awayBedG.gain.value, awayDuck: awayDuckG.gain.value, awayPan: awayPan?.pan.value ?? 0, awayAll: awayG.gain.value, awayCur: awayCur?.name ?? null, awayFile: awayBed?.name ?? null } : {};
    return { t: now(), heat, bed: bedG.gain.value, hot: hotG.gain.value, layer: jG.gain.value, duck: duckG.gain.value, mood: moodG.gain.value, level: levelG.gain.value, lp: lp.frequency.value, slow: slowG.gain.value, cur: cur?.name ?? null, live: live.size, ...aw };
  },
  // テスト用：鳴っている音をそのまま録る（MediaRecorder に渡す MediaStream）
  tap() { if (!ctx) return null; const d = ctx.createMediaStreamDestination(); master.connect(d); return d.stream; },
  suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
  resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
};

document.addEventListener('visibilitychange', () => (document.hidden ? audio.suspend() : audio.resume()));
