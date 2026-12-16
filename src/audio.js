// 音：iPhoneでは最初のタップまで音が出せないので、タップで有効にする
import { settings } from './settings.js';

// 本物の録音（Freesound の CC0。audio-spec/LICENSES.md）。slow だけは効果音の合成
const FILES = {
  bed: 'bed.mp3', cheer: 'cheer_b.mp3', roar: 'roar.mp3', ooh: 'ooh.mp3', groan: 'groan.mp3', swell: 'swell.mp3',
  kick: 'kick.mp3', kick_soft: 'kick_soft.mp3', post: 'post.mp3', whistle_short: 'whistle_short.mp3', whistle_long: 'whistle_long.mp3', slow: 'slow.mp3',
};
let ctx = null, master = null, bedGain = null, bedSrc = null, bedLP = null;
const buffers = {};
const live = new Set();   // 鳴っている歓声など（quiet で止める）

function volume() { return settings.get('muted') ? 0 : settings.get('volume') / 100; }

async function load(name) {
  if (buffers[name]) return buffers[name];
  const res = await fetch(new URL(`audio/${FILES[name]}`, document.baseURI));
  buffers[name] = await ctx.decodeAudioData(await res.arrayBuffer());
  return buffers[name];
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
      settings.onChange((k) => { if ((k === 'volume' || k === 'muted') && master) master.gain.setTargetAtTime(volume(), ctx.currentTime, 0.05); });
    }
    if (ctx.state !== 'running') await ctx.resume();
  },
  // スタンドのざわめき（ループ）
  async crowdBed(level = 0.35) {
    if (!ctx) return;
    const buf = await load('bed');
    if (!bedSrc) {
      // ざわめき → こもらせるフィルター（スローのとき）→ 音量
      bedGain = ctx.createGain(); bedGain.gain.value = 0; bedGain.connect(master);
      bedLP = ctx.createBiquadFilter(); bedLP.type = 'lowpass'; bedLP.frequency.value = 18000; bedLP.connect(bedGain);
      bedSrc = ctx.createBufferSource(); bedSrc.buffer = buf; bedSrc.loop = true; bedSrc.connect(bedLP); bedSrc.start();
    }
    bedGain.gain.setTargetAtTime(level, ctx.currentTime, 0.6);
  },
  // rate：再生の速さ（キックの音を少しずつ変えて、続けて鳴っても機械っぽくしない）
  async play(name, level = 0.8, rate = 1) {
    if (!ctx || !(level > 0.01)) return;
    const buf = await load(name), src = ctx.createBufferSource(), g = ctx.createGain();
    g.gain.value = level; src.buffer = buf; src.playbackRate.value = rate; src.connect(g); g.connect(master); src.start();
    const it = { src, g }; live.add(it); src.onended = () => live.delete(it);
  },
  // スローの入り：低い「ドゥン」、観客の声はこもって小さく（仕様書）。出るときは元へ
  muffle(on) {
    if (!ctx) return;
    if (on) this.play('slow', 0.7);
    bedLP?.frequency.setTargetAtTime(on ? 420 : 18000, ctx.currentTime, on ? 0.05 : 0.25);
  },
  // 静かにする（試合・練習から出たとき、メニューの画面）：ざわめきを下げ、鳴っている歓声も止める
  quiet() {
    if (!ctx) return;
    if (bedGain) bedGain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    bedLP?.frequency.setTargetAtTime(18000, ctx.currentTime, 0.1);
    for (const it of live) { try { it.g.gain.setTargetAtTime(0, ctx.currentTime, 0.08); it.src.stop(ctx.currentTime + 0.4); } catch (e) { /* もう止まっている */ } }
    live.clear();
  },
  suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
  resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
};

document.addEventListener('visibilitychange', () => (document.hidden ? audio.suspend() : audio.resume()));
