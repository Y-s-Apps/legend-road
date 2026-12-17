# 音声ファイルの出どころとライセンス（LICENSES.md）

`public/audio/*.mp3` の既存 14 ファイル（ホーム観客 7・試合効果音 6・作者の J1 録音 1）に加え、発注書その3（`audio-spec/BRIEF3.md`）でアウェイ席用の候補 **案A（4 ファイル・CC BY 4.0）** と **案B（4 ファイル・CC0 1.0）** の計 8 ファイルを追加しています（どちらを残すかは耳確認で決定し、使わない側の 4 ファイルと該当行は後ほど削除します）。

- ホーム観客の声 7 ファイル（`bed.mp3`, `bed_hot.mp3`, `swell.mp3`, `roar.mp3`, `ooh.mp3`, `groan.mp3`, `cheer_b.mp3`）とアウェイ案B 4 ファイル（`away_*_b.mp3`）はすべて、FC St. Pauli ミラントア・スタジアム（約 29,546 人）で録られた同一パック「Sound Of Sankt Pauli」（作者 `itmightgetloud`）の **CC0 1.0** 録音 5 本から作成しています。
- アウェイ案A 4 ファイル（`away_bed.mp3`, `away_roar.mp3`, `away_ooh.mp3`, `away_cheer.mp3`）は、フィンランド公共放送アーカイブ `YleArkisto` の **CC BY 4.0** 録音 3 本から作成しています（CC0 1.0 候補を優先調査したうえで、歌・チャント・場内音楽・アナウンス・近接会話のない屋外放送録音が CC BY 4.0 にあったため採用）。
- `slow.mp3` は発注書その1 §2 の許可に基づき効果音として自前合成（`scripts/audio_fetch/process.py`）、`cheer_j.mp3` はこのゲームの作者（ゆうてぃー）が J1 の試合の観客席で自分で撮った録音から作っています。

## ライセンス方針の確認

- **使用しているライセンス**：
  - **CC0 1.0 Universal**（`https://creativecommons.org/publicdomain/zero/1.0/`）：商用利用・改変・公開リポジトリでの再配布すべて自由、クレジット表記義務なし。
  - **CC BY 4.0**（`https://creativecommons.org/licenses/by/4.0/`、アウェイ案A のみ）：商用利用・改変・公開リポジトリでの再配布すべて自由、クレジット表記が必要（下に表記文を記載）。
- **使用していないもの**：非商用限定（NC）、改変禁止（ND）、Sampling+、ライセンス不明、Pixabay・GDC バンドル等の単体再配布禁止素材、場内で流れた音楽（ゴール曲等）、場内アナウンス、実在クラブの応援歌・チャント、はっきり聞き取れる個人の叫び声。
- **元データの扱い**：取得元の音声ファイルは `.gitignore` 対象の `scripts/audio_fetch/raw/` に保存し、リポジトリには含めていません（`scripts/audio_fetch/fetch.py` で毎回ページ上のライセンス表記を自動検証したうえで再取得可能）。

## 使用録音一覧

### アウェイ席の声：案A（小さめの観客・YleArkisto：4 ファイル、2026-12-17 ライセンス確認）

| ファイル名 | ソース | ID | 作者 | 元のタイトル | URL | ライセンス |
|---|---|---:|---|---|---|---|
| `away_bed.mp3` | Freesound | 316719 | YleArkisto | Urheilukilpailut, yleisurheilu, kannustava yleisö / Large, supportive, cheering crowd, sports competition, athletics | https://freesound.org/people/YleArkisto/sounds/316719/ | CC BY 4.0 |
| `away_roar.mp3` | Freesound | 316717 | YleArkisto | Urheilukilpailut, yleisurheilu, yleisö huutaa / Large, supportive, cheering crowd, sports competition, athletics, winning performance | https://freesound.org/people/YleArkisto/sounds/316717/ | CC BY 4.0 |
| `away_ooh.mp3` | Freesound | 361690 | YleArkisto | Jääkiekko, ottelu, maali / Ice hockey, match in the 1970s in the ice-stadium, audience reacting | https://freesound.org/people/YleArkisto/sounds/361690/ | CC BY 4.0 |
| `away_cheer.mp3` | Freesound | 316719 | YleArkisto | Urheilukilpailut, yleisurheilu, kannustava yleisö / Large, supportive, cheering crowd, sports competition, athletics | https://freesound.org/people/YleArkisto/sounds/316719/ | CC BY 4.0 |

### アウェイ席の声：案B（ミラントア・スタジアム統一パック遠距離加工：4 ファイル、2026-12-17 ライセンス確認）

| ファイル名 | ソース | ID | 作者 | 元のタイトル | URL | ライセンス |
|---|---|---:|---|---|---|---|
| `away_bed_b.mp3` | Freesound | 829456 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Mood Waves 01 | https://freesound.org/people/itmightgetloud/sounds/829456/ | CC0 1.0 |
| `away_roar_b.mp3` | Freesound | 829455 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Goal 01 | https://freesound.org/people/itmightgetloud/sounds/829455/ | CC0 1.0 |
| `away_ooh_b.mp3` | Freesound | 829452 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Chance Missed 01 | https://freesound.org/people/itmightgetloud/sounds/829452/ | CC0 1.0 |
| `away_cheer_b.mp3` | Freesound | 829453 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01 | https://freesound.org/people/itmightgetloud/sounds/829453/ | CC0 1.0 |

