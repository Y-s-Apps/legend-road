# 練習のミニゲーム 発注書（v1.0・2026-12-16）

LEGEND ROAD は、スマホの縦画面で、自分の分身1人を操作して J1 でプロ生活を送るサッカーゲーム（PWA）。
キャリアは1週間ごとに「練習 → メンバー発表 → 試合 → 結果」をくり返す。この発注は、その **練習** を約30秒のミニゲームにする仕事。

- リポジトリ：https://github.com/Y-s-Apps/legend-road （Vite 5 ＋ three.js 0.160。`npm install` → `npm run dev`）
- まず読むもの：`CLAUDE.md`（とくに §2.5 細部の決まり・§3 ファイル構成・§5 座標とルール）、この発注書、`src/practice/index.js`（入口）
- 本体の開発（試合エンジン・試合の操作・キャリア）はソーイ（Claude）が並行して進めている。**さわってよい範囲（§6）を守ってほしい**。

---

## 1. 作るもの

4つのミニゲーム。どれも **25〜40秒**。始まる前に説明の画面 → 3・2・1 → プレー → 結果。

| menu | 名前 | 中身 | 効く能力（キーは `src/career/attrs.js`） |
|---|---|---|---|
| `shoot` | シュート練習 | ペナルティエリアの外〜中の決まった位置に、ボールが1球ずつ出る（5〜6球）。GK 1人。**なぞって**シュート（線の向き＝コース、ふくらみ＝カーブ、速く描く＝浮き球・ループ）。点数：ゴール数、隅へのコース、時間 | `sht`（ずれ）、`pow`（球の速さ）、`cmp`（落ち着き：ずれの大きさ）、`crv`（カーブの曲がり） |
| `pass` | パス回し | ロンド。味方3〜4人が輪になり、相手2人がボールを奪いに来る。味方を**タップ**ですぐパス、**なぞる**とその線の先へパス。点数：つないだ本数、奪われた回数、受けてから出すまでの速さ | `spa`（パスのずれ）、`ctl`（トラップ：受けてから次に出せるまでの時間）、`off`（味方の動き出しのうまさ） |
| `duel` | 1対1 | 攻め3回・守り2回。攻め：DF 1人と向き合い、**スティック**で運び、**弾く**で切り返し（後ろへ）・またぎ（横へ）・持ち出し（前へ）。抜いたら**なぞって**シュート。守り：相手を**タップ**で寄せる（近ければタックル）、相手へ**弾く**でスライディング（後ろからは反則） | `drb`、`acc`（攻め）、`tkl`（守り） |
| `gk` | セービング | 正面・左右から6本のシュートを受ける（GK の選手のときだけのメニュー）。**跳ぶ方向へスワイプ**でダイブ（線の向き＝方向、長さ＝距離、画面の上側ほど高く）。クロスは**落下点をタップ**で飛び出す（1〜2本） | `gkr`（届く範囲）、`gkc`（キャッチかはじくか）、`gkp`（立ち位置） |

- 任意（時間があれば）：`defense`（守備の確認：寄せとタックルのタイミング）、`physical`（フィジカル：スティックでの走りこみ＋スタミナ）。作らなかったメニューは、キャリアがいままでどおり自動で結果を出す。
- 操作の意味は **試合とまったく同じ** にする（練習で覚えた操作が試合でそのまま使えるように）。操作の一覧は §3。

## 2. 入口と出口（用意済み。形を変えない）

`src/practice/index.js` の `GAMES` に、menu ごとに `{ title, run(ctx) }` を入れる。

```js
// 例：src/practice/index.js
import { shootGame } from './shoot/view.js';
export const GAMES = { shoot: { title: 'シュート練習', run: shootGame } };
```

`run(ctx)` は Promise で `{ score, stats, summary }` を返す。途中でやめたら `null`。

