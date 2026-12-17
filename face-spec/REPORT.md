# 完了報告：選手の顔と髪の仕上げ（ブランチ `face-hair`）

発注書（`face-spec/BRIEF.md` v1.0）に基づき、選手の髪型追加・髪の描画品質改善・顔がつぶれて見える原因の数値調査と修正・顔12パターン化・細部修正（耳・アップバング・鼻・まゆの色連動）および合格テスト一式を実施しました。

---

## 1. できたこと

1. **髪型 2 種の追加（§1-1：計 8 → 10 種）**
   - `fringe`（**前髪おろし**）：生え際から約 7cm 下（まゆにかかる高さ `y ≈ 1.700m`）まで前髪をおろし、毛先を不ぞろいにして少し横へ流し、毛先ほど透ける多層構造（試合用 4 殻・アップ用 5 殻）で作成。横は耳の上部に軽くかかり、後ろはえりあしまで届く形にしました。
   - `center`（**センターパート**）：正面〜頭頂の中心線（`x = 0`）で左右に分け、前髪が分け目から外へカーブしてこめかみ〜まゆの外はしの高さへ流れる形にしました。地肌画像として新しく `scalp_part.png` を生成し、分け目の地肌が細く自然に見えるようにしています。
   - `src/three/looks.js` の `HAIR_STYLES`（10 個）と `randomLook` の髪型重み配列（2 か所とも 10 個）を更新しました。既存の 8 種の `id` と並び順（1〜8 番目）はそのまま維持しています。

2. **髪のまだら・ぎざぎざ・点々の穴の改善（§1-2）**
   - **後頭部の点々の穴の解消**：粗い髪の殻（とくに試合用の `fade`・`twoblock`）で `x = 0` 分割後の短い辺により弦のたるみ補正（`sag`）が過小になって地肌が飛び出していた問題を修正し、さらに `body` 頭部メッシュとの法線方向クリアランス検査を入れて地肌の突き抜けをゼロにしました。あわせて内側の殻（`tile = 0`）は生え際より上の地肌領域で完全不透明・暗めの頂点カラー（`0.50`〜）にし、`scalp_fade.png` の刈り上げ境界上側も隙間なく塗るようにしました。
   - **ふちの階段状のぎざぎざと遠景の細り解消**：`hair_strands.png`・`hair_strands_curly.png` の透明度を 2 値（0 / 255）から滑らかな階調に改め、`gltfPlayer.js` の髪の材質（`hairMat`、材質数は 1 のまま増加なし）に画面空間微分つきの `alphaToCoverage` を適用しました（MSAA 非対応環境では従来の `alphaTest` 切り抜きと等価にフォールバック）。また縮小ミップマップ生成時にアルファ濃さを段階補正し、遠く用（`'far'` / `o.lod`）では閾値を下げて不透明寄りの「ひとかたまりの髪」に見えるようにしました。
   - **パーマ（`curly`）の改善**：針金状の細い輪だけでなく柔らかいカールの房と明暗ハイライトを重ね、前髪の生え際を少し覆う長さを足して生え際の直線的な透けと輪郭のぎざぎざを解消しました。

3. **「顔がつぶれて見える」原因の数値調査と修正、顔 6 → 12 種への拡張（§1-3）**
   - 素体の形とカメラの両面を数値で計測し（詳細は下記 §3）、**① MPFB2 `asian-male-young` 素体の頬骨幅が `15.48 cm` と日本人成人男性平均（`14.0〜14.5 cm`）より約 `1.2 cm` 広いこと（主因）**、および **② 一覧撮影カメラ `0.62m・視野 28°` では鼻先まで `45.4 cm` しかなく顔中央部が輪郭に対し `+23.6%` 拡大される近距離パース歪み（副因）** の両方を確認しました。
   - 骨の位置を **0.0000 mm** も動かさない頭の係数（`head-scale-horiz-decr` など）で素体 `a` の頬骨幅を **`14.35 cm`** に整え、`tests/variety.py`・`tests/closeup.py` のアップ撮影を望遠ポートレート（`1.6m・視野 11.5°`）に改めました。
   - 顔を **12 種類（`a`〜`l`）** に拡張しました。既存の `a`〜`f` の `id` と性格を保ちつつ（`b` で横幅を広げていた `head-oval` を外すなど改善）、東アジアの幅を広げる `g`（切れ長）・`h`（童顔）・`i`（面長）・`j`（たれ目）・`k`（大人顔）と、東南アジア・南米・沖縄系などにも合う `l`（くっきり）を追加しました。
   - `looks.js` の `ORIGIN`（9 区分）および出身なしの顔配列を 12 個に更新し、J1 実データ 731 人（うち `jp` 589 人）で日本人選手の最多顔シェアを **`14.1%`（上限 25% 以下）** に分散させました。

