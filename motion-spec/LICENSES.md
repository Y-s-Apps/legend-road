# モーションデータの出どころとライセンス（LICENSES.md）

`public/motions/*.json` のモーションデータは、以下の 2 系統で構成されています。
1. **CMU Graphics Lab Motion Capture Database**（1 回目：10 モーション）
2. **Blender キーフレーム自作**（2 回目：9 モーション）

---

## 1. CMU Graphics Lab Motion Capture Database（1 回目：10 モーション）

- **データ元**：CMU Graphics Lab Motion Capture Database (`http://mocap.cs.cmu.edu/`)
- **利用条件**（公式サイトトップページおよび `http://mocap.cs.cmu.edu/faqs.php` より）：
  - "This dataset of motions is free for all uses."
  - "The motion capture data may be copied, modified, or redistributed without permission."
  - 商用製品への組み込み可。データそのもの（変換後を含む）の単体販売・転売は不可。
- **クレジット表記（謝辞）**：
  > The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- **取得方法**：公式サイト FAQ の「クロールしないで（Please don't crawl this database for all motions）」を守り、`scripts/mocap/fetch.py` にて使用する 6 サブジェクト・8 トライアル（計 14 ファイル）のみを 1 ファイルずつ取得しています。元データ（`.asf` / `.amc`）は `.gitignore` 対象の `scripts/mocap/raw/` に置き、リポジトリには含めていません。
- **使っていないデータ**：研究専用・非商用（NC）・改変禁止（ND）のデータセット（AMASS、SFU、Bandai Namco Research Motion Dataset、Ubisoft LaFAN1、4TU 版 CMU FBX など）、再配布禁止のサービス（Mixamo 等）、試合放送・YouTube 等の動画は一切使用していません。

### 使用トライアル一覧（CMU）

| Motion ID | DB | Subject | Trial | 切り出し範囲 (120Hz) | 元の説明 | 取得 URL | 備考 |
|---|---|---:|---:|---|---|---|---|
| `run_jog` | CMU | 35 | 17 | 22–111 | run/jog | http://mocap.cs.cmu.edu/subjects/35/35_17.amc | スケルトン: `35/35.asf` |
| `run_sprint` | CMU | 143 | 1 | 27–70 | Run | http://mocap.cs.cmu.edu/subjects/143/143_01.amc | スケルトン: `143/143.asf` |
| `shot_r` | CMU | 11 | 1 | 255–480 | soccer - kick ball | http://mocap.cs.cmu.edu/subjects/11/11_01.amc | スケルトン: `11/11.asf` |
| `shot_l` | CMU | 11 | 1 | 255–480 | soccer - kick ball | http://mocap.cs.cmu.edu/subjects/11/11_01.amc | `shot_r` の X 軸左右反転 |
| `pass_r` | CMU | 10 | 2 | 225–415 | soccer - kick ball | http://mocap.cs.cmu.edu/subjects/10/10_02.amc | スケルトン: `10/10.asf` |
| `pass_l` | CMU | 10 | 2 | 225–415 | soccer - kick ball | http://mocap.cs.cmu.edu/subjects/10/10_02.amc | `pass_r` の X 軸左右反転 |
| `stop` | CMU | 143 | 2 | 10–175 | Run to Stop | http://mocap.cs.cmu.edu/subjects/143/143_02.amc | スケルトン: `143/143.asf` |
| `cut_180` | CMU | 143 | 42 | 195–385 | Run | http://mocap.cs.cmu.edu/subjects/143/143_42.amc | スケルトン: `143/143.asf`（走行中の 180° 切り返し区間） |
| `header` | CMU | 16 | 3 | 115–295 | high jump | http://mocap.cs.cmu.edu/subjects/16/16_03.amc | スケルトン: `16/16.asf`（垂直跳躍ベース） |
| `celebrate` | CMU | 142 | 9 | 1485–1665 | Joy | http://mocap.cs.cmu.edu/subjects/142/142_09.amc | スケルトン: `142/142.asf`（両手上げジャンプ区間） |

---

## 2. Blender キーフレーム自作（2 回目：9 モーション）

- **作成ツール**：Blender 5.3.1（`--background --python scripts/blender/build_motions.py` により `public/models/player.glb` の 17 本リグ上でキーフレーム補間・2-Bone 解析 IK 接地固定を行い出力）
- **外部素材の利用**：なし（すべて本リポジトリ向けにキーフレーム手付けで作成）
  - **Quaternius 確認記録（不採用）**：
    - 確認 URL：`https://quaternius.com/packs/universalanimationlibrary.html`、`https://quaternius.com/packs/universalanimationlibrary2.html`、`https://quaternius.com/license.html`、`https://quaternius.itch.io/universal-animation-library`、`https://quaternius.itch.io/universal-animation-library-2`
    - 確認結果（2026-12-17）：個別パックページには CC0 表記がある一方、公式サイトの `/license.html` は 2026-08-28 改定の Quaternius Asset License (QAL) v1.0（改変後を含むアセット単体の再配布禁止）に更新されており表記のねじれがあること、かつサッカー専用動作（GK 横っ飛び・スライディング・トラップ）が含まれていないため不採用としました。
- **ライセンス**：CC0-1.0（本リポジトリのライセンス下で自由に使用・改変・公開可能）

### Blender 自作モーション一覧

| Motion ID | ツール | 土台 (`base`) | ライセンス | 生成スクリプト | 備考 |
|---|---|---|---|---|---|
| `gk_dive_r` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | GK 右への横っ飛び（腰の高さ前後） |
| `gk_dive_l` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | `gk_dive_r` の X 軸左右反転 |
| `gk_getup` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | 右側横臥からの起き上がり→構え |
| `gk_getup_l` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | `gk_getup` の X 軸左右反転（左ダイブ後の起き上がり→構え） |
| `slide_r` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | 右足伸展・左脚折りたたみスライディング |
| `slide_l` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | `slide_r` の X 軸左右反転 |
| `trap_r` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | 右足インサイドトラップ（クッション引き付き） |
| `trap_l` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | `trap_r` の X 軸左右反転 |
| `trap_chest` | Blender 5.3.1 | `keyframe` | CC0-1.0 (authored in Blender for LEGEND ROAD) | `scripts/blender/build_motions.py` | 胸トラップ（胸開き反り→足元落とし） |
