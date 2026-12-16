// 試合の準備：2つのクラブから createMatch に渡す cfg を作る（先発は自動。キャリアではメンバー発表の結果を使う）
import { autoLineup } from './team.js';

// clubs・players：データ（エディット済みでよい）。o：{ halfMin, seed, neutral }
export function exhibition(clubs, players, homeId, awayId, o = {}) {
  const side = (id, home) => {
    const c = clubs.find((x) => x.id === id), roster = players.filter((p) => p.club === id).map((p) => ({ ...p, share: p.share ?? Math.min(1, (p.min_cur || 0) / 1620) }));
    const L = autoLineup(roster, c.formation);
    return { club: id, name: c.short, short: c.short, colors: c.colors, formation: c.formation, style: c.style, xi: L.xi, bench: L.bench, home: home && !o.neutral };
  };
  return { teams: [side(homeId, true), side(awayId, false)], halfMin: o.halfMin ?? 4, seed: o.seed ?? (Date.now() >>> 0) };
}
