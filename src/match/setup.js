// 試合の準備：2つのクラブから createMatch に渡す cfg を作る（先発は自動。キャリアではメンバー発表の結果を使う）
import { autoLineup } from './team.js';

// clubs・players：データ（エディット済みでよい）。o：{ halfMin, seed, neutral }
export const EVEN = 0.2;   // 2026-12-17 に 0.45 から（試合エンジンの形を変えて戦力差が効きにくくなったので、main と同じ強い側 52% ほどに戻す。ゆうてぃー「戻そう」）
export function exhibition(clubs, players, homeId, awayId, o = {}) {
  const side = (id, home) => {
    const c = clubs.find((x) => x.id === id), roster = players.filter((p) => p.club === id).map((p) => ({ ...p, share: p.share ?? Math.min(1, (p.min_cur || 0) / 1620) }));
    const L = autoLineup(roster, c.formation);
    return { club: id, name: c.short, short: c.short, colors: c.colors, formation: c.formation, style: c.style, xi: L.xi, bench: L.bench, home: home && !o.neutral };
  };
  // even：1試合の中での戦力差の縮め方（engine.js の evenOut）。0.45 で戦力差 6 が 3.3 に
  return { teams: [side(homeId, true), side(awayId, false)], halfMin: o.halfMin ?? 4, seed: o.seed ?? (Date.now() >>> 0), even: o.even ?? EVEN };
}