4. **小さい直し（§1-4）**
   - **試合用の耳の角ばり**：減面時の品質重みを見直し（口・まぶた `16.0`、試合用の耳 `ear_w = 15.0`）、試合用 `player.glb` でも耳の輪郭が滑らかに残るようにしました。
   - **アップバング（`volume`）**：法線方向（前向き）だけでなく上向き（`+Y`）への立ち上がり成分を加え、正面から見て `short` とはっきり区別できる立ち上がり前髪にしました。
   - **`e`・`f` の鼻の長さ**：人種ターゲット差分で下へ垂れ気味だった鼻先・鼻柱を `nose-scale-vert-decr`・`nose-trans-up`・`nose-point-up` で自然な高さに整えました。
   - **まゆの色を髪色に連動**：`face_01.png` から黒いまゆを分離して `brows.png`（白＝まゆのマスク、約 4KB）を新設し、`gltfPlayer.js` と `kit.js` で髪色より少し暗い色を塗るようにしました。金髪（`#cfae6c`）・アッシュ（`#a39c92`）でも肌に埋もれて消えない濃さ（明度上限を抑えたアッシュブラウン／ダークブロンド）に調整しています。

---

## 2. 確かめ方（コマンドと見てほしい画像）

### 前後比較の画像（`face-spec/shots/`、すべて JPEG・1枚 250〜265KB・合計 1.50MB）
- `face-spec/shots/01_faces_before_after.jpg`：顔の一覧（変更前 6 種 vs 変更後 12 種 `a`〜`l`）
- `face-spec/shots/02_hair_hi_before_after.jpg`：髪型の一覧・アップ用 `player_hi.glb`（変更前 8 種 vs 変更後 10 種）
- `face-spec/shots/03_hair_game_before_after.jpg`：髪型の一覧・試合用 `player.glb`（変更前 8 種 vs 変更後 10 種。耳の滑らかさ・後頭部の穴解消）
- `face-spec/shots/04_camera_compare_12faces.jpg`：§1-3 カメラ 2 通り（`0.62m / 28°` vs `1.6m / 11.5°`）× 顔 12 種の比較
- `face-spec/shots/05_watch_before_after.jpg`：試合を見る（近くカメラ・同一シード）の前後比較
- `face-spec/shots/06_colors_and_brows.jpg`：髪色 7 色 × まゆの色連動（金・アッシュ含む）と新髪型・分け目

### 再現と合格テストのコマンド
```sh
# 1. モデルの再生成（2回回して全11ファイルが1バイトも違わず一致することを確認済み）
sh scripts/model_mpfb/fetch_mpfb.sh
python3 scripts/model_mpfb/assemble.py --tex --hi

# 2. 形・上限・骨ずれ（<3mm）・looks.js 整合・日本人顔シェア（<=25%）の検査
python3 tests/face_check.py

# 3. ビルドと見た目の一覧撮影
npm run build
python3 tests/variety.py styles
python3 tests/variety.py styles --detail game --out variety_styles_game.jpg
python3 tests/variety.py colors
python3 tests/variety.py faces
python3 tests/variety.py camcmp --out variety_camcmp.jpg
python3 tests/variety.py mix
python3 tests/variety.py face --style fringe
python3 tests/variety.py mouth
python3 tests/closeup.py public/models/player_hi.glb --style fringe

# 4. ゲーム内・UI（3機種スクロール・1行収まり検査）・スモークテスト
python3 tests/face_ui.py
python3 tests/camshots.py
python3 tests/watch.py 15
python3 tests/anim.py model
python3 tests/smoke.py
```

---

## 3. §1-3「顔がつぶれて見える（横に広く平たい）」原因の数値調査

目の高さで測る頬骨の幅（耳を除く `zygo_w`）、まゆの間（眉間）からあご先までの高さ（`face_h`、参考として鼻根〜あご先 `nasion_h`）、および前後奥行き（耳前〜鼻先）を 3D 頂点と 2D カメラ投影の両方で計測しました。

