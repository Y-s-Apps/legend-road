# モーションデータ調査・変換 完了報告（REPORT.md）

発注書（`motion-spec/BRIEF.md`）に基づき、CMU Graphics Lab Motion Capture Database のオリジナルデータ（ASF/AMC）から LEGEND ROAD の 17 本骨（`public/models/player.glb` 基準、+Y 上・−Z 正面・+X 右・身長 1.80m・休み姿勢＝回転 0）への変換パイプラインを構築し、**計 10 モーション（合計 228.5 KB）** を `public/motions/*.json` に出力しました。

すべてのモーションで `python tests/motion_check.py` の **ALL OK** を確認し、`tests/dev/motion_view.html` ＋ `tests/motion_render.py` で撮った前・横・後ろのコマ撮り（`tests/out/motion_<id>.jpg`）をすべて目視確認済みです。

---

## 1. 取った動きの一覧と検証結果

| id | 出どころ（CMU） | コマ数 / 長さ | loop | ファイル容量 | 最大すべり (上限 1.0cm) | 最大めり込み (上限 1.0cm) | つなぎ目 (角/XY) | 膝最大X / 肘最小X | events |
|---|---|---:|:---:|---:|---:|---:|---:|---:|---|
| `run_jog` | Subj 35 Trial 17 (`22–111`) | 22f / 0.73s | true | 12.1 KB | 0.03 cm | 0.00 cm | 0.2° / 0.1 cm | −5.6° / +96.3° | `cycle: 0.733, speed: 3.24` |
| `run_sprint` | Subj 143 Trial 1 (`27–70`) | 11f / 0.37s | true | 6.3 KB | 0.07 cm | 0.00 cm | 3.1° / 1.8 cm | +5.2° / +84.5° | `cycle: 0.367, speed: 7.16` |
| `shot_r` | Subj 11 Trial 1 (`255–480`) | 57f / 1.90s | false | 30.3 KB | 0.10 cm | 0.00 cm | — | −5.1° / +11.4° | `hit: 1.25` |
| `shot_l` | `shot_r` 左右反転 | 57f / 1.90s | false | 30.1 KB | 0.10 cm | 0.00 cm | — | −5.1° / +11.4° | `hit: 1.25` |
| `pass_r` | Subj 10 Trial 2 (`225–415`) | 49f / 1.63s | false | 26.2 KB | 0.11 cm | 0.00 cm | — | −5.1° / +19.1° | `hit: 1.05` |
| `pass_l` | `pass_r` 左右反転 | 49f / 1.63s | false | 25.9 KB | 0.11 cm | 0.00 cm | — | −5.1° / +19.1° | `hit: 1.05` |
| `stop` | Subj 143 Trial 2 (`10–175`) | 42f / 1.40s | false | 22.3 KB | 0.08 cm | 0.01 cm | — | −5.1° / +19.6° | `{}` |
| `cut_180` | Subj 143 Trial 42 (`195–385`) | 49f / 1.63s | false | 26.1 KB | 0.16 cm | 0.01 cm | — | −5.1° / +74.2° | `{}` |
| `header` | Subj 16 Trial 3 (`115–295`) | 46f / 1.53s | false | 24.6 KB | 0.06 cm | 0.01 cm | — | −5.1° / +16.3° | `peak: 0.833` |
| `celebrate` | Subj 142 Trial 9 (`1485–1665`) | 46f / 1.53s | false | 24.5 KB | 0.05 cm | 0.01 cm | — | −5.1° / +62.7° | `{}` |

- **合計サイズ**：**228.5 KB**（上限 600 KB。単体最大 30.3 KB / 上限 60 KB）。
- **目視確認の結果**（前・横・後ろ 3 方向 × 8 コマ = 24 枚のコンタクトシートで確認）：
  - 全 10 モーションで、ひじ・ひざの逆曲がり、胴体や腕のねじれ、地面へのめり込みはありません。
  - `shot_r` / `shot_l` は助走 2〜3 歩 → 左腕を開いた踏み込み → 軸足固定での強い振り抜き → 高いフォロースルーまで自然に再現されています。
  - `pass_r` / `pass_l` は短い助走から足先を外に開いたインサイド気味の低い転がしパスになっています。
  - `cut_180` は前向き全力走（−Z）→ 急減速・踏み込み → 180° ターン → 逆向き（+Z）加速まで一連の動作がきれいです。
  - `celebrate` は最初 CMU `134_05`（Pump Jump）を試しましたが、目視確認でボード／スクーター上での動きと判明したため、立ち跳びで両手を高く掲げる CMU `142_09`（Joy）に差し替えました。

