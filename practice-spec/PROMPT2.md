# Gemini 4 Neon（Google Antigravity）に渡す指示：練習にトラップと GK のダイブ

ゆうてぃーが Antigravity で legend-road を開き、下の文をそのまま貼る。

---

このリポジトリは、スマホ縦画面のサッカーキャリアゲーム「LEGEND ROAD」です（Vite ＋ three.js の PWA）。
前回あなたが作ってくれた練習のミニゲームに、**トラップ**と **PK ストップ（GK のダイブ）**の2つを足し、セービングのダイブを本物の動きに替える仕事をお願いします。

1. `git fetch` してから、ブランチ `practice-motions` に切りかえてください（`git checkout practice-motions`）。発注書はこのブランチにあります。
2. `practice-spec/BRIEF2.md`（今回の発注書）を最後まで読んでください。発注書が仕様のすべてです。前回の `practice-spec/BRIEF.md`・`REPORT.md`、`CLAUDE.md`（§2.5・§5）、`motion-spec/BRIEF.md` §4、`tests/dev/motion_view.html` も読んでください。
3. 動きは `public/motions/*.json`（CC0）を、発注書 §4 の `src/practice/common/clip.js` で再生してください。`clip.js` の形（`loadClip`・`playClip`・`tickClips`）は、あとで本体の anim.js にも同じ形で入れるので変えないでください。
4. 操作は `src/play/gesture.js`・`src/play/ground.js` をそのまま使ってください。発注書 §3 のトラップの操作は、試合にも同じ意味で入れます。練習の中だけの決まりは作らないでください。
5. さわってよいのは `src/practice/**`、`tests/practice_*`、`practice-spec/REPORT2.md` だけです。`src/three/`・`src/play/`・`src/match/`・`src/career/`・`src/audio.js`・`public/`・`docs/`・`package.json` は変えないでください。本体は別の担当が同時に進めています。本体に足してほしいものは REPORT2 に書いてください。
6. 発注書 §7 の合格テストを作って通し、撮った画面とコマ撮りを自分の目で確かめてから、`practice-motions` から main への PR を出してください（マージはしません）。最後に `practice-spec/REPORT2.md` を書いてください。
7. 画面の文言はやさしい日本語で、短く。迷ったら REPORT2 の「決めてほしいこと」に書いて、止まらずに進めてください。
