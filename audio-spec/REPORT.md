# 観客の声と試合の音（本物の録音への差し替え）完了報告（REPORT.md）

## 0. ゆうてぃーへ：耳での確認手順（まずここを見てください）

今回の 12 ファイルは、**試聴専用ページ（`tests/audio_preview.html`）** または `public/audio/*.mp3` の直接再生で耳確認できます。

### 方法 A：ブラウザでまとめて試聴する（おすすめ）
1. `audio-real` ブランチで `npm run dev` を起動する。
2. ブラウザ（PC または同じ Wi-Fi のスマホ）で `http://localhost:5173/tests/audio_preview.html` を開く。
3. 以下の順にボタンを押して確認してください：
   - **ループ確認**：上の **「つなぎ目テスト (33秒→0秒)」** を押し、3 秒後に 0 秒へ戻るときにつなぎ目の違和感・段差がないか聞く（その後 **「bed ループ再生」** のままにしておくと、試合中と同じ状態で下の効果音を重ねて確認できます）。
   - **観客の反応**：`bed` を流しながら `swell.mp3` → `ooh.mp3` / `groan.mp3` / `roar.mp3` / `cheer_b.mp3` を順に鳴らし、「波の音っぽさ」が消えているか、臨場感と音量バランスが自然か確認。
   - **試合の効果音**：`kick.mp3`（強）／`kick_soft.mp3`（弱）／`post.mp3`（ポスト）／`whistle_short.mp3`（短笛）／`whistle_long.mp3`（長笛）／`slow.mp3`（スロー入りの低い「ドゥン」）を鳴らし、サッカーの試合として違和感がないか確認。

### 方法 B：ファイルを直接再生する
- `public/audio/` 内の 12 ファイル（`bed.mp3`, `swell.mp3`, `ooh.mp3`, `groan.mp3`, `roar.mp3`, `cheer_b.mp3`, `kick.mp3`, `kick_soft.mp3`, `post.mp3`, `whistle_short.mp3`, `whistle_long.mp3`, `slow.mp3`）をそのまま再生してご確認ください。

---

## 1. 作成したファイル一覧と検証結果

発注書（`audio-spec/BRIEF.md`）§2 の **全 12 ファイル（任意の `kick_soft.mp3` を含むすべて）** を揃え、`python tests/audio_check.py` で **ALL OK** を確認し、`tests/out/audio_<名前>.png` のスペクトログラムをすべて目視確認しました。

| ファイル | 中身 | 出どころ（Freesound ID / 作者） | ライセンス | 長さ | 容量 | LUFS | True Peak | 備考 |
|---|---|---|---|---:|---:|---:|---:|---|
| `bed.mp3` | スタジアムのざわめき（ループ） | #381368 / FunWithSound | CC0 1.0 | 36.00s | 563.7 KB | −26.0 | −14.5 dBTP | 3s 等パワークロスフェード、つなぎ目差 **0.03 dB**（上限 1.5 dB） |
| `swell.mp3` | シュート前の盛り上がり「おおっ」 | #763884 / ShangusBurger | CC0 1.0 | 2.30s | 37.2 KB | −16.0 | −6.6 dBTP | 歓声の上昇区間（0.85–3.15s）を切り出し |
| `ooh.mp3` | 惜しい（ポスト・セーブ）の「あぁ〜」 | #763875 / ShangusBurger | CC0 1.0 | 2.20s | 35.6 KB | −16.0 | −6.4 dBTP | 集団の驚きの声（0.48–2.68s） |
| `groan.mp3` | 失敗・失点のため息 | #619007 / mrrap4food | CC0 1.0 | 1.60s | 26.2 KB | −16.0 | −7.2 dBTP | 落胆の「あぁ…」冒頭無音を詰めて即反応 |
| `roar.mp3` | ゴールの大歓声 | #829453 / itmightgetloud | CC0 1.0 | 6.20s | 98.0 KB | −15.5 | −7.3 dBTP | サッカースタジアム実録の爆発的歓声＋1.4s 自然減衰 |
| `cheer_b.mp3` | 試合終了・好プレーの拍手と歓声 | #397434 / FoolBoyMedia | CC0 1.0 | 4.30s | 68.2 KB | −16.0 | −6.1 dBTP | 拍手と勝利の歓声＋0.9s 自然減衰 |
| `kick.mp3` | 強いキック「ドン」 | #813402 / Luisa_Sanchez | CC0 1.0 | 0.40s | 7.4 KB | −17.1 | −2.9 dBTP | 実録サッカーボール強打（冒頭遅延 10ms 以内にトリム） |
| `kick_soft.mp3` | 弱いパスキック | #555042 / bittermelonheart | CC0 1.0 | 0.40s | 7.4 KB | −17.2 | −2.4 dBTP | 実録サッカーボール軽打（Tascam 録音） |
| `post.mp3` | ポストに当たる「カン」 | #406490 / Anthousai | CC0 1.0 | 0.82s | 13.9 KB | −16.0 | −2.5 dBTP | 中空金属ゴールパイプ打撃（明瞭な管共鳴） |
| `whistle_short.mp3` | 主審の短い笛 | #538422 / Rosa-Orenes256 | CC0 1.0 | 0.44s | 7.8 KB | −16.0 | −15.2 dBTP | コルク玉トリル入りの鋭い単吹 |
| `whistle_long.mp3` | 主審の長い笛 | #817398 / Chaos-Kid | CC0 1.0 | 1.48s | 24.1 KB | −16.0 | −13.3 dBTP | コルク玉トリル入りの安定した長吹 |
| `slow.mp3` | スロー入りの低い「ドゥン」 | 自前合成（`process.py`） | 内製（§2許可） | 0.75s | 12.7 KB | −15.8 | −3.3 dBTP | 108→36Hz ピッチドロップ＋低域パンチ |

