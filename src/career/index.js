// キャリアの入口（ブラウザ用）：データを読みこみ、遊んでいる状態を1つ持ち、変えるたびに自動でセーブする
// 画面（src/screens/career*.js）はここ経由で状態を変える。データ（選手 731 人）は重いので、キャリアを開くときだけ読む
import clubs from '../data/clubs.json';
import players from '../data/players.json';
import cup from '../data/cup_clubs.json';
import { setData, applyWorld } from './data.js';
import * as C from './career.js';
import * as S from './save.js';

import { editClubs, editPlayers, onEdit } from '../edit.js';

// エディット（名前・利き足）を当ててから渡す。キャリアを開いたまま直したときも当て直す
const load = () => setData({ clubs: editClubs(clubs), players: editPlayers(players), cup });
load();
onEdit(() => { load(); if (state) applyWorld(state.world || null); });
export { C, S };
export { D } from './data.js';   // テスト用（tests/*.py から名前を差し替えて見た目を確かめる）

let state = null, slot = null, timer = 0;
export const session = {
  get state() { return state; },
  get slot() { return slot; },
  start(s, n) { state = s; slot = n; applyWorld(s.world || null); return session.save(); },
  async load(n) { state = await S.loadSlot(n); slot = state ? n : null; if (state) applyWorld(state.world || null); return state; },
  // 状態を変える操作はこれを通す（終わったらセーブ）
  act(fn) { const out = fn(state); session.saveSoon(); return out; },
  save() { clearTimeout(timer); return slot ? S.saveSlot(slot, state).catch((e) => console.warn('セーブできなかった', e)) : Promise.resolve(); },
  saveSoon(ms = 300) { clearTimeout(timer); timer = setTimeout(() => session.save(), ms); },
  close() { session.save(); state = null; slot = null; },
};