### 3-1. 素体の 3D 寸法の比較

| 対象 | 頬骨幅 `zygo_w` | 中頬（ほお）幅 | えら幅 `gon_w` | 眉間〜あご先 `face_h`（鼻根〜あご先） | **3D 幅÷高さ**（対 眉間〜あご先） | 耳前〜鼻先の奥行き | `main` との関節位置の差 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 日本人成人男性の平均目安 | 14.0〜14.5 cm | ― | 約 10.8〜11.2 cm | 12.5〜13.5 cm（12.0〜12.6 cm） | **1.06〜1.12** | ― | ― |
| MPFB2 素体（係数なし neutral） | 15.76 cm | 14.51 cm | 12.55 cm | 12.51 cm（11.33 cm） | 1.260 | 11.93 cm | ― |
| `asian-male-young` 1.0 単体 | 16.05 cm | 14.28 cm | 12.35 cm | 13.75 cm（12.10 cm） | 1.167 | 11.43 cm | ― |
| `pose.TARGETS`（`mpfb_pure.py` スケール） | 15.58 cm | 13.83 cm | 11.98 cm | 13.62 cm（12.01 cm） | 1.144 | 11.16 cm | ― |
| **変更前 ゲーム素体 `a`**（`build.py`） | **15.48 cm** | **13.74 cm** | **11.90 cm** | 13.53 cm（11.93 cm） | **1.144** | **11.09 cm** | 0.0000 mm |
| **変更後 ゲーム素体 `a`**（今回） | **14.35 cm** | **12.58 cm** | **10.85 cm** | 13.53 cm（11.93 cm） | **1.061** | **11.19 cm** | **0.0000 mm** |

- **素体側の結論**：`build.py` と `mpfb_pure.py` の比率は `1.144` で完全に一致しており、パイプラインの歪みではありませんでした。一方、MPFB2 の `asian-male-young` 自体が頬骨幅 `15.48〜16.05 cm`・えら幅 `11.90 cm` と日本人男性平均より **約 1.1〜1.3 cm（+8〜10%）横に広く**、前後の奥行きも neutral より約 `0.8 cm` 浅いため、3D 形状そのものが横広・平ためでした。さらに変更前の顔 `b`（シャープ）で使っていた `head/head-oval` は MPFB2 では頭幅・頬幅を `15.48 → 16.73 cm` に広げるターゲットだったため、`a`・`b`・`c` がどれも丸く広く見えていました。
- **素体側の対策**：`pose.py` の `TARGETS` に骨を一切動かさない頭部係数 `('head/head-scale-horiz-decr', 0.40)`・`('head/head-fat-decr', 0.18)`・`('cheek/l,r-cheek-volume-decr', 0.10)`・`('nose/nose-scale-depth-incr', 0.12)` を加え、関節ずれ `0.0000 mm` のまま頬骨幅を `14.35 cm`（日本人成人男性平均の真ん中）に収めました。

### 3-2. カメラ（撮り方）の 2D 投影比較

| カメラ条件 | カメラ Z 位置 | 鼻先（`z=-16.6cm`）までの実距離 | 頭最大幅（`z=-5.9cm`）に対する顔中央の拡大率 | 素体 `a` の 2D 投影（頬骨幅÷顔高） | 素体 `a` の 2D 前ほお幅÷輪郭幅 | 斜め・横顔の見切れ |
|---|---:|---:|---:|---:|---:|---|
| 変更前：`d = 0.62m`・視野 `28°` | `-0.62 m` | **45.4 cm** | **+23.6%**（`56.1 / 45.4`） | 0.942（変更前素体では 1.061） | **0.991**（前ほおが輪郭いっぱいまで膨張） | 回転中心が `z=0` のため斜め・横で鼻と口が右端に見切れる |
| 変更後：`d = 1.60m`・視野 `11.5°` | `-1.60 m` | **143.4 cm** | **+7.5%**（`154.1 / 143.4`） | **1.024**（3D 実寸比 1.061 に忠実） | **0.956**（頬の立体感と耳が自然に見える） | 見切れなし |

