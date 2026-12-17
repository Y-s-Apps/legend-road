// 開発用：試合を1コマずつ進めて、蹴る瞬間のボールの瞬間移動と、守備者がさわった（block・touch）ときの距離・曲がった角度・速さを数える
// node tests/dev/contacts.mjs [リポジトリ（既定はこのリポジトリ。main と比べるときは git worktree のパス）] [回数]
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const R = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { exhibition } = await import(pathToFileURL(R + '/src/match/setup.js').href);
const { createMatch, step } = await import(pathToFileURL(R + '/src/match/engine.js').href);
const J = (f) => JSON.parse(fs.readFileSync(`${R}/src/data/${f}`));
const clubs = J('clubs.json'), players = J('players.json'), ids = clubs.map((c) => c.id);
const jumps = [], cons = [];
for (let i = 0; i < +(process.argv[3] || 10); i++) {
  let h = ids[(i * 7) % 20], a = ids[(i * 13 + 5) % 20]; if (h === a) a = ids[(i * 13 + 6) % 20];
  const M = createMatch(exhibition(clubs, players, h, a, { halfMin: 4, seed: 1000 + i }));
  const byId = new Map(); for (const T of M.teams) for (const p of [...T.on, ...T.bench]) byId.set(p.id, p);
  let ev = 0, prev = null, last = null;
  while (M.phase !== 'end') {
    const b = M.ball, before = { x: b.x, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz, own: b.owner, last: b.last, kind: b.kind };
    const pos = new Map(); for (const T of M.teams) for (const p of T.on) pos.set(p, { x: p.x, z: p.z });
    step(M, 1 / 30);
    for (; ev < M.events.length; ev++) {
      const e = M.events[ev];
      if (e.type === 'kick' && e.kind !== 'throw') { const p = byId.get(e.id), q = pos.get(p); if (p && q && before.own === p) { const launch = { x: b.x - b.vx / 30, z: b.z - b.vz / 30 }; jumps.push(Math.hypot(before.x - q.x, before.z - q.z) - Math.hypot(launch.x - p.x, launch.z - p.z)); } }
    }
    // 守備者がさわった：最後にさわった選手が変わり、ボールの kind が touch・block（シュート・クロス・パスのあと）
    if (b.last && b.last !== before.last && !b.owner && (b.kind === 'touch' || b.kind === 'block') && before.last && before.last.team !== b.last.team) {
      const p = b.last, q = pos.get(p) || p, v0 = Math.hypot(before.vx, before.vz), v1 = Math.hypot(b.vx, b.vz);
      const ang = Math.abs(Math.atan2(before.vx * b.vz - before.vz * b.vx, before.vx * b.vx + before.vz * b.vz)) * 57.3;
      cons.push({ d: Math.hypot(before.x - q.x, before.z - q.z), ang, ratio: v0 > 0.5 ? v1 / v0 : 1, v0, kind: before.kind });
    }
  }
}
const q = (a, f) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(f * (s.length - 1))]; };
const fmt = (a) => `中央値 ${q(a, 0.5).toFixed(2)}・90% ${q(a, 0.9).toFixed(2)}・最大 ${q(a, 1).toFixed(2)}`;
console.log(`蹴る瞬間に足もとへ戻る距離（m）：${jumps.length}回 ${fmt(jumps)}、0.3m 以上 ${Math.round(100 * jumps.filter((x) => x >= 0.3).length / jumps.length)}%`);
console.log(`守備者がさわった ${cons.length}回（1試合 ${(cons.length / +(process.argv[3] || 10)).toFixed(1)}）：選手からボールまで ${fmt(cons.map((c) => c.d))}m、0.6m より遠い ${Math.round(100 * cons.filter((c) => c.d > 0.6).length / cons.length)}%`);
console.log(`  曲がった角度：${fmt(cons.map((c) => c.ang))}°、15° 未満 ${Math.round(100 * cons.filter((c) => c.ang < 15).length / cons.length)}%  速さの比：${fmt(cons.map((c) => c.ratio))}、速いボール（14m/s〜）${cons.filter((c) => c.v0 >= 14).length}回`);
