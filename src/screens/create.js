// 選手作成：名前 → ポジション → 見た目 → 能力 → かくにん。画面の上は3Dの選手（タイトルの場面のカメラを寄せる）
import { h, ui, $, toast } from '../ui.js';
import { POSITIONS, makeAttrs, overall, shownAttrs, JA, weightOf } from '../career/attrs.js';
import { ORIGIN, FREE_MAX, BOTH_COST, freePoints, footName } from '../career/career.js';
import { HAIR_STYLES, HAIR_COLORS, FACES, SKINS, RACES, EYE_COLORS } from '../three/looks.js';
import { backFromName, cleanBack } from '../backname.js';
import { backsOn } from '../edit.js';
import './career.css';

const STEPS = ['名前', 'ポジション', '見た目', '能力', 'かくにん'];
const BOOTS = [['#f2f2f2', '白'], ['#111111', '黒'], ['#f5c451', '金'], ['#30d5c8', 'ミント'], ['#ff5a4e', '赤']];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON_BACK = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';

export function showCreate({ scene, onDone, onBack, draft }) {
  const p = draft || { last: '', first: '', back: '', pos: 'OMF', foot: 'R', height: 176, origin: 'hs',
    look: { hairStyle: 'short', hair: HAIR_COLORS[0].hex, faceShape: 'a', race: 'as', skin: SKINS[2].hex, eyeColor: EYE_COLORS[0].hex, boots: BOOTS[0][0] }, bonus: {} };
  let step = 0, faceView = false, feet = false;   // feet：スパイクを選んでいるときは足もとのアップ
  const root = ui(); root.innerHTML = '';
  const el = h(`<section class="mk" aria-label="選手作成">
    <div class="mk-top"><div class="row"><button class="icon-btn" id="back" aria-label="もどる">${ICON_BACK}</button><h2 id="ttl"></h2><button class="btn small" id="cam" style="min-height:40px">顔</button></div><div class="mk-steps" aria-hidden="true"></div></div>
    <div class="mk-panel"><div class="mk-body"></div><div class="mk-foot"></div></div>
  </section>`);
  root.append(el);
  const body = $('.mk-body', el), foot = $('.mk-foot', el);
  const sync3d = () => {
    const top = $('.mk-top', el).getBoundingClientRect(), H = el.getBoundingClientRect().height || innerHeight;
    scene.view(feet ? 'feet' : faceView ? 'face' : 'body', { top: top.top / H, bottom: top.bottom / H });
    scene.setMe({ ...p.look, height: p.height / 100, name: (backsOn() && p.back) || null, num: null });
    $('#cam', el).textContent = faceView && !feet ? '全身' : '顔';
  };
  $('#cam', el).addEventListener('click', () => { faceView = feet ? true : !faceView; feet = false; sync3d(); });
  $('#back', el).addEventListener('click', () => (step ? go(step - 1) : onBack()));

  const chips = (cls, items, cur, pick) => {
    const box = h(`<div class="chips ${cls}"></div>`);
    for (const it of items) {
      const b = h(`<button class="chip-btn" aria-pressed="${it.id === cur}">${it.label}</button>`);
      b.addEventListener('click', () => { box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); pick(it.id); });
      box.append(b);
    }
    return box;
  };
  const swatches = (items, cur, pick, label) => {
    const box = h(`<div class="swatches" role="radiogroup" aria-label="${label}"></div>`);
    for (const [hex, name] of items) {
      const b = h(`<button role="radio" aria-pressed="${hex === cur}" aria-checked="${hex === cur}" aria-label="${name}"><i style="background:${hex}"></i></button>`);
      b.addEventListener('click', () => { box.querySelectorAll('button').forEach((x) => { x.setAttribute('aria-pressed', 'false'); x.setAttribute('aria-checked', 'false'); }); b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-checked', 'true'); pick(hex); });
      box.append(b);
    }
    return box;
  };
  const field = (label, ctl, note) => { const f = h(`<div class="fl"><p class="l">${label}</p></div>`); f.append(ctl); if (note) f.append(h(`<p class="note">${note}</p>`)); return f; };
  const attrsNow = () => { const a = makeAttrs(p.pos, ORIGIN[p.origin].base, p.height); for (const [k, v] of Object.entries(p.bonus)) a[k] += v; return a; };
  const used = () => Object.values(p.bonus).reduce((a, b) => a + b, 0);

  const views = [
    // 1. 名前
    () => {
      const last = h(`<input class="inp" maxlength="6" placeholder="例：山田" autocomplete="off" value="${esc(p.last)}" aria-label="姓">`);
      const first = h(`<input class="inp" maxlength="6" placeholder="例：太郎" autocomplete="off" value="${esc(p.first)}" aria-label="名">`);
      const back = h(`<input class="inp" maxlength="15" placeholder="例：YAMADA" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" lang="en" value="${esc(p.back)}" aria-label="背中の表記">`);
      // 背中の表記は、自分で入れるまでは姓から自動で（カナの姓・よくある名字。読めない漢字は空のまま）
      let typed = !!p.back && p.back !== (backFromName(`${p.last} ${p.first}`)?.back || '');
      const auto = () => { if (typed) return; const v = backFromName(`${p.last} ${p.first}`)?.back || ''; back.value = v; p.back = v; sync3d(); };
      last.addEventListener('input', () => { p.last = last.value.trim(); auto(); });
      first.addEventListener('input', () => { p.first = first.value.trim(); auto(); });
      // 日本語の入力（変換中）に value を書きかえると、iPhone では確定のたびに文字が増える → 変換中はさわらず、確定してから英字だけにする
      const fixBack = () => { const v = cleanBack(back.value); if (v !== back.value) back.value = v; p.back = v.trim(); sync3d(); };
      back.addEventListener('input', (e) => { if (e.isComposing) return; fixBack(); typed = p.back !== ''; });
      back.addEventListener('compositionend', () => setTimeout(fixBack, 0));
      back.addEventListener('blur', fixBack);
      const two = h('<div class="two"></div>'); two.append(field('姓', last), field('名', first));
      body.append(two, field('背中の表記', back, 'ユニフォームの背中に入る名前です。英字で15文字まで。'));
    },
    // 2. ポジション・利き足・身長・出身
    () => {
      body.append(field('ポジション', chips('', POSITIONS.map((x) => ({ id: x.id, label: `${x.id}<small>${x.name}</small>` })), p.pos, (v) => { p.pos = v; p.bonus = {}; })));
      body.append(field('利き足', chips('c3', [{ id: 'R', label: '右足' }, { id: 'L', label: '左足' }, { id: 'B', label: `両足<small>能力 −${BOTH_COST}</small>` }], p.foot, (v) => { p.foot = v; if (used() > freePoints(p.foot)) p.bonus = {}; }),
        `両足は、逆の足で蹴ってもずれが増えません。そのかわり能力に振れるポイントが${BOTH_COST}減ります。`));
      const hl = h(`<p class="l">身長 <b>${p.height}cm</b></p>`), rg = h(`<input type="range" min="165" max="195" step="1" value="${p.height}" aria-label="身長">`);
      rg.addEventListener('input', () => { p.height = +rg.value; $('b', hl).textContent = `${p.height}cm`; p.bonus = {}; sync3d(); });
      const f = h('<div class="fl"></div>'); f.append(hl, rg, h('<p class="note">高いほどヘディングとジャンプに強く、低いほど速く動けます。</p>')); body.append(f);
      body.append(field('出身', chips('', [{ id: 'hs', label: '高卒<small>18歳・総合52前後</small>' }, { id: 'univ', label: '大卒<small>22歳・総合60前後</small>' }], p.origin, (v) => { p.origin = v; p.bonus = {}; }),
        '高卒は伸びしろが大きく、大卒はすぐに出場を狙えます。'));
    },
    // 3. 見た目
    () => {
      faceView = true; sync3d();
      const L = p.look, set = (k) => (v) => { L[k] = v; feet = k === 'boots'; if (!feet) faceView = true; sync3d(); };
      body.append(field('髪型', chips('c3', HAIR_STYLES.map((x) => ({ id: x.id, label: x.name })), L.hairStyle, set('hairStyle'))));
      body.append(field('髪の色', swatches(HAIR_COLORS.map((x) => [x.hex, x.name]), L.hair, set('hair'), '髪の色')));
      body.append(field('顔', chips('c3', FACES.map((x) => ({ id: x.id, label: x.name })), L.faceShape, set('faceShape'))));
      body.append(field('顔立ち', chips('c4', RACES.filter((x) => x.ui !== false).map((x) => ({ id: x.id, label: x.name })), L.race || 'as', set('race'))));
      body.append(field('肌の色', swatches(SKINS.map((x) => [x.hex, x.name]), L.skin, set('skin'), '肌の色')));
      body.append(field('目の色', swatches(EYE_COLORS.map((x) => [x.hex, x.name]), L.eyeColor || EYE_COLORS[0].hex, set('eyeColor'), '目の色')));
      body.append(field('スパイク', swatches(BOOTS, L.boots, set('boots'), 'スパイク')));
    },
    // 4. 能力：ポジションの型に、自由な10ポイントを足す
    () => {
      faceView = false; sync3d();
      const left = h('<div class="pts-left"><p>振れるポイント</p><p><span class="v"></span> <span class="muted">／ 総合 <b class="num" id="ovr"></b></span></p></div>');
      const list = h('<div class="attrs card pad"></div>');
      body.append(h(`<p class="note muted" style="font-size:12px;line-height:1.6">ポジションの型に、好きな能力へ${freePoints(p.foot)}ポイントを足せます（1つの能力に${FREE_MAX}まで${p.foot === 'B' ? `。両足のぶん${BOTH_COST}少ない` : ''}）。</p>`), left, list);
      const draw = () => {
        const a = attrsNow(); $('.v', left).textContent = freePoints(p.foot) - used(); $('#ovr', left).textContent = overall(a, p.pos);
        list.innerHTML = '';
        const top = shownAttrs(p.pos).map((k) => [k, weightOf(k, p.pos)]).sort((x, y) => y[1] - x[1]).slice(0, 5).map((x) => x[0]);
        for (const k of shownAttrs(p.pos)) {
          const bv = p.bonus[k] || 0;
          const row = h(`<div class="attr"><p class="n">${JA[k]}${top.includes(k) ? '<small>総合力によく効く</small>' : ''}</p><p class="v">${a[k]}</p>
            <div class="step"><button aria-label="${JA[k]}を下げる" ${bv ? '' : 'disabled'}>−</button><span>${bv ? '+' + bv : ''}</span><button aria-label="${JA[k]}を上げる" ${bv < FREE_MAX && used() < freePoints(p.foot) ? '' : 'disabled'}>＋</button></div></div>`);
          const [dn, up] = row.querySelectorAll('button');
          dn.addEventListener('click', () => { p.bonus[k] = bv - 1; if (!p.bonus[k]) delete p.bonus[k]; draw(); });
          up.addEventListener('click', () => { p.bonus[k] = bv + 1; draw(); });
          list.append(row);
        }
      };
      draw();
    },
    // 5. かくにん
    () => {
      const a = attrsNow(), pos = POSITIONS.find((x) => x.id === p.pos), o = ORIGIN[p.origin];
      const hs = HAIR_STYLES.find((x) => x.id === p.look.hairStyle)?.name, fc = FACES.find((x) => x.id === p.look.faceShape)?.name, rc = RACES.find((x) => x.id === (p.look.race || 'as'))?.name;
      body.append(h(`<dl class="confirm card pad">
        <dt>名前</dt><dd>${esc(p.last)} ${esc(p.first)}（${esc(p.back)}）</dd>
        <dt>ポジション</dt><dd>${pos.id}・${pos.name}</dd>
        <dt>利き足</dt><dd>${footName(p.foot)}</dd>
        <dt>身長</dt><dd>${p.height}cm</dd>
        <dt>出身</dt><dd>${o.name}・${o.age}歳</dd>
        <dt>見た目</dt><dd>${hs}・${fc}・${rc}</dd>
        <dt>総合力</dt><dd class="num" style="font-size:20px">${overall(a, p.pos)}</dd></dl>`));
      if (used() < freePoints(p.foot)) body.append(h(`<p class="note" style="font-size:12px;color:var(--gold)">能力のポイントが ${freePoints(p.foot) - used()} 残っています。</p>`));
      body.append(h('<p class="note muted" style="font-size:12px;line-height:1.6">このあと、J1の3クラブからオファーが届きます。</p>'));
    },
  ];

  const valid = () => {
    if (step === 0) {
      if (!p.last || !p.first) return '姓と名を入れてください';
      if (!/[A-Z]/.test(p.back)) return '背中の表記を英字で入れてください';
    }
    return null;
  };
  function go(n) {
    step = n; body.innerHTML = ''; foot.innerHTML = ''; body.scrollTop = 0;
    $('#ttl', el).textContent = STEPS[step];
    $('.mk-steps', el).innerHTML = STEPS.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('');
    if (step !== 2) faceView = false;
    feet = false;
    views[step](); sync3d();
    foot.classList.toggle('one', step === 0);
    if (step) { const b = h('<button class="btn">もどる</button>'); b.addEventListener('click', () => go(step - 1)); foot.append(b); }
    const last = step === STEPS.length - 1;
    const nx = h(`<button class="btn primary">${last ? 'この選手で始める' : 'つぎへ'}</button>`);
    nx.addEventListener('click', () => {
      const err = valid(); if (err) { toast(err); return; }
      if (last) onDone(structuredClone(p)); else go(step + 1);
    });
    foot.append(nx);
  }
  go(0);
}
