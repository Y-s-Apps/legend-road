// キャリアの自分の試合を、試合エンジン（src/match）で遊ぶための準備と、結果の取りこみ（three.js も DOM も使わない）
// liveSetup(s, o) → { cfg, info }：メンバー発表のあと（phase 'announced'）。自分のクラブはいつもチーム0（−z へ攻める）
//   先発なら自分を自分のポジションの枠に入れ、ベンチならベンチの先頭に入れて、入る分（info.subAt）を決める。出番がないときは null
// liveResult(s, sum, info) → playRound(s, eng) に渡す eng（結果画面と記録の形。career/match.js の playOwnMatch と同じ）
import { makeRng, chance, randInt, clamp } from './rng.js';
import { club, roster, isJ1 } from './data.js';
import { makeAttrs } from './attrs.js';
import { autoLineup } from '../match/team.js';
import { EVEN } from '../match/setup.js';
import { matchInfo } from './info.js';
import { fictName } from '../edit.js';
import { backFromName, backOfMe, clubBacks } from '../backname.js';

const GROUP = { GK: 'GK', CB: 'CB', SB: 'SB', DMF: 'CM', CMF: 'CM', OMF: 'AM', SS: 'AM', WG: 'WG', CF: 'CF' };
const NEAR = { CF: ['CF', 'AM', 'WG'], WG: ['WG', 'AM', 'SB', 'CF'], AM: ['AM', 'CM', 'WG', 'CF'], CM: ['CM', 'AM', 'CB'], CB: ['CB', 'CM', 'SB'], SB: ['SB', 'WG', 'CB'], GK: ['GK'] };
const fullName = (me) => [me.last, me.first].filter(Boolean).join(' ');

// カップ戦の仮名クラブ（選手のデータがない）：クラブの強さから、決まった顔ぶれを作る
const SQUAD = ['GK', 'GK', 'CB', 'CB', 'CB', 'CB', 'SB', 'SB', 'SB', 'DMF', 'DMF', 'CMF', 'CMF', 'OMF', 'WG', 'WG', 'CF', 'CF'];
function synthRoster(id) {
  const c = club(id), r = makeRng([...String(id)].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7)), base = Math.round((c?.strength ?? 62) - 6);
  return clubBacks(SQUAD.map((pos, i) => {
    const b = backFromName(fictName(`${id}-${i + 1}`)) || { back: '', ini: '' };   // 背中の名前：架空の名字（エディットの「まとめて架空」と同じ表）
    const h = pos === 'GK' ? 185 + randInt(r, 0, 6) : pos === 'CB' ? 181 + randInt(r, 0, 7) : 170 + randInt(r, 0, 12);
    const attrs = makeAttrs(pos, base + randInt(r, -4, 4) - (i % 2 ? 2 : 0), h);
    return { id: `${id}-${i + 1}`, club: id, num: i + 1, name: `${c?.short || c?.name || ''}の${i + 1}番`, pos_detail: pos, ovr: base + 6 - (i % 2 ? 2 : 0), attrs, foot: '右', height: h, share: i % 2 ? 0.35 : 0.75, back0: b.back, ini: b.ini };
  }));
}
const rosterOf = (id) => (isJ1(id) ? roster(id).map((p) => ({ ...p, share: p.share ?? 0.5 })) : synthRoster(id));

