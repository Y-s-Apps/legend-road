# Gemini 4 Neon（Google Antigravity）に渡す指示：アウェイ席の観客の声

ゆうてぃーが Antigravity で legend-road を開き、下の文をそのまま貼る。

---

このリポジトリは、スマホ縦画面のサッカーキャリアゲーム「LEGEND ROAD」です（Vite ＋ three.js の PWA）。
前回あなたが同じスタジアムの録音にそろえてくれた観客の声に、**アウェイ席（ゴール裏の数千人）の声**を足す仕事をお願いします。

1. `git fetch` してから、ブランチ `audio-away` に切りかえてください（`git checkout audio-away`）。発注書はこのブランチにあります。
2. `audio-spec/BRIEF3.md`（今回の発注書）を最後まで読んでください。発注書が仕様のすべてです。とくに §3（入れてはいけない部分：歌・チャント・言葉のわかるコール・楽器のメロディー・場内の音楽とアナウンス）を守ってください。前回の `audio-spec/BRIEF2.md`・`REPORT2.md`・`LICENSES.md`、`scripts/audio_fetch/`、`tests/audio_check.py`・`tests/audio_preview.html` も読んでください。
3. さわってよいのは発注書 §5 に書いた場所だけです。`src/`・`docs/`・`package.json`・`package-lock.json` と、いまある `public/audio/*.mp3` は変えないでください。本体は別の担当が同時に進めています。
4. 素材は §2 の A（小さめの観客の録音を探す）と B（ミラントアの同じパックから作る）の両方を作ってください。どれも、取る前にページでライセンスを確かめてください（CC0 が第一、なければ CC BY 4.0。NC・ND・Sampling+・Pixabay・GDC バンドルは使わない）。
5. 発注書 §4 の確かめ方をすべて行ってから、`audio-away` から main への PR を出してください（マージはしません）。最後に `audio-spec/REPORT3.md` と `audio-spec/LICENSES.md` を書いてください。REPORT3 の最初には、ゆうてぃーが耳で確かめるための手順（試聴のページの開き方と、①〜④で聞いてほしいこと）を書いてください。
6. 迷ったら REPORT3 の「決めてほしいこと」に書いて、止まらずに進めてください。