- `ctx.stage`：`src/three/stage.js` の Stage。`stage.show(scene, camera, update)` で描く。`update(dt, t)` は毎フレーム呼ばれる（dt は秒）。`stage.paused` は false で渡る。
- `ctx.root`：全画面の空の DOM 要素。説明・HUD・結果はここに置く。3D はこの後ろに見える。
- `ctx.me`：`{ pos, foot:'R'|'L', attrs:{ spd, acc, …, gkr, … }, ovr, cond:1〜5, age, look, num, name }`
- `ctx.kit`：`{ field, gk }`（`src/three/kits.js` の `kitFor` の形。`spawnPlayer({ kit: ctx.kit.field, num, … })` にそのまま渡せる）
- `ctx.seed`（整数）、`ctx.quality`（'high'|'low'）、`ctx.audio`（`src/audio.js`）
- 戻り値：`score` は 0〜100（キャリアはこの点数から成長ポイント・信頼度を決める。`src/career/career.js` の `train`）。`stats` はゲームごとの数（例 `{ goals: 4, shots: 6 }`）。`summary` は結果の画面とニュースに出す**短い1行**（例「6本中4本を決めた。隅を狙えている」）。
- 終わったら `ctx.root` を空にし、作った three.js の geometry・material・texture を dispose する。
- 試しかた：`npm run dev` で開き、ブラウザのコンソールで `window.__LR.goPractice('shoot')`（キャリアなしで開ける。2つ目の引数で `me` を上書きできる：`goPractice('shoot', { attrs: {...} })`）。終わると `window.__practiceResult` に戻り値が入り、タイトルに戻る。
- キャリアからは「練習」の画面でメニューを選ぶと開く（`GAMES` に入っているメニューだけ）。

## 3. 操作（試合と共通。かならずこれを使う）

`src/play/gesture.js`（判定）と `src/play/ground.js`（画面 ⇄ 芝の上の点）を使う。独自の判定を作らない。判定の数字は `G` にある（仕様書の初期値）。確かめ方は `node tests/gesture_sim.mjs`。

| 指の動き | 判定 | 主な使いみち |
|---|---|---|
| タップ | 0.2秒未満・12px 未満 | 味方へすぐパス／相手に寄せる／落下点（GK） |
| ダブルタップ | 0.3秒以内に2回 | 大きく持ち出して加速 |
| 弾く | 0.2秒未満で 12〜80px | 切り返し・またぎ・持ち出し／スライディング |
| なぞる | 80px 以上か 0.2秒以上 | パス・シュート（ふくらみ＝カーブ、速く描く＝浮き球）／GK のダイブ |
| スティック | 画面の左40%・下45%。置いた所に出る、半径 56px、70%以上でダッシュ | 移動。**カメラ基準**で、上に倒すと画面の奥へ |

- なぞった線は芝の上に描き（`lineToGround`）、受け手の足元に輪を出す。線の終点が味方の近く（半径3m）ならパス、ゴールの枠ならシュート、それ以外はスペースへのパス。
- なぞっている間はスロー 0.5倍（最長1.5秒。過ぎたら実時間）。ほかのスローは練習では使わない。

## 4. 見た目と動き

- **3D・ビハインド視点**（操作する選手の後ろ約6.5m・高さ約3.4m・縦の視野角70°。GK は背後のやや高めからペナルティエリア全体）。**2D の上からの視点、ピクトグラム・棒人間・カプセル型の簡易キャラは使わない**（ゆうてぃーの指定）。
- スタジアム：`buildStadium(scene, { quality })`（`src/three/stadium.js`）。練習なので観客は少なめでもよい（opt は stadium.js を読んで決める。なければそのまま）。
- 選手：`spawnPlayer(o, 'game'|'far')`（`src/three/models.js`）。動きは `obj.userData.anim`（`src/three/anim.js` の Anim）：毎フレーム `anim.update(dt, 速さ)`、蹴るときは `anim.kick({ type:'shot'|'pass', foot, power })`（戻り値＝ボールに当たるまでの秒数）、構えは `anim.mode = 'jockey'|'gk'|'move'`。位置と向きは呼ぶ側が root に入れる（向きは急に飛ばさない。`src/three/scenes.js` の turnTo・cameraTestScene がよい見本）。
- ボール：見た目は `makeBall(scene)`（`src/three/ball3d.js`）、動きは `src/match/ball.js`（`makeBall`・`stepBall`・`predict`・`aim`・`groundV0`・`loftV0`）。**新しいボールの物理を書かない**。座標は `CLAUDE.md` §5（x 左右、z 前後、攻める向きは −z、ゴールは z=−52.5、幅 ±3.66、バー 2.44）。
- まだない動き（トラップ・ヘディング・GK のダイブ・スライディング）は、本体でも作っていない。いまある動きでそれらしく見せ、足りない動きは REPORT に書く（**anim.js は変えない**）。GK のダイブは、体を傾けて横へ動かす程度でよい。
- UI：`CLAUDE.md` §2.5 を守る（上下の安全域 `--st`・`--sb`、上の段 44px・下の段 48px で高さと縦の真ん中をそろえる、文字が部品に重ならない、日本語は文節で改行＝`word-break: keep-all`＋`<wbr>`、使えないボタンは地を不透明のまま）。色は `src/style.css` の変数（地 `--bg`・`--panel`、操作できるものは `--lime`、記録は `--gold`）。CSS はクラス名を `.pr-` で始めて `src/practice/` の中に置く（`import './practice.css'`）。
- 文言はやさしい日本語で短く。説明の画面は3行まで（操作の絵や動画は不要）。
- 音：`ctx.audio.play('swell'|'ooh'|'roar'|'cheer'|'groan', 音量)`・`ctx.audio.crowdBed(音量)` だけ。新しい音のファイルは足さない。

