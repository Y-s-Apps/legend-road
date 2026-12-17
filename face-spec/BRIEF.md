# 発注書：選手の顔と髪の仕上げ（v1.0・2026-12-17）

選手の3Dモデルは、MPFB2 の素体（CC0）からスクリプトで作っている（`scripts/model_mpfb/`、2026-12-15 にソーイ＝Claude が作った）。
ゆうてぃー（このゲームの作者）が髪型・顔の一覧を見て、直してほしいところを挙げた。今回はそれを仕上げてほしい。

- まず読むもの：この発注書、`CLAUDE.md`（§2.5 細部の決まり、§5 座標とルール、§7 の「MPFB2 からの選手モデル 第1版」「選手モデルの仕上げ・髪型・髪色・顔」とその下の「ゆうてぃーの感想（2026-12-15、一覧を見て）」）、`scripts/model_mpfb/` の全部（とくに `head.py` の `STYLES`・`hair`、`faces.py`、`assemble.py`、`build.py` の `face_variants`）、`src/three/looks.js`、`src/three/models.js`、`src/three/gltfPlayer.js`、`src/three/kit.js`。
- 本体（試合エンジン・操作・キャリア・動き）はソーイが同時に進めている。ほかの Gemini は `src/practice/`・音を作業中。**さわってよい範囲（§6）を守ってほしい**。

---

## 0. いまの作り（知っておくこと）

- 作り直しは1行で、8秒ほどで終わる。**同じ入力なら毎回まったく同じファイルができる**（2026-12-17 にソーイが確かめた。いまの `public/models/` と1バイトもちがわない）：

```sh
sh scripts/model_mpfb/fetch_mpfb.sh            # MPFB2 の素材（CC0）を ~/.cache/legend-road/mpfb2 に取る。1回だけ（約 90MB）。MPFB_DATA で場所を変えられる
python3 scripts/model_mpfb/assemble.py --tex --hi     # public/models/ に player.glb・player_hi.glb・顔と髪の画像を書く
python3 scripts/model_mpfb/assemble.py /tmp/try --tex --hi   # 置く前に試すなら、出力先を渡す（tests/variety.py の --models /tmp/try で見られる）
```

  - 道具：Python 3.11 以上、`pip install numpy trimesh embreex pymeshlab opencv-python pillow`、テストは `pip install playwright==1.63.0` と `python -m playwright install chromium`、Node 20.19 以上（`npm install`・`npm run build`）。
  - Linux で pymeshlab の「軽くする」機能が読めないとき：`pymeshlab/lib/` に `libOpenGL.so.0` → `libGL.so.1` のシンボリックリンクを置く。Windows・Mac では要らないはず。
  - `fetch_mpfb.sh` は sh。Windows なら Git Bash で動かすか、中の git コマンドを手で打つ。MPFB2 の**コード（GPL）は使わない**。データ（3dobjs・targets・rigs・mesh_metadata・textures、CC0）だけ。
- 出てくるもの（`public/models/`）：
  - `player.glb`（試合用。メッシュ：`body`・`body_lod1`（遠くの選手用の軽い体）・`eyes`・`hair_<髪型>`。`body`・`body_lod1`・`eyes` に顔のモーフ `face_b`〜`face_f`）
  - `player_hi.glb`（アップ用。タイトル・選手作成の画面）
  - 画像：`face_01.png`（くちびる・まつげの線・まゆ・赤み）、`head_detail.png`（くぼみの明暗）、`scalp_full`／`fade`／`buzz.png`（地肌に見える髪。白＝髪の色）、`hair_strands.png`・`hair_strands_curly.png`（毛流れ）
- ゲームでの読みこみ（`src/three/models.js` の `spawnPlayer(o, 'hi'|'game'|'far')`）：
  - 顔：`o.faceShape`（`'b'` や `{ b: 0.5, d: 0.3 }`）のモーフを、読みこむときに形へ焼きこむ（`gltfPlayer.js` の `faceGeometry`）。
  - 髪型：`hair_<id>` を1つだけ見せる。
  - 髪の色：`o.hair`。肌の色：`o.skin`。
  - 試合では、自分は `'game'`、ほかの21人は `'far'`（`body_lod1`、画像 512px）。
- 選択肢の表（`src/three/looks.js`）：`HAIR_STYLES` 8・`HAIR_COLORS` 7・`FACES` 6（a〜f）・`SKINS` 6。
  - `randomLook` がほかの選手（731人）の見た目を、出身（`ORIGIN`）ごとの出やすさの配列で決める。**配列の長さは選択肢の数と同じ**。
  - 選手作成の画面（`src/screens/create.js`）は、この表をそのまま3列のボタンにして出す。
