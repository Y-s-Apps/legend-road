# Gemini（Antigravity）に渡す指示：FIX2（トラップの作り直しと gk_getup_l）

Antigravity で legend-road を開き、下の文をそのまま貼る。

---

前回の Blender の動き（PR #32）を確かめてもらいました。直してほしいところがあります。

1. `git fetch` してから、ブランチ `motion-blender` に切りかえて、最新にしてください（`git checkout motion-blender` と `git pull`）。
2. `motion-spec/FIX2.md` を最後まで読んでください。直すのは `trap_r`・`trap_l` の作り直しと、`gk_getup_l` を足すことです。ほかの動きは変えないでください。
3. 作り方は前回と同じく `scripts/blender/` の Python で。さわってよい場所も前回の発注書（`motion-spec/BRIEF2.md` §4）と同じです。
4. FIX2.md の「確かめ方」の検査を `tests/motion_check.py` に足し、ALL OK を確かめ、`tests/motion_render.py trap_r trap_l gk_getup_l` のコマ撮りを自分の目で見てください。
5. `motion-spec/REPORT2.md` の最後に「FIX2 で直したこと」（数字の表つき）を足して、同じブランチに push してください（マージはしません）。