---

## 2. 変換と左右反転のしかた・再現手順

### リターゲット手法（`scripts/mocap/retarget.py`）
1. **ASF/AMC 厳密 FK（`asf_amc.py`）**：CMU FAQ 記載の換算式 `(1.0 / length_scale) * 0.0254` でメートル座標に変換し、全関節のワールド位置と回転行列を算出。
2. **スケール・向き合わせ**：元被験者の脚長（`femur + tibia`）を `public/models/player.glb` の脚長に一様スケーリングし、進行方向（または開始時の骨盤正面）が **−Z** になるよう Y 軸回転、フレーム 0 で `root` の `x = z = 0` に揃えました。
3. **骨の向き合わせ＋1-DOF ヒンジ軸の継承**：
   - 体幹（`hips` / `spine` / `chest` / `neck` / `head`）は各骨の方向ベクトルと腰・肩の左右ベクトルから直交基底を構成。
   - 脚（`leg` / `shin`）と腕（`arm` / `fore`）は、CMU ASF で 1 自由度ヒンジになっている膝（`tibia`）と肘（`radius`）の固有ヒンジ軸（`C[:, 0]`）をそのまま `+X` 基準軸として継承することで、膝・肘がまっすぐ伸びた瞬間でもねじれやフリップが起きないようにしています。
   - 足首（`foot`）は ASF バインド姿勢の下向き角と接地フレームの中央値からフラット補正を行いました。
4. **接地判定・2-Bone 解析 IK による足固定**：
   - `src/three/anim.js` と同じ足裏 3 点（かかと・母指球・つま先 `SOLE_LOCAL`）のワールド座標で接地判定し、接地中は地面 `y = 0` にピタリと接地させ、解析的 2-Bone 脚 IK（リーチガード付き）でつま先すべりを 0.16 cm/フレーム以下に抑えています。
5. **ループ継ぎ目処理（`run_jog` / `run_sprint`）**：
   - 両足が浮いている空中相（mid-flight）を先頭・末尾に選び、周期残差を接地フレーム以外の回転へ滑らかに配分したあと、接地フレームのみ再ロックすることで「継ぎ目の滑らかさ」と「すべりゼロ」を両立しました。

### 左右反転のしかた（`shot_l`, `pass_l`）
YZ 平面（`x → -x`）での鏡映変換を数学的に厳密適用しています（`scripts/mocap/skeleton.py` の `mirror_motion_dict`）：
- `root`：`[x, y, z] → [-x, y, z]`
- `rot`（クォータニオン `[qx, qy, qz, qw]`）：
  - 全 17 本に `(qx, -qy, -qz, qw)` を適用（X 軸まわりの前後振りは不変、Y 軸のひねりと Z 軸の傾きを反転）。
  - 左右対称の 12 本（`arm` / `fore` / `hand` / `leg` / `shin` / `foot` の `L ↔ R`）を入れ替え。
- `contact`：`L ↔ R` を入れ替え。

### 再現・確認コマンド
```sh
python scripts/mocap/fetch.py          # CMU から必要ファイルのみ取得（scripts/mocap/raw/ へ保存）
python scripts/mocap/build.py          # public/motions/*.json を生成
python tests/motion_check.py           # 数値チェック（ALL OK）
python tests/motion_render.py          # tests/out/motion_<id>.jpg を生成
```
ブラウザでインタラクティブに確認する場合は `npm run dev` を起動し、`http://localhost:5173/tests/dev/motion_view.html` を開きます。

---

## 3. 取れなかった動きと理由

発注書 §2 のうち、以下の 3 種（4 ID）はライセンスの明確な光学モーションキャプチャデータが見つからなかったため、今回はスキップしました（無理に別動作を当てていません）。

| id | 状況・理由 |
|---|---|
| `trap` | CMU にサッカーのトラップ（足裏・インサイドでボールを止める）動作が存在しません。 |
| `gk_dive_r` / `gk_dive_l` | CMU に GK の横っ飛びセービングが存在しません（`127_23` は前転ダイブ、`143_07` は直立での横ジャンプで用途不一致）。他の無料 mocap（SFU・Bandai Namco・LaFAN1・AMASS・Mixamo）は NC／研究専用／再配布禁止のため除外しました。 |
| `slide` | CMU にスライディングタックルが存在しません。上記と同様にライセンス上安全な光学 mocap が見つかりませんでした。 |