- いまの見た目：`python3 tests/variety.py faces`・`styles`・`styles --detail game --out variety_styles_game.jpg` を回すと `tests/out/` にできる。ソーイが見たところ：
  - 顔：アップ（0.62m・視野 28°）で顔が横に広く、ほおがふくらんで見える。a・b・c はよく似ている。
  - 髪（試合用）：
    - 前髪・毛先のふち（twoblock・mash）と、てっぺんの輪郭（volume・curly）が、透明の切り抜きで**階段のようにぎざぎざ**。
    - 後ろ（fade・twoblock）に**点々の穴**。
    - short と volume が正面からほとんど同じ。

## 1. やること（上から順に大事）

### 1-1. 髪型を2つ足す（ゆうてぃー「短い髪ばかり」）

| id | 名前（ボタンの文字） | 中身 |
|---|---|---|
| `fringe` | 前髪おろし | ひたいに前髪がおりて、**まゆにかかる長さ**（ひたいの真ん中で生え際から 6〜8cm 下まで）。毛先は不ぞろいで、少し左右へ流れる。横は耳に少しかかる、後ろはえりあしまで。重く見えすぎないよう、毛先ほど透ける |
| `center` | センターパート | 頭の真ん中（正面の中心線）で分け、左右へ流す。前髪は分け目から外へカーブして、こめかみ〜まゆの外はしの高さへ。**分け目の地肌が細く見える**（`scalp` の画像に分け目を描く）。横と後ろは short より少し長い |

- 例としてゆうてぃーが挙げたのは「三笘薫・中村俊輔のような、眉にかかる長めの前髪」。**髪型の種類の例であって、実在の選手の顔や雰囲気に似せたモデルは作らない**。
- 作り方のめど（`CLAUDE.md` §7 のソーイのメモ）：
  - `slide` を前だけ長くする（生え際をこえて、まゆの上まで流れ落ちる）。
  - 分け目は、頭の上の位置 `q.x` で左右へ流す向きを変える。分け目の地肌は、その髪型の `scalp` 画像に描く（新しく `scalp_part.png` を作ってよい。読みこみは §6 の `models.js`）。
  - 毛束が板に見えないよう、前髪は殻を多めにする。
- `looks.js` の `HAIR_STYLES` に足す（`scalp`・`strands` も）。`randomLook` の髪型の出やすさの配列（2か所）も 10 個にする。日本人の選手にも、ほどほどに出る重さで。
- 選手作成の画面では、ボタンの文字が2行にならない長さにする（いまの「ソフトモヒカン」までは入る）。

### 1-2. 髪のまだらとぎざぎざを直す（ゆうてぃー「まだらがまだ残る」）

- **めあて**：
  - 試合のカメラ（`'game'` と `'far'`。§7 の画像）で、髪が「ひとかたまりの髪」に見える。
  - ふちはやわらかく、地肌の点々の穴や階段のぎざぎざが目立たない。
  - アップ（`'hi'`）でも、殻どうしのすき間から地肌がのぞかない。
- **やり方は任せる**。考えられるもの：
  - 内側の殻を不透明にして、色を髪の色の暗めにする。
  - `alphaToCoverage`。ゲームは MSAA が効いている。効いていない画質の設定では、いまの切り抜きに戻ってよい。
  - 透明度の画像の縮小版（ミップマップ）で、毛先が細って消えないようにする。
  - 切り抜きのしきい値を見直す。
  - 殻の数とずらし方を見直す。
  - 遠く用（`'far'`）は殻を減らして不透明寄りにする。
- 試合で1人あたりの描画の回数（材質の数）を増やさない。いまは体1・髪1・目（あれば）1。

### 1-3. 顔を 6 → 12 に、つぶれて見えるのを直す（ゆうてぃー「顔のパターンが少ない」「つぶれて見える（横に広く平たい感じ）」「全体に似ている」）

1. **原因を数字で調べてから直す**。
   - **撮り方（カメラ）のせいか**：アップのカメラ（0.62m・視野 28°）と、遠くから細い視野（たとえば 1.6m・視野 11°）で同じ顔を並べて撮り、顔の幅÷顔の高さ（目の高さで測る頬骨の幅 ÷ まゆの間からあご先まで）を比べる。
   - **素体の形のせいか**：素体（`pose.py` の `TARGETS`）を `scripts/model_spec/mpfb_pure.py` の形と並べて、比を比べる。日本人の成人男性の平均（頬骨の幅 約 14〜14.5cm、まゆの間からあご先 約 12〜13cm）とも比べる。
   - 結果は REPORT に数字と画像で。
   - カメラのせいなら、`tests/variety.py`・`tests/closeup.py` の撮り方を直す。ゲームの画面のカメラ（タイトル・選手作成。`src/three/scenes.js`）は**さわらずに、REPORT に「こう変えるとよい」と書く**（ソーイが直す）。
   - 素体のせいなら、頭の係数で直す（§6 の「骨を動かさない」を守る）。
