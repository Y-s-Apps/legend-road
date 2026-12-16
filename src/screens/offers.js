// 入団オファー：3クラブを、戦力・出場の見込み・空いている背番号で比べて選ぶ
import { h, ui, $, sheet } from '../ui.js';
import { club, D } from '../career/data.js';
import { OUTLOOK, fullName, offerAt } from '../career/career.js';
import { POSITIONS } from '../career/attrs.js';
import { esc, band, ICON } from './cutil.js';
import './career.css';

export function showOffers({ state, onJoin, onBack }) {
  const me = state.me, pos = POSITIONS.find((x) => x.id === me.pos);
  const root = ui(); root.innerHTML = '';
  const el = h(`<section class="cv" aria-label="入団オファー">
    <header class="cv-head"><div><p class="when">入団オファー</p><p class="sub">${esc(fullName(me))}・${pos.id}・${me.age}歳・総合 ${me.ovr}</p></div>
      <button class="icon-btn" id="back" aria-label="選手作成にもどる">${ICON.back}</button></header>
    <div class="cv-body"><p class="muted" style="font-size:13px;line-height:1.6">3つのクラブからオファーが届きました。<wbr>入るクラブと背番号を選んでください。<wbr>いちばん下から、好きなクラブも選べます。</p></div>
  </section>`);
  root.append(el);
  $('#back', el).addEventListener('click', onBack);
  const body = $('.cv-body', el);
  const card = (o, own) => {
    const c = club(o.club); let num = o.nums[0];
    const el2 = h(`<article class="card offer${own ? ' own' : ''}">
      <div class="band" style="${band(o.club)}"><p class="nm">${esc(c.name)}</p><div class="str"><p class="l">戦力</p><p class="v">${o.strength.toFixed(1)}</p></div></div>
      <div class="body">
        ${own ? '<p class="tag lime" style="align-self:flex-start">自分で選んだクラブ</p>' : ''}
        <div class="line"><span class="k">出場の見込み</span><span class="v ${o.outlook === 'start' ? 'lime' : o.outlook === 'hard' ? 'muted' : ''}">${OUTLOOK[o.outlook]}</span></div>
        <div class="line"><span class="k">戦い方</span><span class="v">${esc(c.style)}・${esc(c.formation)}</span></div>
        <div class="line"><span class="k">ホームタウン</span><span class="v">${esc(c.hometown)}</span></div>
        <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p>
        <div class="nums" role="radiogroup" aria-label="${esc(c.short)}の背番号"></div>
        <button class="btn primary">${esc(c.short)}に入団する<span>背番号 <b class="pick">${num}</b></span></button>
      </div></article>`);
    const nums = $('.nums', el2);
    for (const n of o.nums) {
      const b = h(`<button role="radio" aria-checked="${n === num}" aria-pressed="${n === num}">${n}</button>`);
      b.addEventListener('click', () => { num = n; nums.querySelectorAll('button').forEach((x) => { const on = +x.textContent === n; x.setAttribute('aria-pressed', on); x.setAttribute('aria-checked', on); }); $('.pick', el2).textContent = n; });
      nums.append(b);
    }
    $('.btn.primary', el2).addEventListener('click', () => onJoin(o.club, num));
    return el2;
  };
  for (const o of state.offers) body.append(card(o));
  // 好きなクラブを選ぶ：J1 の 20 クラブから。選ぶと、オファーと同じ形のカードを出す
  const pickBox = h(`<article class="card pad any-club"><p style="font-size:15px;font-weight:900">ほかのクラブを選ぶ</p>
    <p class="muted" style="font-size:12.5px;line-height:1.6;margin-top:4px">オファーのないクラブにも入れます。<wbr>入団テストに合格した、という扱いです。<wbr>出場の見込みは、そのクラブの同じポジションの選手しだい。</p>
    <button class="btn" style="margin-top:10px">J1 の20クラブから選ぶ</button></article>`);
  let mine = null;
  $('.btn', pickBox).addEventListener('click', () => {
    const list = h('<div class="club-list"></div>');
    const close = sheet('クラブを選ぶ', list);
    for (const c of [...D.clubs].sort((a, b) => b.strength - a.strength)) {
      const o = offerAt(state, c.id);
      const b = h(`<button class="club-pick"><span class="sw" style="${band(c.id)}"></span><span class="nm">${esc(c.name)}</span><span class="ol ${o.outlook === 'start' ? 'lime' : o.outlook === 'hard' ? 'muted' : ''}">${OUTLOOK[o.outlook]}</span><span class="st">${o.strength.toFixed(1)}</span></button>`);
      b.addEventListener('click', () => { close(); mine?.remove(); mine = card(o, true); pickBox.before(mine); mine.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      list.append(b);
    }
  });
  body.append(pickBox);
}