### ホーム観客の声（ミラントア・スタジアム統一パック：7 ファイル）

| ファイル名 | ソース | ID | 作者 | 元のタイトル | URL | ライセンス |
|---|---|---:|---|---|---|---|
| `bed.mp3` | Freesound | 829456 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Mood Waves 01 | https://freesound.org/people/itmightgetloud/sounds/829456/ | CC0 1.0 |
| `bed_hot.mp3` | Freesound | 829454 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction General Ambience 01 | https://freesound.org/people/itmightgetloud/sounds/829454/ | CC0 1.0 |
| `swell.mp3` | Freesound | 829453 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01 | https://freesound.org/people/itmightgetloud/sounds/829453/ | CC0 1.0 |
| `roar.mp3` | Freesound | 829455 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Goal 01 | https://freesound.org/people/itmightgetloud/sounds/829455/ | CC0 1.0 |
| `ooh.mp3` | Freesound | 829452 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Chance Missed 01 | https://freesound.org/people/itmightgetloud/sounds/829452/ | CC0 1.0 |
| `groan.mp3` | Freesound | 829452 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Chance Missed 01 | https://freesound.org/people/itmightgetloud/sounds/829452/ | CC0 1.0 |
| `cheer_b.mp3` | Freesound | 829453 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01 | https://freesound.org/people/itmightgetloud/sounds/829453/ | CC0 1.0 |

### 試合の効果音（前回から変更なし：6 ファイル）

| ファイル名 | ソース | ID | 作者 | 元のタイトル | URL | ライセンス |
|---|---|---:|---|---|---|---|
| `kick.mp3` | Freesound | 813402 | Luisa_Sanchez | Soccer ball kick | https://freesound.org/people/Luisa_Sanchez/sounds/813402/ | CC0 1.0 |
| `kick_soft.mp3` | Freesound | 555042 | bittermelonheart | Soccer Ball Kick | https://freesound.org/people/bittermelonheart/sounds/555042/ | CC0 1.0 |
| `post.mp3` | Freesound | 406490 | Anthousai | hit - metallic - basketball hoop pipe 01.wav | https://freesound.org/people/Anthousai/sounds/406490/ | CC0 1.0 |
| `whistle_short.mp3` | Freesound | 538422 | Rosa-Orenes256 | Referee whistle sound.wav | https://freesound.org/people/Rosa-Orenes256/sounds/538422/ | CC0 1.0 |
| `whistle_long.mp3` | Freesound | 817398 | Chaos-Kid | Coach whistle | https://freesound.org/people/Chaos-Kid/sounds/817398/ | CC0 1.0 |
| `slow.mp3` | 自前合成 | — | LEGEND ROAD (`scripts/audio_fetch/process.py`) | Low slow-motion entry impact | — | プロジェクト内製（発注書 §2 許可） |

### 作者の録音（1 ファイル。2026-12-17 に追加）

| ファイル名 | ソース | 作者 | 中身 | 作り方 | ライセンス |
|---|---|---|---|---|---|
| `cheer_j.mp3` | 作者が自分で撮った動画の音（J1 の試合のゴールのあと、観客席から、6.3 秒・モノラル） | ゆうてぃー | 手拍子まじりの歓声。盛り上がりの山（はじめの 1.6 秒）は使わない | `scripts/audio_user/make_cheer_j.py`（1.2〜1.8 秒の切れ端に切って左右べつべつに並べ直した 20 秒のループ、−21 LUFS）。元の録音は `scripts/audio_user/raw/`（.gitignore。リポジトリには入れない） | 作者の録音（このゲームで使う） |

- ホームのゴールの余韻（ゴールの 3 秒後から）に重ねる（`src/screens/msound.js` の createCrowd、`src/audio.js` の layer）。

## ゲーム内クレジット表記

### 案A（YleArkisto・CC BY 4.0）を採用する場合（必須クレジット）

案A（`away_bed.mp3`, `away_roar.mp3`, `away_ooh.mp3`, `away_cheer.mp3`）を残す場合は CC BY 4.0 に従い、以下のクレジット表記をゲーム内クレジット画面および公開ドキュメントに記載します：

> Away crowd sounds adapted from YleArkisto recordings on Freesound.org ("Urheilukilpailut, yleisurheilu, kannustava yleisö" #316719, "Urheilukilpailut, yleisurheilu, yleisö huutaa" #316717, "Jääkiekko, ottelu, maali" #361690), licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).

### CC0 1.0 素材の謝辞（任意・案B のみ残す場合は CC0 1.0 のみで完結）

CC0 1.0 のみを使用しているため法的なクレジット表記義務はありませんが、謝辞として記載する場合は以下を使用できます：

> Stadium crowd recordings ("Sound Of Sankt Pauli") and match sound effects from Freesound.org (CC0 1.0 Public Domain): itmightgetloud, Luisa_Sanchez, bittermelonheart, Anthousai, Rosa-Orenes256, Chaos-Kid.