## 5. 点数の決め方（合格の基準）

- **操作のうまさが主、能力は控えめ**。同じ操作で、効く能力の平均が 55 と 80 のときの差は 8〜18点。
- 何もしない＝15点以下、ふつうにできる＝40〜65点、とてもうまい＝85点以上。
- コンディション（1〜5）は、能力の 1段 ±2 ほどの小さな効きでよい。
- 乱数は `ctx.seed` から（同じシード・同じ入力なら同じ結果）。

## 6. さわってよい範囲

- 新しく作る・変える：`src/practice/**`、`tests/practice_*.mjs`・`tests/practice_*.py`、`practice-spec/REPORT.md`
- **それ以外のファイルは変えない**（本体と同時に進めているので、ぶつかる）。本体に足してほしいもの（新しい動き・音・関数）があれば REPORT に書く。ソーイが本体に入れる。
- パッケージを増やさない。`src/practice/` の JS は合わせて 80KB 以下（ビルド後、gzip 前）。
- `docs/`（ビルドの出力）はコミットしない（マージのときにソーイが作り直す）。

## 7. 合格テスト（作って、通してから PR）

1. **ロジックを画面なしで**：各ゲームの中身（ボール・相手・GK・点数）は three.js と DOM を使わないモジュール（例 `src/practice/shoot/logic.js`）に分け、`tests/practice_sim.mjs` で node から回す。入力は台本のボット3つ（何もしない／ふつう／うまい）。各ゲーム100回で、§5 の点数の幅に入ること、能力55と80の差、エラー・止まりがないことを表で出す。
2. **画面**：`tests/practice_ui.py`（Playwright。書き方は `tests/watch.py` が見本：localStorage に `quality:'high'`、swiftshader、`window.__LR.stage.paused = true` にして `stage.update(1/30)` で手で進める）。3機種（se 375×667・15 393×852・max 430×932）で、各ゲームの説明・プレー中・結果を撮る → `tests/out/pr_機種_ゲーム_場面.png` と一覧 `tests/out/pr_sheet_機種.jpg`。コンソールのエラー 0、はみ出し 0。
3. `npm run build` が通る。`python3 tests/smoke.py` が ALL OK。`node tests/gesture_sim.mjs` が ALL OK。
4. 撮った画面を**自分の目で**見て、§4 の決まり（文字の重なり・改行・安全域・高さ）を確かめる。

## 8. 出し方

- ブランチ `practice-minigames` で作り、PR を出す（**マージしない**）。コミットのメッセージは日本語でよい。
- `practice-spec/REPORT.md` に：できたこと／確かめ方（コマンドと見てほしい画像）／点数の表（§7-1）／既知の問題と持ち越し／本体に頼みたいこと。
- 途中で決めにくいことがあれば、REPORT の「決めてほしいこと」に書いて先へ進む（止まらない）。
