// 音：iPhoneでは最初のタップまで音が出せないので、タップで有効にする
import { settings } from './settings.js';

const FILES = { bed: 'bed.mp3', cheer: 'cheer_b.mp3', roar: 'roar.mp3', ooh: 'ooh.mp3', groan: 'groan.mp3', swell: 'swell.mp3' };
let ctx = null, master = null, bedGain = null, bedSrc = null;
const buffers = {};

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
      bedGain = ctx.createGain(); bedGain.gain.value = 0; bedGain.connect(master);
      bedSrc = ctx.createBufferSource(); bedSrc.buffer = buf; bedSrc.loop = true; bedSrc.connect(bedGain); bedSrc.start();
    }
    bedGain.gain.setTargetAtTime(level, ctx.currentTime, 0.6);
  },
  async play(name, level = 0.8) {
    if (!ctx) return;
    const buf = await load(name), src = ctx.createBufferSource(), g = ctx.createGain();
    g.gain.value = level; src.buffer = buf; src.connect(g); g.connect(master); src.start();
  },
  suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
  resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
};

document.addEventListener('visibilitychange', () => (document.hidden ? audio.suspend() : audio.resume()));