- **カメラ側の結論**：`0.62m・視野 28°` では鼻先まで `45cm` しかないため、手前にある鼻・口・前ほおが奥の輪郭や耳に対して **+23.6% 大きく写るセルフィー歪み** が起き、耳が頬の後ろに隠れて前ほおが風船のように平たく膨らんで見えていました（`04_camera_compare_12faces.jpg` で全 12 顔の差を確認できます）。`tests/variety.py`・`tests/closeup.py` を `1.6m・視野 11.5°`（横は `1.7m・14.0°`）に変更して歪みと見切れを解消しました。

---

## 4. 顔 12 種類の名前・実測寸法・係数一覧

すべて 6 文字以内のやさしい日本語とし、既存の `a`〜`f` の `id` と性格を維持しています（`LR(name, w)` は左右 `l-` / `r-` に同じ重みを当てる補助、`ETH(race, w)` は `(macrodetails/<race>-male-young, +w)` と `(macrodetails/asian-male-young, -w)` の組）。

| id | 名前 | 文字数 | 頬骨幅 | えら幅 | 眉間〜あご先 | 3D 幅÷高 | ねらい・特徴 | MPFB2 targets と重み（`faces.py`） |
|---|---|---:|---:|---:|---:|---:|---|---|
| `a` | 標準 | 2 | 14.35 cm | 10.85 cm | 13.53 cm | 1.061 | バランスのよい日本人青年アスリート | 素体（`pose.py` の `TARGETS`）そのまま |
| `b` | シャープ | 4 | 13.90 cm | 10.11 cm | 13.71 cm | 1.014 | 細面であごがすっきり、鼻すじが通る | `head-scale-horiz-decr:0.24`, `head-invertedtriangular:0.22`, `chin-width-decr:0.28`, `chin-triangle:0.26`, `chin-bones-decr:0.22`, `chin-prominent-incr:0.18`, `nose-width1/2/3-decr:0.28/0.38/0.30`, `nose-scale-depth-incr:0.22`, `nose-greek-incr:0.28`, `mouth-scale-horiz-decr:0.08`, `eyebrows-angle-down:0.22`, `LR(cheek-volume-decr:0.26)`, `LR(eye-corner1-up:0.25)`, `LR(eye-height2-decr:0.12)` |
| `c` | やわらか | 4 | 15.40 cm | 11.23 cm | 13.20 cm | 1.167 | 丸顔でほおがやわらかく優しい目・口元 | `head-round:0.46`, `head-age-decr:0.22`, `chin-height-decr:0.26`, `chin-bones-decr:0.38`, `chin-width-incr:0.14`, `nose-scale-vert-decr:0.24`, `nose-point-up:0.26`, `nose-point-width-incr:0.15`, `mouth-angles-up:0.32`, `mouth-lowerlip-volume-incr:0.25`, `eyebrows-angle-up:0.16`, `eyebrows-trans-up:0.14`, `LR(cheek-volume-incr:0.42)`, `LR(eye-scale-incr:0.26)`, `LR(eye-height2-incr:0.26)` |
| `d` | がっしり | 4 | 14.80 cm | 13.17 cm | 13.49 cm | 1.097 | 角ばった輪郭、えらとあごが太く眉が低い | `head-square:0.65`, `head-rectangular:0.24`, `head-scale-horiz-incr:0.16`, `chin-width-incr:0.54`, `chin-bones-incr:0.46`, `chin-prominent-incr:0.30`, `chin-cleft-incr:0.16`, `nose-scale-horiz-incr:0.32`, `nose-width2-incr:0.22`, `nose-hump-incr:0.22`, `mouth-scale-horiz-incr:0.28`, `mouth-upperlip-volume-decr:0.24`, `eyebrows-trans-down:0.32`, `eyebrows-trans-forward:0.40`, `LR(cheek-bones-incr:0.38)`, `LR(eye-height2-decr:0.20)` |
| `e` | 彫りが深い | 5 | 14.33 cm | 11.29 cm | 13.38 cm | 1.071 | 目元が深く鼻が高い（鼻の長さを短縮補正） | `ETH(caucasian,0.72)`, `nose-scale-vert-decr:0.38`, `nose-trans-up:0.24`, `nose-point-up:0.18`, `nose-hump-incr:0.10`, `chin-prominent-incr:0.20`, `eyebrows-trans-down:0.18`, `eyebrows-trans-forward:0.24`, `LR(eye-push1-in:0.18)` |
| `f` | 厚いくちびる | 6 | 14.53 cm | 11.52 cm | 13.63 cm | 1.066 | 広い鼻と厚い唇（鼻先の垂れを短縮補正） | `ETH(african,0.72)`, `nose-scale-vert-decr:0.40`, `nose-trans-up:0.26`, `nose-point-up:0.24`, `mouth-upperlip-volume-incr:0.15`, `mouth-lowerlip-volume-incr:0.15`, `LR(cheek-volume-incr:0.16)` |
| `g` | 切れ長 | 3 | 13.95 cm | 10.25 cm | 13.19 cm | 1.057 | 一重〜奥二重のすっきり切れ長・やや上がり目 | `head-scale-horiz-decr:0.14`, `head-diamond:0.26`, `chin-width-decr:0.16`, `nose-width2/3-decr:0.26/0.22`, `nose-greek-incr:0.24`, `mouth-upper/lowerlip-volume-decr:0.18/0.15`, `eyebrows-angle-down:0.30`, `eyebrows-trans-down:0.14`, `LR(eye-height1/2/3-decr:0.38/0.48/0.32)`, `LR(eye-scale-incr:0.20)`, `LR(eye-corner1-up:0.42)`, `LR(eye-corner2-down:0.24)`, `LR(eye-epicanthus-in:0.42)`, `LR(eye-eyefold-down:0.36)`, `LR(cheek-volume-decr:0.16)` |
| `h` | 童顔 | 2 | 14.71 cm | 10.79 cm | 12.70 cm | 1.158 | 若々しいルーキー感、丸く大きな目と小ぶりな鼻・短めのあご | `head-age-decr:0.45`, `head-scale-vert-decr:0.15`, `head-round:0.16`, `chin-height-decr:0.28`, `chin-prominent-decr:0.08`, `chin-width-decr:0.12`, `chin-bones-decr:0.24`, `nose-scale-vert-decr:0.32`, `nose-scale-depth-decr:0.20`, `nose-point-up:0.28`, `nose-width2-decr:0.16`, `mouth-scale-horiz-decr:0.10`, `mouth-angles-up:0.28`, `mouth-upperlip-volume-incr:0.18`, `eyebrows-trans-up:0.22`, `LR(eye-scale-incr:0.34)`, `LR(eye-height1/2-incr:0.22/0.38)`, `LR(eye-trans-down:0.14)`, `LR(cheek-volume-incr:0.22)` |
| `i` | 面長 | 2 | 13.90 cm | 11.34 cm | 13.99 cm | 0.994 | 縦にすらっと長く落ち着いた骨格 | `head-scale-vert-incr:0.34`, `head-scale-horiz-decr:0.16`, `head-rectangular:0.26`, `chin-height-incr:0.26`, `chin-width-decr:0.10`, `chin-prominent-incr:0.12`, `nose-scale-vert-incr:0.20`, `nose-width2-decr:0.24`, `nose-scale-depth-incr:0.16`, `mouth-trans-down:0.08`, `eyebrows-trans-up:0.14`, `LR(cheek-volume-decr:0.20)`, `LR(eye-trans-out:0.14)`, `LR(eye-trans-up:0.10)` |
| `j` | たれ目 | 3 | 14.76 cm | 10.93 cm | 13.44 cm | 1.098 | 目尻と眉尻がやさしく下がった親しみやすい顔 | `head-round:0.18`, `chin-bones-decr:0.22`, `chin-height-decr:0.12`, `nose-curve-concave:0.22`, `nose-point-width-incr:0.18`, `nose-scale-vert-decr:0.14`, `mouth-scale-horiz-incr:0.22`, `mouth-angles-up:0.38`, `mouth-lowerlip-volume-incr:0.20`, `eyebrows-angle-up:0.45`, `eyebrows-trans-up:0.12`, `LR(eye-corner1-down:0.55)`, `LR(eye-corner2-up:0.26)`, `LR(eye-height1/2-incr:0.28/0.28)` |
| `k` | 大人顔 | 3 | 14.03 cm | 11.00 cm | 13.40 cm | 1.047 | ベテラン感・精悍、高い頬骨と鼻梁・引き締まった口元 | `head-age-incr:0.48`, `head-fat-decr:0.18`, `head-diamond:0.28`, `head-scale-horiz-decr:0.10`, `chin-prominent-incr:0.32`, `chin-bones-incr:0.28`, `chin-cleft-incr:0.20`, `nose-hump-incr:0.32`, `nose-scale-depth-incr:0.25`, `nose-width1-incr:0.18`, `nose-scale-vert-decr:0.12`, `mouth-upper/lowerlip-volume-decr:0.28/0.20`, `mouth-angles-down:0.18`, `mouth-laugh-lines-out:0.28`, `eyebrows-trans-down:0.28`, `eyebrows-trans-forward:0.36`, `eyebrows-angle-down:0.18`, `LR(cheek-bones-incr:0.36)`, `LR(cheek-volume-decr:0.22)`, `LR(cheek-inner-decr:0.12)`, `LR(eye-bag-incr:0.24)`, `LR(eye-height2-decr:0.16)` |
| `l` | くっきり | 4 | 14.12 cm | 10.67 cm | 13.39 cm | 1.055 | 東南アジア・南米・沖縄系にも合う大きな二重目と存在感のある鼻・口 | `head-scale-horiz-decr:0.08`, `forehead-nubian-incr:0.22`, `chin-prominent-incr:0.25`, `chin-width-incr:0.16`, `chin-height-decr:0.12`, `nose-flaring-incr:0.45`, `nose-width3-incr:0.40`, `nose-nostrils-width-incr:0.35`, `nose-scale-vert-decr:0.22`, `nose-scale-depth-incr:0.15`, `mouth-scale-horiz-incr:0.26`, `mouth-upper/lowerlip-volume-incr:0.42/0.40`, `eyebrows-trans-down:0.28`, `eyebrows-trans-forward:0.28`, `LR(eye-scale-incr:0.42)`, `LR(eye-height2-incr:0.38)`, `LR(eye-eyefold-up:0.45)`, `LR(eye-epicanthus-out:0.36)`, `LR(cheek-bones-incr:0.34)` |

