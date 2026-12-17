# Blender モーション作成 完了報告（REPORT2.md）

発注書その2（`motion-spec/BRIEF2.md`）に基づき、CMU モーションキャプチャに無かった **GK の横っ飛び・起き上がり・スライディング・トラップ（インサイド／胸）の計 8 モーション（132.6 KB）** を Blender 5.3.1 の Python スクリプト（`scripts/blender/`）で作成し、`public/motions/` に追加しました（1 回目の CMU 10 モーションは一切変更せず、**全 18 モーション合計 361.1 KB / 上限 600 KB**）。

全 18 モーションで拡張後の `python tests/motion_check.py` の **ALL OK** を確認し、`tests/motion_render.py` で撮った **前・横・後ろ・上（4 方向 × 8 コマ）** のコマ撮り（`tests/out/motion_<id>.jpg`）をすべて目視確認・ブラッシュアップ済みです。

---

## 0. ゆうてぃーが見るための手順

### 方法 A：4 方向コマ撮り画像で見る（すぐ見られる）
`tests/out/` に前・横・後ろ・上の 4 方向コンタクトシートが保存されています（再生成も 20 秒ほどで完了します）：
```powershell
python tests/motion_render.py gk_dive_r gk_dive_l gk_getup slide_r slide_l trap_r trap_l trap_chest
```
確認する画像：
- `tests/out/motion_gk_dive_r.jpg` / `motion_gk_dive_l.jpg`
- `tests/out/motion_gk_getup.jpg`
- `tests/out/motion_slide_r.jpg` / `motion_slide_l.jpg`
- `tests/out/motion_trap_r.jpg` / `motion_trap_l.jpg` / `motion_trap_chest.jpg`

### 方法 B：ブラウザの 3D ビューアで動かして見る（スロー再生・コマ送り・視点回転）
1. リポジトリ直下で開発サーバーを起動：
   ```powershell
   npm run dev
   ```
2. ブラウザで以下を開く：
   - `http://localhost:5173/tests/dev/motion_view.html`
   - 特定の動きを直接開く場合：`http://localhost:5173/tests/dev/motion_view.html?m=gk_dive_r`
3. 左上のドロップダウンから 8 つの新しい動き（`gk_dive_r`〜`trap_chest`）を選び、`0.25x` / `0.5x` スロー再生や `<` `>` コマ送り、`Front` / `3/4` / `Side` / `Back` / `Top` / `Bones` ボタンで確認できます。

### 参考：Blender からの再生成・数値チェック手順
```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python scripts/blender/build_motions.py
python tests/motion_check.py
```
（確認用の `.blend` ファイルを `scripts/blender/raw/` に出したい場合は末尾に `-- --save-blend` を付けます。`scripts/blender/raw/` は `.gitignore` 済みです。）

---

## 1. 作った動きの一覧と検証結果

| id | 土台 (`source.base`) | コマ数 / 長さ | 容量 | events (秒) | 最大すべり (上限 1.0cm) | 全身めり込み (上限 1.0cm) | 最大1コマ跳び (上限 30°) | 膝最大X / 肘最小X | hips 移動 / 高さ範囲 |
|---|---|---:|---:|---|---:|---:|---:|---:|---|
| `gk_dive_r` | `keyframe` (Blender) | 38f / 1.27s | 19.1 KB | `reach: 0.60`, `land: 0.87` | 0.02 cm | 0.00 cm | 20.1° | −14.0° / +10.0° | `x: +2.05m`, `z: -0.31m`, `y: 0.25〜0.91m` |
| `gk_dive_l` | `keyframe` (`gk_dive_r` 反転) | 38f / 1.27s | 19.7 KB | `reach: 0.60`, `land: 0.87` | 0.02 cm | 0.00 cm | 20.1° | −14.0° / +10.0° | `x: -2.05m`, `z: -0.31m`, `y: 0.25〜0.91m` |
| `gk_getup` | `keyframe` (Blender) | 32f / 1.07s | 16.6 KB | `up: 0.87` | 0.02 cm | 0.00 cm | 21.2° | −30.0° / +26.0° | `x: -0.11m`, `z: -0.08m`, `y: 0.25〜0.85m` |
| `slide_r` | `keyframe` (Blender) | 42f / 1.40s | 20.8 KB | `touch: 0.77`, `rest: 1.23` | 0.01 cm | 0.00 cm | 28.2° | −6.0° / +22.0° | `z: -3.30m`, `y: 0.25〜0.90m` |
| `slide_l` | `keyframe` (`slide_r` 反転) | 42f / 1.40s | 21.4 KB | `touch: 0.77`, `rest: 1.23` | 0.01 cm | 0.00 cm | 28.2° | −6.0° / +22.0° | `z: -3.30m`, `y: 0.25〜0.90m` |
| `trap_r` | `keyframe` (Blender) | 21f / 0.70s | 10.8 KB | `touch: 0.37` | 0.04 cm | 0.00 cm | 13.7° | −28.0° / +32.0° | `z: +0.02m`, `y: 0.90〜0.92m` |
| `trap_l` | `keyframe` (`trap_r` 反転) | 21f / 0.70s | 10.9 KB | `touch: 0.37` | 0.04 cm | 0.00 cm | 13.7° | −28.0° / +32.0° | `z: +0.02m`, `y: 0.90〜0.92m` |
| `trap_chest` | `keyframe` (Blender) | 27f / 0.90s | 13.4 KB | `touch: 0.43` | 0.03 cm | 0.00 cm | 9.8° | −35.5° / +32.0° | `z: +0.02m`, `y: 0.85〜0.92m` |

