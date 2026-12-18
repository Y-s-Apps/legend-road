// 練習ミニゲーム共通の画面枠（説明 → 3・2・1 → プレー → 結果）＋ジェスチャー・スロー管理
import '../practice.css';
import { createGestures } from '../../play/gesture.js';
import { gradeOf } from './rng.js';
import { ask } from '../../ui.js';

const BACK_SVG = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>';

function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

// 指の動きの絵（動く SVG）。説明のカードとプレー中の案内で使う。kind：tap・double・swipe・curve・fast・flick・stick
const FINGER = '<circle r="5" fill="#c8ff2e" stroke="#0e1524" stroke-width="1.5"/>';
const PATHS = {
  swipe: ['M10 38 Q22 30 38 10', 1.4], curve: ['M12 40 C2 20 28 12 38 8', 1.5], fast: ['M10 38 Q22 30 38 10', 0.45], flick: ['M18 32 L32 18', 0.32],
};
export function gestureIcon(kind) {
  const svg = (inner) => `<svg class="pr-gi" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
  if (kind === 'tap' || kind === 'double') {
    const ring = (b) => `<circle cx="24" cy="24" r="6" fill="none" stroke="#c8ff2e" stroke-width="2"><animate attributeName="r" values="6;18" dur="1.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" begin="${b}s" repeatCount="indefinite"/></circle>`;
    return svg(`${ring(0)}${kind === 'double' ? ring(0.22) : ''}<g transform="translate(24 24)">${FINGER}</g>`);
  }
  if (kind === 'stick') {
    return svg(`<circle cx="24" cy="24" r="16" fill="rgba(7,11,20,0.4)" stroke="rgba(242,245,250,0.5)" stroke-width="2"/><g>${FINGER.replace('r="5"', 'r="7"')}<animateMotion dur="2.4s" repeatCount="indefinite" path="M24 24 L24 13 L35 24 L24 35 L13 24 L24 24"/></g>`);
  }
  const [d, dur] = PATHS[kind] || PATHS.swipe, hold = kind === 'flick' ? 1.1 : kind === 'fast' ? 0.9 : 0.5, tot = dur + hold;
  const kt = `0;${(dur / tot).toFixed(3)};1`;
  return svg(`<path d="${d}" fill="none" stroke="rgba(200,255,46,0.45)" stroke-width="3" stroke-linecap="round"${kind === 'fast' ? ' stroke-dasharray="3 4"' : ''}/>
    <g>${FINGER}<animateMotion dur="${tot.toFixed(2)}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="${kt}" calcMode="linear"/><animate attributeName="opacity" values="1;1;0" keyTimes="${kt}" dur="${tot.toFixed(2)}s" repeatCount="indefinite"/></g>`);
}

export function playAudio(audio, name, vol = 0.75) {
  try { const r = audio?.play?.(name, vol); if (r?.catch) r.catch(() => {}); } catch (e) { /* 無音環境 */ }
}

export function setCrowd(audio, vol) {
  try { const r = audio?.crowdBed?.(vol); if (r?.catch) r.catch(() => {}); } catch (e) { /* 無音環境 */ }
}