---

## 5. 出身ごとの出やすさの表（`src/three/looks.js`）

### 5-1. 顔の重み配列（12 個：`a`〜`l`）

| 区分 | `a` 標準 | `b` シャープ | `c` やわらか | `d` がっしり | `e` 彫り深 | `f` 厚唇 | `g` 切れ長 | `h` 童顔 | `i` 面長 | `j` たれ目 | `k` 大人顔 | `l` くっきり |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `jp`（日本） | 15 | 11 | 10 | 9 | 2 | 0 | 13 | 9 | 10 | 8 | 8 | 5 |
| `kr`（韓国・中国・台湾） | 15 | 12 | 9 | 9 | 1 | 0 | 16 | 8 | 12 | 7 | 8 | 3 |
| `mix`（海外ルーツ等） | 8 | 7 | 6 | 9 | 13 | 18 | 5 | 5 | 6 | 5 | 7 | 11 |
| `br`（ブラジル） | 7 | 6 | 6 | 9 | 14 | 14 | 3 | 5 | 6 | 5 | 10 | 15 |
| `eu`（欧州・豪・北米・亜等） | 9 | 11 | 6 | 10 | 26 | 1 | 3 | 5 | 9 | 5 | 11 | 4 |
| `af`（アフリカ・カリブ） | 4 | 3 | 4 | 8 | 4 | 38 | 2 | 4 | 4 | 3 | 8 | 18 |
| `la`（スペイン語圏中南米） | 8 | 7 | 7 | 10 | 14 | 7 | 4 | 6 | 6 | 6 | 9 | 16 |
| `me`（中東・北アフリカ） | 8 | 9 | 6 | 10 | 24 | 3 | 4 | 4 | 8 | 4 | 12 | 8 |
| `sea`（東南アジア） | 11 | 8 | 10 | 9 | 3 | 3 | 8 | 10 | 6 | 8 | 6 | 18 |
| 出身なし（`null`） | 14 | 11 | 10 | 9 | 5 | 5 | 11 | 8 | 9 | 7 | 6 | 5 |