- **形式**：すべて MP3 / 44.1 kHz / ステレオ / 128 kbps CBR。
- **合計容量**：**902.1 KB（0.88 MB）**（上限 1.50 MB に対して余裕あり）。
- **旧合成ファイルの整理**：`src/audio.js` やテストから一切参照されていなかった旧合成ファイル `public/audio/cheer_s.mp3` は削除しました（機械合成音を残さないため）。
- **スペクトログラム確認（`tests/out/audio_*.png`）**：全 12 枚を目視確認済み。初回確認で `groan.mp3` の先頭 0.12s 無音と `kick.mp3` の先頭 0.08s 遅延を発見し、トリム位置を詰めて再生成・再確認しています。

### 再現・検証コマンド
```sh
python scripts/audio_fetch/fetch.py      # CC0 1.0 を自動検証して scripts/audio_fetch/raw/ へ取得
python scripts/audio_fetch/process.py    # public/audio/*.mp3 を生成（ebur128 基準で音量を反復校正）
python tests/audio_check.py              # 全ファイルの長さ・LUFS・Peak・seam・容量検査＋スペクトログラム出力（ALL OK）
```

---

## 2. 見つからなかった音

- **なし**：発注書 §2 の表のすべての音（任意の `kick_soft.mp3` を含む 12 本）を CC0 実録音（＋許可された `slow.mp3` の合成）で揃えました。
- **補足（日本のスタジアム録音について）**：Freesound・Wikimedia Commons で日本語のざわめき・J リーグ系スタジアム CC0 録音を探しましたが、チャントや著作権のある応援歌を含まない CC0 録音は見つかりませんでした。そのため特定の言葉や応援歌が聞き取れない中立な大型スタジアムのざわめき（#381368）を採用しています。

---

## 3. 本体（ソーイ）に頼みたいこと（どこで鳴らすか）

現在 `src/audio.js` の `FILES` は 6 種（`bed`, `cheer_b`, `roar`, `ooh`, `groan`, `swell`）のみ読み込んでいます。今回追加した 6 ファイルを以下のタイミングで鳴らすよう組み込みをお願いします：

1. **`kick.mp3` / `kick_soft.mp3`**：
   - シュート・クリア・ロングパス（強い蹴り）は `kick.mp3`、ショートパス・トラップ・ドリブルタッチは `kick_soft.mp3`（再生速度 `playbackRate` を `0.94〜1.06` で少し揺らすと連打しても機械感が出ません）。
2. **`post.mp3`**：
   - `match/ball.js` のポスト・クロスバー衝突イベントで再生（直後に `ooh.mp3` を少し重ねると臨場感が出ます）。
3. **`whistle_short.mp3` / `whistle_long.mp3`**：
   - ファウル・オフサイド・PK 笛・キックオフ再開は `whistle_short.mp3`。
   - 前後半終了・試合終了（タイムアップ）は `whistle_long.mp3`（あるいは短・短・長の 3 回吹きで最後に `whistle_long.mp3`＋`cheer_b.mp3`）。
4. **`slow.mp3`**：
   - なぞり操作や 1 対 1 の決断スローに入る瞬間に再生（CLAUDE.md §2 のとおり、スロー中は `bedGain` を下げてローパスフィルター等でこもらせると効果的です）。
5. **音量バランスの確認**：
   - `bed.mp3` は −26.0 LUFS、その他の単発音は −17.2〜−15.5 LUFS に整えています。現在の `crowdBed(level = 0.35)` は旧合成ファイル（−24 LUFS 基準）向けの値なので、実機で少し小さく感じる場合は `level = 0.45〜0.55` 程度へ微調整してください。

---

## 4. 決めてほしいこと

1. **ゆうてぃーの耳確認での差し替え要否**：
   - 試聴ページ（`tests/audio_preview.html`）で 12 音を聞いていただき、もし「`bed` をもう少し低め・遠めにしたい」「`roar` をもう少し短く／長くしたい」「`kick` をもっと重くしたい」などの好みがあれば、`scripts/audio_fetch/process.py` の切り出し位置や EQ・別 CC0 候補へすぐ差し替えられます。
2. **`cheer_s.mp3` の削除**：
   - 未使用の旧合成ファイル `public/audio/cheer_s.mp3` を削除しました。もし別用途（小さな拍手など）で `cheer_s.mp3` のスロット自体を残したい場合は、CC0 の短め拍手録音で再作成します。
3. **`whistle_long.mp3` のタイムアップ演出**：
   - 試合終了の「ピッ・ピッ・ピーーー」をゲーム側で `whistle_short`×2 ＋ `whistle_long`×1 の組み合わせにするか、1 本の連続音ファイル（`whistle_fulltime.mp3`）として別途用意するか。
