// 入団オファー：3クラブを、戦力・出場の見込み・空いている背番号で比べて選ぶ
import { h, ui, $ } from '../ui.js';
import { club } from '../career/data.js';
import { OUTLOOK, fullName } from '../career/career.js';
import { POSITIONS } from '../career/attrs.js';
import { esc, band, ICON } from './cutil.js';
import './career.css';

export function showOffers({ state, onJoin, onBack }) {
  const me = state.me, pos = POSITIONS.find((x) => x.id === me.pos);
  const root = ui(); root.innerHTML = '';
  const el = h(`<section class="cv" aria-label="入団オファー">
    <header class="cv-head"><div><p class="when">入団オファー</p><p class="sub">${esc(fullName(me))}・${pos.id}・${me.age}歳・総合 ${me.ovr}</p></div>
      <button class="icon-btn" id="back" aria-label="選手作成にもどる">${ICON.back}</button></header>
    <div class="cv-body"><p class="muted" style="font-size:13px;line-height:1.6">3つのクラブからオファーが届きました。<wbr>入るクラブと背番号を選んでください。</p></div>
  </section>`);
  root.append(el);
  $('#back', el).addEventListener('click', onBack);
  const body = $('.cv-body', el);
  for (const o of state.offers) {
    const c = club(o.club); let num = o.nums[0];
    const card = h(`<article class="card offer">
      <div class="band" style="${band(o.club)}"><p class="nm">${esc(c.name)}</p><div class="str"><p class="l">戦力</p><p class="v">${o.strength.toFixed(1)}</p></div></div>
      <div class="body">
        <div class="line"><span class="k">出場の見込み</span><span class="v ${o.outlook === 'start' ? 'lime' : o.outlook === 'hard' ? 'muted' : ''}">${OUTLOOK[o.outlook]}</span></div>
        <div class="line"><span class="k">戦い方</span><span class="v">${esc(c.style)}・${esc(c.formation)}</span></div>
        <div class="line"><span class="k">ホームタウン</span><span class="v">${esc(c.hometown)}</span></div>
        <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p>
        <div class="nums" role="radiogroup" aria-label="${esc(c.short)}の背番号"></div>
        <button class="btn primary">${esc(c.short)}に入団する<span>背番号 <b class="pick">${num}</b></span></button>
      </div></article>`);
    const nums = $('.nums', card);
    for (const n of o.nums) {
      const b = h(`<button role="radio" aria-checked="${n === num}" aria-pressed="${n === num}">${n}</button>`);
      b.addEventListener('click', () => { num = n; nums.querySelectorAll('button').forEach((x) => { const on = +x.textContent === n; x.setAttribute('aria-pressed', on); x.setAttribute('aria-checked', on); }); $('.pick', card).textContent = n; });
      nums.append(b);
    }
    $('.btn.primary', card).addEventListener('click', () => onJoin(o.club, num));
    body.append(card);
  }
}
