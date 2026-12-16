// 画面の部品（DOM）。タイトルやメニューは 3D の上に重ねる
export const $ = (sel, root = document) => root.querySelector(sel);
export const ui = () => $('#ui');

export function h(html) {
  const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild;
}

let toastTimer = 0;
export function toast(text) {
  let el = $('#toast');
  if (!el) { el = h('<div id="toast" role="status" aria-live="polite"></div>'); document.body.append(el); }
  el.textContent = text; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

// シートが動いているあいだと開いているあいだを知らせる（main.js が 3D の描画を休ませる。動くあいだは止め、開いているあいだは半分に）
export const sheets = { open: 0, movingUntil: 0 };
function moving(d) { sheets.open = Math.max(0, sheets.open + d); sheets.movingUntil = performance.now() + 340; }

// 下から出るシート（設定など）
export function sheet(title, body, onClose) {
  const el = h(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="${title}">
    <div class="sheet-head"><h2>${title}</h2><button class="icon-btn" data-close aria-label="閉じる">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="sheet-body"></div></div></div>`);
  $('.sheet-body', el).append(body);
  let closed = false;
  const close = () => { if (closed) return; closed = true; moving(-1); el.classList.remove('open'); setTimeout(() => el.remove(), 320); onClose?.(); };
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('[data-close]')) close(); });
  // 置いて1コマ描かせてから動かす（中身を描くのと動かしはじめが同じコマに重なると、最初の数コマが飛ぶ）
  document.body.append(el); moving(1);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open')));
  return close;
}

export function segmented(name, options, value, onPick) {
  const el = h(`<div class="seg" role="radiogroup" aria-label="${name}"></div>`);
  for (const [v, label] of options) {
    const b = h(`<button role="radio" aria-checked="${v === value}">${label}</button>`);
    b.addEventListener('click', () => { el.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); onPick(v); });
    el.append(b);
  }
  return el;
}

// 確かめるシート（ブラウザの confirm は使わない）。戻り値：はい＝true
// no はやめるほうのボタンの文字（ok が「やめる」のときは「続ける」などにして、同じ文字のボタンが2つ並ばないように）
export function ask(title, text, ok = 'はい', danger = false, no = 'やめる') {
  return new Promise((resolve) => {
    let v = false;
    const body = h(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere">${text}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-close>${no}</button><button class="btn primary"${danger ? ' style="background:#ff8a7a"' : ''}>${ok}</button></div></div>`);
    body.querySelector('.primary').addEventListener('click', () => { v = true; close(); });
    const close = sheet(title, body, () => resolve(v));
  });
}