2. **顔を 12 にする**（`faces.py` の `FACES`、`looks.js` の `FACES`）。
   - いまの `a`〜`f` の id と、名前に合った性格（a 標準・b シャープ・c やわらか・d がっしり・e 彫りが深い・f 厚いくちびる）は残す。セーブに id が入っているので、id は変えない・消さない。係数は強めに直してよい。
   - 足す `g`〜`l` は、選手の多くが日本人なので**東アジアの顔の幅を広げるもの**を中心に。目の大きさと形（一重・奥二重・二重、つり目・たれ目）、鼻の高さと幅、口の大きさ、あご（細い・広い・出る・引っこむ）、ほお骨、頭の縦横、年齢感（若い・大人っぽい）の組み合わせで、**並べてすぐ見分けられる**こと。
   - 1つか2つは、ちがう出身の幅（東南アジア・南米など）に使ってよい。
   - 名前は6文字以内（例：「切れ長」「童顔」「面長」「鼻すじ」「たれ目」「大人顔」など。わかりやすく、人を悪く言う言葉は使わない）。
   - 係数は MPFB2 の顔の targets（`head/`・`chin/`・`nose/`・`mouth/`・`eyes/`・`eyebrows/`・`cheek/`・`ears/`・`forehead/` など）だけ。**外の顔の画像やスキャンは使わない**。
   - 顔のモーフは、いまと同じく、髪の下の頭とえりより下を動かさない（`build.py` の `face_variants`）。髪と服は全員共通のまま。
3. **出身ごとの出やすさ**（`looks.js` の `ORIGIN` の `face`、`randomLook` の出身なしの配列）を 12 個にして、決め直す。
   - 日本人（`jp`）の 731人のうち、同じ顔がいちばん多いものでも 25% 以下にする。
   - 肌の色との組み合わせ（いまの「肌の濃い選手は f が出やすい」など）は、新しい顔にも同じ考えで。

### 1-4. 小さい直し（`CLAUDE.md` §7 の「残り」）

- 試合用の耳が角ばる（軽くするときに耳の形を残す重み `ear_w` など）。
- `volume`（アップバング）を、正面から見て short とはっきりちがう形に（前髪が上へ立ち上がる）。
- `e`・`f` の鼻が少し長い。
- **まゆを髪の色に合わせる**：いまは `face_01.png` に黒で描いてある。
  - まゆだけ別の画像にする（たとえば `brows.png`、白＝色。`scalp` と同じ考え）。
  - `kit.js` で、髪の色より少し暗い色でぬる。
  - 金髪・アッシュでも、まゆが消えて見えない濃さにする。

### 1-5. 余裕があれば（やらなくても合格。やったら REPORT に）

- **体格の作り分け**：「やせ」「がっしり」のモーフ（`body`・`body_lod1` に `build_slim`・`build_stocky`）。
  - 服の殻も一緒に動くこと。**骨の位置は動かさない**。
  - ゲームでの使い方（`o.build` との関係）は REPORT に書く。つなぐのはソーイ。
- 頭の法線マップ（アップ用の高精細から焼く）。`gltfPlayer.js` は `o.normalMap` を受け取れる。

## 2. 変えてはいけないもの（ゲームのほかの部分がたよっている）

- 骨 17 本の名前・つながり・**位置**。新しい GLB の関節の位置が、いまの GLB から **3mm 以上ずれない**（動き `anim.js` と `public/motions/` がこの骨で作ってある）。
- メッシュの名前（`body`・`body_lod1`・`eyes`・`hair_<id>`）、顔のモーフの名前（`face_<id>`）、UV の割り付け（`CLAUDE.md` §5）、背番号・名前・ユニフォームの描き方、体の向き（正面 −Z）と身長 1.80m。
- いまある髪型 8 つと顔 6 つの id（セーブに入っている）。
- 大きさの上限：
  - `player.glb` 1,000KB まで（いま 760KB）、`player_hi.glb` 2,000KB まで（いま 1,551KB）。
  - `public/models/` に足す画像は合わせて 400KB まで。
  - 三角形：試合用は1人（body＋目＋髪1つ）8,800 まで（いま 8,234）、アップ用は 21,500 まで（いま 19,820）、`body_lod1` は増やさない（いま 2,984）。髪1つは試合用 1,000・アップ用 4,000 まで。
- 作り直しは、いまと同じく**毎回同じファイルができる**（乱数はシードを決める）。

## 3. 合格テスト（作って、通してから PR）