- **ファイルサイズ**：新規 8 ファイル合計 **132.6 KB**（単体最大 21.4 KB / 上限 60 KB）。既存 CMU 10 ファイル（228.5 KB）と合わせた全 18 ファイル合計は **361.1 KB / 上限 600 KB**。
- **実メッシュめり込みチェック（Blender 評価済み `body` メッシュ全頂点の最小 Y）**：
  - `gk_dive_r`/`l`: `0.000m`、`gk_getup`: `-0.005m`（0.5cm）、`slide_r`/`l`: `-0.002m`（0.2cm）、`trap_r`/`l`: `0.000m`、`trap_chest`: `0.000m`。ボーン座標だけでなく実メッシュ頂点レベルでも 1cm 未満（ほぼ 0cm）をクリアしています。
- **座標系の整合性検証**：
  - `public/models/player.glb` を Blender 5.3.1 へインポートすると、全 17 ボーンのローカル軸がゲーム座標系（+X 右・+Y 上・−Z 正面）と一致することを、既存 `run_jog.json` のフレーム 0 を逆適用した FK 照合（全ボーン誤差 `0.0000m`）で確認済みです。

### 足すべりチェックで除いた区間（`contact = 0` のコマ）
発注書 §5.1 に従い、空中・滑走・浮かせ区間を非接地（`contact = 0`）として足すべり判定から除外し、それ以外の接地区間はすべて 2-Bone 解析 IK で地面 `y = 0` にロックしています（すべり最大 0.04 cm/コマ）：

| id | L 足の接地 (`contact=1`) | L 足の除外区間 (`contact=0`) | R 足の接地 (`contact=1`) | R 足の除外区間 (`contact=0`) |
|---|---|---|---|---|
| `gk_dive_r` | `f=0..4`（初期構え〜踏み切り準備） | `f=5..37`（蹴り出し〜空中〜着地横臥） | `f=0..2`, `f=5..8`（構え・パワー1歩蹴り出し） | `f=3..4`（ステップ移動）, `f=9..37`（離地〜空中〜横臥） |
| `gk_dive_l` | `f=0..2`, `f=5..8` | `f=3..4`, `f=9..37` | `f=0..4` | `f=5..37` |
| `gk_getup` | `f=14..31`（しゃがみ起き〜構え完了） | `f=0..13`（横臥〜起き上がり途中） | `f=15..31`（しゃがみ起き〜構え完了） | `f=0..14`（横臥〜起き上がり途中） |
| `slide_r` | `f=6..7`（助走の軸足踏み込み） | `f=0..5`（助走スイング）, `f=8..41`（滑走中の折りたたみ軸足） | `f=0..2`（助走の接地） | `f=3..41`（振り上げ〜前方伸展滑走） |
| `slide_l` | `f=0..2` | `f=3..41` | `f=6..7` | `f=0..5`, `f=8..41` |
| `trap_r` | `f=0..20`（全コマ軸足固定・除外なし） | なし | `f=0..2`, `f=19..20`（構え・着地） | `f=3..18`（右足浮かせ〜インサイド受け〜クッション引き） |
| `trap_l` | `f=0..2`, `f=19..20` | `f=3..18` | `f=0..20`（全コマ軸足固定・除外なし） | なし |
| `trap_chest` | `f=0..26`（全コマ両足固定・除外なし） | なし | `f=0..26`（全コマ両足固定・除外なし） | なし |

