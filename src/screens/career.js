// キャリアの画面：ホーム・選手・順位・ニュース・記録の5つのタブと、1週間の流れ（練習 → メンバー発表 → 試合 → 結果）
// 練習のミニゲームと3Dの試合はまだないので、練習はメニューを選ぶだけ、試合は簡易計算（どちらも仮。画面に「仮」と出す）
import { h, ui, $, toast, sheet } from '../ui.js';
import { session, C, S } from '../career/index.js';
import { club, player } from '../career/data.js';
import { JA, GROUPS, shownAttrs, weightOf, costFor, POSITIONS } from '../career/attrs.js';
import { fmtDot, fmtDate } from '../career/schedule.js';
import { esc, band, crest, chip, who, rating, sign, enDay, ICON } from './cutil.js';
import { openSettings } from './title.js';
import './career.css';

const ROLE_COLOR = { start: 'lime', bench: 'gold', out: 'muted' };
const COND_COLOR = ['', 'down', 'down', '', 'gold', 'gold'];
const COND_ARROW = ['', '↓', '↘', '→', '↗', '↑'];
const NAV = [['home', 'ホーム', ICON.home], ['player', '選手', ICON.player], ['table', '順位', ICON.table], ['news', 'ニュース', ICON.news], ['record', '記録', ICON.record]];
const grade = (sc) => (sc >= 85 ? ['S', '監督がうなずいていた'] : sc >= 70 ? ['A', '動きのキレが光った'] : sc >= 50 ? ['B', 'いつもどおりこなした'] : sc >= 30 ? ['C', 'ミスが目立った'] : ['D', '監督に呼ばれて指導を受けた']);

