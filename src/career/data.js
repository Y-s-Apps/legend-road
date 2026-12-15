// クラブと選手のデータ。ブラウザでは career/index.js が JSON を読みこんで渡し、テスト（node）では fs で読んで渡す
// D.clubs：20クラブ、D.players：731人。D.club(id)、D.roster(id)、D.player(id)
export const D = { clubs: [], players: [], byClub: new Map(), byId: new Map(), clubById: new Map() };

export function setData({ clubs, players }) {
  D.clubs = clubs; D.players = players;
  D.byClub = new Map(clubs.map((c) => [c.id, []])); D.byId = new Map(); D.clubById = new Map(clubs.map((c) => [c.id, c]));
  for (const p of players) { D.byClub.get(p.club)?.push(p); D.byId.set(p.id, p); }
  // 監督の信頼（出場時間の割合）：クラブでいちばん出ている選手を 1 として
  for (const [, ps] of D.byClub) {
    const top = Math.max(1, ...ps.map((p) => p.min_cur + 0.35 * p.min_old));
    for (const p of ps) p.share = (p.min_cur + 0.35 * p.min_old) / top;
  }
}
export const club = (id) => D.clubById.get(id);
export const roster = (id) => D.byClub.get(id) || [];
export const player = (id) => D.byId.get(id);
