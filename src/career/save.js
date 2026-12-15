// セーブ：3枠。端末内（IndexedDB）に保存し、ファイルに書き出してバックアップできる（仕様書「表彰・記録・引退・セーブ」）
// IndexedDB が使えない環境（プライベートブラウズなど）では localStorage に。それもだめならその場かぎり
import { VERSION } from './career.js';

const DB = 'legend-road', STORE = 'saves', LS = 'legend-road.save.';
export const SLOTS = [1, 2, 3];
let dbp = null;
function db() {
  if (dbp) return dbp;
  dbp = new Promise((ok, ng) => {
    if (typeof indexedDB === 'undefined') return ng(new Error('no indexedDB'));
    const q = indexedDB.open(DB, 1);
    q.onupgradeneeded = () => q.result.createObjectStore(STORE);
    q.onsuccess = () => ok(q.result); q.onerror = () => ng(q.error);
  }).catch((e) => { dbp = null; throw e; });
  return dbp;
}
async function idb(mode, fn) {
  const d = await db();
  return new Promise((ok, ng) => { const tx = d.transaction(STORE, mode), st = tx.objectStore(STORE), q = fn(st); tx.oncomplete = () => ok(q?.result); tx.onerror = () => ng(tx.error); });
}
const mem = new Map();
async function put(slot, rec) {
  try { await idb('readwrite', (st) => st.put(rec, slot)); return; } catch { /* 次へ */ }
  try { localStorage.setItem(LS + slot, JSON.stringify(rec)); return; } catch { /* 次へ */ }
  mem.set(slot, rec);
}
async function get(slot) {
  try { return (await idb('readonly', (st) => st.get(slot))) ?? null; } catch { /* 次へ */ }
  try { const t = localStorage.getItem(LS + slot); if (t) return JSON.parse(t); } catch { /* 次へ */ }
  return mem.get(slot) ?? null;
}
async function del(slot) {
  try { await idb('readwrite', (st) => st.delete(slot)); } catch { /* 次へ */ }
  try { localStorage.removeItem(LS + slot); } catch { /* 次へ */ }
  mem.delete(slot);
}

// 枠の一覧に出す要約
export function summary(s) {
  const me = s.me;
  return { name: `${me.last} ${me.first}`, club: me.club, pos: me.pos, ovr: me.ovr, age: me.age, year: s.year, round: s.round, phase: s.phase };
}
export async function saveSlot(slot, s) { await put(slot, { v: VERSION, at: Date.now(), summary: summary(s), state: s }); }
export async function loadSlot(slot) { const rec = await get(slot); return rec ? upgrade(rec.state) : null; }
export async function deleteSlot(slot) { await del(slot); }
export async function listSlots() { return Promise.all(SLOTS.map(async (slot) => { const rec = await get(slot); return rec ? { slot, at: rec.at, ...rec.summary } : { slot, empty: true }; })); }
// 最後にセーブした枠（タイトルの「続きから」）
export async function latestSlot() { const l = (await listSlots()).filter((x) => !x.empty).sort((a, b) => b.at - a.at); return l[0] || null; }

// 古い版のセーブを今の形に直す（版が上がったときにここへ足す）
function upgrade(s) {
  if (!s || typeof s !== 'object' || !s.me) throw new Error('セーブデータの形がちがいます');
  const me = s.me;
  me.awards ||= []; me.history ||= []; me.skills ||= []; me.cup ||= { apps: 0, starts: 0, min: 0, g: 0, a: 0, rsum: 0, rn: 0, motm: 0, yellow: 0 };
  me.contract ||= { years: 3, salary: 500 }; s.pending ||= []; s.world ||= null;
  return s;
}

// ---- 殿堂（引退した選手）。枠とは別に残す ----
export async function addHall(entry) { const l = await listHall(); l.unshift(entry); await put('hall', l.slice(0, 50)); }
export async function listHall() { return (await get('hall')) || []; }

// ---- 書き出し・読み込み ----
export function exportText(s) { return JSON.stringify({ app: 'legend-road', v: VERSION, at: new Date().toISOString(), state: s }); }
export function exportFile(s) {
  const d = new Date(), name = `legend-road_${s.me.last}_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.json`;
  const url = URL.createObjectURL(new Blob([exportText(s)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return name;
}
export async function importFile(file) {
  const j = JSON.parse(await file.text());
  if (j.app !== 'legend-road' || !j.state) throw new Error('LEGEND ROAD のセーブファイルではありません');
  return upgrade(j.state);
}