### 任意：ゆうてぃーご自身の撮影動画から MediaPipe Pose（Apache 2.0）で起こす手順
権利関係がクリーンな方法として、ご自身で撮影した動画から `trap` / `gk_dive_r` / `slide` を作る手順です（布団・マット上での横飛びや、室内でのトラップ真似など）：
1. スマホを三脚等で固定し、全身が切れずに映る距離から **正面やや斜め 30°** で 30fps または 60fps 撮影する。
2. Python で `mediapipe`（Apache 2.0）の `PoseLandmarker`（`pose_world_landmarks` = 腰中心・メートル単位の 3D 関節 33 点）を各フレームに対して実行し、3D 関節座標列を保存する。
3. 33 点の主要関節（左右股・膝・足首・つま先・肩・肘・手首・鼻）を `scripts/mocap/retarget.py` と同じ「向き合わせ」ロジックへ通し、最後に `motion_check.py` と `motion_view.html` で確認する（必要になれば専用スクリプト `scripts/mocap/from_mediapipe.py` を追加可能）。

---

## 4. 本体（ソーイ）に頼みたいこと

1. **骨の位置の基準（`player.glb` vs `skeleton.json`）**：
   - `public/models/player.glb`（MPFB2 由来）は `hips.y = 0.9753m`（脚長 0.895m）、`model-spec/skeleton.json` は `hips.y = 0.96m`（脚長 0.880m）と約 1.5cm の差があります。
   - 今回の `root[f][1]`（腰の高さ）は実機モデルの **`public/models/player.glb`** に合わせて接地・足固定してあります。手作りモデル（`body.js`）で再生する場合は、既存の `anim.js` の `plant()` 同様に足裏高さ補正を挟むとめり込みません。
2. **ルート移動（`root` の `x, z`）の扱い**：
   - 各 JSON の `root` は「フレーム 0 が `(0, y, 0)`、進行方向が −Z」の絶対座標で入っています。ゲームエンジン側で位置を管理している場合は、`root[f][1]`（高さ）だけ適用しつつ `x, z` はデルタ（`root[f] - root[f-1]`）として参照するか、走りのみゲーム側速度に合わせて再生速度倍率（`speed / events.speed`）を掛けてください。
   - `run_jog` は `3.24 m/s`、`run_sprint` は `7.16 m/s` です。中間の速度はこの 2 本のブレンド＋再生速度調整で滑らかに繋がります。
3. **キックのインパクト同期（`events.hit`）**：
   - `shot_r` / `shot_l` は助走込みで `1.90s`（`hit = 1.25s`）、`pass_r` / `pass_l` は `1.63s`（`hit = 1.05s`）です。試合中の即時キックでは、助走の前半（`0.0〜0.8s` 付近）をスキップして踏み込み直前（`hit - 0.35s` 付近）からクロスフェードすると、今の `anim.js` の `hit: 0.33s / 0.24s` とテンポが合います。
4. **`header` の頭振り足し**：
   - `header` は CMU `16_03`（垂直高跳び、`peak = 0.833s`）が元なので、空中最高点付近で `neck` / `head` と `chest` に軽い前振り（ヘディングのインパクト）を加算ブレンドするとよりサッカーらしくなります。

---

## 5. 決めてほしいこと

1. **取れなかった 3 種（`trap`, `gk_dive_r`/`l`, `slide`）の今後の方針**：
   - 案 A：この 3 種は `anim.js` 側の数式（プロシージャル）で作成し、走り・キック・止まる・切り返し・跳び・喜びを今回の CMU mocap に差し替える。
   - 案 B：ゆうてぃーご自身で撮影した動画から MediaPipe Pose（Apache 2.0）で 3D 化して追加する。
   - 案 C：手付けアニメーションだが CC0 の **Quaternius Universal Animation Library 2** 等から `slide` / `dive` 相当のクリップを調査してリターゲットする（光学 mocap ではないため今回は見送りました）。
2. **`public/motions/*.json` の Service Worker 先読み**：
   - 全 10 ファイルで **228.5 KB**（gzip 時はさらに小さく約 70〜80 KB 見込み）です。現状の `vite.config.js` のまま `public/` ごと先読みで問題ないか、あるいは使うモーションだけ絞るか。
3. **`shot_r` / `pass_r` の助走の長さ**：
   - 現在は発注書どおり助走 2〜3 歩を含むフルクリップ（1.90s / 1.63s）で書き出しています。再生側で途中から始める運用でよいか、それともファイル自体を「踏み込み〜蹴り終わり（約 0.9s）」に短く切り直すか。