---

## 2. Quaternius のライセンス確認結果（今回不使用とした理由）

発注書 §1 に従い、Quaternius の公式ページを直接確認しました：

- **確認したページ**：
  1. `https://quaternius.com/packs/universalanimationlibrary.html` — パック情報欄に `License: CC0`（`https://creativecommons.org/publicdomain/zero/1.0/`）の表記あり。
  2. `https://quaternius.com/packs/universalanimationlibrary2.html` — パック情報欄に `License: CC0` の表記あり。
  3. `https://quaternius.com/license.html` — **2026-08-28 改定の Quaternius Asset License (QAL) v1.0** に更新されており、Section 3(a) に **「You may not extract, repackage, sublicense, sell, or otherwise redistribute the Assets (in original or modified form) as a standalone asset... This restriction applies regardless of how much the Assets have been modified.」**（改変後であっても単体アセットとしての再配布禁止）の制限あり。
  4. `https://quaternius.itch.io/universal-animation-library` / `https://quaternius.itch.io/universal-animation-library-2` — 説明文には `(CC0 License)` とあるものの、Library 2 は 2026-09-28 に v2.2 更新が行われており、サイト共通ライセンス（QAL v1.0）とのあいだに表記のねじれが存在。
- **判断**：
  1. 公開リポジトリにモーション JSON を置くため、QAL v1.0 とのライセンス解釈リスクを完全に避けるべきこと。
  2. Quaternius の両ライブラリは汎用アクション（戦闘・パルクール・農場・釣り・ゾンビ等）中心であり、サッカー特有の GK 横っ飛び・片脚折りたたみスライディング・インサイド/胸トラップにそのまま合うクリップが無いこと。
  3. 以上から Quaternius の素材は一切使用せず、**全 8 モーションを Blender の Python スクリプトによるキーフレーム自作（`base: "keyframe"`）** としました。

---

## 3. コマ撮り目視確認とブラッシュアップ内容

前・横・後ろ・上の 4 方向コマ撮り（`tests/out/motion_<id>.jpg`）を目視し、初回出力から以下の 5 点を改善して再検証済みです：
1. **`gk_dive_r` / `gk_dive_l`**：着地時（`f=26 LAND`）に下側の前腕を地面近くへ降ろして「腰と前腕から着地・頭は浮かせる」姿勢を明確化。空中伸展時（`f=18 REACH`）の上側脚の後ろ引きも強調。
2. **`gk_getup`**：起き上がり前半（`f=4〜9`）で右手を地面近くへ伸ばして体を押し上げる動きを追加し、腹筋だけで起きている不自然さを解消。
3. **`slide_r` / `slide_l`**：左脚（軸足側）の折りたたみは `YXZ` 先ひねり外旋で水平面内に収め地面めり込みをゼロ化。さらに伸ばした右脚を芝生すれすれまで低くし、上体の寝かせ角も強めて鋭いスライディング姿勢に改善。
4. **`trap_r` / `trap_l`**：`f=11 TOUCH` で右足をやや前へ出し、`f=15` でしっかり後ろへ引くクッション差を強調（左軸足は全コマ固定、右足はタッチ時に地面から約 7cm 浮き）。
5. **`trap_chest`**：胸を反らす最高点（`f=13 TOUCH`）で肘を自然に曲げて T ポーズ感を解消。

---

## 4. 本体（ソーイ）への引き継ぎメモ

