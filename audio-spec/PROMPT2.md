# Gemini 4 Neon（Google Antigravity）に渡す指示：観客の声を同じスタジアムの録音にそろえる

ゆうてぃーが Antigravity で legend-road を開き、下の文をそのまま貼る。

---

このリポジトリは、スマホ縦画面のサッカーキャリアゲーム「LEGEND ROAD」です（Vite ＋ three.js の PWA）。
前回あなたが入れてくれた本物の録音の観客の声を、同じスタジアムで録った1組の録音に作り直す仕事をお願いします。

1. `git fetch` してから、ブランチ `audio-millerntor` に切りかえてください（`git checkout audio-millerntor`）。発注書はこのブランチにあります。
2. `audio-spec/BRIEF2.md`（今回の発注書）を最後まで読んでください。発注書が仕様のすべてです。とくに §2（入れてはいけない部分：場内の音楽・アナウンス・チャント）を守ってください。前回の `audio-spec/BRIEF.md`・`REPORT.md`、`scripts/audio_fetch/` も参考にしてください。
3. さわってよいのは発注書 §4 に書いた場所だけです。`src/`・`docs/`・`package.json`・`package-lock.json` は変えないでください。本体は別の担当が同時に進めています。
4. §1 の5つの録音を、それぞれのページで CC0 を確かめてから取り、§3 のとおりに整えてください。
5. 発注書 §5 の確かめ方をすべて行ってから、`audio-millerntor` から main への PR を出してください（マージはしません）。最後に `audio-spec/REPORT2.md` と `audio-spec/LICENSES.md` を書いてください。REPORT2 の最初には、ゆうてぃーが耳で確かめるための手順を書いてください。
6. 迷ったら REPORT2 の「決めてほしいこと」に書いて、止まらずに進めてください。
