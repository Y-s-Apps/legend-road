// 試合カメラの試作：ビハインドカメラ、足元のガイド、右端のミニマップ、滑らかさ（fps）の表示。選手の走り・シュート・止まる動きもここで見る
import { h, ui, $ } from '../ui.js';
import { audio } from '../audio.js';

export function showCameraTest({ onBack, onRestart }) {
  const root = ui(); root.innerHTML = '';
  const el = h(`<section class="screen camtest" aria-label="試合カメラの試作">
    <div class="score"><span class="bar" style="background:#E60012"></span><span>浦和</span><span class="sc">0 - 0</span><span>鹿島</span><span class="bar" style="background:#F4F6FA"></span><span class="clock">12'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="fps" aria-live="off"></p>
    <div class="nameplate"><p><b>30</b> ゆうてぃー <span>OMF</span></p><div class="stam"><i></i></div></div>
    <p class="note"><span class="tag">試作</span>タップで最初から</p>
  </section>`);
  root.append(el);
  audio.crowdBed(0.45);
  $('.back', el).addEventListener('click', (e) => { e.stopPropagation(); onBack(); });
  el.addEventListener('click', () => onRestart());

  const mm = $('.minimap', el), g = mm.getContext('2d'), W = mm.width, H = mm.height;
  const toMap = ([x, z]) => [W / 2 + (x / 68) * (W - 8), H / 2 + (z / 105) * (H - 8)];
  const dot = (p, c, r) => { const [x, y] = toMap(p); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const fpsEl = $('.fps', el);
  return {
    minimap(s) {
      g.clearRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.5;
      g.strokeRect(4, 4, W - 8, H - 8); g.beginPath(); g.moveTo(4, H / 2); g.lineTo(W - 4, H / 2); g.stroke();
      g.strokeRect(W / 2 - 24, 4, 48, 26); g.strokeRect(W / 2 - 24, H - 30, 48, 26);
      s.mates.forEach((p) => dot(p, '#F4F6FA', 3.2)); s.opps.forEach((p) => dot(p, '#E60012', 3.2));
      dot(s.ball, '#FFFFFF', 2); dot(s.me, '#C8FF2E', 4.6);
    },
    event(ev) { if (ev === 'shot') audio.play('swell', 0.5); if (ev === 'goal') audio.play('roar', 0.9); },   // シュートでどよめき、ゴールで歓声
    fps(v, level) { fpsEl.textContent = `${Math.round(v)} fps ・ 画質 ${{ high: '高', mid: '中', low: '低' }[level]}`; },
  };
}