1. **作り直し**：`python3 scripts/model_mpfb/assemble.py --tex --hi` を2回回して、`public/models/` が2回とも同じバイトになる。
2. **形の検査**：`tests/face_check.py` を新しく作る。次を出して、ちがえば NG：
   - 2つの GLB の、メッシュごとの三角形の数、ファイルの大きさ（§2 の上限）。
   - 関節の位置と、`main` の GLB（`git show main:public/models/player.glb`）とのずれ（3mm 未満）。
   - モーフの名前と、髪のメッシュの名前。
   - `looks.js` の `HAIR_STYLES`・`FACES` の id が GLB とそろっているか。
   - `ORIGIN` などの配列の長さが選択肢の数と同じか。
3. **見た目（ゲームと同じ読みこみ）**：
   - `tests/variety.py` を新しい髪型・顔に合わせて直して、`styles`（`hi` と `--detail game`）・`colors`・`faces`・`mix`・`face`・`mouth` を撮る。
   - `tests/closeup.py`。
   - 1-3 の比べる画像（カメラ2通り × 顔 12）。
4. **ゲームの中で**：
   - `npm run build` が通る。
   - `python3 tests/camshots.py`（タイトルと試合カメラ）、`python3 tests/watch.py 15`（試合を見るで、遠くの選手の髪と顔）、`python3 tests/anim.py model`（体と動きがくずれていない）。
   - `python3 tests/career_ui.py 15 se max`：3機種で選手作成を通す。`cv_機種_mk3.png` が見た目の画面。髪型 10・顔 12 のボタンがはみ出さない・文字が2行にならないことを見る。画面の下のほうが撮れていなければ、`tests/face_ui.py` を新しく作り、見た目の画面をスクロールして撮る。
   - `python3 tests/smoke.py` が ALL OK。
5. 撮った画像を**自分の目で見る**：
   - 前髪・分け目が自然か、髪のぎざぎざ・穴が減ったか。
   - 顔が見分けられるか、つぶれて見えないか。
   - 耳・まゆ、首とえりのさかい目がくずれていないか。

## 4. 出し方

- ブランチ `face-hair`（この発注書があるブランチ）で作り、PR を出す（**マージしない**）。`docs/` はコミットしない（マージのときにソーイが作り直す）。
- ゆうてぃーが PR の画面で見られるように、**前と後を並べた画像**を `face-spec/shots/` に置く（JPEG、1枚 300KB まで、合わせて 3MB まで）：
  - 顔の一覧（前・後）。
  - 髪型の一覧（アップ・試合用、前・後）。
  - 1-3 のカメラの比べ。
  - 試合を見るの1コマ（前・後）。
- `face-spec/REPORT.md` に書くこと：
  - できたこと。
  - 確かめ方（コマンドと見てほしい画像）。
  - 1-3 の原因の数字。
  - 顔 12 の係数と名前の表。
  - 出身ごとの出やすさの表。
  - 大きさと三角形の前後。
  - 既知の問題と持ち越し。
  - 本体に頼みたいこと（カメラ・`o.build` など）。
  - 決めてほしいこと。
- 迷ったら REPORT の「決めてほしいこと」に書いて、止まらずに進める。見た目の良し悪しの最後の判断はゆうてぃーがする。

## 5. ライセンス

- 使ってよいのは MPFB2 の素材（CC0）と、自分でスクリプトで作るもの（画像・形）だけ。
- 外の画像・モデル・テクスチャ（写真、ほかのゲームの素材、ライセンスのわからないもの、NC・ND・研究専用）は使わない。
- 新しく使った MPFB2 のファイルがあれば、REPORT に一覧を書く。

## 6. さわってよい範囲

- 変える・作る：
  - `scripts/model_mpfb/**`、`public/models/**`（作り直した出力）。
  - `tests/variety.py`・`tests/closeup.py`・`tests/face_*.py`（新しく）、`face-spec/REPORT.md`・`face-spec/shots/**`。
- 決まった所だけ変えてよい：
  - `src/three/looks.js`：選択肢の表と出やすさの配列。関数の形は変えない。
  - `src/three/models.js`：新しい画像を読みこむ所。
  - `src/three/gltfPlayer.js`：髪の材質、`faceGeometry`、まゆの色を渡す所。
  - `src/three/kit.js`：顔・まゆ・地肌の髪をぬる所。シャツ・背番号・色見本はさわらない。
  - どれも、ほかから呼ばれている関数の名前と引数は変えない。手作りの体（`makePlayer`）でも動くこと。
- **それ以外は変えない**：
  - とくに `src/three/anim.js`・`matchview.js`・`scenes.js`・`stadium.js`・`body.js`。
  - `src/screens/`・`src/match/`・`src/career/`・`src/play/`・`src/practice/`・`public/motions/`・`public/audio/`・`docs/`・`package.json`・`CLAUDE.md`。
  - 本体に足してほしいことは REPORT に書く。
- npm のパッケージは増やさない。Python のパッケージを足したら REPORT に書く。
