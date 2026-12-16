// 試合をする（自分の選手を操作する。いまは試作で、タイトルから練習試合として開く）
// 上：スコア・時計・戻る、右：ミニマップ、左下：スティック、右下：自分の名前とスタミナ。なぞる・タップ・弾くは画面のどこでも
import { h, ui, $ } from '../ui.js';
import { audio } from '../audio.js';
import { matchSound } from './msound.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// teams：[{ short, kit, colors }]、me：{ name, num, pos }、name(id)。戻り値：hooks（matchScene へ）と、操作の画面の部品
// ends：試合終了のボタン [{ label, primary, on }]（なければ「タイトルへ」「もう1試合」）。tag：右上の案内の1行目（なければ「試作」）
export function showPlay({ teams, me, name, onBack, onAgain, ends, tag }) {
  const root = ui(); root.innerHTML = '';
  const [A, B] = teams, c0 = A.kit?.field.shirt ?? A.colors[0], c1 = B.kit?.field.shirt ?? B.colors[0];
  const el = h(`<section class="screen camtest watch play" aria-label="試合をする（試作）">
    <div class="pad" aria-label="操作する場所"></div>
    <div class="score"><span class="bar" style="background:${c0}"></span><span class="nm">${esc(A.short)}</span><span class="sc">0 - 0</span><span class="nm">${esc(B.short)}</span><span class="bar" style="background:${c1}"></span><span class="clock">0'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="banner" role="status" aria-live="polite"></p>
    <p class="pill" aria-live="polite"></p>
    <div class="stick" aria-hidden="true"><i></i></div>
    <div class="ballmark" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 3 L17 10 L4 17 Z" fill="#fff" stroke="rgba(0,0,0,0.55)" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
    <div class="nameplate"><p><b>${esc(me.num)}</b> ${esc(me.name)} <span>${esc(me.pos)}</span></p><div class="stam"><i></i></div></div>
    <button class="btn small ff" hidden>早送り</button>
    <div class="howto"><p class="tg">${tag ?? '<span class="tag">試作</span>自分の選手を操作する練習試合'}</p><p><b>左下</b>でスティック（移動）</p><p><b>なぞる</b>とパス・シュート</p><p><b>味方をタップ</b>ですぐパス</p></div>
    <div class="end" hidden><p class="t">試合終了</p><p class="fs"></p><p class="st"></p><div class="row"></div></div>
  </section>`);
  root.append(el);
  audio.crowdBed(0.6);   // 本物の録音のざわめきは −26 LUFS（前の合成より小さめ）
  $('.back', el).addEventListener('click', onBack);
  for (const b of ends || [{ label: 'タイトルへ', on: onBack }, { label: 'もう1試合', primary: true, on: onAgain }]) {
    const x = h(`<button class="btn${b.primary ? ' primary' : ''}">${b.label}</button>`); x.addEventListener('click', b.on); $('.end .row', el).append(x);
  }
  // 自分がピッチにいないとき（交代・退場・出番の前）：早送り
  const ff = $('.ff', el); let ffOn = false, onFF = null;
  ff.addEventListener('click', () => { ffOn = !ffOn; ff.textContent = ffOn ? 'ふつうの速さ' : '早送り'; ff.classList.toggle('primary', ffOn); onFF?.(ffOn ? 4 : 1); });

  const mm = $('.minimap', el), g = mm.getContext('2d'), W = mm.width, H = mm.height;
  const toMap = ([x, z]) => [W / 2 + (x / 68) * (W - 8), H / 2 + (z / 105) * (H - 8)];
  const dot = (p, c, r) => { const [x, y] = toMap(p); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const sc = $('.sc', el), clock = $('.clock', el), banner = $('.banner', el), pill = $('.pill', el), stk = $('.stick', el), knob = $('.stick i', el), howto = $('.howto', el), stam = $('.stam i', el), ballmark = $('.ballmark', el);
  let bannerT = null, pillT = null, used = 0;
  const say = (text, gold) => { banner.innerHTML = text; banner.classList.toggle('gold', !!gold); banner.classList.add('on'); clearTimeout(bannerT); bannerT = setTimeout(() => banner.classList.remove('on'), 2600); };
  const teamName = (i) => esc(teams[i].short);
  const minute = (M) => { const base = M.half === 1 ? 45 : 90, m = Math.floor(M.clock); return m >= base ? `${base}+${Math.min(m - base + 1, M.at[M.half - 1] || 1)}` : `${m + 1}`; };
  const PILL = { call: 'パスを呼んだ', press: '寄せる', slide: 'スライディング', cut: '切り返し', stepover: 'またぎ', burst: '持ち出し' };
  const learned = () => { if (++used >= 3) howto.classList.add('off'); };

  return {
    el, pad: $('.pad', el), set onFF(f) { onFF = f; },
    hooks: {
      hud(M) {
        sc.textContent = `${M.teams[0].score} - ${M.teams[1].score}`;
        clock.textContent = M.phase === 'half' ? 'HT' : M.phase === 'end' ? 'FT' : `${minute(M)}'`;
        if (M.me) stam.style.width = `${Math.round(100 * Math.max(0, Math.min(1, M.me.sta)))}%`;
        const off = M.me && !M.me.on && M.phase !== 'end'; ff.hidden = !off; if (!off && ffOn) { ffOn = false; ff.textContent = '早送り'; ff.classList.remove('primary'); onFF?.(1); }
      },
      minimap(s) {
        g.clearRect(0, 0, W, H);
        g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.5;
        g.strokeRect(4, 4, W - 8, H - 8); g.beginPath(); g.moveTo(4, H / 2); g.lineTo(W - 4, H / 2); g.stroke();
        g.strokeRect(W / 2 - 24, 4, 48, 26); g.strokeRect(W / 2 - 24, H - 30, 48, 26);
        s.teams[0].forEach((p) => dot(p, c0, 3.4)); s.teams[1].forEach((p) => dot(p, c1, 3.4));
        if (s.me) { const [x, y] = toMap(s.me); g.strokeStyle = '#C8FF2E'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 6, 0, 7); g.stroke(); }
        dot(s.ball, '#FFFFFF', 2.4);
      },
      event(type, e, M) {
        const mine = M.me && e.id === M.me.id;
        matchSound(type, e, M, M.me?.on ? M.me : null);
        if (type === 'shot') audio.play('swell', mine ? 0.6 : 0.45);
        if (type === 'save') audio.play('ooh', 0.5);
        if (type === 'post') { audio.play('ooh', 0.6); say('ポスト！'); }
        if (type === 'goal') { audio.play('roar', 0.95); say(`ゴール！<wbr> <b>${e.min + 1}'</b> <span class="nb">${esc(e.og ? 'オウンゴール' : name(e.id))}</span>（${teamName(e.team)}）`, true); }
        if (type === 'tackle' && mine) audio.play('swell', 0.35);
        if (type === 'yellow') say(`警告 <span class="nb">${esc(name(e.id))}</span>`);
        if (type === 'red') say(`退場 <span class="nb">${esc(name(e.id))}</span>`);
        if (type === 'offside') say('オフサイド');
        if (type === 'restart' && e.kind === 'penalty') say('PK', true);
        if (type === 'sub' && e.me) { say('ピッチへ！ 出番です', true); return; }
        if (type === 'sub' && e.out === M.me?.id) { say('交代でベンチへ'); return; }
        if (type === 'sub') say(`交代（${teamName(e.team)}）<wbr><span class="nb">${esc(name(e.in))}</span> ⇄ <span class="nb">${esc(name(e.out))}</span>`);
        if (type === 'halftime') say('ハーフタイム');
        if (type === 'fulltime') {
          audio.play('cheer', 0.6);
          clearTimeout(bannerT); banner.classList.remove('on'); clock.textContent = 'FT'; sc.textContent = `${M.teams[0].score} - ${M.teams[1].score}`;
          const end = $('.end', el), [a, b] = M.teams;
          $('.fs', end).innerHTML = `${teamName(0)} <b>${a.score} - ${b.score}</b> ${teamName(1)}`;
          end.hidden = false;
        }
      },
    },
    // 試合の終わりの自分の記録
    result(S, me) {
      const p = S.players.find((x) => x.id === me.id); if (!p) return;
      const s = p.stats, goals = S.goals.filter((g2) => g2.by === me.id).length, ast = S.goals.filter((g2) => g2.assist === me.id).length;
      $('.end .st', el).innerHTML = `評価点 <b class="num">${p.rating.toFixed(1)}</b><br>ゴール ${goals}・アシスト ${ast}・シュート ${s.shots}<br>パス ${s.passOk}/${s.passes}・タックル ${s.tkl}`;
    },
    // 指の操作の見た目
    stick(s) {
      if (!s) { stk.classList.remove('on'); return; }
      learned();
      stk.classList.add('on'); stk.style.left = `${s.cx}px`; stk.style.top = `${s.cy}px`;
      knob.style.transform = `translate(${s.px - s.cx}px, ${s.py - s.cy}px)`;
      stk.classList.toggle('dash', s.dash);
    },
    act(type, r) {
      learned();
      const t = r === 'queued' ? 'ダイレクトで蹴る' : r === 'ok' ? PILL[type] : null;
      if (!t) return;
      pill.textContent = t; pill.classList.add('on'); clearTimeout(pillT); pillT = setTimeout(() => pill.classList.remove('on'), 900);
    },
    slow(on) { el.classList.toggle('slow', on); audio.muffle(on); audio.crowdBed(on ? 0.3 : 0.6); },   // 入る瞬間に低い「ドゥン」、観客の声はこもって小さく
    // ボールが画面の外：画面のふちに向きの印
    ball(s) {
      if (!s || s.inView) { ballmark.classList.remove('on'); return; }
      const r = el.getBoundingClientRect(), cx = r.width / 2, cy = r.height / 2;
      let dx = s.x - cx, dy = s.y - cy; if (s.behind) { dx = -dx; dy = Math.abs(dy) + r.height; }
      const k = Math.min((cx - 22) / Math.max(1, Math.abs(dx)), (cy - 70) / Math.max(1, Math.abs(dy)));
      ballmark.style.transform = `translate3d(${(cx + dx * k).toFixed(1)}px, ${(cy + dy * k).toFixed(1)}px, 0) rotate(${Math.atan2(dy, dx).toFixed(3)}rad)`;
      ballmark.classList.add('on');
    },
  };
}