export function showCareer({ onTitle }) {
  let tab = 'home', tsub = 'table';
  const st = () => session.state;
  const root = ui();

  // ---- 共通の枠：見出し（日付）・中身・下のボタン・タブ ----
  function frame({ title, sub, back, body, foot, nav = true }) {
    root.innerHTML = '';
    const el = h(`<section class="cv" aria-label="${esc(title)}"><header class="cv-head"><div><p class="when">${title}</p><p class="sub">${sub}</p></div></header><div class="cv-body"></div></section>`);
    const head = $('.cv-head', el);
    const btn = h(`<button class="icon-btn" aria-label="${back ? 'ホームにもどる' : 'メニュー'}">${back ? ICON.back : ICON.menu}</button>`);
    btn.addEventListener('click', back ? () => { tab = 'home'; home(); } : menu); head.append(btn);
    $('.cv-body', el).append(...[].concat(body));
    if (foot) { const f = h(`<div class="cv-foot${nav ? '' : ' solo'}"></div>`); f.append(foot); el.append(f); }
    if (nav) el.append(navBar());
    root.append(el);
    return el;
  }
  const dateTitle = () => { const d = C.today(st()); return `${fmtDot(d)} ${enDay(d)}`; };
  const weekSub = () => { const s = st(), y = s.year % 100; return s.phase === 'seasonEnd' ? `${y}/${y + 1}シーズン・全日程終了` : `${y}/${y + 1}シーズン・J1第${s.round}節の週`; };
  function navBar() {
    const s = st(), nav = h('<nav class="cv-nav" aria-label="タブ"></nav>');
    const canGrow = shownAttrs(s.me.pos).some((k) => s.me.gp >= costFor(k, s.me.attrs[k], s.me.pos));
    for (const [id, label, icon] of NAV) {
      const b = h(`<button ${tab === id ? 'aria-current="page"' : ''}>${icon}${label}${id === 'player' && canGrow ? '<i class="dot" aria-label="成長ポイントがたまっています"></i>' : ''}</button>`);
      b.addEventListener('click', () => { tab = id; ({ home, player: playerTab, table: tableTab, news: newsTab, record: recordTab })[id](); });
      nav.append(b);
    }
    return nav;
  }
  function menu() {
    const body = h('<div class="sheet-actions"></div>');
    const add = (label, fn, primary) => { const b = h(`<button class="btn${primary ? ' primary' : ''}">${label}</button>`); b.addEventListener('click', fn); body.append(b); };
    body.append(h(`<p class="muted" style="font-size:13px;line-height:1.6">セーブは自動です（いまの枠：${session.slot}）。<wbr>ファイルに書き出しておくと、端末を変えても続きから遊べます。</p>`));
    add('セーブをファイルに書き出す', () => { const n = S.exportFile(st()); toast(`${n} を保存しました`); });
    add('設定', () => { close(); openSettings(); });
    add('タイトルにもどる', async () => { close(); await session.save(); session.close(); onTitle(); });
    const close = sheet('メニュー', body);
  }

  // ---- ホーム ----
  function home() {
    const s = st(), me = s.me, c = club(me.club), pos = POSITIONS.find((x) => x.id === me.pos), ss = me.season;
    const avg = C.avgRating(ss), d = me.ovr - me.ovr0;
    const meCard = h(`<article class="card me-card">
      <div class="me-band" style="${band(me.club)}"><div class="no">${me.num}</div>
        <div class="who"><p class="meta">${esc(c.short)}・${pos.id}・${me.age}歳</p><p class="name">${esc(C.fullName(me))}</p></div>
        <div class="ovr"><p class="l">総合</p><p class="v">${me.ovr}</p>${d ? `<p class="d">${d > 0 ? '▲' : '▼'}${Math.abs(d)} 入団から</p>` : ''}</div></div>
      <div class="me-stats">
        <div><p class="l">監督の信頼度</p><p class="v">${me.trust}</p><div class="bar"><i style="width:${me.trust}%"></i></div></div>
        <div><p class="l">コンディション</p><p class="v t ${COND_COLOR[me.cond]}">${C.COND[me.cond]} ${COND_ARROW[me.cond]}</p></div>
        <div><p class="l">平均評価点</p><p class="v gold">${avg == null ? '—' : avg.toFixed(2)}</p></div></div>
      <p class="me-note">今季 J1 ${ss.apps}試合・${ss.g}ゴール・${ss.a}アシスト。<wbr>${me.trust < 40 ? '練習と試合で信頼度を上げると、メンバーに近づきます。' : me.trust < 70 ? '信頼度70で先発の常連に。' : '先発の常連です。'}</p></article>`);
    const body = [meCard];
    let foot = null;
    if (s.phase === 'seasonEnd') {
      const t = C.table(s), mine = t.find((x) => x.id === me.club);
      body.push(h(`<article class="card pad"><p class="tag gold">シーズン終了</p><p style="font-size:20px;font-weight:900;margin-top:8px">${esc(c.short)}は ${mine.rank}位（勝点${mine.pts}）</p>
        <p class="muted" style="font-size:13px;margin-top:8px;line-height:1.6">今季は ${ss.apps}試合・${ss.g}ゴール・${ss.a}アシスト・平均評価点 ${avg == null ? '—' : avg.toFixed(2)}。<wbr>表彰と次のシーズンは、次の版（フェーズ6）で遊べるようにします。</p></article>`));
      foot = h('<button class="btn primary">記録を見る</button>'); foot.addEventListener('click', () => { tab = 'record'; recordTab(); });
    } else {
      body.push(nextCard(s), daysStrip(s));
      if (s.news.length) { body.push(h('<p class="sec">ニュース</p>')); for (const n of s.news.slice(0, 2)) body.push(h(`<div class="news"><span class="dt">${fmtDate(n.date)}</span>${esc(n.text)}</div>`)); }
      const act = { week: ['火曜の練習へ', practice], trained: ['金曜のメンバー発表へ', announce], announced: [s.week.role === 'out' ? '試合をスタンドで見る' : '土曜の試合へ', match], played: [s.round >= 38 ? 'シーズンを終える' : '次の週へ', () => { session.act(C.nextWeek); home(); }] }[s.phase];
      foot = h('<div style="display:flex;flex-direction:column;gap:8px"></div>');
      if (s.phase === 'played') { const b = h('<button class="btn small">試合結果をもう一度見る</button>'); b.addEventListener('click', () => result(s.week.result)); foot.append(b); }
      const b = h(`<button class="btn primary">${act[0]}</button>`); b.addEventListener('click', act[1]); foot.append(b);
    }
    frame({ title: dateTitle(), sub: weekSub(), body, foot });
  }
  function nextCard(s) {
    const f = C.myFixture(s), me = s.me, home = f.h === me.club, played = s.phase === 'played';
    const note = { week: '火曜に練習、金曜にメンバー発表。', trained: '金曜にメンバー発表。', announced: `メンバー発表：<b class="${ROLE_COLOR[s.week.role]}">${C.ROLE[s.week.role]}</b>`, played: '' }[s.phase];
    const r = s.week.result;
    return h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">${played ? '試合結果' : '次の試合'}・J1 第${f.r}節</p><p class="muted">${home ? 'ホーム' : 'アウェイ'}・${fmtDate(f.date)}</p></div>
      <div class="vs"><div class="team">${crest(f.h)}<p>${esc(club(f.h).short)}</p></div><p class="mid ${played ? 'score' : ''}">${played ? `${f.hg} - ${f.ag}` : 'VS'}</p><div class="team r"><p>${esc(club(f.a).short)}</p>${crest(f.a)}</div></div>
      ${played ? `<p class="foot">${r.min ? `${r.min}分出場・評価点 <b class="gold">${rating(r.rating)}</b>${r.g ? `・${r.g}ゴール` : ''}${r.a ? `・${r.a}アシスト` : ''}` : '出場なし'}</p>` : `<p class="foot">${note}</p>`}</article>`);
  }
  function daysStrip(s) {
    const step = { week: 1, trained: 4, announced: 5, played: 6 }[s.phase];
    const D = [['月', '休み'], ['火', '練習'], ['水', '練習'], ['木', '練習'], ['金', '発表'], ['土', '試合']];
    return h(`<div class="days" aria-label="今週の予定">${D.map(([d, w], i) => `<div class="${i === step ? 'now' : i < step ? 'done' : ''} ${i === 5 ? 'match' : ''}"><p class="d">${d}</p><p class="w">${w}</p></div>`).join('')}</div>`);
  }

  // ---- 1週間の流れ ----
  function practice() {
    const s = st(), me = s.me;
    const menus = Object.entries(C.TRAINING).filter(([k]) => (me.pos === 'GK' ? ['gk', 'pass', 'physical'] : Object.keys(C.TRAINING).filter((x) => x !== 'gk')).includes(k));
    const list = h('<div class="menu"></div>');
    for (const [k, t] of menus) {
      const lv = Math.round(t.keys.reduce((a, x) => a + me.attrs[x], 0) / t.keys.length);
      const b = h(`<button><div><p class="t">${t.name}</p><p class="s">${t.keys.map((x) => JA[x]).join('・')}</p></div><p class="lv">${lv}</p></button>`);
      b.addEventListener('click', () => practiceResult(session.act((x) => C.train(x, k))));
      list.append(b);
    }
    frame({ title: '練習', sub: `${fmtDate(C.today(s))}・今週の練習メニューを選ぶ`, back: true, nav: false,
      body: [h('<p class="tag dim">仮</p>'), h('<p class="muted" style="font-size:13px;line-height:1.6">練習のミニゲームは次の版で入ります。<wbr>いまはメニューを選ぶと、能力とコンディションから結果が決まります。<wbr>右の数字は、そのメニューで使う能力の平均です。</p>'), list] });
  }
  function practiceResult(r) {
    const s = st(), [g, msg] = grade(r.score);
    const foot = h('<button class="btn primary">ホームへ</button>'); foot.addEventListener('click', () => { tab = 'home'; home(); });
    frame({ title: '練習の結果', sub: `${fmtDate(C.today(s))}・${r.name}`, back: true, nav: false, foot,
      body: [h(`<article class="card res-big"><div><p class="rl">監督の評価</p><p class="rt">${g}</p></div><div><p style="font-size:15px;font-weight:900">${msg}</p><p class="muted" style="font-size:12px;margin-top:4px">${r.score}点 ／ 100点</p></div></article>`),
        h(`<div class="kv"><div><p class="l">成長ポイント</p><p class="v gold">+${r.gp}</p></div><div><p class="l">監督の信頼度</p><p class="v ${r.trust > 0 ? 'up' : r.trust < 0 ? 'down' : ''}">${sign(r.trust)}</p></div><div><p class="l">コンディション</p><p class="v t" style="font-family:var(--jp);font-size:15px">${C.COND[s.me.cond]}</p></div></div>`)] });
  }
  function announce() {
    const s = st(), role = session.act(C.announce), w = s.week, f = C.myFixture(s), opp = f.h === s.me.club ? f.a : f.h;
    const why = role === 'start' ? `同じポジションで ${w.rank}番手。先発の枠（${w.slots}人）に入りました。` : role === 'bench' ? `同じポジションで ${w.rank}番手。途中から出られるかもしれません。` : `同じポジションで ${w.rank}番手。練習と試合で信頼度を上げましょう。`;
    const foot = h(`<button class="btn primary">${role === 'out' ? '試合をスタンドで見る' : '試合へ'}</button>`); foot.addEventListener('click', match);
    frame({ title: 'メンバー発表', sub: `${fmtDate(C.today(s))}・J1 第${f.r}節 ${esc(club(opp).short)}戦`, back: true, nav: false, foot,
      body: [h(`<article class="card big-role"><p class="muted" style="font-size:13px">${esc(C.fullName(s.me))}</p><p class="r ${ROLE_COLOR[role]}">${C.ROLE[role]}</p><p class="why">${why}</p></article>`), nextCard(s)] });
  }
  // 試合（簡易）：結果はその場で決まり、時計を進めながら出来事を見せる。画面をタップすると最後まで
  function match() {
    const s = st(), r = session.act(C.playRound), me = s.me, f = C.myFixture(s), name = C.fullName(me);
    const ev = [{ m: 0, t: 'キックオフ' }, { m: 45, t: '前半終了' }, { m: 90, t: '試合終了', end: 1 }];
    if (r.role === 'bench' && r.on != null) ev.push({ m: r.on, t: `${name}がピッチへ（途中出場）`, me: 1 });
    if (r.role === 'start' && r.off < 90) ev.push({ m: r.off, t: `${name}が交代でベンチへ`, me: 1 });
    if (r.yellow) ev.push({ m: r.on != null ? Math.min(89, (r.on || 0) + 9 + (f.r * 7) % Math.max(1, r.min - 10)) : 50, t: `${name}に警告`, me: 1 });
    let hg = 0, ag = 0;
    for (const g of r.goals) {
      const mySide = g.side === 'my', isHome = mySide === r.home;
      ev.push({ m: g.m, goal: isHome ? 'h' : 'a', t: `ゴール ${esc(club(mySide ? me.club : r.opp).short)}：<span class="nb">${esc(who(s, g.s))}</span>${g.a ? `<wbr>（アシスト <span class="nb">${esc(who(s, g.a))}</span>）` : ''}`, me: g.s === 'me' || g.a === 'me' ? 1 : 0, opp: !mySide });
    }
    ev.sort((a, b) => a.m - b.m || (a.end ? 1 : 0) - (b.end ? 1 : 0) || (a.goal ? 1 : 0) - (b.goal ? 1 : 0));
    const feed = h('<div class="feed" aria-live="polite"></div>');
    const head = h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">J1 第${f.r}節</p><p class="tag dim">簡易試合・仮</p></div>
      <div class="vs"><div class="team">${crest(f.h)}<p>${esc(club(f.h).short)}</p></div><p class="mid score" id="sc">0 - 0</p><div class="team r"><p>${esc(club(f.a).short)}</p>${crest(f.a)}</div></div><p class="clock" id="clk">0'</p></article>`);
    const foot = h('<button class="btn">とばす</button>');
    const el = frame({ title: '試合', sub: `${fmtDate(f.date)}・${r.role === 'out' ? 'スタンドで観戦' : C.ROLE[r.role]}`, nav: false, foot, body: [head, feed] });
    $('.cv-head .icon-btn', el).remove();
    let shown = 0, t0 = performance.now(), done = false, raf = 0;
    const DUR = 7000;
    const tick = () => {
      const m = Math.min(90, Math.floor(((performance.now() - t0) / DUR) * 90));
      while (shown < ev.length && ev[shown].m <= m) {
        const e = ev[shown++]; if (e.goal === 'h') hg++; if (e.goal === 'a') ag++;
        feed.prepend(h(`<div class="${e.me ? 'me-ev' : e.opp ? 'opp-ev' : ''}"><span class="m">${e.m}'</span><span>${e.t}</span></div>`));
      }
      $('#sc', head).textContent = `${hg} - ${ag}`; $('#clk', head).textContent = m >= 90 ? '試合終了' : `${m}'`;
      if (m >= 90 && shown >= ev.length) return finish();
      raf = requestAnimationFrame(tick);
    };
    const finish = () => {
      if (done) return; done = true; cancelAnimationFrame(raf);
      foot.textContent = '試合結果へ'; foot.classList.add('primary');
    };
    foot.addEventListener('click', () => { if (!done) { t0 = -1e9; tick(); } else result(r); });
    raf = requestAnimationFrame(tick);
  }
  function result(r) {
    const s = st(), f = s.fixtures.find((x) => x.r === r.r && (x.h === s.me.club || x.a === s.me.club));
    const myScore = r.home ? [r.hg, r.ag] : [r.ag, r.hg], res = myScore[0] > myScore[1] ? '勝ち' : myScore[0] < myScore[1] ? '負け' : '引き分け';
    const body = [h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">J1 第${r.r}節・${res}</p><p class="muted">${r.home ? 'ホーム' : 'アウェイ'}</p></div>
      <div class="vs"><div class="team">${crest(f.h)}<p>${esc(club(f.h).short)}</p></div><p class="mid score">${f.hg} - ${f.ag}</p><div class="team r"><p>${esc(club(f.a).short)}</p>${crest(f.a)}</div></div></article>`)];
    if (r.min > 0) {
      body.push(h(`<article class="card res-big"><div><p class="rl">評価点</p><p class="rt">${rating(r.rating)}</p></div><div><p style="font-size:15px;font-weight:900">${r.rating == null ? '出場が短いので評価なし' : r.rating >= 7.5 ? 'すばらしい出来' : r.rating >= 6.5 ? '良い出来' : r.rating >= 5.8 ? 'まずまず' : '悔しい出来'}</p><p class="muted" style="font-size:12px;margin-top:4px">${C.ROLE[r.role]}・${r.min}分出場</p></div></article>`));
    } else body.push(h(`<article class="card pad"><p style="font-weight:900">${r.role === 'bench' ? 'ベンチから見守った（出場なし）' : 'スタンドから見守った'}</p></article>`));
    body.push(h(`<div class="kv"><div><p class="l">ゴール・アシスト</p><p class="v">${r.g}・${r.a}</p></div><div><p class="l">監督の信頼度</p><p class="v ${r.dTrust > 0 ? 'up' : r.dTrust < 0 ? 'down' : ''}">${sign(r.dTrust)}</p></div><div><p class="l">成長ポイント</p><p class="v gold">+${r.gp}</p></div></div>`));
    if (r.breakdown.length && r.min > 0) {
      body.push(h('<p class="sec">評価点の内訳（6.0 から）</p>'));
      body.push(h(`<div class="card pad bd">${r.breakdown.slice(0, 10).map((b) => `<div><span>${b.label}${b.n > 1 ? ` ×${b.n}` : ''}</span><span class="x ${b.v > 0 ? 'up' : 'down'}">${b.v > 0 ? '+' : '−'}${Math.abs(b.v).toFixed(2)}</span></div>`).join('')}</div>`));
    }
    const others = C.roundFixtures(s, r.r).filter((x) => x !== f);
    body.push(h('<p class="sec">他会場の結果</p>'), h(`<div class="card pad others">${others.map((x) => `<div><span class="h">${esc(club(x.h).short)}</span><span class="s">${x.hg} - ${x.ag}</span><span class="a">${esc(club(x.a).short)}</span></div>`).join('')}</div>`));
    const foot = h('<button class="btn primary">ホームへ</button>'); foot.addEventListener('click', () => { tab = 'home'; home(); });
    frame({ title: '試合結果', sub: `${fmtDate(r.date)}・${esc(club(r.opp).short)}戦`, back: true, nav: false, foot, body });
  }

  // ---- 選手：能力と成長 ----
  function playerTab() {
    const s = st(), me = s.me, pos = POSITIONS.find((x) => x.id === me.pos);
    const top = shownAttrs(me.pos).map((k) => [k, weightOf(k, me.pos)]).sort((a, b) => b[1] - a[1]).slice(0, 5).map((x) => x[0]);
    const gpBox = h(`<article class="card pad gp"><div><p class="muted" style="font-size:12px">成長ポイント</p><p class="v">${me.gp}</p></div><p class="muted" style="font-size:12px;line-height:1.6;text-align:right">能力を1上げるのに<wbr>4〜25ポイント。<wbr>高い能力ほど多く要ります。</p></article>`);
    const body = [h(`<article class="card me-card"><div class="me-band" style="${band(me.club)}"><div class="no">${me.num}</div><div class="who"><p class="meta">${pos.id}・${pos.name}・${me.age}歳・${me.height}cm・${me.foot === 'L' ? '左足' : '右足'}</p><p class="name">${esc(C.fullName(me))}</p></div><div class="ovr"><p class="l">総合</p><p class="v">${me.ovr}</p></div></div></article>`), gpBox];
    const keys = new Set(shownAttrs(me.pos));
    const groups = me.pos === 'GK' ? [GROUPS[4], ...GROUPS.slice(0, 4)] : GROUPS.slice(0, 4);
    for (const [gname, ks] of groups) {
      const list = ks.filter((k) => keys.has(k)); if (!list.length) continue;
      body.push(h(`<p class="sec">${gname}</p>`));
      const box = h('<div class="card pad attrs"></div>');
      for (const k of list) {
        const v = me.attrs[k], cost = costFor(k, v, me.pos);
        const row = h(`<div class="attr"><p class="n">${JA[k]}${top.includes(k) ? '<small>総合力によく効く</small>' : ''}</p><p class="v">${v}</p><button class="btn small grow" ${me.gp >= cost && v < 99 ? '' : 'disabled'} aria-label="${JA[k]}を1上げる（${cost}ポイント）"><small>${cost}pt</small><b>+1</b></button></div>`);
        $('button', row).addEventListener('click', () => { const y = $('.cv-body', root).scrollTop; if (session.act((x) => C.grow(x, k))) { playerTab(); $('.cv-body', root).scrollTop = y; } });
        box.append(row);
      }
      body.push(box);
    }
    frame({ title: '選手', sub: `${esc(club(me.club).name)}・背番号 ${me.num}`, body });
  }

  // ---- 順位・ランキング・日程 ----
  function tableTab() {
    const s = st(), me = s.me;
    const tabs = h('<div class="tabs" role="group" aria-label="表の切り替え"></div>');
    for (const [id, label] of [['table', '順位'], ['goals', '得点'], ['assists', 'アシスト'], ['fixtures', '日程']]) {
      const b = h(`<button aria-pressed="${tsub === id}">${label}</button>`); b.addEventListener('click', () => { tsub = id; tableTab(); }); tabs.append(b);
    }
    const body = [tabs];
    if (tsub === 'table') {
      const t = C.table(s);
      body.push(h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>#</th><th class="name">クラブ</th><th>試</th><th>勝</th><th>分</th><th>敗</th><th>差</th><th>勝点</th></tr></thead><tbody>
        ${t.map((x) => `<tr class="${x.id === me.club ? 'mine' : ''} ${x.rank <= 3 ? 'zone-top' : x.rank >= 18 ? 'zone-down' : ''}"><td>${x.rank}</td><td class="name">${chip(x.id)}${esc(club(x.id).short)}</td><td>${x.p}</td><td>${x.w}</td><td>${x.d}</td><td>${x.l}</td><td>${x.gd > 0 ? '+' : ''}${x.gd}</td><td class="pts">${x.pts}</td></tr>`).join('')}</tbody></table></div>`));
      body.push(h('<p class="muted" style="font-size:11px;line-height:1.6;padding:0 4px"><span class="gold">｜</span>上位3クラブ　<span class="down">｜</span>下位3クラブ（降格）</p>'));
    } else if (tsub === 'fixtures') {
      const mine = s.fixtures.filter((f) => f.h === me.club || f.a === me.club);
      body.push(h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>節</th><th class="name">相手</th><th>日付</th><th>結果</th><th>評価</th></tr></thead><tbody>
        ${mine.map((f) => { const hm = f.h === me.club, op = hm ? f.a : f.h, lg = s.log.find((x) => x.r === f.r); const sc = f.hg == null ? '' : hm ? `${f.hg}-${f.ag}` : `${f.ag}-${f.hg}`; const w = f.hg == null ? '' : (hm ? f.hg - f.ag : f.ag - f.hg) > 0 ? 'up' : (hm ? f.hg - f.ag : f.ag - f.hg) < 0 ? 'down' : '';
          return `<tr class="${f.r === s.round && s.phase !== 'seasonEnd' ? 'mine' : ''}"><td>${f.r}</td><td class="name">${chip(op)}${esc(club(op).short)}<small>${hm ? 'ホーム' : 'アウェイ'}</small></td><td>${f.date.slice(5).replace('-', '/')}</td><td class="${w}">${sc}</td><td>${lg ? rating(lg.rating) : ''}</td></tr>`; }).join('')}</tbody></table></div>`));
    } else {
      const k = tsub === 'goals' ? 0 : 1, rk = C.scorers(s, k, 20);
      const label = k ? 'アシスト' : '得点';
      body.push(rk.length ? h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>#</th><th class="name">選手</th><th>${label}</th><th>${k ? '得点' : 'アシスト'}</th></tr></thead><tbody>
        ${rk.map((x, i) => `<tr class="${x.id === 'me' ? 'mine' : ''}"><td>${i + 1}</td><td class="name">${esc(who(s, x.id))}<small>${esc(club(x.id === 'me' ? me.club : player(x.id).club).short)}</small></td><td class="pts">${k ? x.a : x.g}</td><td>${k ? x.g : x.a}</td></tr>`).join('')}</tbody></table></div>`)
        : h('<p class="muted" style="font-size:13px">まだ記録がありません。</p>'));
    }
    frame({ title: '順位・日程', sub: `J1 第${Math.min(s.round, 38)}節まで`, body });
  }

  function newsTab() {
    const s = st();
    const body = s.news.length ? s.news.map((n) => h(`<div class="news"><span class="dt">${fmtDate(n.date)}</span>${esc(n.text)}</div>`)) : [h('<p class="muted" style="font-size:13px">ニュースはまだありません。</p>')];
    frame({ title: 'ニュース', sub: '移籍・表彰・けがの知らせは次の版から', body });
  }

  function recordTab() {
    const s = st(), me = s.me, ss = me.season, cs = me.career, avg = (x) => { const v = C.avgRating(x); return v == null ? '—' : v.toFixed(2); };
    const kv = (x) => `<div class="kv"><div><p class="l">出場（先発）</p><p class="v">${x.apps}<small class="muted" style="font-size:13px">（${x.starts}）</small></p></div><div><p class="l">ゴール</p><p class="v">${x.g}</p></div><div><p class="l">アシスト</p><p class="v">${x.a}</p></div><div><p class="l">出場時間</p><p class="v">${x.min}<small class="muted" style="font-size:12px">分</small></p></div><div><p class="l">平均評価点</p><p class="v gold">${avg(x)}</p></div><div><p class="l">警告</p><p class="v">${x.yellow}</p></div></div>`;
    const log = s.log.filter((x) => x.min > 0).slice(-12).reverse();
    const body = [h('<p class="sec">今季</p>'), h(kv(ss)), h('<p class="sec">通算</p>'), h(kv(cs)), h('<p class="sec">最近の出場</p>')];
    body.push(log.length ? h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>節</th><th class="name">相手</th><th>結果</th><th>分</th><th>G・A</th><th>評価</th></tr></thead><tbody>
      ${log.map((x) => { const my = x.home ? x.hg : x.ag, op = x.home ? x.ag : x.hg; return `<tr><td>${x.r}</td><td class="name">${chip(x.opp)}${esc(club(x.opp).short)}</td><td class="${my > op ? 'up' : my < op ? 'down' : ''}">${my}-${op}</td><td>${x.min}</td><td>${x.g}・${x.a}</td><td class="pts">${rating(x.rating)}</td></tr>`; }).join('')}</tbody></table></div>`)
      : h('<p class="muted" style="font-size:13px">まだ出場がありません。</p>'));
    frame({ title: '記録', sub: `${esc(C.fullName(me))}・${s.year % 100}/${(s.year + 1) % 100}シーズン`, body });
  }
  home();   // 関数式（dateTitle など）を定義し終えてから描く
}
