// セーブの3枠を選ぶシート。mode：'new'（新しく始める枠。使っている枠は上書きの確認）| 'load'（続きから。ファイルからの読みこみも）| 'export'（ファイルに書き出す）
import { h, sheet, toast, ask } from '../ui.js';
import clubs from '../data/clubs.json';
import { editClubs } from '../edit.js';
import * as S from '../career/save.js';
import './career.css';

const short = (id) => editClubs(clubs).find((c) => c.id === id)?.short ?? '';
const when = (at) => { const d = new Date(at); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const ss = (y) => `${y % 100}/${(y + 1) % 100}`;
const desc = (x) => (x.phase === 'offers' ? '入団先を選ぶところ' : x.phase === 'seasonEnd' ? `${ss(x.year)}シーズン終了` : x.phase === 'offseason' ? `${ss(x.year)}シーズンの前` : x.phase === 'retired' ? '引退' : `${ss(x.year)}シーズン・第${x.round}節`);

export function pickSlot(mode) {
  return new Promise(async (resolve) => {
    let done = false; const finish = (v) => { if (done) return; done = true; close(); resolve(v); };
    const list = await S.listSlots();
    const body = h('<div></div>');
    const lead = { new: '新しい選手を作る枠を選んでください。', load: '続きから遊ぶ枠を選んでください。', export: '書き出す枠を選んでください。<wbr>ファイルは、ほかの端末の「続きから」→「ファイルから読みこむ」で使えます。' }[mode];
    body.append(h(`<p class="muted" style="font-size:13px;line-height:1.6;margin:0 0 12px;word-break:keep-all">${lead}</p>`));
    const box = h('<div class="slots"></div>'); body.append(box);
    for (const x of list) {
      const b = h(x.empty
        ? `<button class="slot empty" ${mode !== 'new' ? 'disabled' : ''}><div><p class="t">空き</p><p class="s">セーブデータなし</p></div><p class="n">枠 ${x.slot}</p></button>`
        : `<button class="slot"><div><p class="t">${x.name}</p><p class="s">${short(x.club) || 'クラブ未定'}・${x.pos}・総合${x.ovr}・${desc(x)}<br>${when(x.at)} にセーブ</p></div><p class="n">枠 ${x.slot}</p></button>`);
      b.addEventListener('click', async () => {
        if (mode === 'export') { const st = await S.loadSlot(x.slot); if (st) toast(`${S.exportFile(st)} を保存しました`); return; }
        if (mode === 'new' && !x.empty && !(await ask('上書きの確認', `枠 ${x.slot} の「${x.name}」のデータは消えます。<wbr>新しい選手を作りますか？`, '上書きする', true))) return;
        finish(x.slot);
      });
      box.append(b);
    }
    if (mode === 'load') {
      const file = h('<input type="file" accept="application/json,.json" hidden>');
      const b = h('<button class="btn small" style="margin-top:14px;width:100%">ファイルから読みこむ</button>');
      b.addEventListener('click', () => file.click());
      file.addEventListener('change', async () => {
        const f = file.files[0]; if (!f) return;
        try {
          const st = await S.importFile(f);
          const empty = list.find((x) => x.empty) || list.slice().sort((a, b) => a.at - b.at)[0];
          if (!empty.empty && !(await ask('上書きの確認', `空いている枠がないので、いちばん古い枠 ${empty.slot}（${empty.name}）に上書きします。<wbr>よろしいですか？`, '上書きする', true))) return;
          await S.saveSlot(empty.slot, st); toast(`枠 ${empty.slot} に読みこみました`); finish(empty.slot);
        } catch (e) { toast(e.message || '読みこめませんでした'); }
      });
      body.append(b, file);
    }
    const close = sheet({ new: '新しく始める', load: '続きから', export: 'セーブの書き出し' }[mode], body, () => { if (!done) { done = true; resolve(null); } });
  });
}