- **`gk_dive_r` → `gk_getup` のつなぎ**：`gk_getup` のフレーム 0 は `gk_dive_r` の最終フレーム（右側横臥、`hips.y = 0.25m`）とポーズが完全一致するように作ってあります。`gk_dive_r` 終了位置へ `gk_getup` の相対移動を足してクロスフェード（0.10s 程度）するとシームレスに起き上がります。
- **`slide_r` / `slide_l` のルート移動**：助走込みで `z: 0.00m → -3.30m`（`touch` 時点で `-2.92m`、`rest` 時点で `-3.28m`）と減速カーブを描きます。ゲームの物理移動と合わせる場合は、1 コマごとの `root[f] - root[f-1]` を使うか、ゲーム側速度曲線に同期して再生してください。
- **`trap_r` / `trap_l` / `trap_chest` のボール同期**：`events.touch`（`trap_r`/`l`: `0.37s`、`trap_chest`: `0.43s`）の直前から再生を開始してボール到達時刻に合わせると、インサイド面・胸で受けて勢いを殺す動きが噛み合います。

---

## 5. 決めてほしいこと

1. **左ダイブ後の起き上がり（`gk_getup_l`）の要否**：
   - 現在は発注書 §2 の 8 ID に従い、右側横臥から起きる `gk_getup` のみ作成しています。左ダイブ（`gk_dive_l`）から起きるとき用に、左右反転した `gk_getup_l.json` も追加しておくか、あるいはゲーム側で X 反転適用するか。
2. **スライディング距離（現在 3.30m）とダイブ高さ（現在 腰の高さ前後 `hips.y = 0.80〜0.91m`）の微調整**：
   - 発注書の目安（スライディング 2.5〜3.5m、ダイブは腰の高さ前後）のど真ん中に合わせています。実機（`anim.js`）に組んだあと、距離や高さを変えたくなれば `scripts/blender/motions_def.py` のキーフレーム数値を直して再生成するだけで即反映できます。
3. **`tests/motion_check.py` の「1 コマ 30° 上限」の適用範囲**：
   - 1 回目の CMU 10 モーションは発注書 §4 により変更不可のため、30° チェックは `source.tool == "Blender"` の新規モーションに対して必須エラーとし、CMU モーションは参考値表示のみにしています（CMU の `run_sprint` / `stop` 等は 30fps サンプリング上の高速スイングで 30° を超えるコマがあるため）。この運用で問題ないか。

---

## 6. FIX2 で直したこと

`motion-spec/FIX2.md` の指摘にもとづき、**`trap_r`・`trap_l` の作り直し**と **`gk_getup_l` の追加**を行いました（`gk_dive_r`・`gk_dive_l`・`gk_getup`・`slide_r`・`slide_l`・`trap_chest` および 1 回目の CMU 10 モーションは一切変更していません）。

### 1. `trap_r` / `trap_l` の作り直し（体の前でインサイド受け＋クッション）
- **原因と改修**：旧版では `legR` を `XYZ` 順オイラー角で指定していたため前方振り（`+X` 回転）が外旋（`Y` 回転）で `+X` 側へ回ってしまい横蹴りのような姿勢になっていました。`YXZ` 順（股関節の外旋を先にかけ、そのあと前方屈曲）に切り替え、上体前傾（`hips`＋`spine` ヒンジ前傾＋胸を軽く張るバランス姿勢）、軸足ひざ角、足裏の水平姿勢、およびクッション引き幅をすべて作り直しました。
- **時間構成**：`23f / 0.77s @ 30fps`（`events.touch = 0.40s`＝`f=12`）。`f=0..3`（0〜0.10s）で立って待ち → `f=4..11` で右足を浮かせて前へ開き → `f=12` `touch` → `f=16`（+0.13s）で `0.125m` だけ後ろへ引いて勢いを吸収 → `f=20..22` で足をおろして構え。左軸足は全コマ（`f=0..22`）固定、右足は浮かせ区間（`f=4..19`）を非接地（`contact=0`）としています。

#### `trap_r` / `trap_l` 計測値（`scripts/mocap/skeleton.py` の `fk_17`・`sole_positions` で計測）

