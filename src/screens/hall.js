// 殿堂：引退した選手の一覧（セーブの枠とは別に、端末に残る）
import { h, sheet } from '../ui.js';
import clubs from '../data/clubs.json';
import { editClubs } from '../edit.js';
import { listHall } from '../career/save.js';
import './career.css';

const short = (id) => editClubs(clubs).find((c) => c.id === id)?.short ?? '';
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export async function openHall() {
  const list = await listHall(), body = h('<div class="slots"></div>');
  if (!list.length) body.append(h('<p class="muted" style="font-size:13px;line-height:1.7;margin:0">まだ誰もいません。<wbr>キャリアで現役を引退すると、ここに名前が残ります。</p>'));
  for (const e of list) {
    const titles = e.awards.filter((a) => a.title).length, c = e.career;
    body.append(h(`<div class="slot" style="cursor:default"><div><p class="t">${esc(e.name)}</p><p class="s">${e.pos}・${e.seasons}シーズン・${e.clubs.map(short).join('→')}<br>${c.apps}試合 ${c.g}ゴール ${c.a}アシスト${titles ? `・タイトル${titles}` : ''}</p></div><p class="num" style="font-size:30px;color:var(--gold)">${e.grade}</p></div>`));
  }
  sheet('殿堂', body);
}
