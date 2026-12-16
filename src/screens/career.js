// キャリアの画面：ホーム・選手・順位・ニュース・記録の5つのタブと、1週間の流れ（練習 → メンバー発表 → 試合 → 結果）
// 試合は「試合をする」（3Dで自分を操作。main.js の playCareerMatch）か「結果だけ見る」（簡易試合）。練習はミニゲームがあるメニューだけ遊ぶ（src/practice）
import { h, ui, $, toast, sheet, ask } from '../ui.js';
import { session, C, S } from '../career/index.js';
import { yen } from '../career/season.js';
import { skillOf, skillsFor, progress, condText } from '../career/skills.js';
import { matchInfo, infoText } from '../career/info.js';
import { club, player } from '../career/data.js';
import { JA, GROUPS, shownAttrs, weightOf, costFor, POSITIONS, COST } from '../career/attrs.js';
import { fmtDot, fmtDate, addDays } from '../career/schedule.js';
import { esc, band, crest, chip, who, rating, sign, enDay, ICON } from './cutil.js';
import { openSettings } from './title.js';
import * as P from '../practice/index.js';
import './career.css';

const ROLE_COLOR = { start: 'lime', bench: 'gold', out: 'muted' };
const COND_COLOR = ['', 'down', 'down', '', 'gold', 'gold'];
const COND_ARROW = ['', '↓', '↘', '→', '↗', '↑'];
const NAV = [['home', 'ホーム', ICON.home], ['player', '選手', ICON.player], ['table', '順位', ICON.table], ['news', 'ニュース', ICON.news], ['record', '記録', ICON.record]];
const grade = (sc) => (sc >= 85 ? ['S', '監督がうなずいていた'] : sc >= 70 ? ['A', '動きのキレが光った'] : sc >= 50 ? ['B', 'いつもどおりこなした'] : sc >= 30 ? ['C', 'ミスが目立った'] : ['D', '監督に呼ばれて指導を受けた']);