export function liveSetup(s, o = {}) {
  const me = s.me, m = s.week.cur;
  if (!m || !['start', 'bench'].includes(m.role)) return null;
  const myId = me.club, oppId = m.h === myId ? m.a : m.h, home = m.h === myId;
  const cupSt = m.comp === 'j1' ? null : s.cups[m.comp].stages[m.si], neutral = !!cupSt?.final;
  const r = makeRng((s.rng ^ 0x5bd1e995 ^ (m.r || m.si * 7 + m.li)) >>> 0);
  const meP = { id: 'me', name: fullName(me), num: me.num, pos_detail: me.pos, ovr: me.ovr, attrs: { ...me.attrs }, foot: me.foot === 'L' || me.foot === 'B' ? me.foot : 'R', height: me.height, cond: me.cond, share: 1, back: backOfMe(me) };
  const side = (id, mine) => {
    const c = club(id), formation = c.formation || '4-4-2', list = rosterOf(id);
    const L = autoLineup(list, formation);
    let xi = L.xi, bench = L.bench;
    if (mine && m.role === 'start') {
      // 自分を自分のポジション（なければ近いポジション）の枠に入れる。その枠でいちばん総合の低い選手と代わる
      let slot = null;
      for (const g of NEAR[GROUP[me.pos]] || ['CM']) { const c2 = xi.filter((x) => x.role.g === g).sort((a, b) => a.p.ovr - b.p.ovr)[0]; if (c2) { slot = c2; break; } }
      if (!slot) slot = xi.filter((x) => x.role.g !== 'GK').sort((a, b) => a.p.ovr - b.p.ovr)[0];
      bench = [slot.p, ...bench].slice(0, 7);
      xi = xi.map((x) => (x === slot ? { p: meP, role: x.role } : x));
    } else if (mine) bench = [meP, ...bench.filter((p) => p.id !== 'me')].slice(0, 7);
    return { club: id, name: c.short || c.name, short: c.short || c.name, colors: c.colors || ['#888888', '#ffffff'], formation, style: c.style || 'バランス', xi, bench, home: !neutral && (mine ? home : !home) };
  };
  // ベンチ：途中から出るか（キャリアの簡易試合と同じ見込み）と、入る分
  let subAt = null;
  if (m.role === 'bench') {
    const p = me.pos === 'GK' ? 0.03 : clamp(0.45 + (me.trust - 40) * 0.006, 0.3, 0.8);
    if (!chance(r, p)) return { cfg: null, info: { noEntry: true, myId, oppId, home } };
    subAt = me.pos === 'GK' ? randInt(r, 30, 80) : randInt(r, 56, 82);
  }
  // 天気とナイター（メンバー発表の画面と同じ。info.js）、自分のスキル。難易度は設定から（main.js が入れる）
  const mi = matchInfo(s, m);
  const cfg = { teams: [side(myId, true), side(oppId, false)], even: o.even ?? EVEN, halfMin: o.halfMin ?? 4, seed: o.seed ?? (r.state ? r.state() : Date.now() >>> 0), me: 'me', meSubAt: subAt, meLook: me.look || null, meBack: backOfMe(me), meTrust: me.trust ?? 50,   // meTrust：セットプレーのキッカーに選ばれやすさ（能力＋信頼度）
    weather: mi.weather, night: mi.night, meSkills: [...(me.skills || [])], difficulty: o.difficulty };
  return { cfg, info: { myId, oppId, home, subAt, role: m.role, label: m.comp, weather: mi.weather, night: mi.night, wx: `${mi.weatherName}${mi.night ? '・ナイター' : ''}` } };
}

// エンジンの summary から、キャリアの結果（playOwnMatch と同じ形）を作る
export function liveResult(s, sum, info) {
  const me = s.week.cur, mine = sum.score[0], theirs = sum.score[1];
  const hg = info.home ? mine : theirs, ag = info.home ? theirs : mine;
  const p = sum.players.find((x) => x.id === 'me');
  const goals = sum.goals.map((g) => ({ m: Math.max(1, Math.min(90, g.min)), side: g.team === 0 ? 'my' : 'opp', s: g.by ?? null, a: g.assist ?? null, og: !!g.og }));
  const onEv = sum.events.find((e) => e.type === 'sub' && e.in === 'me'), offEv = sum.events.find((e) => e.type === 'sub' && e.out === 'me');
  const min = Math.min(90, p?.min ?? 0), on = p ? (onEv ? onEv.min : 0) : null, off = p ? (offEv ? Math.min(90, offEv.min) : 90) : null;   // キャリアの記録は 90 分まで
  return {
    opp: info.oppId, home: info.home, hg, ag, myG: mine, opG: theirs, role: me.role, on, off, min,
    rating: p?.rating ?? null, g: goals.filter((g) => g.s === 'me').length, a: goals.filter((g) => g.a === 'me').length, goals,
    breakdown: p?.breakdown ?? [], yellow: Math.min(1, p?.stats.yellow ?? 0), red: p?.stats.red ?? 0, live: true,
    stats: p ? { shots: p.stats.shots, onT: p.stats.onT, passes: p.stats.passes, passOk: p.stats.passOk, tkl: p.stats.tkl, drb: p.stats.drb, drbOk: p.stats.drbOk } : null,
  };
}