| 項目（腰 `hips` から見た受ける足の母指球 `ball`） | 修正前（旧 `trap_r` `f=11`） | 修正後 `trap_r`（`f=12`） | 修正後 `trap_l`（`f=12`・横反転） | FIX2 目安 | 判定 |
|---|---:|---:|---:|---:|:---:|
| 横（`trap_r`: `+x` / `trap_l`: `−x`） | `+0.77m` | **`+0.212m`** | **`+0.212m`** | `+0.12〜+0.25m` | OK |
| 前（`−z` 向きを＋） | `+0.06m` | **`+0.279m`** | **`+0.279m`** | `+0.20〜+0.35m` | OK |
| 高さ（地面から `ball.y`） | `0.22m` | **`0.071m`**（踵 `0.071` / 爪先 `0.094`） | **`0.071m`**（踵 `0.071` / 爪先 `0.094`） | `0.04〜0.10m` | OK |
| つま先の向き（前から外へ） | `72.9°` | **`74.1°`** | **`74.1°`** | `60〜85°` | OK |
| 受ける足のひざの曲がり | `28.0°` | **`36.0°`** | **`36.0°`** | `25〜45°` | OK |
| 軸足のひざの曲がり | `49.2°` | **`28.2°`** | **`28.2°`** | `20〜35°` | OK |
| 胸（`chest`）が腰より前 | `+0.007m` | **`+0.066m`** | **`+0.066m`** | `+0.05〜+0.12m` | OK |
| クッション引き幅（`f=16`、+0.133s） | `0.32m`（後ろへ抜け） | **`0.125m` 後ろへ** | **`0.125m` 後ろへ** | `0.08〜0.15m` | OK |
| クッション後の前（`f=16`、腰から） | `−0.263m` | **`+0.154m`**（高さ `0.051m`） | **`+0.154m`**（高さ `0.051m`） | `≥ +0.05m` | OK |

### 2. `gk_getup_l` の追加
- `scripts/blender/motions_def.py` の `build_gk_getup_spec()` に `mirror_id: "gk_getup_l"` を追加し、`gk_getup` の完全な X 軸左右反転として `public/motions/gk_getup_l.json` を生成しました（`events: {"up": 0.87}`、`source.license` は他と同じ `CC0-1.0 (authored in Blender for LEGEND ROAD)`）。
- `gk_dive_l` 最終コマ（`f=37`）と `gk_getup_l` 初期コマ（`f=0`）の姿勢一致：`hips.y` 差 **`0.00cm`**（ともに `0.25m`）、全 17 ボーン最大回転差 **`0.00°`**（`gk_dive_r` → `gk_getup` と同じく完全一致）。
- `motion-spec/LICENSES.md` および `tests/dev/motion_view.html` の一覧にも `gk_getup_l` を追加しました。

### 3. 更新・追加モーションの基礎検証結果（`tests/motion_check.py`）

| id | コマ数 / 長さ | 容量 | events (秒) | 最大すべり (上限 1.0cm) | 全身めり込み (上限 1.0cm) | Blender 実メッシュ最小 Y | 最大1コマ跳び (上限 30°) | 膝最大X / 肘最小X |
|---|---:|---:|---|---:|---:|---:|---:|---:|
| `trap_r` | 23f / 0.77s | 11.8 KB | `touch: 0.40` | 0.03 cm | 0.00 cm | `+0.000m` | 10.6° | −22.6° / +34.0° |
| `trap_l` | 23f / 0.77s | 12.0 KB | `touch: 0.40` | 0.03 cm | 0.00 cm | `+0.000m` | 10.6° | −22.6° / +34.0° |
| `gk_getup_l` | 32f / 1.07s | 16.9 KB | `up: 0.87` | 0.02 cm | 0.00 cm | `−0.005m` | 21.2° | −30.0° / +26.0° |

- **全ファイル合計**：全 19 モーション（CMU 10＋Blender 9）合計 **380.1 KB / 上限 600 KB**（Blender 9 ファイル合計 **151.6 KB**）。
- **追加検査と目視確認**：
  - `tests/motion_check.py` に、`trap_r`／`trap_l` の `touch`・クッション各数値の自動合否検査と、`gk_dive_r[-1] → gk_getup[0]`・`gk_dive_l[-1] → gk_getup_l[0]` の姿勢一致検査を追加し、全 19 モーションで **ALL OK** を確認済み。
  - `python tests/motion_render.py trap_r trap_l gk_getup_l` で 4 方向コマ撮り（`tests/out/motion_trap_r.jpg`・`motion_trap_l.jpg`・`motion_gk_getup_l.jpg`）を生成・目視確認し、前傾姿勢と腕の自然な開きまで微調整・再検証済み。