export function showCareer({ onTitle, onPractice, onPlayMatch }) {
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
  const weekSub = () => { const s = st(), y = s.year % 100, it = s.weeks?.[s.wk]?.items || []; const lg = it.find((i) => i.comp === 'j1'), cp = it.find((i) => i.comp !== 'j1');
    return s.phase === 'seasonEnd' ? `${y}/${y + 1}シーズン・全日程終了` : `${y}/${y + 1}シーズン・${lg ? `J1第${lg.r}節` : ''}${lg && cp ? '・' : ''}${cp ? `${C.COMP[cp.comp]}` : ''}の週`; };
  function navBar() {
    const s = st(), nav = h('<nav class="cv-nav" aria-label="タブ"></nav>');
    const canGrow = shownAttrs(s.me.pos).some((k) => s.me.attrs[k] < 99 && !C.locked(s.me, k) && s.me.gp >= costFor(k, s.me.attrs[k], s.me.pos));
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
    const s0 = st();
    if (['week', 'trained', 'announced', 'played', 'done'].includes(s0.phase) && !s0.me.wantMove) add('移籍希望を出す', async () => { close(); if (await ask('移籍希望', '次の移籍の窓（夏・冬）でオファーが増えます。<wbr>いまのクラブでの監督の信頼度は 10 下がります。', '出す')) { session.act(C.requestMove); home(); } });
    if (['seasonEnd', 'offseason'].includes(s0.phase)) add('現役を引退する', async () => { close(); if (await ask('引退の確認', '現役を引退して、殿堂に入ります。<wbr>このセーブでは、もう試合に出られません。', '引退する', true, '現役を続ける')) { session.act(C.retire); await S.addHall(st().hall); session.save(); home(); } });
    add('セーブをファイルに書き出す', () => { const n = S.exportFile(st()); toast(`${n} を保存しました`); });
    add('設定', () => { close(); openSettings(); });
    add('遊び方', () => { close(); import('./howto.js').then((m) => m.openHowto()); });
    add('タイトルにもどる', async () => { close(); await session.save(); session.close(); onTitle(); });
    const close = sheet('メニュー', body);
  }

  // ---- ホーム ----
  function home() {
    const s = st(), me = s.me, c = club(me.club), pos = POSITIONS.find((x) => x.id === me.pos), ss = me.season;
    const avg = C.avgRating(ss), d = me.ovr - me.ovr0;
    const status = me.inj > 0 ? `<b class="down">けがで離脱中（あと${me.inj}週）</b>` : me.susp > 0 ? '<b class="down">次のJ1は出場停止</b>' : me.trust < 40 ? '練習と試合で信頼度を上げると、メンバーに近づきます。' : me.trust < 70 ? '信頼度70で先発の常連に。' : '先発の常連です。';
    const meCard = h(`<article class="card me-card">
      <div class="me-band" style="${band(me.club)}"><div class="no">${me.num}</div>
        <div class="who"><p class="meta">${esc(c.short)}・${pos.id}・${me.age}歳</p><p class="name">${esc(C.fullName(me))}</p></div>
        <div class="ovr"><p class="l">総合</p><p class="v">${me.ovr}</p>${d ? `<p class="d">${d > 0 ? '▲' : '▼'}${Math.abs(d)} 入団から</p>` : ''}</div></div>
      <div class="me-stats">
        <div><p class="l">監督の信頼度</p><p class="v">${me.trust}</p><div class="bar"><i style="width:${me.trust}%"></i></div></div>
        <div><p class="l">コンディション</p><p class="v t ${COND_COLOR[me.cond]}">${me.inj > 0 ? '<span class="down">けが</span>' : `${C.COND[me.cond]} ${COND_ARROW[me.cond]}`}</p></div>
        <div><p class="l">平均評価点</p><p class="v gold">${avg == null ? '—' : avg.toFixed(2)}</p></div></div>
      <p class="me-note">今季 J1 ${ss.apps}試合・${ss.g}ゴール・${ss.a}アシスト${me.cup.apps ? `（カップ戦 ${me.cup.apps}試合・${me.cup.g}ゴール）` : ''}。<wbr>${status}</p></article>`);
    if (s.phase === 'retired') return retiredView();
    if (s.phase === 'offseason') return offseasonView();
    const body = [meCard];
    let foot = null;
    if (s.phase === 'seasonEnd') {
      const t = C.table(s), mine = t.find((x) => x.id === me.club), a = s.lastAwards;
      body.push(h(`<article class="card pad"><p class="tag gold">シーズン終了</p><p style="font-size:20px;font-weight:900;margin-top:8px">${esc(c.short)}は ${mine.rank}位（勝点${mine.pts}）</p>
        <p class="muted" style="font-size:13px;margin-top:8px;line-height:1.6">今季は J1 ${ss.apps}試合・${ss.g}ゴール・${ss.a}アシスト・平均評価点 ${avg == null ? '—' : avg.toFixed(2)}。</p></article>`));
      if (a) {
        const nm = (id) => (id ? esc(who(s, id)) : '—'), cl = (id) => { const c = id && club(id === 'me' ? me.club : player(id)?.club); return c ? esc(c.short) : ''; };
        const row = (k, id, extra = '') => `<div><span>${k}</span><span class="${id === 'me' ? 'lime' : ''}" style="text-align:right">${nm(id)}${extra}<small class="muted">　${cl(id)}</small></span></div>`;
        body.push(h('<p class="sec">J1 の表彰</p>'), h(`<div class="card pad bd">
          <div><span>優勝</span><span class="gold" style="font-weight:900">${esc(club(a.champion).name)}</span></div>
          ${row('最優秀選手', a.mvp)}${row('得点王', a.scorer?.id, a.scorer ? `（${a.scorer.g}）` : '')}${row('アシスト王', a.assist?.id, a.assist ? `（${a.assist.a}）` : '')}${row('ベストヤング', a.young)}</div>`));
        body.push(h('<p class="sec">ベストイレブン</p>'), h(`<div class="card pad bd">${a.best11.map((id) => `<div><span class="${id === 'me' ? 'lime' : ''}">${nm(id)}</span><span class="muted">${cl(id)}</span></div>`).join('')}</div>`));
        if (a.mine.length) body.splice(1, 0, h(`<article class="card pad" style="border-color:var(--gold)"><p class="tag gold">あなたの表彰</p><p style="font-size:16px;font-weight:900;margin-top:8px;line-height:1.7">${a.mine.map(esc).join('<br>')}</p></article>`));
      }
      foot = h('<button class="btn primary">オフシーズンへ</button>'); foot.addEventListener('click', () => { session.act(C.offseason); home(); });
    } else {
      if (['week', 'done'].includes(s.phase)) body.push(...pendingCards(s));   // 週のはじめと終わりだけ（メンバー発表のあとに移籍しないように）
      // はじめてのシーズンの最初の数週：遊び方の案内（閉じるか、2週たつと出さない）
      if (!s.howtoSeen && s.me.history.length === 0 && s.wk <= 1) {
        const card = h(`<article class="card pad"><p class="tag">はじめに</p><p style="font-size:14px;margin-top:8px;line-height:1.7;word-break:keep-all">練習で監督の信頼度を上げて、先発をつかみましょう。<wbr>成長ポイントは選手タブで能力に振ります。</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px"><button class="btn small">閉じる</button><button class="btn small primary">遊び方を見る</button></div></article>`);
        const [no, yes] = card.querySelectorAll('button');
        no.addEventListener('click', () => { session.act((x) => { x.howtoSeen = true; }); home(); });
        yes.addEventListener('click', () => { session.act((x) => { x.howtoSeen = true; }); import('./howto.js').then((m) => m.openHowto()); home(); });
        body.push(card);
      }
      body.push(nextCard(s), daysStrip(s));
      if (s.news.length) { body.push(h('<p class="sec">ニュース</p>')); for (const n of s.news.slice(0, 2)) body.push(h(`<div class="news"><span class="dt">${fmtDate(n.date)}</span>${esc(n.text)}</div>`)); }
      const m = s.week.cur, wd = m ? weekday(C.today({ ...s, phase: 'trained' })) : '';
      const act = {
        week: [me.inj > 0 ? 'リハビリへ' : '火曜の練習へ', practice],
        trained: [`${wd}曜のメンバー発表へ`, announce],
        announced: [m?.role === 'out' ? '試合をスタンドで見る' : ['inj', 'susp'].includes(m?.role) ? '試合の結果を見る' : `${weekday(m?.date || C.today(s))}曜の試合へ`, match],
        played: ['次へ', () => { session.act(C.next); home(); }],
        done: [s.wk + 1 >= s.weeks.length ? 'シーズンを終える' : '次の週へ', () => { session.act(C.nextWeek); home(); }],
      }[s.phase];
      foot = h('<div style="display:flex;flex-direction:column;gap:8px"></div>');
      if (s.phase === 'played') { const b = h('<button class="btn small">試合結果をもう一度見る</button>'); b.addEventListener('click', () => result(C.lastResult(s))); foot.append(b); }
      const b = h(`<button class="btn primary">${act[0]}</button>`); b.addEventListener('click', act[1]); foot.append(b);
    }
    frame({ title: dateTitle(), sub: weekSub(), body, foot });
  }
  // ---- 決めごと（移籍・期限付き移籍・契約更新・背番号・引退）のカード ----
  function pendingCards(s) {
    const me = s.me, out = [];
    (s.pending || []).forEach((p, i) => {
      const act = async (choice) => {
        session.act((x) => C.decide(x, i, choice));
        if (st().phase === 'retired') { await S.addHall(st().hall); session.save(); }
        home();
      };
      if (p.type === 'transfer' || p.type === 'loan') {
        out.push(h(`<p class="sec">${p.type === 'loan' ? '期限付き移籍の打診（シーズン終了まで）' : p.must ? '移籍先を選んでください' : `移籍のオファー（${p.window === 'winter' ? '冬' : '夏'}）`}</p>`));
        p.offers.forEach((o, k) => {
          let num = o.nums[0];
          const card = h(`<article class="card offer"><div class="band" style="${band(o.club)}"><p class="nm">${esc(club(o.club).name)}</p><div class="str"><p class="l">戦力</p><p class="v">${o.strength.toFixed(1)}</p></div></div>
            <div class="body"><div class="line"><span class="k">出場の見込み</span><span class="v">${C.OUTLOOK[o.outlook]}</span></div>
            <div class="line"><span class="k">契約</span><span class="v">${p.type === 'loan' ? 'シーズン終了まで（そのあと戻る）' : `${o.years}年・年俸 ${yen(o.salary)}`}</span></div>
            <p class="muted" style="font-size:12px;margin-top:4px">空いている背番号</p><div class="nums" role="radiogroup" aria-label="背番号"></div>
            <button class="btn primary">${esc(club(o.club).short)}へ${p.type === 'loan' ? '期限付き移籍' : '移籍'}する<span>背番号 <b class="pick">${num}</b></span></button></div></article>`);
          const nums = $('.nums', card);
          for (const n of o.nums) { const b = h(`<button role="radio" aria-checked="${n === num}" aria-pressed="${n === num}">${n}</button>`); b.addEventListener('click', () => { num = n; nums.querySelectorAll('button').forEach((x) => { const on = +x.textContent === n; x.setAttribute('aria-pressed', on); x.setAttribute('aria-checked', on); }); $('.pick', card).textContent = n; }); nums.append(b); }
          $('.btn.primary', card).addEventListener('click', async () => { if (await ask('移籍の確認', `${esc(club(o.club).name)}へ${p.type === 'loan' ? '期限付き移籍' : '移籍'}します。<wbr>よろしいですか？`, '移籍する')) act({ i: k, num }); });
          out.push(card);
        });
        if (!p.must) { const b = h(`<button class="btn small">${p.type === 'loan' ? '断って残る' : 'オファーを断って残る'}</button>`); b.addEventListener('click', () => act(null)); out.push(b); }
      } else if (p.type === 'renew') {
        const card = h(`<article class="card pad"><p class="tag">契約更新のオファー</p><p style="font-size:16px;font-weight:900;margin-top:8px">${esc(club(me.club).name)}から ${p.years}年・年俸 ${yen(p.salary)}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px"><button class="btn small">移籍先を探す</button><button class="btn small primary">更新する</button></div></article>`);
        const [no, yes] = card.querySelectorAll('button'); yes.addEventListener('click', () => act(true)); no.addEventListener('click', () => act(false)); out.push(card);
      } else if (p.type === 'number') {
        const card = h(`<article class="card pad"><p class="tag gold">背番号の打診</p><p style="font-size:14px;margin-top:8px;line-height:1.6">活躍が認められ、若い番号を打診されました。</p><div class="offer"><div class="nums" style="margin-top:10px"></div></div><button class="btn small" style="margin-top:10px;width:100%">今の ${me.num} のまま</button></article>`);
        for (const n of p.nums) { const b = h(`<button>${n}</button>`); b.addEventListener('click', () => act(n)); $('.nums', card).append(b); }
        $('.btn.small', card).addEventListener('click', () => act(null)); out.push(card);
      } else if (p.type === 'retire') {
        const card = h(`<article class="card pad" style="border-color:var(--gold)"><p class="tag gold">${p.forced ? '引退' : '引退の打診'}</p><p style="font-size:14px;margin-top:8px;line-height:1.6">${p.forced ? `${me.age}歳。現役を引退します。` : `クラブから引退を打診されました（${me.age}歳・総合${me.ovr}）。`}</p>
          <div style="display:grid;grid-template-columns:${p.forced ? '1fr' : '1fr 1fr'};gap:8px;margin-top:12px">${p.forced ? '' : '<button class="btn small">現役を続ける</button>'}<button class="btn small primary">引退する</button></div></article>`);
        const bs = card.querySelectorAll('button'); bs[bs.length - 1].addEventListener('click', () => act(true)); if (!p.forced) bs[0].addEventListener('click', () => act(false)); out.push(card);
      }
    });
    return out;
  }
  function offseasonView() {
    const s = st(), me = s.me, c = club(me.club);
    const body = [h(`<article class="card pad"><p class="tag">オフシーズン</p><p style="font-size:18px;font-weight:900;margin-top:8px">${esc(C.fullName(me))}・${me.age}歳・総合${me.ovr}</p>
      <p class="muted" style="font-size:13px;margin-top:6px;line-height:1.6">${esc(c.name)}・背番号 ${me.num}・契約 残り${Math.max(0, me.contract.years)}年（${yen(me.contract.salary)}）</p></article>`), ...pendingCards(s)];
    if (!s.pending.length) body.push(h('<p class="muted" style="font-size:13px;line-height:1.6;padding:0 2px">決めることはありません。<wbr>新しいシーズンの日程と、カップ戦の組み合わせを作ります。</p>'));
    const foot = h(`<button class="btn primary" ${s.pending.length ? 'disabled' : ''}>${s.pending.length ? '上の決めごとを先に' : `${s.year % 100}/${(s.year + 1) % 100}シーズンを始める`}</button>`);
    foot.addEventListener('click', () => { if (session.act(C.startSeason)) { tab = 'home'; home(); } });
    frame({ title: 'オフシーズン', sub: `${s.year % 100}/${(s.year + 1) % 100}シーズンの前`, body, foot });
  }
  function retiredView() {
    const s = st(), hl = s.hall, c = hl.career;
    const body = [h(`<article class="card big-role"><p class="muted" style="font-size:13px">${esc(hl.name)}・${hl.age}歳で引退</p><p class="r gold" style="font-size:56px;font-family:var(--num)">${hl.grade}</p><p class="why">レジェンド度 ${hl.pts}点・${hl.seasons}シーズン・最高の総合力 ${hl.peak}</p></article>`),
      h(`<div class="kv"><div><p class="l">出場</p><p class="v">${c.apps}</p></div><div><p class="l">ゴール</p><p class="v">${c.g}</p></div><div><p class="l">アシスト</p><p class="v">${c.a}</p></div></div>`)];
    const titles = hl.awards.filter((a) => !a.name.startsWith('月間'));
    if (titles.length) body.push(h('<p class="sec">タイトル・表彰</p>'), h(`<div class="card pad bd">${titles.map((a) => `<div><span>${esc(a.name)}</span><span class="muted">${a.year % 100}/${(a.year + 1) % 100}</span></div>`).join('')}</div>`));
    body.push(h('<p class="sec">所属したクラブ</p>'), h(`<div class="card pad bd">${hl.clubs.map((id) => `<div><span>${chip(id)}${esc(club(id).name)}</span></div>`).join('')}</div>`));
    const foot = h('<button class="btn primary">タイトルにもどる</button>'); foot.addEventListener('click', async () => { await session.save(); session.close(); onTitle(); });
    frame({ title: '殿堂入り', sub: 'おつかれさまでした', body, foot, nav: false });
  }
  // 対戦カードのクラブ名：長い名前（カップ戦の仮名クラブ・エディットした名前）は小さく、地名と呼び名のあいだで折り返す
  const tn = (id) => { const t = club(id).short, L = [...t].length; return L <= 4 ? `<p>${esc(t)}</p>` : `<p class="${L >= 7 ? 'long2' : 'long'}">${esc(t).replace(/^([\u3005\u30F6\u30CE\u4E00-\u9FFF]+)(?=[^\u4E00-\u9FFF])/, '$1<wbr>')}</p>`; };
  // 試合の情報（会場・キックオフ・天気）
  function infoCard(s, m) {
    const i = matchInfo(s, m), icon = { sun: '☀', cloud: '☁', rain: '☂', snow: '❄' }[i.weather];
    return h(`<div class="card pad bd info"><div><span>会場</span><span>${esc(i.venue)}</span></div><div><span>キックオフ</span><span>${i.kickoff}<small class="muted">　${i.night ? 'ナイター' : 'デーゲーム'}</small></span></div><div><span>天気</span><span><span aria-hidden="true" class="wx ${i.weather}">${icon}</span> ${i.weatherName}</span></div></div>`);
  }
  const weekday = (iso) => '日月火水木金土'[new Date(...iso.split('-').map((x, i) => (i === 1 ? x - 1 : +x))).getDay()];
  // 次の試合（試合のあとはその結果）のカード
  function nextCard(s) {
    const me = s.me, played = s.phase === 'played', r = played ? C.lastResult(s) : null, m = played ? null : C.upcoming(s);
    if (!r && !m) return h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">今週の試合</p></div><p class="foot" style="margin-top:8px">${s.phase === 'done' ? '今週の試合は終わりました。' : '今週は自分のクラブの試合がありません。練習で力をつけましょう。'}</p></article>`);
    const hId = r ? r.hid : m.h, aId = r ? r.aid : m.a, home = hId === me.club, label = r ? r.label : C.matchLabel(m), date = r ? r.date : m.date;
    const note = r ? (r.min ? `${r.min}分出場・評価点 <b class="gold">${rating(r.rating)}</b>${r.g ? `・${r.g}ゴール` : ''}${r.a ? `・${r.a}アシスト` : ''}` : C.ROLE[r.role] === 'メンバー外' ? '出場なし' : C.ROLE[r.role]) + tieNote(r)
      : { week: me.inj > 0 ? 'けがのため欠場します。' : '練習のあと、試合の前の日にメンバー発表。', trained: 'メンバー発表を待っています。', announced: `メンバー発表：<b class="${ROLE_COLOR[m.role] || 'down'}">${C.ROLE[m.role]}</b>`, done: '' }[s.phase] || '';
    return h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">${played ? '試合結果' : '次の試合'}・${esc(label)}</p><p class="muted">${m?.comp && m.comp !== 'j1' && s.cups[m.comp].stages[m.si].final ? '国立競技場' : home ? 'ホーム' : 'アウェイ'}・${fmtDate(date)}</p></div>
      <div class="vs"><div class="team">${crest(hId)}${tn(hId)}</div><p class="mid ${played ? 'score' : ''}">${played ? `${r.hg} - ${r.ag}` : 'VS'}</p><div class="team r">${tn(aId)}${crest(aId)}</div></div>
      <p class="foot">${note}</p></article>`);
  }
  const tieNote = (r) => (!r?.tie ? '' : `<br>${r.tie.et ? '延長' : ''}${r.tie.pk ? `PK ${r.tie.pk[r.home ? 0 : 1] ?? ''}` : ''}${r.tie.et || r.tie.pk ? 'の末、' : ''}<b class="${r.tie.won ? 'lime' : 'down'}">${r.tie.won ? (r.tie.final ? '優勝！' : '勝ち抜け') : '敗退'}</b>`);
  function daysStrip(s) {
    const items = s.weeks[s.wk].items;
    const mineCup = s.week.results.some((x) => x.comp !== 'j1') || (s.week.cur && s.week.cur.comp !== 'j1') || (C.upcoming(s)?.comp ?? 'j1') !== 'j1';
    const hasLeague = items.some((i) => i.comp === 'j1');
    const D = [['月', '休み'], ['火', '練習'], ['水', mineCup ? '試合' : '練習'], ['木', '練習'], ['金', hasLeague ? '発表' : '練習'], ['土', hasLeague ? '試合' : '休み']];
    const cur = s.week.cur, step = s.phase === 'week' ? 1 : s.phase === 'done' ? 6 : cur ? (cur.comp === 'j1' ? (s.phase === 'trained' ? 4 : 5) : 2) : 1;
    return h(`<div class="days" aria-label="今週の予定">${D.map(([d, w], i) => `<div class="${i === step ? 'now' : i < step ? 'done' : ''} ${w === '試合' ? 'match' : ''}"><p class="d">${d}</p><p class="w">${w}</p></div>`).join('')}</div>`);
  }

  // ---- 1週間の流れ ----
  function practice() {
    const s = st(), me = s.me;
    if (me.inj > 0) { practiceResult(session.act((x) => C.train(x, 'rehab'))); return; }
    const menus = Object.entries(C.TRAINING).filter(([k]) => (me.pos === 'GK' ? ['gk', 'pass', 'physical'] : Object.keys(C.TRAINING).filter((x) => x !== 'gk')).includes(k));
    const list = h('<div class="menu"></div>');
    for (const [k, t] of menus) {
      const lv = Math.round(t.keys.reduce((a, x) => a + me.attrs[x], 0) / t.keys.length);
      const b = h(`<button><div><p class="t">${t.name}</p><p class="s">${t.keys.map((x) => JA[x]).join('・')}</p></div><p class="lv">${lv}</p></button>`);
      b.addEventListener('click', async () => {
        // ミニゲームがあるメニューは遊んで、その点数で結果を出す（src/practice）。途中でやめたらメニューに戻る
        if (onPractice && P.available(k)) { const r = await onPractice(k, st()); if (!r) { practice(); return; } practiceResult(session.act((x) => C.train(x, k, r))); return; }
        practiceResult(session.act((x) => C.train(x, k)));
      });
      list.append(b);
    }
    frame({ title: '練習', sub: `${fmtDate(C.today(s))}・今週の練習メニューを選ぶ`, back: true, nav: false,
      body: menus.some(([k]) => P.available(k))
        ? [h('<p class="muted" style="font-size:13px;line-height:1.6">メニューを選ぶと、約30秒のミニゲームが始まります。<wbr>点数で 成長ポイントと 監督の信頼度が決まります。<wbr>右の数字は、そのメニューで使う能力の平均です。</p>'), list]
        : [h('<p class="tag dim">仮</p>'), h('<p class="muted" style="font-size:13px;line-height:1.6">練習のミニゲームは次の版で入ります。<wbr>いまはメニューを選ぶと、能力とコンディションから結果が決まります。<wbr>右の数字は、そのメニューで使う能力の平均です。</p>'), list] });
  }
  function practiceResult(r) {
    const s = st();
    const foot = h('<button class="btn primary">ホームへ</button>'); foot.addEventListener('click', () => { tab = 'home'; home(); });
    if (r.menu === 'rehab') {
      frame({ title: 'リハビリ', sub: `${fmtDate(addDays(s.week.mon, 1))}・けがの回復に専念`, back: true, nav: false, foot,
        body: [h(`<article class="card pad"><p style="font-size:15px;font-weight:900">けがの回復に専念しました</p><p class="muted" style="font-size:13px;margin-top:6px;line-height:1.6">復帰まで あと${s.me.inj}週。<wbr>けがのあいだは試合に出られず、監督の信頼度が少しずつ下がります。</p></article>`),
          h(`<div class="kv"><div><p class="l">成長ポイント</p><p class="v gold">+${r.gp}</p></div><div><p class="l">監督の信頼度</p><p class="v">±0</p></div><div><p class="l">復帰まで</p><p class="v">${s.me.inj}<small class="muted" style="font-size:12px">週</small></p></div></div>`)] });
      return;
    }
    const [g, msg0] = grade(r.score), msg = r.played && r.summary ? esc(r.summary) : msg0;
    // 練習の点数が何になったかを、はっきり出す（ゆうてぃー「練習と成長のつながりがわかりづらい」）
    const two = h('<div class="two"><button class="btn" data-k="home">ホームへ</button><button class="btn primary" data-k="grow">能力を上げる</button></div>');
    $('[data-k="home"]', two).addEventListener('click', () => { tab = 'home'; home(); });
    $('[data-k="grow"]', two).addEventListener('click', () => { tab = 'player'; playerTab(); });
    const explain = h(`<article class="card pad how-grow">
      <p class="hg-t">練習の点数で、2つが決まります</p>
      <div class="hg-row"><p class="hg-k gold">成長ポイント <b>+${r.gp}</b></p><p class="hg-d">選手タブで、好きな能力を上げるのに使います。<wbr>いま <b>${s.me.gp}</b> ポイントたまっています。</p></div>
      <div class="hg-row"><p class="hg-k">監督の信頼度 <b class="${r.trust > 0 ? 'up' : r.trust < 0 ? 'down' : ''}">${sign(r.trust)}</b></p><p class="hg-d">高いほど、金曜のメンバー発表で先発に近づきます。<wbr>いま <b>${s.me.trust}</b>。</p></div>
      <p class="hg-n muted">点数が高いほど、どちらも多く増えます。</p></article>`);
    frame({ title: '練習の結果', sub: `${fmtDate(addDays(s.week.mon, 1))}・${r.name}`, back: true, nav: false, foot: two,
      body: [h(`<article class="card res-big"><div><p class="rl">監督の評価</p><p class="rt">${g}</p></div><div><p style="font-size:15px;font-weight:900">${msg}</p><p class="muted" style="font-size:12px;margin-top:4px">${r.score}点 ／ 100点</p></div></article>`),
        h(`<div class="kv"><div><p class="l">成長ポイント</p><p class="v gold">+${r.gp}</p></div><div><p class="l">監督の信頼度</p><p class="v ${r.trust > 0 ? 'up' : r.trust < 0 ? 'down' : ''}">${sign(r.trust)}</p></div><div><p class="l">コンディション</p><p class="v t" style="font-family:var(--jp);font-size:15px">${C.COND[s.me.cond]}</p></div></div>`),
        explain,
        ...(r.inj ? [h(`<article class="card pad"><p class="down" style="font-weight:900">練習中にけがをしました（全治${r.inj}週間）</p></article>`)] : [])] });
  }
  function announce() {
    const s = st(), role = session.act(C.announce), m = s.week.cur, opp = m.h === s.me.club ? m.a : m.h;
    const why = role === 'start' ? `同じポジションで ${m.rank}番手。先発の枠（${m.slots}人）に入りました。` : role === 'bench' ? `同じポジションで ${m.rank}番手。途中から出られるかもしれません。`
      : role === 'inj' ? 'けがのため欠場します。' : role === 'susp' ? '出場停止のため欠場します。' : `同じポジションで ${m.rank}番手。練習と試合で信頼度を上げましょう。`;
    let foot;
    if (onPlayMatch && ['start', 'bench'].includes(role)) {
      // 3Dの試合で自分を操作する（ベンチは出番から）。「結果だけ見る」はいままでの簡易試合
      foot = h(`<div class="two"><button class="btn" data-k="auto">結果だけ見る</button><button class="btn primary" data-k="live">${role === 'start' ? '試合をする' : 'ベンチから試合へ'}</button></div>`);
      $('[data-k="auto"]', foot).addEventListener('click', match);
      $('[data-k="live"]', foot).addEventListener('click', live);
    } else { foot = h(`<button class="btn primary">${role === 'out' ? '試合をスタンドで見る' : ['inj', 'susp'].includes(role) ? '試合の結果を見る' : '試合へ'}</button>`); foot.addEventListener('click', match); }
    frame({ title: 'メンバー発表', sub: `${fmtDate(C.today(s))}・${esc(C.matchLabel(m))} ${esc(club(opp).short)}戦`, back: true, nav: false, foot,
      body: [h(`<article class="card big-role"><p class="muted" style="font-size:13px">${esc(C.fullName(s.me))}</p><p class="r ${ROLE_COLOR[role] || 'down'}">${C.ROLE[role]}</p><p class="why">${why}</p></article>`), nextCard(s), infoCard(s, m)] });
  }
  // 試合（3D）：試合エンジンで自分を操作する（main.js の playCareerMatch）。終わったら、その結果で記録・信頼度・成長を決める
  async function live() {
    let eng = null;
    try { eng = await onPlayMatch(st()); } catch (e) { console.error(e); }
    if (!eng) return match();                                   // 始められなかった：簡易試合で
    const r = session.act((x) => C.playRound(x, eng));
    if (eng.noEntry) { toast('今日は出番がありませんでした'); return match(true, r); }
    result(r);
  }
  // 試合（簡易）：結果はその場で決まり、時計を進めながら出来事を見せる。画面をタップすると最後まで
  function match(_, done0) {
    const s = st(), r = done0 || session.act(C.playRound), me = s.me, name = C.fullName(me);
    const ev = [{ m: 0, t: 'キックオフ' }, { m: 45, t: '前半終了' }, { m: 90, t: '試合終了', end: 1 }];
    if (r.role === 'bench' && r.on != null) ev.push({ m: r.on, t: `${name}がピッチへ（途中出場）`, me: 1 });
    if (r.role === 'start' && r.off < 90) ev.push({ m: r.off, t: `${name}が交代でベンチへ`, me: 1 });
    if (r.yellow) ev.push({ m: r.on != null ? Math.min(89, (r.on || 0) + 9 + ((r.r || 3) * 7) % Math.max(1, r.min - 10)) : 50, t: `${name}に警告`, me: 1 });
    if (r.inj) ev.push({ m: Math.max((r.on || 0) + 1, (r.off || 90) - 1), t: `${name}が負傷`, me: 1 });
    let hg = 0, ag = 0;
    for (const g of r.goals) {
      const mySide = g.side === 'my', isHome = mySide === r.home, team = club(mySide ? me.club : r.opp);
      ev.push({ m: g.m, goal: isHome ? 'h' : 'a', t: `ゴール ${esc(team.short)}${g.s ? `：<span class="nb">${esc(who(s, g.s))}</span>` : ''}${g.a ? `<wbr>（アシスト <span class="nb">${esc(who(s, g.a))}</span>）` : ''}`, me: g.s === 'me' || g.a === 'me' ? 1 : 0, opp: !mySide });
    }
    if (r.tie && (r.tie.et || r.tie.pk)) ev.push({ m: 120, t: `${r.tie.et ? `延長 ${r.tie.et[0]}-${r.tie.et[1]}` : ''}${r.tie.pk ? `${r.tie.et ? '・' : ''}PK ${r.tie.pk[0]}-${r.tie.pk[1]}` : ''}`, end: 1 });
    ev.sort((a, b) => a.m - b.m || (a.end ? 1 : 0) - (b.end ? 1 : 0) || (a.goal ? 1 : 0) - (b.goal ? 1 : 0));
    const feed = h('<div class="feed" aria-live="polite"></div>');
    const head = h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">${esc(r.label)}</p><p class="tag dim">簡易試合</p></div>
      <div class="vs"><div class="team">${crest(r.hid)}${tn(r.hid)}</div><p class="mid score" id="sc">0 - 0</p><div class="team r">${tn(r.aid)}${crest(r.aid)}</div></div><p class="clock" id="clk">0'</p></article>`);
    const foot = h('<button class="btn">とばす</button>');
    const el = frame({ title: '試合', sub: `${fmtDate(r.date)}・${r.role === 'out' ? 'スタンドで観戦' : C.ROLE[r.role]}`, nav: false, foot, body: [head, feed] });
    $('.cv-head .icon-btn', el).remove();
    const last = Math.max(90, ...ev.map((e) => e.m));
    let shown = 0, t0 = performance.now(), done = false, raf = 0;
    const DUR = 7000;
    const tick = () => {
      const m = Math.min(last, Math.floor(((performance.now() - t0) / DUR) * 90));
      while (shown < ev.length && ev[shown].m <= m) {
        const e = ev[shown++]; if (e.goal === 'h') hg++; if (e.goal === 'a') ag++;
        feed.prepend(h(`<div class="${e.me ? 'me-ev' : e.opp ? 'opp-ev' : ''}"><span class="m">${e.m >= 120 ? '延長' : `${e.m}'`}</span><span>${e.t}</span></div>`));
      }
      $('#sc', head).textContent = `${hg} - ${ag}`; $('#clk', head).textContent = m >= 90 ? '試合終了' : `${m}'`;
      if (m >= last && shown >= ev.length) return finish();
      raf = requestAnimationFrame(tick);
    };
    const finish = () => { if (done) return; done = true; cancelAnimationFrame(raf); foot.textContent = '試合結果へ'; foot.classList.add('primary'); };
    foot.addEventListener('click', () => { if (!done) { t0 = -1e9; tick(); } else result(r); });
    raf = requestAnimationFrame(tick);
  }
  function result(r) {
    const s = st(), my = r.home ? [r.hg, r.ag] : [r.ag, r.hg];
    const res = r.tie ? (r.tie.won ? (r.tie.final ? '優勝' : '勝ち抜け') : '敗退') : my[0] > my[1] ? '勝ち' : my[0] < my[1] ? '負け' : '引き分け';
    const body = [h(`<article class="card next"><div class="top"><p class="lime" style="font-weight:700">${esc(r.label)}・${res}</p><p class="muted">${r.home ? 'ホーム' : 'アウェイ'}</p></div>
      <div class="vs"><div class="team">${crest(r.hid)}${tn(r.hid)}</div><p class="mid score">${r.hg} - ${r.ag}</p><div class="team r">${tn(r.aid)}${crest(r.aid)}</div></div>${r.tie ? `<p class="foot">${tieNote(r).replace('<br>', '')}</p>` : ''}</article>`)];
    if (r.min > 0) {
      body.push(h(`<article class="card res-big"><div><p class="rl">評価点</p><p class="rt">${rating(r.rating)}</p></div><div><p style="font-size:15px;font-weight:900">${r.rating == null ? '出場が短いので評価なし' : r.rating >= 7.5 ? 'すばらしい出来' : r.rating >= 6.5 ? '良い出来' : r.rating >= 5.8 ? 'まずまず' : '悔しい出来'}</p><p class="muted" style="font-size:12px;margin-top:4px">${C.ROLE[r.role]}・${r.min}分出場</p></div></article>`));
    } else body.push(h(`<article class="card pad"><p style="font-weight:900">${r.role === 'bench' ? 'ベンチから見守った（出場なし）' : r.role === 'inj' ? 'けがで欠場した' : r.role === 'susp' ? '出場停止で欠場した' : 'スタンドから見守った'}</p></article>`));
    body.push(h(`<div class="kv"><div><p class="l">ゴール・アシスト</p><p class="v">${r.g}・${r.a}</p></div><div><p class="l">監督の信頼度</p><p class="v ${r.dTrust > 0 ? 'up' : r.dTrust < 0 ? 'down' : ''}">${sign(r.dTrust)}</p></div><div><p class="l">成長ポイント</p><p class="v gold">+${r.gp}</p></div></div>`));
    if (r.inj) body.push(h(`<article class="card pad"><p class="down" style="font-weight:900">けがをしました（全治${r.inj}週間）</p></article>`));
    for (const n of r.skills || []) body.push(h(`<article class="card pad" style="border-color:var(--gold)"><p class="tag gold">スキル</p><p style="font-size:16px;font-weight:900;margin-top:8px">「${esc(n)}」を覚えました</p></article>`));
    if (r.breakdown.length && r.min > 0) {
      body.push(h('<p class="sec">評価点の内訳（6.0 から）</p>'));
      body.push(h(`<div class="card pad bd">${r.breakdown.slice(0, 10).map((b) => `<div><span>${b.label}${b.n > 1 ? ` ×${b.n}` : ''}</span><span class="x ${b.v > 0 ? 'up' : 'down'}">${b.v > 0 ? '+' : '−'}${Math.abs(b.v).toFixed(2)}</span></div>`).join('')}</div>`));
    }
    const others = C.othersOf(s, r).filter((x) => x.hg != null);
    if (others.length) body.push(h(`<p class="sec">${r.comp === 'j1' ? '他会場の結果' : `${esc(r.label.replace(/（.*）/, ''))}のほかの試合`}</p>`), h(`<div class="card pad others">${others.slice(0, 12).map((x) => `<div><span class="h">${esc(club(x.h).short)}</span><span class="s">${x.hg} - ${x.ag}</span><span class="a">${esc(club(x.a).short)}</span></div>`).join('')}</div>`));
    const foot = h('<button class="btn primary">ホームへ</button>'); foot.addEventListener('click', () => { tab = 'home'; home(); });
    frame({ title: '試合結果', sub: `${fmtDate(r.date)}・${esc(club(r.opp).short)}戦`, back: true, nav: false, foot, body });
  }

  // ---- 選手：能力と成長 ----
  function playerTab() {
    const s = st(), me = s.me, pos = POSITIONS.find((x) => x.id === me.pos);
    const top = shownAttrs(me.pos).map((k) => [k, weightOf(k, me.pos)]).sort((a, b) => b[1] - a[1]).slice(0, 5).map((x) => x[0]);
    const gpBox = h(`<article class="card pad gp"><div><p class="muted" style="font-size:12px">成長ポイント</p><p class="v">${me.gp}</p></div><p class="muted" style="font-size:12px;line-height:1.6;text-align:right">能力を1上げるのに<wbr>${COST[0]}〜${COST[4]}ポイント。<wbr>高い能力ほど多く要ります。</p></article>`);
    const body = [h(`<article class="card me-card"><div class="me-band" style="${band(me.club)}"><div class="no">${me.num}</div><div class="who"><p class="meta">${pos.id}・${pos.name}・${me.age}歳・${me.height}cm・${me.foot === 'L' ? '左足' : '右足'}</p><p class="name">${esc(C.fullName(me))}</p></div><div class="ovr"><p class="l">総合</p><p class="v">${me.ovr}</p></div></div>
      <p class="me-note" style="padding-top:12px">契約 残り${Math.max(0, me.contract.years)}年・年俸 ${yen(me.contract.salary)}${me.loan ? `・${esc(club(me.loan.from).short)}から期限付き移籍中` : ''}${me.wantMove ? '・移籍希望を出しています' : ''}</p></article>`), gpBox];
    const keys = new Set(shownAttrs(me.pos));
    const groups = me.pos === 'GK' ? [GROUPS[4], ...GROUPS.slice(0, 4)] : GROUPS.slice(0, 4);
    for (const [gname, ks] of groups) {
      const list = ks.filter((k) => keys.has(k)); if (!list.length) continue;
      body.push(h(`<p class="sec">${gname}</p>`));
      const box = h('<div class="card pad attrs"></div>');
      for (const k of list) {
        const v = me.attrs[k], cost = costFor(k, v, me.pos), lock = C.locked(me, k);
        const note = lock ? `<small>${C.AGE_LOCK}歳からは上がらない</small>` : top.includes(k) ? '<small>総合力によく効く</small>' : '';
        const row = h(`<div class="attr"><p class="n">${JA[k]}${note}</p><p class="v">${v}</p><button class="btn small grow" ${me.gp >= cost && v < 99 && !lock ? '' : 'disabled'} aria-label="${JA[k]}を1上げる（${cost}ポイント）">${lock ? '<small>—</small>' : `<small>${cost}pt</small><b>+1</b>`}</button></div>`);
        $('button', row).addEventListener('click', () => { const y = $('.cv-body', root).scrollTop, n = me.skills.length; if (session.act((x) => C.grow(x, k))) { playerTab(); $('.cv-body', root).scrollTop = y; if (st().me.skills.length > n) toast(`スキル「${skillOf(st().me.skills.at(-1)).name}」を覚えました`); } });
        box.append(row);
      }
      body.push(box);
    }
    // スキル：覚えたものと、次に覚えられそうなもの（近い順に3つ）
    body.push(h('<p class="sec">スキル</p>'));
    const mine = me.skills.map(skillOf).filter(Boolean), next = skillsFor(me.pos).filter((x) => !me.skills.includes(x.id)).map((x) => [x, progress(me, x)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
    body.push(h(`<div class="card pad skills">${mine.length ? mine.map((x) => `<div class="sk got"><p class="n">${x.name}</p><p class="d">${x.desc}</p></div>`).join('') : '<p class="muted" style="font-size:13px;margin:0">まだありません。<wbr>能力と出場数が条件に届くと覚えます。</p>'}
      ${next.length ? `<p class="sk-h">次に覚えられそう</p>${next.map(([x, p]) => `<div class="sk"><p class="n">${x.name}<span class="pct">${Math.round(p * 100)}%</span></p><p class="d">${condText(x)}</p></div>`).join('')}` : ''}
      <p class="sk-note">スキルは3Dの試合（次の段階）から効きます。</p></div>`));
    frame({ title: '選手', sub: `${esc(club(me.club).name)}・背番号 ${me.num}`, body });
  }

  // ---- 順位・ランキング・日程 ----
  function tableTab() {
    const s = st(), me = s.me;
    const tabs = h('<div class="tabs" role="group" aria-label="表の切り替え"></div>');
    for (const [id, label] of [['table', '順位'], ['goals', '得点'], ['assists', 'アシスト'], ['cups', 'カップ'], ['fixtures', '日程']]) {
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
        ${mine.map((f) => { const hm = f.h === me.club, op = hm ? f.a : f.h, lg = s.log.find((x) => x.comp === 'j1' && x.r === f.r); const sc = f.hg == null ? '' : hm ? `${f.hg}-${f.ag}` : `${f.ag}-${f.hg}`; const w = f.hg == null ? '' : (hm ? f.hg - f.ag : f.ag - f.hg) > 0 ? 'up' : (hm ? f.hg - f.ag : f.ag - f.hg) < 0 ? 'down' : '';
          return `<tr class="${f.r === s.round && s.phase !== 'seasonEnd' ? 'mine' : ''}"><td>${f.r}</td><td class="name">${chip(op)}${esc(club(op).short)}<small>${hm ? 'ホーム' : 'アウェイ'}</small></td><td>${f.date.slice(5).replace('-', '/')}</td><td class="${w}">${sc}</td><td>${lg ? rating(lg.rating) : ''}</td></tr>`; }).join('')}</tbody></table></div>`));
    } else if (tsub === 'cups') {
      // 勝ち上がり：ステージごとに、組み合わせと結果（自分のクラブは光らせる）
      for (const comp of ['emperor', 'levain']) {
        const cup = s.cups[comp], champ = cup.stages.at(-1).ties?.[0]?.w;
        body.push(h(`<p class="sec">${C.COMP[comp]}${champ ? `・優勝 <span class="gold">${esc(club(champ).short)}</span>` : ''}</p>`));
        const box = h('<div class="card pad" style="padding:6px 12px"></div>');
        for (const st2 of [...cup.stages].reverse()) {
          if (!st2.ties) continue;
          const ties = [...st2.ties].sort((x, y) => ((y.a === me.club || y.b === me.club) - (x.a === me.club || x.b === me.club)));
          const show = ties.slice(0, st2.ties.length > 8 ? 4 : 8);
          box.append(h(`<p class="muted" style="font-size:11px;font-weight:700;margin:8px 0 2px">${st2.name}・${st2.dates.map((d) => d.slice(5).replace('-', '/')).join('、')}${st2.ties.length > show.length ? `（${st2.ties.length}試合のうち${show.length}）` : ''}</p>`));
          for (const t of show) {
            const done = t.legs.every((l) => l.hg != null), mine = t.a === me.club || t.b === me.club;
            const sc = t.legs.map((l) => (l.hg == null ? '' : `${l.h === t.a ? l.hg : l.ag}-${l.h === t.a ? l.ag : l.hg}`)).filter(Boolean).join(' / ');
            box.append(h(`<div class="cup-tie ${mine ? 'mine' : ''}"><span class="${t.w === t.a ? 'w' : ''}">${esc(club(t.a).short)}</span><span class="s">${done ? sc : 'vs'}${t.pk ? ` PK${t.pk[0]}-${t.pk[1]}` : t.et ? ' 延長' : ''}</span><span class="${t.w === t.b ? 'w' : ''}">${esc(club(t.b).short)}</span></div>`));
          }
        }
        body.push(box);
      }
    } else {
      const k = tsub === 'goals' ? 0 : 1, rk = C.scorers(s, k, 20);
      const label = k ? 'アシスト' : '得点';
      body.push(rk.length ? h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>#</th><th class="name">選手</th><th>${label}</th><th>${k ? '得点' : 'アシスト'}</th></tr></thead><tbody>
        ${rk.map((x, i) => `<tr class="${x.id === 'me' ? 'mine' : ''}"><td>${i + 1}</td><td class="name">${esc(who(s, x.id))}<small>${esc(club(x.id === 'me' ? me.club : player(x.id).club).short)}</small></td><td class="pts">${k ? x.a : x.g}</td><td>${k ? x.g : x.a}</td></tr>`).join('')}</tbody></table></div>`)
        : h('<p class="muted" style="font-size:13px">まだ記録がありません。</p>'));
    }
    frame({ title: '順位・日程', sub: tsub === 'cups' ? '天皇杯・ルヴァンカップの勝ち上がり' : `J1 第${Math.min(s.round, 38)}節まで`, body });
  }

  function newsTab() {
    const s = st();
    const body = s.news.length ? s.news.map((n) => h(`<div class="news"><span class="dt">${fmtDate(n.date)}</span>${esc(n.text)}</div>`)) : [h('<p class="muted" style="font-size:13px">ニュースはまだありません。</p>')];
    frame({ title: 'ニュース', sub: 'クラブ・大会・自分の知らせ', body });
  }

  function recordTab() {
    const s = st(), me = s.me, avg = (x) => { const v = C.avgRating(x); return v == null ? '—' : v.toFixed(2); };
    const kv = (x) => `<div class="kv"><div><p class="l">出場（先発）</p><p class="v">${x.apps}<small class="muted" style="font-size:13px">（${x.starts}）</small></p></div><div><p class="l">ゴール</p><p class="v">${x.g}</p></div><div><p class="l">アシスト</p><p class="v">${x.a}</p></div><div><p class="l">出場時間</p><p class="v">${x.min}<small class="muted" style="font-size:12px">分</small></p></div><div><p class="l">平均評価点</p><p class="v gold">${avg(x)}</p></div><div><p class="l">警告</p><p class="v">${x.yellow}</p></div></div>`;
    const log = s.log.filter((x) => x.min > 0).slice(-15).reverse();
    const body = [h('<p class="sec">今季の J1</p>'), h(kv(me.season))];
    if (me.cup.apps) body.push(h('<p class="sec">今季のカップ戦</p>'), h(kv(me.cup)));
    body.push(h('<p class="sec">通算（すべての大会）</p>'), h(kv(me.career)));
    if (me.awards.length) body.push(h('<p class="sec">タイトル・表彰</p>'), h(`<div class="card pad bd">${[...me.awards].reverse().map((a) => `<div><span>${a.title ? '<b class="gold">' : ''}${esc(a.name)}${a.title ? '</b>' : ''}</span><span class="muted">${a.year % 100}/${(a.year + 1) % 100}</span></div>`).join('')}</div>`));
    if (me.history.length) body.push(h('<p class="sec">シーズンごと（J1）</p>'), h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>季</th><th class="name">クラブ</th><th>順位</th><th>試合</th><th>G・A</th><th>評価</th><th>総合</th></tr></thead><tbody>
      ${[...me.history].reverse().map((x) => `<tr><td style="font-size:11px;white-space:nowrap">${x.year % 100}/${(x.year + 1) % 100}</td><td class="name">${chip(x.club)}${esc(club(x.club).short)}</td><td>${x.rank}</td><td>${x.apps}</td><td>${x.g}・${x.a}</td><td class="pts">${x.avg == null ? '—' : x.avg.toFixed(2)}</td><td>${x.ovr}</td></tr>`).join('')}</tbody></table></div>`));
    body.push(h('<p class="sec">最近の出場</p>'));
    body.push(log.length ? h(`<div class="card pad" style="padding:4px 8px"><table class="list"><thead><tr><th>大会</th><th class="name">相手</th><th>結果</th><th>分</th><th>G・A</th><th>評価</th></tr></thead><tbody>
      ${log.map((x) => { const my = x.home ? x.hg : x.ag, op = x.home ? x.ag : x.hg; return `<tr><td style="width:auto;font-size:11px">${x.comp === 'j1' ? x.r : x.comp === 'levain' ? 'ル' : '天'}</td><td class="name">${chip(x.opp)}${esc(club(x.opp).short)}</td><td class="${my > op ? 'up' : my < op ? 'down' : ''}">${my}-${op}</td><td>${x.min}</td><td>${x.g}・${x.a}</td><td class="pts">${rating(x.rating)}</td></tr>`; }).join('')}</tbody></table>
      <p class="muted" style="font-size:11px;padding:6px 4px">数字＝J1の節、ル＝ルヴァンカップ、天＝天皇杯</p></div>`)
      : h('<p class="muted" style="font-size:13px">まだ出場がありません。</p>'));
    frame({ title: '記録', sub: `${esc(C.fullName(me))}・${s.year % 100}/${(s.year + 1) % 100}シーズン`, body });
  }

  home();   // 関数式（dateTitle など）を定義し終えてから描く
}
