// 試合を見る（試作）：試合エンジンの AI どうしの試合を、3Dで見る。スコア・時計・ミニマップ・出来事・速さ・視点
import { h, ui, $ } from '../ui.js';
import { matchSound, createCrowd } from './msound.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// teams：[{ short, colors }, …]、name(id)：選手の名前。戻り値は hooks（matchScene に渡す）と、操作の受け口
export function showWatch({ teams, name, onBack, onAgain, onSpeed, onView }) {
  const root = ui(); root.innerHTML = '';
  const [A, B] = teams;
  const el = h(`<section class="screen camtest watch" aria-label="試合を見る（試作）">
    <div class="score"><span class="bar" style="background:${A.kit?.field.shirt ?? A.colors[0]}"></span><span class="nm">${esc(A.short)}</span><span class="sc">0 - 0</span><span class="nm">${esc(B.short)}</span><span class="bar" style="background:${B.kit?.field.shirt ?? B.colors[0]}"></span><span class="clock">0'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="banner" role="status" aria-live="polite"></p>
    <div class="ctrl">
      <div class="seg sp" role="radiogroup" aria-label="速さ"><button role="radio" aria-checked="true" data-v="1">×1</button><button role="radio" aria-checked="false" data-v="2">×2</button><button role="radio" aria-checked="false" data-v="4">×4</button></div>
      <div class="seg vw" role="radiogroup" aria-label="視点"><button role="radio" aria-checked="true" data-v="wide">広く</button><button role="radio" aria-checked="false" data-v="near">近く</button></div>
    </div>
    <p class="tagline"><span class="tag">試作</span>AI どうしの試合</p>
    <div class="end" hidden><p class="t">試合終了</p><p class="fs"></p><p class="st"></p><button class="btn primary">もう1試合</button></div>
  </section>`);
  root.append(el);
  let crowd = null;   // 観客の声（最初の hud で試合の M をもらって作る）
  $('.back', el).addEventListener('click', onBack);
  $('.end .btn', el).addEventListener('click', onAgain);
  const seg = (cls, fn) => el.querySelectorAll(`.${cls} button`).forEach((b) => b.addEventListener('click', () => {
    el.querySelectorAll(`.${cls} button`).forEach((x) => x.setAttribute('aria-checked', x === b)); fn(b.dataset.v);
  }));
  seg('sp', (v) => onSpeed(+v)); seg('vw', (v) => onView(v));

  const mm = $('.minimap', el), g = mm.getContext('2d'), W = mm.width, H = mm.height;
  const toMap = ([x, z]) => [W / 2 + (x / 68) * (W - 8), H / 2 + (z / 105) * (H - 8)];
  const dot = (p, c, r) => { const [x, y] = toMap(p); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const sc = $('.sc', el), clock = $('.clock', el), banner = $('.banner', el);
  let bannerT = null;
  const say = (text, gold) => { banner.innerHTML = text; banner.classList.toggle('gold', !!gold); banner.classList.add('on'); clearTimeout(bannerT); bannerT = setTimeout(() => banner.classList.remove('on'), 2600); };
  const cornerWhy = (e) => { const n = e.by ? `<span class="nb">${esc(name(e.by))}</span>` : ''; return !n ? 'CK' : e.how === 'gk' ? `CK（${n}がはじいた）` : e.how === 'clear' ? `CK（${n}のクリア）` : e.how === 'kick' ? 'CK' : `CK（${n}に当たった）`; };
  const teamName = (i) => esc(teams[i].short);
  const minute = (M) => { const base = M.half === 1 ? 45 : 90, m = Math.floor(M.clock); return m >= base ? `${base}+${Math.min(m - base + 1, M.at[M.half - 1] || 1)}` : `${m + 1}`; };
  return {
    hud(M) {
      (crowd ??= createCrowd(M)).tick();
      sc.textContent = `${M.teams[0].score} - ${M.teams[1].score}`;
      clock.textContent = M.phase === 'half' ? 'HT' : M.phase === 'end' ? 'FT' : `${minute(M)}'`;
    },
    minimap(s) {
      g.clearRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.5;
      g.strokeRect(4, 4, W - 8, H - 8); g.beginPath(); g.moveTo(4, H / 2); g.lineTo(W - 4, H / 2); g.stroke();
      g.strokeRect(W / 2 - 24, 4, 48, 26); g.strokeRect(W / 2 - 24, H - 30, 48, 26);
      const c0 = A.kit?.field.shirt ?? A.colors[0], c1 = B.kit?.field.shirt ?? B.colors[0];
      s.teams[0].forEach((p) => dot(p, c0, 3.4)); s.teams[1].forEach((p) => dot(p, c1, 3.4));
      dot(s.ball, '#FFFFFF', 2.2);
    },
    event(type, e, M) {
      matchSound(type, e, M);   // カメラはボールを追うので、遠さで小さくしない
      (crowd ??= createCrowd(M)).event(type, e);
      if (type === 'post') say('ポスト！');
      if (type === 'goal') { say(`ゴール！<wbr> <b>${e.min + 1}'</b> <span class="nb">${esc(e.og ? 'オウンゴール' : name(e.id))}</span>（${teamName(e.team)}）`, true); }
      if (type === 'yellow') say(`警告 <span class="nb">${esc(name(e.id))}</span>`);
      if (type === 'red') say(`退場 <span class="nb">${esc(name(e.id))}</span>`);
      if (type === 'offside') say('オフサイド');
      if (type === 'out' && e.kind === 'corner') say(cornerWhy(e));   // ゴールラインを割る前に守る側が触った（ゆうてぃー「ゴールキックかと思ったら触ってたらしくコーナー」）
      if (type === 'restart' && e.kind === 'penalty') say('PK', true);
      if (type === 'sub') say(`交代（${teamName(e.team)}）<wbr><span class="nb">${esc(name(e.in))}</span> ⇄ <span class="nb">${esc(name(e.out))}</span>`);
      if (type === 'halftime') say('ハーフタイム');
      if (type === 'fulltime') {
        clearTimeout(bannerT); banner.classList.remove('on'); clock.textContent = 'FT'; sc.textContent = `${M.teams[0].score} - ${M.teams[1].score}`;
        const end = $('.end', el), [a, b] = M.teams;
        $('.fs', end).innerHTML = `${teamName(0)} <b>${a.score} - ${b.score}</b> ${teamName(1)}`;
        $('.st', end).innerHTML = `シュート ${a.stats.shots} - ${b.stats.shots}<br>ボール保持 ${Math.round((100 * a.stats.possT) / Math.max(1, a.stats.possT + b.stats.possT))}%`;
        end.hidden = false;
      }
    },
  };
}
