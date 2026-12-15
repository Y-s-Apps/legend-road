// J1 の日程：20クラブの総当たり2回（38節）。対戦順はサークル方式で作り、シーズンごとに並べ替える
// 前半19節は8月上旬〜12月中旬、後半19節は2月上旬〜6月中旬（あいだはウインターブレーク）。リーグ戦は土曜
import { shuffle } from './rng.js';

export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const WD = ['日', '月', '火', '水', '木', '金', '土'];
export const weekday = (s) => WD[parse(s).getDay()];
export const fmtDate = (s) => { const d = parse(s); return `${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）`; };
export const fmtDot = (s) => { const d = parse(s); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };

// その月で、day 日以降の最初の土曜
function saturdayFrom(y, m, day) { const d = new Date(y, m - 1, day); while (d.getDay() !== 6) d.setDate(d.getDate() + 1); return iso(d); }

// year：シーズンの始まる年（26/27 なら 2026）。戻り値：[{ r: 節(1〜38), date, h, a }]（h・a はクラブの id）
export function leagueSchedule(clubIds, year, r) {
  const t = shuffle(r, clubIds), n = t.length, rounds = [];
  for (let k = 0; k < n - 1; k++) {
    const games = [];
    for (let i = 0; i < n / 2; i++) {
      const a = t[i], b = t[n - 1 - i];
      // 固定のクラブ（t[0]）は節ごとにホームとアウェイを入れかえる。ほかは表と裏で交互に
      games.push(i === 0 ? (k % 2 ? [b, a] : [a, b]) : (i % 2 ? [b, a] : [a, b]));
    }
    rounds.push(games);
    t.splice(1, 0, t.pop());          // サークル方式：1つめを固定して回す
  }
  const order = shuffle(r, rounds.map((_, i) => i));
  const first = saturdayFrom(year, 8, 3), second = saturdayFrom(year + 1, 2, 3);
  const out = [];
  order.forEach((ri, k) => rounds[ri].forEach(([h, a]) => out.push({ r: k + 1, date: addDays(first, 7 * k), h, a })));
  order.forEach((ri, k) => rounds[ri].forEach(([h, a]) => out.push({ r: k + 20, date: addDays(second, 7 * k), h: a, a: h })));   // 後半はホームとアウェイを入れかえる
  return out;
}
