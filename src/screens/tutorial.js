// チュートリアルの画面（はじめて試合をするとき。タイトルの「試合をする」からも）：本物の 3D の試合の上に、めあてのカード・できたかの知らせ・はじめと終わりのカード
// 中身（場面・めあて・判定）は src/play/tutorial.js。L は main.js の startLive の戻り値（s＝試合の場面、ctl＝操作、ov＝芝の上の印、P＝試合の画面）
import { h, $ } from '../ui.js';
import { audio } from '../audio.js';
import { gicon } from './gicon.js';
import { createTutorial, MORE } from '../play/tutorial.js';

const NAME = { standard: 'スタンダード', easy: 'かんたん', gk: 'GK' };

// track：'standard'｜'easy'｜'gk'。next：終わりのカードの「次へ」の文字（'試合をはじめる' など。なければ「おわる」）
// onDone('next'｜'quit')：終わりのカードの「次へ」・メニューの「チュートリアルをやめる」
export function runTutorial(L, track, { next, onDone }) {
  const { s, ctl, ov, P } = L, el = P.el;
  el.classList.add('tut');
  const card = h(`<div class="tutc off" aria-live="polite">
    <div class="tutc-h"><span class="tutc-n"></span><b class="tutc-ti"></b><button class="tutc-skip">とばす<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="tutc-b"><span class="tutc-gi"></span><div><p class="tutc-t"></p><p class="tutc-s"></p></div></div>
    <i class="tutc-bar"><i></i></i>
  </div>`);
  const fb = h('<p class="tutfb" aria-live="assertive"></p>');
  const modal = h('<div class="tutm" hidden><div class="tutm-c"></div></div>');
  el.append(card, fb, modal);
  const $n = $('.tutc-n', card), $ti = $('.tutc-ti', card), $gi = $('.tutc-gi', card), $t = $('.tutc-t', card), $s = $('.tutc-s', card), $bar = $('.tutc-bar i', card);
  let fbT = null, ended = false;
  const flash = (text, kind) => {
    fb.innerHTML = text; fb.className = `tutfb on ${kind}`; clearTimeout(fbT);
    fbT = setTimeout(() => fb.classList.remove('on'), kind === 'ok' ? 1300 : 1700);
  };
  const tut = createTutorial(s.M, track, { director: ctl.director, mode: ctl.mode }, (type, d) => {
    if (type === 'step') {
      ctl.reset?.(); ov.clear(); if (d.cut) s.cut();
      if (d.tries === 0) { clearTimeout(fbT); fb.classList.remove('on'); }   // 前の「できた」は消す（やりなおしの文字は残す）
      $n.textContent = `${d.i + 1} / ${d.n}`; $ti.textContent = d.title; $gi.innerHTML = gicon(d.icon); $t.innerHTML = d.text; $s.innerHTML = d.sub || '';
      $bar.style.transform = `scaleX(${(d.i / d.n).toFixed(3)})`;
      card.classList.remove('off', 'done'); card.classList.toggle('again', d.tries > 0);
    }
    if (type === 'hide') card.classList.toggle('off', d);
    if (type === 'ok') { card.classList.add('done'); card.classList.remove('off'); flash(d, 'ok'); audio.react('cheer', 0.35); $bar.style.transform = `scaleX(${((tut.index + 1) / tut.total).toFixed(3)})`; }
    if (type === 'retry') { card.classList.remove('off'); flash(d, 'retry'); }
    if (type === 'end') finish();
  });
  // カード（はじめ・終わり）。出ているあいだは試合を止める
  const show = (html, buttons) => {
    const c = $('.tutm-c', modal); c.innerHTML = html;
    const row = h('<div class="tutm-row"></div>');
    for (const b of buttons) { const x = h(`<button class="btn${b.primary ? ' primary' : ''}">${b.label}</button>`); x.addEventListener('click', () => { modal.hidden = true; L.paused = false; b.on(); }); row.append(x); }
    c.append(row); modal.hidden = false; L.paused = true;
  };
  const intro = () => {
    const easy = track === 'easy', gk = track === 'gk';
    show(`<p class="tutm-k">チュートリアル<span>${NAME[track]}</span></p>
      <p class="tutm-t">試合の操作を、<wbr>1つずつやってみよう</p>
      <p class="tutm-d"><b>${gk ? '<span class="nw">立ち位置・シュート・</span><wbr><span class="nw">クロス・つなぐ</span>' : `<span class="nw">動く・${easy ? 'ドリブル・' : ''}パス・シュート・</span><wbr><span class="nw">1対1・守る・FK</span>`}</b><br>できたら次へ進みます（約${gk ? 1 : 2}分）。<wbr>時計は止まっています</p>
      <div class="tutm-gi">${gicon(gk ? 'flick' : easy ? 'tap' : 'stick')}${gicon(gk ? 'tap' : 'swipe')}${gicon(gk ? 'swipe' : 'tap')}</div>`,
    [{ label: 'はじめる', primary: true, on: () => tut.start() }]);
  };
  function finish() {
    if (ended) return; ended = true;
    ov.mark(null); card.classList.add('off'); clearTimeout(fbT); fb.classList.remove('on');
    show(`<p class="tutm-k">チュートリアル<span>${NAME[track]}</span></p>
      <p class="tutm-t">おつかれさま！</p>
      <p class="tutm-d">ほかにもできること</p>
      <ul class="tutm-l">${MORE[track].map((t) => `<li>${t}</li>`).join('')}</ul>
      <p class="tutm-d small">操作方法は、試合の右上の<b>メニュー</b>と、<wbr>設定の「操作方法を見る」で<wbr>いつでも見られます</p>`,
    [{ label: 'もう一度', on: () => { ended = false; tut.start(); } }, { label: next || 'おわる', primary: true, on: () => onDone?.('next') }]);
  }
  $('.tutc-skip', card).addEventListener('click', () => tut.skip());
  // 毎フレーム（main.js の startLive から。dt は実時間、k はスローの倍率）
  L.onFrame = (dt, k) => {
    if (ended || L.paused) return;
    tut.frame(dt * k);
    ov.mark(tut.phase === 'go' && !card.classList.contains('off') ? tut.mark : null);
  };
  L.quitTutorial = () => { tut.stop(); onDone?.('quit'); };
  intro();
  window.__tut = tut;   // テスト用
  return tut;
}
