# タイトル画面とアイコン：素材と道具のライセンス（2026-12-19）

ゲームに入れたのは、ソーイ（Claude）が SVG で描いたロゴとアイコンだけ。画像生成 AI の絵そのものはゲームに入れていない（形と色の見本にした）。

## 画像生成 AI（Gemini アプリ・Gemini 4 Neon と Nano Banana 3）

ゆうてぃーが Gemini アプリ（有料の Google AI Pro）で頼んだ。Gemini アプリの絵は Google 利用規約と、生成 AI の禁止事項の決まりにしたがう。
（Generative AI Additional Terms of Service は「2024-05-22 から適用されない」と書いてあり、いまは Google 利用規約にまとまっている。）

- Google 利用規約（Effective July 30, 2026）https://policies.google.com/terms
  - "Some of our services allow you to generate original content. Google won't claim ownership over that content."
    → 作った絵の持ち主を Google は主張しない。公開・配布を止める決まりは書いていない。
  - してはいけないこと："using AI-generated content from our services to develop machine learning models or related AI technology"、
    "misleading others into thinking that generative AI content was created by a human"
    → AI の学習には使わない。AI で作ったことは隠さない（設定のクレジットに書く）。
- Generative AI Prohibited Use Policy（Last modified December 17, 2024）https://policies.google.com/terms/generative-ai/use-policy
  - 1.6 "Violates the rights of others, including privacy and intellectual property rights"
    → 実在のクラブ・ゲーム・人の名前や作風を、打つ文に入れない（PROMPT_APP.md の決まり）。似ていないかは、できあがりで見る。
  - 4.5 "Misrepresenting the provenance of generated content by claiming it was created solely by a human, in order to deceive."
- Nano Banana 3 の絵には、見えない SynthID の印と C2PA の情報が入る（Google のブログ）。整えた絵にも残ることがある。

## どこに使ったか

| ファイル | もと | 整えたこと |
|---|---|---|
| title-spec/ai/concept1_wings.jpg・concept2_slash.jpg・concept3_shield.jpg | Gemini アプリ（Nano Banana 3）の案の絵（2026-12-19）。ゲームには入れない | なし（スレッドに貼られた 672×1456 のまま） |
| title-spec/ai/deliverables_sheet.jpg | Gemini アプリ（Nano Banana 3）の、案1（翼）の A〜F の見本（2026-12-19）。ゲームには入れない | なし（2576×1449 のまま） |
| src/assets/title-logo.svg（もとは title-spec/src/logo.src.svg） | ソーイが scripts/title/build_title.py で描いた。翼の形・色の分け方・小見出しの★は見本 C をまねた | 羽根は曲がった帯（数式）、文字は Oswald の輪郭（scripts/title/outline_text.py） |
| public/icons/*.png（もとは title-spec/src/icon.svg） | ソーイが build_title.py で描いた。「道の先の星とボール」は見本 B をまねた | 道・ふち・中央の線・星・ボールを SVG で。cairosvg で PNG に |
| src/screens/title.js・src/style.css のタイトルの並び | 見本 A・D・E・F（ロゴ・タグラインの帯・ボタン・殿堂の金）をもとに、ソーイが CSS で | 数字は 3 機種で測って決めた（REPORT.md） |

Gemini は SVG のコードと F（打った文の記録）を返さなかった（見本の画像 1 枚だけ）。そのため、ゲームに入れたものはすべてソーイが描き直した。
打った文は ai/PROMPTS.md（ソーイが渡した文。ゆうてぃーが足した所はふくまない）。

## 道具

- cairosvg（LGPL 3）・fontTools（MIT）・uharfbuzz（Apache 2.0）：ロゴとアイコンを作るときだけ使う（ゲームには入らない）。

## 書体

- Oswald（@fontsource/oswald、SIL Open Font License 1.1）。ロゴの文字は scripts/title/outline_text.py で輪郭にした（OFL は、作った絵・ロゴに書体の形を使うことを止めていない）。
- 設定のクレジットに「タイトルのロゴとアプリのアイコン：画像生成 AI（Google Gemini・Nano Banana 3）で作った案をもとに作成。文字は Oswald（SIL Open Font License 1.1）」と書いた（AI で作ったことを隠さない）。
