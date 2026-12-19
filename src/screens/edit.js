// エディット：一括（実名／架空・背中の名前を出すか）、クラブ名、選手名と利き足と背中の表記。端末に保存して、すべてのセーブに効く
import { h, sheet, toast, ask, segmented } from '../ui.js';
import { loadEdit, saveEdit, resetEdit, isEdited, FICT_CLUBS, fictName, editClubs, editPlayers } from '../edit.js';
import { cleanBack } from '../backname.js';
import clubsRaw from '../data/clubs.json';
import './career.css';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FOOT = [['右', '右'], ['左', '左'], ['両', '両足']];
let lastClub = clubsRaw[0].id, lastTab = 'bulk';

export async function openEdit() {
  const players = (await import('../data/players.json')).default;
  const body = h('<div class="edit"></div>'), view = h('<div class="edit-view"></div>');
  const tabs = h('<div class="tabs" role="tablist" aria-label="エディットの種類"></div>');
  for (const [k, label] of [['bulk', 'まとめて'], ['club', 'クラブ'], ['player', '選手']]) {
    const b = h(`<button role="tab" aria-pressed="${k === lastTab}">${label}</button>`);
    b.addEventListener('click', () => { lastTab = k; tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); });
    tabs.append(b);
  }
  body.append(h('<p class="muted edit-lead">名前を変えても、セーブはそのまま遊べます。<wbr>すべてのセーブに効きます。</p>'), tabs, view);
  const draw = () => { view.replaceChildren(); ({ bulk, club: clubList, player: playerList })[lastTab](); };
  // 背中の名前は同じクラブの重なりで決まるので、クラブごとに当てる
  const clubPlayers = (club, x = loadEdit()) => editPlayers(players.filter((q) => q.club === club), x);

  function bulk() {
    const e = loadEdit();
    const row = (label, note, key) => {
      const r = h(`<div class="set-row"><p class="set-label">${label}</p></div>`);
      r.append(segmented(label, [[false, '実名'], [true, '架空']], e[key], (v) => { saveEdit({ ...loadEdit(), [key]: v }); toast(v ? `${label}を架空にしました` : `${label}を実名に戻しました`); draw(); }));
      r.append(h(`<p class="set-note">${note}</p>`)); view.append(r);
    };
    const c0 = clubsRaw[0], p0 = players.find((p) => /^[゠-ヿ\s・]+$/.test(p.name)) || players[1];
    row('選手名', `例：${esc(players[0].name)} → ${esc(fictName(players[0].id, players[0].name))}、${esc(p0.name)} → ${esc(fictName(p0.id, p0.name))}`, 'fictPlayers');
    row('クラブ名', `例：${esc(c0.name)} → ${esc(FICT_CLUBS[c0.id][0])}。<wbr>クラブカラーはそのまま`, 'fictClubs');
    const r = h('<div class="set-row"><p class="set-label">背中の名前</p></div>');
    r.append(segmented('背中の名前', [[false, '出す'], [true, '出さない']], !!e.noBack, (v) => { saveEdit({ ...loadEdit(), noBack: v }); toast(v ? '背中の名前を出さないようにしました' : '背中の名前を出すようにしました'); draw(); }));
    r.append(h('<p class="set-note">Jリーグ公式の英語表記の姓（HAYAKAWA など）。<wbr>同じクラブに同じ姓がいると、<wbr>「Y.SUZUKI」のように<wbr>名の頭文字をつけます。<wbr>背番号はいつも出ます</p>'));
    view.append(r);
    view.append(h('<p class="set-note" style="margin-top:12px">ひとりずつ直した名前は、まとめての切り替えより優先します。<wbr>ゲームの中で入った新人は、はじめから架空の名前です。</p>'));
    const reset = h(`<button class="btn small" style="width:100%;margin-top:14px" ${isEdited() ? '' : 'disabled'}>すべて元に戻す</button>`);
    reset.addEventListener('click', async () => { if (await ask('元に戻す', 'まとめての切り替えと、ひとりずつ直した名前・利き足・背中の表記を、<wbr>すべて元のデータに戻します。', '元に戻す', true)) { resetEdit(); toast('元に戻しました'); draw(); } });
    view.append(reset);
  }

  function clubList() {
    const e = loadEdit(), list = h('<div class="slots"></div>');
    for (const c of editClubs(clubsRaw, e)) {
      const own = e.clubs[c.id], b = h(`<button class="slot edit-item"><div><p class="t"><span class="dot" style="background:${c.colors[0]}"></span>${esc(c.name)}</p><p class="s">略称 ${esc(c.short)}${own ? '・直した名前' : ''}</p></div><p class="n">›</p></button>`);
      b.addEventListener('click', () => editClub(c.id));
      list.append(b);
    }
    view.append(list);
  }
  function editClub(id) {
    const raw = clubsRaw.find((c) => c.id === id), cur = editClubs([raw])[0], e = loadEdit();
    const f = h(`<div class="edit-form"><p class="set-label">正式な名前</p><input class="inp" maxlength="16" autocomplete="off" value="${esc(cur.name)}" aria-label="正式な名前">
      <p class="set-label" style="margin-top:14px">略称（順位表や日程に出る。6文字まで）</p><input class="inp" maxlength="6" autocomplete="off" value="${esc(cur.short)}" aria-label="略称">
      <p class="set-note">元の名前：${esc(raw.name)}（${esc(raw.short)}）</p>
      <div class="edit-btns"><button class="btn small" ${e.clubs[id] ? '' : 'disabled'}>元に戻す</button><button class="btn small primary">保存する</button></div></div>`);
    const [name, short] = f.querySelectorAll('input'), [undo, ok] = f.querySelectorAll('.edit-btns button');
    const close = sheet('クラブ名を直す', f);
    ok.addEventListener('click', () => {
      const n = name.value.trim(), s = short.value.trim(), x = loadEdit(), clubs = { ...x.clubs };
      if (!n || !s) { toast('名前と略称を入れてください'); return; }
      const base = editClubs([raw], { ...x, clubs: {} })[0];   // まとめての切り替えだけを当てた名前と同じなら、直した名前として持たない
      if (n === base.name && s === base.short) delete clubs[id]; else clubs[id] = { name: n, short: s };
      saveEdit({ ...x, clubs }); toast('保存しました'); close(); draw();
    });
    undo.addEventListener('click', () => { const x = loadEdit(), clubs = { ...x.clubs }; delete clubs[id]; saveEdit({ ...x, clubs }); toast('元に戻しました'); close(); draw(); });
  }

  function playerList() {
    const e = loadEdit(), clubs = editClubs(clubsRaw, e);
    const sel = h(`<select class="inp sel" aria-label="クラブ">${clubs.map((c) => `<option value="${c.id}" ${c.id === lastClub ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>`);
    sel.addEventListener('change', () => { lastClub = sel.value; draw(); });
    const list = h('<div class="edit-players"></div>');
    const backs = new Map(clubPlayers(lastClub, e).map((q) => [q.id, q.back]));
    for (const p of players.filter((x) => x.club === lastClub).sort((a, b) => a.num - b.num)) {
      const o = e.players[p.id] || {}, name = o.name || (e.fictPlayers ? fictName(p.id, p.name) : p.name), foot = o.foot || p.foot;
      const bk = backs.get(p.id);
      const b = h(`<button class="edit-row"><span class="no">${p.num}</span><span class="nm"><b class="nb">${esc(name)}</b>${name !== p.name ? `<small class="muted nb">${esc(p.name)}</small>` : ''}<small class="bk nb${o.back ? ' lime' : ''}">${bk ? esc(bk) : '背中なし'}</small></span><span class="ps">${esc(p.pos_detail || p.pos)}</span><span class="ft${o.foot ? ' lime' : ''}">${foot === '両' ? '両足' : `${foot}足`}</span><span class="ar">›</span></button>`);
      b.addEventListener('click', () => editPlayer(p));
      list.append(b);
    }
    view.append(sel, list);
  }
  function editPlayer(p) {
    const e = loadEdit(), o = e.players[p.id] || {};
    let foot = o.foot || p.foot;
    const cur = o.name || (e.fictPlayers ? fictName(p.id, p.name) : p.name);
    // 背中の表記：自分で入れなければ名前から（実名は公式の英語表記、直した名前・架空の名前は読み。読めない漢字は空）
    const autoBack = (n) => { const x = loadEdit(), ps = { ...x.players }, base = x.fictPlayers ? fictName(p.id, p.name) : p.name; ps[p.id] = n && n !== base ? { name: n } : {}; return clubPlayers(p.club, { ...x, players: ps }).find((q) => q.id === p.id)?.back || ''; };
    const f = h(`<div class="edit-form"><p class="set-label">名前（姓と名のあいだは空白）</p><input class="inp" maxlength="16" autocomplete="off" value="${esc(cur)}" aria-label="名前">
      <p class="set-label" style="margin-top:14px">背中の表記（英字で15文字まで）</p><input class="inp" maxlength="15" placeholder="例：YAMADA" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" lang="en" value="${esc(o.back || autoBack(cur))}" aria-label="背中の表記">
      <p class="set-label" style="margin-top:14px">利き足</p><div class="foot"></div>
      <p class="set-note">元のデータ：${esc(p.name)}（${esc(p.en || '')}）・背番号 ${p.num}・${esc(p.pos_detail)}。<wbr>利き足は公式のデータにないので、全員「右」にしてあります。</p>
      <div class="edit-btns"><button class="btn small" ${e.players[p.id] ? '' : 'disabled'}>元に戻す</button><button class="btn small primary">保存する</button></div></div>`);
    f.querySelector('.foot').append(segmented('利き足', FOOT, foot, (v) => { foot = v; }));
    const [name, back] = f.querySelectorAll('input'), [undo, ok] = f.querySelectorAll('.edit-btns button');
    let touched = false;   // 背中の表記を自分で直したか（直していなければ、名前に合わせて変わる）
    name.addEventListener('input', () => { if (!touched && !o.back) back.value = autoBack(name.value.trim().replace(/\s+/g, ' ')); });
    // 日本語の入力（変換中）に value を書きかえると、iPhone では確定のたびに文字が増える → 変換中はさわらない
    const fixBack = () => { const v = cleanBack(back.value); if (v !== back.value) back.value = v; };
    back.addEventListener('input', (ev) => { touched = true; if (!ev.isComposing) fixBack(); });
    back.addEventListener('compositionend', () => setTimeout(fixBack, 0));
    back.addEventListener('blur', fixBack);
    const close = sheet('選手を直す', f);
    ok.addEventListener('click', () => {
      const n = name.value.trim().replace(/\s+/g, ' '), x = loadEdit(), ps = { ...x.players }, auto = x.fictPlayers ? fictName(p.id, p.name) : p.name;
      if (!n) { toast('名前を入れてください'); return; }
      const v = {}; if (n !== auto) v.name = n; if (foot !== p.foot) v.foot = foot;
      const bt = cleanBack(back.value).trim();
      if (touched ? bt && bt !== autoBack(n) : o.back) v.back = touched ? bt : o.back;
      if (Object.keys(v).length) ps[p.id] = v; else delete ps[p.id];
      saveEdit({ ...x, players: ps }); toast('保存しました'); close(); draw();
    });
    undo.addEventListener('click', () => { const x = loadEdit(), ps = { ...x.players }; delete ps[p.id]; saveEdit({ ...x, players: ps }); toast('元に戻しました'); close(); draw(); });
  }

  draw();
  sheet('エディット', body);
}
