# Gemini 4 Neon（Google Antigravity）に渡す指示

ゆうてぃーが Antigravity で、legend-road のリポジトリ（https://github.com/Y-s-Apps/legend-road ）を開いてから、下の文をそのまま貼る。

---

このリポジトリは、スマホ縦画面のサッカーキャリアゲーム「LEGEND ROAD」です（Vite ＋ three.js の PWA）。
あなたには、キャリアの「練習」を約30秒のミニゲームにする仕事をお願いします。

1. まず `practice-spec/BRIEF.md`（発注書）と `CLAUDE.md` を最後まで読んでください。発注書が仕様のすべてです。
2. `main` から新しいブランチ `practice-minigames` を作り、発注書の §1 の4つ（shoot・pass・duel・gk）を作ってください。
3. さわってよいのは `src/practice/**`、`tests/practice_*`、`practice-spec/REPORT.md` だけです。ほかのファイル（とくに `src/play/`・`src/three/`・`src/match/`・`src/career/`・`docs/`）は変えないでください。本体は別の担当が同時に進めています。本体に足してほしいものは REPORT に書いてください。
4. 操作は `src/play/gesture.js` と `src/play/ground.js` を、ボールの動きは `src/match/ball.js` を、選手は `spawnPlayer` と `anim` をそのまま使ってください。見た目は 3D のビハインド視点だけです（2D の上からの視点や、棒人間・カプセルの選手は使いません）。
5. 発注書 §7 の合格テストを作って通し、撮った画面を自分の目で確かめてから、PR を出してください（マージはしません）。最後に `practice-spec/REPORT.md` を書いてください。
6. 画面の文言はやさしい日本語で、短く。迷ったら REPORT の「決めてほしいこと」に書いて、止まらずに進めてください。