- **肌の色との連動補正（`randomLook`）**：肌の濃い選手（`si >= 4`）では `f`（×1.6）、日焼け〜濃い肌（`si >= 3`）では `l`（×1.3）が出やすく、明るい〜ふつうの肌（`si <= 2`）では `e`（×1.15）が出やすくなるように組み合わせを広げています。
- **J1 実データ 731 人（うち `jp` 589 人）での実際の出現結果**（`tests/face_check.py` で検証）：
  - `jp` 589 人の内訳：`a` **83 人（14.1%）**、`g` 74 人（12.6%）、`c` 65 人（11.0%）、`b` 63 人（10.7%）、`i` 61 人（10.4%）、`h` 56 人（9.5%）、`k` 54 人（9.2%）、`d` 47 人（8.0%）、`j` 44 人（7.5%）、`l` 30 人（5.1%）、`e` 12 人（2.0%）、`f` 0 人（0.0%）。最多の `a` でも **14.1%（上限 25% 以下）** です。
- **髪型 10 個の重み配列（`short, volume, fade, twoblock, mash, curly, mohawk, buzz, fringe, center`）**：
  - 通常：`[17, 12, 10, 12, 10, 6, 5, 4, 13, 11]`（全 731 人の実出現数：`short` 113・`fringe` 106・`volume` 101・`mash` 76・`twoblock` 75・`fade` 74・`center` 63・`mohawk` 47・`curly` 43・`buzz` 33）
  - 濃い肌（`si >= 4`）／`face === 'f'`：`[4, 2, 8, 2, 0, 8, 3, 8, 1, 2]`

