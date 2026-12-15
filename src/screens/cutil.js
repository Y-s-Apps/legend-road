// キャリアの画面で共通に使う小さな道具
import { club, player } from '../career/data.js';
import { fullName } from '../career/career.js';

export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 地の色に合う文字の色（明るい色の地なら黒い字）
export function ink(hex) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.36 ? '#0a1406' : '#ffffff';
}
// クラブの帯：地はクラブの1色目。文字の色は地に合わせる
export const band = (id) => { const c = club(id).colors; return `background:${c[0]};color:${ink(c[0])}`; };
// クラブの印（エンブレムは使わない。2色の四角）
export const crest = (id) => { const c = club(id).colors; return `<span class="crest" style="background:linear-gradient(135deg, ${c[0]} 0 58%, ${c[1]} 58% 100%)" aria-hidden="true"></span>`; };
export const chip = (id) => { const c = club(id).colors; return `<i class="chip" style="background:${c[0]}" aria-hidden="true"></i>`; };
export const who = (s, id) => (id === 'me' ? fullName(s.me) : player(id)?.name ?? '—');
export const rating = (v) => (v == null ? '—' : v.toFixed(1));
export const sign = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '±0');
const EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
export const enDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return EN[new Date(y, m - 1, d).getDay()]; };
export const ICON = {
  back: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  menu: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  home: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>',
  player: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  table: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  news: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>',
  record: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/></svg>',
};
