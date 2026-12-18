// 練習のミニゲーム（約30秒）。中身は practice-spec/BRIEF.md の発注書どおりに作る
//
// runPractice(menu, ctx) → Promise<{ score, stats, summary } | null>
//   menu：'shoot' | 'pass' | 'trap' | 'duel' | 'gk' | 'pk'（任意で 'defense' | 'physical'）。career/career.js の TRAINING と同じ名前
//   ctx ：{ stage, root, me, kit, seed, quality, audio }
//     stage   three/stage.js の Stage。stage.show(scene, camera, update(dt, t)) で描く。stage.paused は false で渡す
//     root    全画面の DOM 要素（中は空）。HUD・説明・結果はここに置く。3D はこの後ろに見える
//     me      { pos, foot:'R'|'L', attrs:{ spd, acc, …, gkr, … }, ovr, cond:1〜5, age, look, num, name }
//     kit     { field:{ shirt, trim, ink, … }, gk:{ … } }（three/matchview.js の kitFor と同じ形）
//     seed    乱数のシード（整数）
//     quality 'high' | 'low'（titleScene などと同じ）
//     audio   src/audio.js の audio（play('swell'|'ooh'|'roar'|'cheer'|'groan')・crowdBed）
//   戻り値：score は 0〜100 の整数。stats はゲームごとの数（ゴール数など）。summary は結果の画面とニュースに出す短い1行
//           途中でやめたら null（キャリアはメニューの画面に戻る）
//   終わったら root の中身を空にし、three.js の geometry・material・texture を dispose する
//
// GAMES に menu ごとの { title, run(ctx) } を入れる。入っていない menu は、キャリアがいままでどおり自動で結果を出す
import { shootGame } from './shoot/view.js';
import { passGame } from './pass/view.js';
import { duelGame } from './duel/view.js';
import { gkGame } from './gk/view.js';
import { trapGame } from './trap/view.js';
import { pkGame } from './pk/view.js';
import { setSurface } from '../match/ball.js';

export const GAMES = {
  shoot: { title: 'シュート練習', run: shootGame },
  pass: { title: 'パス回し', run: passGame },
  duel: { title: '1対1', run: duelGame },
  gk: { title: 'セービング', run: gkGame },
  trap: { title: 'トラップ', run: trapGame },
  pk: { title: 'PK ストップ', run: pkGame },
};

export const available = (menu) => !!GAMES[menu];

export async function runPractice(menu, ctx) {
  setSurface(null);   // 練習はいつも晴れの芝（雨の試合のあとでも、ボールの転がり・はね方を戻す）
  const g = GAMES[menu];
  if (!g) return null;
  const r = await g.run(ctx);
  if (!r) return null;
  return { score: Math.round(Math.min(100, Math.max(0, r.score))), stats: r.stats || {}, summary: r.summary || '' };
}