---

## 6. ファイルサイズと三角形数の前後（§2 の上限との比較）

| 項目 | 変更前（`main`） | 変更後（`face-hair`） | §2 の上限 | 判定 |
|---|---:|---:|---:|:---:|
| `player.glb` の大きさ | 760 KB（777,736 B） | **926.9 KB**（949,164 B） | 1,000 KB 以下 | OK |
| `player_hi.glb` の大きさ | 1,551 KB（1,588,768 B） | **1,873.3 KB**（1,918,264 B） | 2,000 KB 以下 | OK |
| `public/models/` に追加した画像の合計 | ― | **33.3 KB**（`brows.png` 4.0KB＋`scalp_part.png` 29.4KB） | 400 KB 以下 | OK |
| 試合用 1 人ぶんの三角形（`body + eyes + 最大髪`） | 8,234（7,102 + 280 + 852） | **8,470**（7,226 + 280 + 964） | 8,800 以下 | OK |
| アップ用 1 人ぶんの三角形（`body + eyes + 最大髪`） | 19,820（16,010 + 280 + 3,530） | **19,545**（16,080 + 280 + 3,185） | 21,500 以下 | OK |
| `body_lod1`（遠く用）の三角形 | 2,984 | **2,978** | 2,984 以下（増やさない） | OK |
| 試合用の髪 1 つの三角形（9 メッシュ） | 585〜852 | **579〜964**（`fringe` 944・`center` 964） | 1,000 以下 | OK |
| アップ用の髪 1 つの三角形（9 メッシュ） | 1,695〜3,530 | **1,595〜3,185**（`fringe` 3,015・`center` 3,000） | 4,000 以下 | OK |
| 骨 17 本の位置の `main` からの最大ずれ | ― | **0.0000 mm**（`player.glb`・`player_hi.glb` とも） | 3.0 mm 未満 | OK |

---

## 7. ライセンスと新しく使った素材・パッケージ（§5・§6）

- 使用した素材はすべて **MPFB2 の CC0 素材（`src/mpfb/data/`）** と、`scripts/model_mpfb/` で手続き生成した画像・形状のみです。外部の画像・モデル・顔スキャン・実在選手を模したデータ・MPFB2 の GPL コードは一切使用していません。
- npm パッケージおよび Python パッケージの追加はありません（§0 に記載のパッケージのみ使用）。
- **今回新しく参照した MPFB2 の CC0 target ファイル（`src/mpfb/data/targets/` 配下、計 63 ファイル）**：
  - `head/`: `head-age-incr`, `head-diamond`, `head-fat-decr`, `head-invertedtriangular`, `head-rectangular`, `head-scale-horiz-decr`, `head-scale-horiz-incr`, `head-scale-vert-decr`
  - `chin/`: `chin-cleft-incr`, `chin-prominent-decr`, `chin-width-decr`
  - `cheek/`: `l-cheek-inner-decr`, `r-cheek-inner-decr`
  - `forehead/`: `forehead-nubian-incr`
  - `eyebrows/`: `eyebrows-angle-down`, `eyebrows-trans-up`
  - `eyes/`（`l-`・`r-` 各ペア）: `eye-bag-incr`, `eye-corner1-down`, `eye-corner1-up`, `eye-corner2-down`, `eye-epicanthus-in`, `eye-epicanthus-out`, `eye-eyefold-down`, `eye-eyefold-up`, `eye-height1-decr`, `eye-height1-incr`, `eye-height3-decr`, `eye-push1-in`, `eye-trans-down`, `eye-trans-out`, `eye-trans-up`
  - `nose/`: `nose-curve-concave`, `nose-flaring-incr`, `nose-nostrils-width-incr`, `nose-point-width-incr`, `nose-scale-depth-incr`, `nose-trans-up`, `nose-width1-decr`, `nose-width1-incr`, `nose-width2-incr`, `nose-width3-incr`
  - `mouth/`: `mouth-angles-down`, `mouth-laugh-lines-out`, `mouth-lowerlip-volume-decr`, `mouth-trans-down`, `mouth-upperlip-volume-incr`
  - （※ `macrodetails/caucasian-male-young`・`african-male-young` は従来から `ETH()` 経由で使用）

