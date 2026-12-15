// 試合の情報：会場・キックオフ・天気（仕様書「天気と時間」）。日付とクラブから決まるので、セーブには入れない
// 3D の試合（フェーズ3〜）も、ここの天気（雨・雪）とナイター（18時以降）を使う
import { club } from './data.js';
import { parse } from './schedule.js';

const hash = (t) => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.codePointAt(0), 16777619); return x >>> 0; };
// 雪が降るのは 12月と2月の降雪地域だけ。いまの J1 20クラブには入っていない（札幌・新潟・山形などが入ったら足す）
export const SNOW = new Set([]);
export const WEATHER = { sun: '晴れ', cloud: 'くもり', rain: '雨', snow: '雪' };

// ホームタウン「茨城県鹿嶋市など」→「鹿嶋市」
const city = (t = '') => t.replace(/など$/, '').replace(/^.+?[都道府県](?=.)/, '').split('・')[0];

export function matchInfo(s, m) {
  const final = m.comp !== 'j1' && s.cups?.[m.comp]?.stages?.[m.si]?.final;
  const h = club(m.h), month = +m.date.slice(5, 7), dow = parse(m.date).getDay(), v = hash(`${m.date}|${m.h}|${m.a}`);
  const venue = final ? '国立競技場' : h.fict ? `${h.name}のグラウンド` : `${h.short}のホーム（${city(h.hometown)}）`;
  // キックオフ：夏の土曜は夕方から夜、冬は昼。水曜（カップ戦）は夜。元日の決勝は14時
  const pickT = (xs) => xs[v % xs.length];
  const kickoff = m.date.endsWith('-01-01') ? '14:00' : dow === 3 ? pickT(['19:00', '19:00', '19:30'])
    : [6, 7, 8, 9].includes(month) ? pickT(['18:00', '18:30', '19:00', '19:00', '19:30'])
    : [12, 1, 2].includes(month) ? pickT(['13:00', '14:00', '14:00', '15:00'])
    : pickT(['14:00', '15:00', '16:00', '17:00', '19:00']);
  // 天気：つゆ（6月）は雨が多い
  const p = ((v >>> 8) % 1000) / 1000, rain = month === 6 ? 0.38 : [7, 9].includes(month) ? 0.24 : 0.15;
  const snow = SNOW.has(m.h) && [12, 2].includes(month) ? 0.25 : 0;
  const weather = p < snow ? 'snow' : p < snow + rain ? 'rain' : p < snow + rain + 0.3 ? 'cloud' : 'sun';
  return { venue, kickoff, night: +kickoff.slice(0, 2) >= 18, weather, weatherName: WEATHER[weather] };
}
export const infoText = (i) => `${i.kickoff} キックオフ${i.night ? '（ナイター）' : ''}・${i.weatherName}`;