// 共通ランナー：
//   opts = { id, title, descHtml, hintHtml, stick, ctx, onStart, onGesture, onUpdate, onFinish, onDispose }
//   戻り値：Promise<{ score, stats, summary } | null>
export function runPracticeShell(opts) {
  const { id, title, descHtml, hintHtml, stick = false, swipeSlow = true, ctx, howto = [] } = opts;
  // 説明のカード：1行のめあて＋指の動きの絵つきの操作（ゆうてぃー「説明カードがよくわからない」）
  const rows = howto.map(([k, t]) => `<li>${gestureIcon(k)}<p>${t}</p></li>`).join('');
  const { root, stage, audio } = ctx;
  root.innerHTML = '';

  const wrap = h(`<div class="pr-screen pr-${id}${stick ? ' has-stick' : ''}" role="application" aria-label="${title}">
    <div class="pr-touch" aria-hidden="true"></div>
    ${stick ? '<div class="pr-stick" aria-hidden="true"><i></i></div>' : ''}
    <div class="pr-slow-edge" hidden></div>
    <div class="pr-slow-vignette" hidden></div>
    <header class="pr-top">
      <div class="pr-pill" aria-live="off">
        <span class="pr-tag">${title}</span>
        <span class="pr-stat" data-stat></span>
        <span class="pr-clock" data-clock>0:30</span>
      </div>
      <button class="pr-back" type="button" aria-label="やめる">${BACK_SVG}</button>
    </header>
    <p class="pr-banner" data-banner role="status" aria-live="polite"></p>
    <div class="pr-count" data-count hidden><span>3</span></div>
    <div class="pr-coach" data-coach aria-live="polite"></div>
    <div class="pr-foot" data-foot hidden><p class="pr-hint"><span>${hintHtml}</span></p></div>
    <div class="pr-modal" data-intro>
      <div class="pr-card">
        <p class="pr-kicker">練習メニュー</p>
        <h2 class="pr-title">${title}</h2>
        <p class="pr-desc">${descHtml}</p>
        ${rows ? `<ul class="pr-howto">${rows}</ul>` : ''}
        <button class="pr-btn primary" type="button" data-go>はじめる</button>
      </div>
    </div>
    <div class="pr-modal" data-result hidden></div>
  </div>`);
  root.append(wrap);

  const touchEl = wrap.querySelector('.pr-touch');
  const stickEl = wrap.querySelector('.pr-stick'), knob = stickEl?.querySelector('i');
  const slowEdge = wrap.querySelector('.pr-slow-edge');
  const slowVig = wrap.querySelector('.pr-slow-vignette');
  const statEl = wrap.querySelector('[data-stat]');
  const clockEl = wrap.querySelector('[data-clock]');
  const bannerEl = wrap.querySelector('[data-banner]');
  const countEl = wrap.querySelector('[data-count]');
  const countSpan = countEl.querySelector('span');
  const footEl = wrap.querySelector('[data-foot]');
  const coachEl = wrap.querySelector('[data-coach]');
  let coachKey = '';
  const introEl = wrap.querySelector('[data-intro]');
  const resultEl = wrap.querySelector('[data-result]');
  const backBtn = wrap.querySelector('.pr-back');

  let phase = 'intro'; // 'intro' | 'count' | 'play' | 'result' | 'done'
  let countT = 0;
  let lastCountTxt = '';
  let bannerTimer = 0;
  let slowActive = false;
  let slowElapsed = 0;
  let resolved = false;
  let resolvePromise = null;
  let resultData = null;
  let held = false;   // やめるかを聞いている間は止める

  // スティック：試合と同じ左下の決まった場所（2026-12-17、ゆうてぃー「固定の方が良かった」。style.css の .play .stick と同じ位置・見た目）。つまみだけ動かす（半径 56px まで）
  function drawStick(s) {
    if (!stickEl) return;
    if (!s?.active) { stickEl.classList.remove('on', 'dash'); knob.style.transform = ''; return; }
    stickEl.classList.add('on'); stickEl.classList.toggle('dash', !!s.dash);
    knob.style.transform = `translate(${(s.x * 56).toFixed(1)}px, ${(-s.y * 56).toFixed(1)}px)`;
  }
  // スティックの中心は画面の部品の位置（さわって動く場所と見た目をぴったり合わせる）
  const stickCenter = () => { const r = stickEl?.getBoundingClientRect(); return r?.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };

  const gestures = createGestures(touchEl, { stick, fixed: true, center: stickCenter });

  const setSlow = (on) => {
    if (on) {
      if (!slowActive) { slowActive = true; slowElapsed = 0; }
    } else {
      slowActive = false; slowElapsed = 0; slowEdge.hidden = true;
    }
  };

  const api = {
    touchEl,
    gestures,
    get phase() { return phase; },
    setStat(txt) { statEl.textContent = txt; },
    setClock(sec) {
      const s = Math.max(0, Math.ceil(sec));
      clockEl.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    },
    setHint(html) { footEl.querySelector('.pr-hint span').innerHTML = html; },
    // プレー中の案内：いまするとよい指の動きを、絵つきで画面の下に（null で消す）
    coach(kind, html) {
      const key = kind ? `${kind}|${html}` : '';
      if (key === coachKey) return;
      coachKey = key;
      if (!kind) { coachEl.classList.remove('on'); return; }
      coachEl.innerHTML = `${gestureIcon(kind)}<p>${html}</p>`;
      coachEl.classList.add('on');
    },
    banner(text, tone = '', dur = 1.4) {
      bannerEl.textContent = text;
      bannerEl.className = `pr-banner on${tone ? ' ' + tone : ''}`;
      bannerTimer = dur;
    },
    setSlow,
    setVignette(on) { slowVig.hidden = !on; },
    setStick(v) { gestures.setStick(v); if (!v) drawStick(null); if (stickEl) stickEl.hidden = !v; },
    finish(res) {
      if (phase === 'result' || phase === 'done') return;
      phase = 'result';
      setSlow(false);
      slowVig.hidden = true;
      try { audio?.muffle?.(false); } catch (e) { /* 無音環境 */ }
      drawStick(null);
      footEl.hidden = true;
      api.coach(null);
      bannerEl.className = 'pr-banner';
      const score = Math.round(Math.min(100, Math.max(0, res.score)));
      resultData = { score, stats: res.stats || {}, summary: res.summary || '' };
      const gr = gradeOf(score);
      const rows = (res.displayStats || []).map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
      resultEl.innerHTML = `<div class="pr-card pr-res-card">
        <p class="pr-kicker">${title}・結果</p>
        <div class="pr-score-row">
          <span class="pr-grade ${gr.cls}">${gr.g}</span>
          <div class="pr-pts"><b class="gold">${score}</b><span>/ 100点</span></div>
        </div>
        ${rows ? `<div class="pr-kv">${rows}</div>` : ''}
        <p class="pr-summary">${resultData.summary}</p>
        <button class="pr-btn primary" type="button" data-done>おわる</button>
      </div>`;
      resultEl.hidden = false;
      resultEl.querySelector('[data-done]').addEventListener('click', () => close(resultData));
      playAudio(audio, score >= 70 ? 'cheer' : score >= 45 ? 'ooh' : 'groan', 0.65);
    },
  };

  for (const ev of ['tap', 'doubletap', 'flick', 'swipeStart', 'swipeMove', 'swipe', 'swipeCancel', 'stick', 'stickEnd']) {
    gestures.on(ev, (e) => {
      if (ev === 'stick') drawStick(e);
      if (ev === 'stickEnd') drawStick(null);
      if (phase !== 'play' || held) return;
      if (swipeSlow && ev === 'swipeStart') setSlow(true);
      if (swipeSlow && (ev === 'swipe' || ev === 'swipeCancel')) setSlow(false);
      opts.onGesture?.(ev, e, api);
    });
  }

  function startCountdown() {
    if (phase !== 'intro') return;
    introEl.hidden = true;
    countEl.hidden = false;
    footEl.hidden = false;
    phase = 'count';
    countT = 0;
    lastCountTxt = '';
    setCrowd(audio, 0.22);
    opts.onCountStart?.(api);
  }

  introEl.querySelector('[data-go]').addEventListener('click', startCountdown);
  // 戻る：説明のときはすぐ戻る。3・2・1 とプレー中は、止めてから聞く（ゆうてぃー「確認を挟むようにしよう」）。結果が出たあとは「おわる」と同じ（点数を捨てない）
  backBtn.addEventListener('click', async () => {
    if (phase === 'result') { close(resultData); return; }
    if (phase !== 'count' && phase !== 'play') { close(null); return; }
    if (held) return;
    held = true; setSlow(false);
    const quit = await ask('練習をやめますか？', 'メニューを選ぶ画面に戻ります。<wbr>この練習の点数はつきません。', '練習をやめる', false, '続ける');
    held = false;
    if (quit) close(null);
  });

  function close(val) {
    if (resolved) return;
    resolved = true;
    phase = 'done';
    setSlow(false);
    slowVig.hidden = true;
    try { audio?.muffle?.(false); } catch (e) { /* 無音環境 */ }
    setCrowd(audio, 0);
    gestures.destroy();
    opts.onDispose?.();
    root.innerHTML = '';
    if (window.__practice?.id === id) window.__practice = null;
    resolvePromise(val);
  }

  // 毎フレーム更新
  const update = (dt, t) => {
    if (resolved || held) return;
    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0) bannerEl.className = 'pr-banner';
    }
    if (phase === 'count') {
      countT += dt;
      const txt = countT < 0.65 ? '3' : countT < 1.3 ? '2' : countT < 1.95 ? '1' : 'スタート！';
      if (txt !== lastCountTxt) {
        lastCountTxt = txt;
        countSpan.textContent = txt;
        countSpan.className = txt === 'スタート！' ? 'go' : '';
      }
      if (countT >= 2.35) {
        countEl.hidden = true;
        phase = 'play';
        opts.onStart?.(api);
      }
      opts.onUpdate?.(dt, dt, t, phase, api);
      return;
    }
    let simDt = dt;
    if (phase === 'play' && slowActive) {
      slowElapsed += dt;
      if (slowElapsed <= 1.5) {
        simDt = dt * 0.5;
        slowEdge.hidden = false;
      } else {
        slowEdge.hidden = true;
      }
    }
    opts.onUpdate?.(simDt, dt, t, phase, api);
  };

  stage.show(opts.scene, opts.camera, update);

  // テスト用フック（tests/practice_ui.py が進行状態を確認できる）
  window.__practice = {
    id,
    get phase() { return phase; },
    get result() { return resultData; },
    start: startCountdown,
    finishNow: (res) => api.finish(res),
    get state() { return opts.getState?.(); },
  };

  return new Promise((resolve) => { resolvePromise = resolve; });
}