---

## 8. 既知の問題と持ち越し

- §1-5「余裕があれば」の 2 項目（`build_slim`／`build_stocky` の体格モーフ、および頭部の焼き付け法線マップ）は、12 種類の顔モーフと 10 種類の髪型を入れた状態で `player.glb`（926.9KB / 上限 1,000KB）・`player_hi.glb`（1,873.3KB / 上限 2,000KB）の容量マージンを安全に保つため、今回は見送りました。必要になった場合はモーフ差分の `int16` 量子化（`KHR_mesh_quantization`）または別テクスチャ枠とあわせて追加できます。
- Windows 環境で既存の `tests/career_ui.py` を直接走らせると、末尾のシート合成（113 行目）が Linux 固定パス `/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc` を参照するため、個別画面 PNG 保存後のシート合成でフォント読み込みエラーになります（§6 により `tests/career_ui.py` は変更せず、新設した `tests/face_ui.py` では環境非依存で 3 機種の見た目画面スクロール・はみ出し・2 行折り返し検査とシート出力を通しています）。

---

## 9. 本体に頼みたいこと（ソーイへ）

1. **選手作成画面（`src/three/scenes.js` の `titleScene` `'face'` カメラ）の微調整案**：
   - `scenes.js` 63 行目の `view === 'face' ? [0.42, 1.66, 26]` は、画面上部の 3D 枠（高さの約 34%）に対してカメラ実距離が約 `2.8〜3.1m` になるため、一覧スクリプトのような近距離セルフィー歪みは起きていません。
   - ただ、注視点 `ty = 1.66` は口〜鼻の下あたりで、立ち上がりのある `volume`（アップバング）や長い前髪とあわせて見るには **`[0.43, 1.68, 24]`** 前後（注視点を 2cm 上げて目の少し下に寄せる）にすると、頭頂からあご先までの上下余白がより均等になります。
2. **将来の体格モーフ（`o.build`）連携について**：
   - いまは `gltfPlayer.js` 95 行目で `w = h * (o.build || 1); scene.scale.set(w, h, w)` として頭やスパイクごと横拡大しています。将来 `build_slim`・`build_stocky` モーフを入れる場合は、`faceGeometry(mesh, o.faceShape, o.build)` で `o.build < 1` のとき `build_slim`、`o.build > 1` のとき `build_stocky` をモーフ焼き込みし、`scene.scale` は `(h, h, h)` にすると頭幅やボールとの足元の比率が崩れず自然になります。

---

## 10. 決めてほしいこと（ゆうてぃーへ）

1. **追加した顔 6 種の名前と雰囲気**（`face-spec/shots/01_faces_before_after.jpg`）：
   - `g` **切れ長**、`h` **童顔**、`i` **面長**、`j` **たれ目**、`k` **大人顔**、`l` **くっきり** の 6 つにしました。名前の言い換え（例：`くっきり` → `目鼻立ち`・`南国風` など）や、もっと強く／弱くしたい顔があれば教えてください。
2. **追加した髪型 2 種の長さと分け目**（`face-spec/shots/02_hair_hi_before_after.jpg`・`06_colors_and_brows.jpg`）：
   - `前髪おろし` のまゆへのかかり具合と透け感、`センターパート` の分け目の地肌の細さ・前髪の広がり具合がイメージ通りか見ていただきたいです。
