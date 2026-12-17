# Gemini 4 Neon（Google Antigravity）に渡す指示：Blender で GK のダイブ・スライディング・トラップ

ゆうてぃーが Blender を入れてから（発注書 §0）、Antigravity で legend-road を開き、下の文をそのまま貼る。

---

このリポジトリは、スマホ縦画面のサッカーキャリアゲーム「LEGEND ROAD」です（Vite ＋ three.js の PWA）。
前回あなたが入れてくれた選手の動き（CMU のモーションキャプチャ）に、CMU に無かった動きを Blender で作って足す仕事をお願いします。

1. `git fetch` してから、ブランチ `motion-blender` に切りかえてください（`git checkout motion-blender`）。発注書はこのブランチにあります。
2. `motion-spec/BRIEF2.md`（今回の発注書）を最後まで読んでください。発注書が仕様のすべてです。前回の `motion-spec/BRIEF.md`（とくに §3 の骨と §4 の JSON の形）と `motion-spec/REPORT.md`、`scripts/mocap/`、`tests/motion_check.py` も読んでください。
3. Blender は `blender --background --python <スクリプト>` で動かしてください。作り方は `scripts/blender/` の Python に残してください。
4. Quaternius の動きは、公式のページで CC0 を確かめてから使ってください。CC0 でなければ、キーフレームで手で作ってください。
5. さわってよいのは発注書 §4 に書いた場所だけです。`src/`・`docs/`・`package.json`・`package-lock.json`・`public/models/` は変えないでください。
6. 発注書 §5 の確かめ方をすべて行ってから、`motion-blender` から main への PR を出してください（マージはしません）。最後に `motion-spec/REPORT2.md` と `motion-spec/LICENSES.md` を書いてください。
7. 迷ったら REPORT2 の「決めてほしいこと」に書いて、止まらずに進めてください。
