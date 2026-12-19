// 試合をする（自分の選手を操作する。いまは試作で、タイトルから練習試合として開く）
// 上：スコア・時計・戻る、右：ミニマップ、左下：スティック（かんたん操作ではなし）、右下：自分の名前とスタミナ。なぞる・タップ・弾くは画面のどこでも
import { h, ui, $ } from '../ui.js';
import { audio } from '../audio.js';
import { matchSound, createCrowd } from './msound.js';
import { skillOf } from '../career/skills.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// teams：[{ short, kit, colors }]、me：{ name, num, pos }、name(id)。戻り値：hooks（matchScene へ）と、操作の画面の部品
// ends：試合終了のボタン [{ label, primary, on }]（なければ「タイトルへ」「もう1試合」）。tag：上の案内の1行（なければ「試作」）。easy：かんたん操作（スティックなし）
// wx：天気とナイター（「雨・ナイター」。案内の1行のあと）。gk：自分が GK（知らせ・記録を GK 用に。操作はスタンダードと同じ）
// onMenu：右上のメニューのボタン（なければ onBack）。tut：チュートリアル（スコア・時計・ミニマップ・案内を出さない。src/screens/tutorial.js）
// 操作の説明は、キックオフのたびには出さない（ゆうてぃー「試合開始時に毎度操作方法を出すのは微妙」2026-12-19）。はじめての試合の前にチュートリアル、あとは操作方法のページ（manual.js）
export function showPlay({ teams, me, name, onBack, onMenu, onAgain, ends, tag, easy = false, wx = '', gk = false, tut = false }) {
  const root = ui(); root.innerHTML = '';
  const [A, B] = teams, c0 = A.kit?.field.shirt ?? A.colors[0], c1 = B.kit?.field.shirt ?? B.colors[0];
  const el = h(`<section class="screen camtest watch play${easy ? ' easy' : ''}${tut ? ' tut' : ''}" aria-label="${tut ? 'チュートリアル' : '試合をする'}">
    <div class="cutfade" aria-hidden="true"></div>
    <div class="pad" aria-label="操作する場所"></div>
    <div class="score"><span class="bar" style="background:${c0}"></span><span class="nm">${esc(A.short)}</span><span class="sc">0 - 0</span><span class="nm">${esc(B.short)}</span><span class="bar" style="background:${c1}"></span><span class="clock">0'</span></div>
    <button class="icon-btn back menu" aria-label="メニュー（操作方法・やめる）"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="banner" role="status" aria-live="polite"></p>
    <p class="pill" aria-live="polite"></p>
    <div class="stick" aria-hidden="true"><i></i></div>
    <div class="ballmark" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 3 L17 10 L4 17 Z" fill="#fff" stroke="rgba(0,0,0,0.55)" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
    <div class="nameplate"><p><b>${esc(me.num)}</b> ${esc(me.name)} <span>${esc(me.pos)}</span></p><div class="stam"><i></i></div></div>
    <button class="btn small ff" hidden>早送り</button>
    <div class="duel" aria-live="polite"><p class="dz"><span>× 0.25</span><i></i></p><p class="dl line"><b>縦へ突破</b><span>抜いてクロス</span></p><p class="dl in"><b>中へカットイン</b><span>切り込んでシュート</span></p><p class="dq"><b>どっちで勝負する？</b><span>行きたい方をタップか弾く。<wbr>なぞればパス・シュート</span></p></div>
    <div class="dnext" aria-live="polite"><b></b><span></span></div>
    <div class="setp" aria-live="polite"><p class="dq"><b></b><span></span></p></div>
    <div class="howto"><p class="tg">${tag ?? '<span class="tag">試作</span>自分の選手を操作する練習試合'}${wx ? `<span class="nb">・${esc(wx)}</span>` : ''}</p></div>
    <div class="end" hidden><p class="t">試合終了</p><p class="fs"></p><p class="st"></p><div class="row"></div></div>
  </section>`);
  root.append(el);
  let crowd = null;   // 観客の声（最初の hud で試合の M をもらって作る）
  $('.back', el).addEventListener('click', () => (onMenu || onBack)());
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
  let bannerT = null, pillT = null, used = 0, howT0 = null;
  const duelEl = $('.duel', el), dz = $('.dz span', duelEl), dzBar = $('.dz i', duelEl), dLine = $('.dl.line', duelEl), dIn = $('.dl.in', duelEl);
  const dqEl = $('.dq', duelEl), dnext = $('.dnext', el), dnB = $('b', dnext), dnS = $('span', dnext); let dnT = 0;
  // 決断スローで選んだあと：勝負（自動で仕掛ける）→ 抜いたら、なにをするか（シュート・クロス）
  const NEXT = {
    go: { shot: ['勝負！', '自動で仕掛ける<br><small>抜けたら なぞってシュート</small>'], cross: ['勝負！', '自動で仕掛ける<br><small>抜けたら なぞってクロス</small>'] },
    beat: { shot: ['抜けた！', 'なぞってシュート<br><small>弾けば 持ち出す</small>'], cross: ['抜けた！', 'ゴール前へ なぞってクロス<br><small>弾けば 持ち出す</small>'] },
    follow: { shot: ['いまだ！', 'なぞってシュート<br><small>弾けば 持ち出す</small>'], cross: ['いまだ！', 'ゴール前へ なぞってクロス<br><small>弾けば 持ち出す</small>'] },
  };
  // スロー：なぞる（draw）・決断（decide）・決断の後の一手（follow）。暗がりと色落ち、観客の声のこもり（決断と、なぞる。一手のあいだは歓声を消さない）
  const slows = new Set();
  const applySlow = () => {
    const d = slows.has('decide') || slows.has('pk') || slows.has('gk'), f = slows.has('follow');   // PK・GK へのシュートは決断スローと同じ見せ方（暗く・色を落とす・観客の声はこもる）
    el.classList.toggle('slow', slows.size > 0); el.classList.toggle('slow-decide', d); el.classList.toggle('slow-follow', f && !d);
    document.body.classList.toggle('slowfx', d || f); document.body.classList.toggle('slowfx-soft', f && !d);
    const m = d || (slows.has('draw') && !f);
    if (m !== audio.muffled) audio.muffle(m);
  };
  const say = (text, gold) => { banner.innerHTML = text; banner.classList.toggle('gold', !!gold); banner.classList.add('on'); clearTimeout(bannerT); bannerT = setTimeout(() => banner.classList.remove('on'), 2600); };
  const cornerWhy = (e) => { const n = e.by ? `<span class="nb">${esc(name(e.by))}</span>` : ''; return !n ? 'CK' : e.how === 'gk' ? `CK（${n}がはじいた）` : e.how === 'clear' ? `CK（${n}のクリア）` : e.how === 'kick' ? 'CK' : `CK（${n}に当たった）`; };
  const teamName = (i) => esc(teams[i].short);
  const minute = (M) => { const base = M.half === 1 ? 45 : 90, m = Math.floor(M.clock); return m >= base ? `${base}+${Math.min(m - base + 1, M.at[M.half - 1] || 1)}` : `${m + 1}`; };
  const PILL = { call: 'パスを呼んだ', press: '寄せる', slide: 'スライディング', cut: '切り返し', stepover: 'またぎ', burst: '持ち出し', stop: '止まる', dash: 'ダッシュ' };
  const learned = () => { if (++used >= 1) howto.classList.add('off'); };   // 案内（天気・出場の1行）は、さわったら消す。さわらなくても 6 秒で（hud）
  // 自分のセットプレーの案内（下の真ん中）。文字は短く、文節で改行
  const setpEl = $('.setp', el), setpT = $('.setp b', el), setpS = $('.setp span', el);
  const SETP = {
    corner: ['CK', 'なぞってクロス。<wbr>速くなぞると低く速い。<wbr>ふくらみでカーブ'],
    fkDirect: ['FK', 'ゴールへなぞって<wbr>壁の上を越える。<wbr>速くなぞると強い'],
    fkCross: ['FK', 'なぞってクロス。<wbr>ゴールへなぞればシュート'],
    fk: ['FK', 'なぞってパス。<wbr>味方をタップでもよい'],
    penalty: ['PK', 'ゴールへなぞって<wbr>コースを決める。<wbr>速くなぞると強い'],
    throw: ['スローイン', '味方をタップか、<wbr>なぞって投げる'],
    goalkick: ['ゴールキック', '味方をタップか、<wbr>なぞって蹴る。<wbr>遠くへは浮き球'],
  };
  // GK の案内（gk の hook）
  const GKH = {
    shot: ['跳べ！', '跳ぶ方へ弾く。<wbr>上へ弾くほど高く'],
    pk: ['PK', '跳ぶ方へ弾く。<wbr>蹴る前に弾くと山をはる'],
    hold: ['キャッチ', '味方へなぞって投げる。<wbr>速くなぞると遠くへキック'],
  };
  let gkKey = null;

  return {
    el, pad: $('.pad', el), set onFF(f) { onFF = f; },
    hooks: {
      // カメラの切り替え（セットプレーに入る・出る）：一瞬暗くして、0.25 秒で戻す
      fade(v) { const f = $('.cutfade', el), t = v > 0.004 ? v.toFixed(3) : '0'; if (f.style.opacity !== t) f.style.opacity = t; },   // matchview が毎コマ（0.85 → 0 を 0.25 秒で）
      hud(M) {
        (crowd ??= createCrowd(M)).tick();
        sc.textContent = `${M.teams[0].score} - ${M.teams[1].score}`;
        clock.textContent = M.phase === 'half' ? 'HT' : M.phase === 'end' ? 'FT' : `${minute(M)}'`;
        if (M.me) stam.style.width = `${Math.round(100 * Math.max(0, Math.min(1, M.me.sta)))}%`;
        howT0 ??= M.t; if (M.t - howT0 > 6 && !howto.classList.contains('off')) howto.classList.add('off');   // ベンチから入ったときも、入ってから 6 秒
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
        (crowd ??= createCrowd(M)).event(type, e);
        if (type === 'post') say('ポスト！');
        if (type === 'skill' && mine) { const s = skillOf(e.skill); if (s) { pill.textContent = `★ ${s.name}`; pill.classList.add('gold', 'on'); clearTimeout(pillT); pillT = setTimeout(() => pill.classList.remove('on'), 1600); } }   // スキルが効いた
        if (type === 'goal') { say(`ゴール！<wbr> <b>${e.min + 1}'</b> <span class="nb">${esc(e.og ? 'オウンゴール' : name(e.id))}</span>（${teamName(e.team)}）`, true); }
        if (type === 'tackle' && mine) audio.react('cheer', 0.45);   // 自分が奪った：拍手
        if (type === 'yellow') say(`警告 <span class="nb">${esc(name(e.id))}</span>`);
        if (type === 'red') say(`退場 <span class="nb">${esc(name(e.id))}</span>`);
        if (type === 'offside') say('オフサイド');
        if (type === 'out' && e.kind === 'corner') say(cornerWhy(e));   // ゴールラインを割る前に守る側が触った（ゆうてぃー「ゴールキックかと思ったら触ってたらしくコーナー」）
        if (type === 'restart' && e.kind === 'penalty') say('PK', true);
        if (type === 'sub' && e.me) { say('ピッチへ！ 出番です', true); return; }
        if (type === 'sub' && e.out === M.me?.id) { say('交代でベンチへ'); return; }
        if (type === 'sub') say(`交代（${teamName(e.team)}）<wbr><span class="nb">${esc(name(e.in))}</span> ⇄ <span class="nb">${esc(name(e.out))}</span>`);
        if (type === 'halftime') say('ハーフタイム');
        if (type === 'fulltime') {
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
      if (p.pos === 'GK' || gk) { const s = p.stats; $('.end .st', el).innerHTML = `評価点 <b class="num">${p.rating.toFixed(1)}</b><br>セーブ ${s.save}・失点 ${s.conceded}<br>パス ${s.passOk}/${s.passes}`; return; }
      const s = p.stats, goals = S.goals.filter((g2) => g2.by === me.id).length, ast = S.goals.filter((g2) => g2.assist === me.id).length;
      $('.end .st', el).innerHTML = `評価点 <b class="num">${p.rating.toFixed(1)}</b><br>ゴール ${goals}・アシスト ${ast}・シュート ${s.shots}<br>パス ${s.passOk}/${s.passes}・タックル ${s.tkl}`;
    },
    // 指の操作の見た目
    // スティックは左下の決まった場所（style.css の .play .stick）。つまみだけ動かす（半径 56px まで）
    stick(s) {
      if (!s) { stk.classList.remove('on', 'dash'); knob.style.transform = ''; return; }
      learned();
      stk.classList.add('on');
      knob.style.transform = `translate(${(s.x * 56).toFixed(1)}px, ${(-s.y * 56).toFixed(1)}px)`;
      stk.classList.toggle('dash', s.dash);
    },
    // スティックの中心（gesture.js に渡す。画面の部品と、さわって動く場所をぴったり合わせる）
    stickCenter() { const r = stk.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; },
    act(type, r, c) {
      learned();
      const t = r === 'queued' ? 'ダイレクトで蹴る' : r === 'ok' ? PILL[type === 'move' && c?.dash ? 'dash' : type] : null;   // かんたんの移動は、ダッシュのときだけ
      if (!t) return;
      pill.textContent = t; pill.classList.remove('gold'); pill.classList.add('on'); clearTimeout(pillT); pillT = setTimeout(() => pill.classList.remove('on'), 900);
    },
    // 入る瞬間に低い「ドゥン」、観客の声はこもって小さく（audio.muffle）
    slow(on, kind = 'draw') {
      if (on) slows.add(kind); else slows.delete(kind);
      if (kind === 'decide' && on) howto.classList.add('off');
      applySlow();
    },
    // GK の案内（下の真ん中。変わったときだけ）：枠へのシュート・相手の PK・ボールを持った
    gk(info) {
      const key = info?.pk ? 'pk' : info?.shot ? 'shot' : info?.hold ? 'hold' : null;
      if (key === gkKey || el.classList.contains('setp-on') && !gkKey) return;
      gkKey = key; setpEl.classList.toggle('on', !!key); setpEl.classList.toggle('gk', !!key);
      if (!key) return;
      const [t, d] = GKH[key]; setpT.textContent = t; setpS.innerHTML = d;
      if (key !== 'hold') howto.classList.add('off');
    },
    // 自分のセットプレー：ボールのところに着いたら案内を出す（なぞる・タップで消える）
    setpiece(info) {
      setpEl.classList.toggle('on', !!info); el.classList.toggle('setp-on', !!info);
      if (!info) return;
      const key = info.type === 'fk' ? (info.direct ? 'fkDirect' : info.cross ? 'fkCross' : 'fk') : info.type, [t, d] = SETP[key] || SETP.fk;
      setpT.textContent = t; setpS.innerHTML = d;
      howto.classList.add('off');
    },
    // 画面の点が決断スローの文字（「縦へ突破」など）の上か：'line'｜'in'｜null。まわり 12px までは文字の上とみなす（指で押しやすく）
    duelHit(x, y) {
      if (!duelEl.classList.contains('on')) return null;
      for (const [k, lab] of [['line', dLine], ['in', dIn]]) {
        if (lab.style.opacity === '0') continue;
        const r = lab.getBoundingClientRect();
        if (r.width && x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12) return k;
      }
      return null;
    },
    // 決断スローの表示（毎コマ）：矢印の先に「縦へ突破」「中へカットイン」、上に × 0.25 と残りの時間
    duel(info) {
      duelEl.classList.toggle('on', !!info);
      if (!info) return;
      const r = el.getBoundingClientRect(), top = 118, dqTop = dqEl.getBoundingClientRect().top - r.top, bottom = Math.min(r.height - 230, dqTop - 52);   // 下の「どっちで勝負する？」に重ねない
      if (info.text) for (const [lab, t] of [[dLine, info.text.line], [dIn, info.text.in]]) { const b = lab.firstChild, sp = lab.lastChild; if (b.textContent !== t[0]) { b.textContent = t[0]; sp.textContent = t[1]; } }
      for (const [lab, tip] of [[dLine, info.line], [dIn, info.in]]) {
        if (!tip || tip.behind) { lab.style.opacity = 0; continue; }
        const w = lab.offsetWidth || 130, h = lab.offsetHeight || 44, left = tip.x < info.me.x;
        const x = Math.max(10, Math.min(r.width - w - 10, left ? tip.x - w - 6 : tip.x + 6)), y = Math.max(top, Math.min(bottom + 44 - h, tip.y - h - 10));
        lab.style.opacity = 1; lab.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      dzBar.style.transform = `scaleX(${Math.max(0, Math.min(1, info.remain / (info.dur || 1))).toFixed(3)})`;
      const kt = info.k < 1 ? `× ${+info.k.toFixed(2)}` : '残り';   // スローの強さ：標準 ×0.25・控えめ ×0.63・なし（実時間。残りの時間だけ）
      if (dz.textContent !== kt) dz.textContent = kt;
    },
    // 決断スローのあと、次にすること（下の真ん中。なぞる・弾く・時間で消える）
    duelNext(n) {
      clearTimeout(dnT);
      if (!n) { dnext.classList.remove('on'); return; }
      const [b, sp] = (NEXT[n.stage] || NEXT.go)[n.hint === 'cross' ? 'cross' : 'shot'];
      dnB.textContent = b; dnS.innerHTML = sp; dnext.classList.toggle('gold', n.stage !== 'go'); dnext.classList.add('on');
      dnT = setTimeout(() => dnext.classList.remove('on'), n.stage === 'go' ? 2400 : n.stage === 'beat' ? 1800 : 2200);
    },
    // 決断の結果：抜いた＝一気に歓声（0.3 秒で最大）、止められた＝どよめき
    duelResult(d) {
      if (d.ok) {
        audio.muffle(false, { fast: true });
        audio.react('cheer', 0.9, { offset: 0.35 });
        audio.react('swell', 0.75, { offset: 1.95, layer: true });
        crowd?.surge(1, 3); crowd?.cheerFor(0, 0.8);   // 自分たち（チーム0）がアウェイなら、アウェイ席も
      } else { audio.muffle(false); audio.react('groan', 0.85); }
      pill.textContent = d.ok ? (d.central ? '抜けた！' : d.side === 'line' ? '縦へ抜けた！' : '中へ抜けた！') : '止められた';
      pill.classList.toggle('gold', !!d.ok); pill.classList.add('on'); clearTimeout(pillT); pillT = setTimeout(() => pill.classList.remove('on'), 1100);
    },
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
