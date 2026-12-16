# 音声ファイルの出どころとライセンス（LICENSES.md）

`public/audio/*.mp3` のうち外部録音を使用する **11 ファイルはすべて CC0 1.0 Universal（パブリックドメイン）** の実録音（Freesound.org）から加工して作成しています。残る `slow.mp3` のみ、発注書 §2 の許可に基づき効果音として自前合成（`scripts/audio_fetch/process.py`）しています。

## ライセンス方針の確認

- **すべて CC0 1.0 Universal**（`https://creativecommons.org/publicdomain/zero/1.0/`）：商用利用・改変・公開リポジトリでの再配布すべて自由、クレジット表記義務なし。
- **使用していないもの**：非商用限定（NC）、改変禁止（ND）、ライセンス不明、Pixabay・GDC バンドル等の単体再配布禁止素材、実在クラブの応援歌・チャント、場内アナウンス、音楽。
- **元データの扱い**：取得元の音声ファイルは `.gitignore` 対象の `scripts/audio_fetch/raw/` に保存し、リポジトリには含めていません（`scripts/audio_fetch/fetch.py` で毎回再取得・CC0 検証が可能）。

## 使用録音一覧（全 12 ファイル）

| ファイル名 | ソース | ID | 作者 | 元のタイトル | URL | ライセンス |
|---|---|---:|---|---|---|---|
| `bed.mp3` | Freesound | 381368 | FunWithSound | Cacophony and People Talking Stadium 1.mp3 | https://freesound.org/people/FunWithSound/sounds/381368/ | CC0 1.0 |
| `swell.mp3` | Freesound | 763884 | ShangusBurger | CRWDReac_Excitement Build Up, Let Down, Some Words_ShaneVincent_GSC24 | https://freesound.org/people/ShangusBurger/sounds/763884/ | CC0 1.0 |
| `ooh.mp3` | Freesound | 763875 | ShangusBurger | CRWDReac_Crowd Gasping In Surprise, Voiced 01_ShaneVincent_GSC24 | https://freesound.org/people/ShangusBurger/sounds/763875/ | CC0 1.0 |
| `groan.mp3` | Freesound | 619007 | mrrap4food | crowd \`oh - - disappointed.mp3 | https://freesound.org/people/mrrap4food/sounds/619007/ | CC0 1.0 |
| `roar.mp3` | Freesound | 829453 | itmightgetloud | CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01 | https://freesound.org/people/itmightgetloud/sounds/829453/ | CC0 1.0 |
| `cheer_b.mp3` | Freesound | 397434 | FoolBoyMedia | Crowd Cheer | https://freesound.org/people/FoolBoyMedia/sounds/397434/ | CC0 1.0 |
| `kick.mp3` | Freesound | 813402 | Luisa_Sanchez | Soccer ball kick | https://freesound.org/people/Luisa_Sanchez/sounds/813402/ | CC0 1.0 |
| `kick_soft.mp3` | Freesound | 555042 | bittermelonheart | Soccer Ball Kick | https://freesound.org/people/bittermelonheart/sounds/555042/ | CC0 1.0 |
| `post.mp3` | Freesound | 406490 | Anthousai | hit - metallic - basketball hoop pipe 01.wav | https://freesound.org/people/Anthousai/sounds/406490/ | CC0 1.0 |
| `whistle_short.mp3` | Freesound | 538422 | Rosa-Orenes256 | Referee whistle sound.wav | https://freesound.org/people/Rosa-Orenes256/sounds/538422/ | CC0 1.0 |
| `whistle_long.mp3` | Freesound | 817398 | Chaos-Kid | Coach whistle | https://freesound.org/people/Chaos-Kid/sounds/817398/ | CC0 1.0 |
| `slow.mp3` | 自前合成 | — | LEGEND ROAD (`scripts/audio_fetch/process.py`) | Low slow-motion entry impact | — | プロジェクト内製（発注書 §2 許可） |

## ゲーム内クレジット表記（任意）

CC0 1.0 のみを使用しているため法的なクレジット表記義務はありませんが、謝辞として記載する場合は以下を使用できます：

> Sound effects and stadium crowd recordings from Freesound.org (CC0 1.0 Public Domain): FunWithSound, ShangusBurger, mrrap4food, itmightgetloud, FoolBoyMedia, Luisa_Sanchez, bittermelonheart, Anthousai, Rosa-Orenes256, Chaos-Kid.
