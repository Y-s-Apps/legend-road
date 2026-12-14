# LEGEND ROAD（開発メモ / CLAUDE.md）

スマホ縦画面で、自分の分身1人を操作してJ1でプロ生活を送るサッカーゲーム（昔のウイイレ「ビカム・ア・レジェンド」がモチーフ）。
ホーム画面に追加して遊ぶWebアプリ（PWA）として、GitHub Pages で公開する。

- 呼び方：Claude は「ソーイ」、ユーザーは「ゆうてぃー」。返答は日本語。
- 公開URL（予定）：https://y-s-apps.github.io/legend-road/
- 計画書：https://claude.ai/artifact/QQhaSrcLP4wHpBahN5xrcX （フェーズの状態、決定事項、リスク）
- 仕様書：https://claude.ai/artifact/YY9vNcFyAQCq4zXdeXFsRc （操作、スロー、ルール、能力値、評価点、成長、移籍、日程、バランスの基準）
- 画面モック：https://claude.ai/artifact/WuzRQ9ChNYqxf4tpeUvGZj
- 姉妹作 LEGEND GOALS（Y-s-Apps/legend-goals）のなぞり操作・観客音などを流用してよい。見た目とUIはこちらで作り直す。

---

## 1. 進め方

- リリースまでを9フェーズ（0 計画 〜 8 リリース）に分ける。各フェーズの終わりに「フェーズN 完了報告」を出し、ゆうてぃーの「つぎに」で次へ進む。
- 完了報告の形：できたこと／確認のしかた（URL・手順・見てほしい点）／既知の問題と持ち越し／決めてほしいこと。
- このリポジトリが正本。変更はブランチ → PR → ゆうてぃーがチャットでOK → ソーイが main にマージ（Pages に反映）。
- ゆうてぃーにしかできない作業（リポジトリ作成、Pages の設定、実機での確認）は、手順をつけて頼む。
- 作業ごとのおすすめモデル：3Dの作り込み・試合エンジン・演出は Claude Fable 5.2（high）。キャリアなどのロジックは Claude Opus 5.5（high）。土台・不具合修正・リリース作業は Claude Opus 5.5（medium）。切り替えどきはソーイから伝える。

## 2. 決まっていること（経緯つき）

- 公開：Public リポジトリ＋GitHub Pages（main の /docs）。URLを知っている人が遊べる。宣伝はしない（2026-12-15）。
- 実在名：クラブ名・選手名とも実名。エンブレムと実際のユニフォームのデザインは使わず、クラブカラーのオリジナル。選手データは src/data/players.json にまとめ、いつでも一括で架空名に差し替えられるようにしておく。
- 操作できるのは GK を含む全ポジション。操作の型は「スタンダード（左スティック＋右でなぞる・弾く）」と「かんたん（タップで移動＋なぞる）」。
- グラフィックとカメラ（2026-12-15、ゆうてぃーの指定）：
  - 2Dのトップダウン視点、ピクトグラム・棒人間・カプセル型の簡易キャラは使わない。
  - 3Dの三人称背後視点（ビハインドカメラ）。操作選手の後ろ約6.5m・高さ約3.4m・縦の視野角70°から、攻撃方向（−z）を基準に追う。奥に相手ゴールとスタンド。
  - 選手はユニフォームと背番号がわかる3Dの人型で、走る・蹴る動きをつける。足元にガイド矢印、画面右端に半透明のミニマップ。
- スロー：なぞる操作と勝負どころの選択に必要な分だけ。試合時間の1割以下。バイタルエリアの1対1（縦へ突破か、中へカットインか）は強めのスロー → 選んだら実時間 → 抜いた後のクロス・シュートでまた短くスロー。
- スローの音：入る瞬間に低い「ドゥン」、観客の声はこもって静かになる、成功で一気に歓声・失敗でどよめき。スロー中に観客の声をふつうに流すのは違和感が出るのでしない。
- 能力値：決め打ちのクラブ戦力は使わない。リーグ共通の土台＋出場・得点＋実績の上乗せ（最大+3）＋実際の成績からのクラブ補正（±3）。クラブの戦力は上位14人の平均で 71〜77。潜在は年齢による伸びしろに今季の活躍（出場・ゴール）を掛ける。若くても試合に出ていなければ控えめ（2026-12-15、ゆうてぃーの指摘）。

## 3. ファイル構成

```
index.html                入口（viewport、manifest、アイコン）
vite.config.js            ビルド設定。出力は docs/。sw.js をビルドのたびに作るプラグインもここ
src/main.js               起動、画面の切り替え、新しい版の案内
src/style.css             画面の見た目（濃紺の地、操作できるものはライム、記録は金）
src/settings.js           設定（端末内に保存）
src/audio.js              音（最初のタップで有効化、観客のざわめき、効果音）
src/pwa.js                Service Worker の登録、更新の案内、ホーム画面への追加の案内
src/sw-template.js        Service Worker のひな形（版とファイル一覧はビルド時に埋める）
src/ui.js                 DOM の部品（トースト、シート、切り替えボタン）
src/screens/title.js      タイトル画面と設定
src/screens/camtest.js    試合カメラの試作の画面（スコア、ミニマップ、fps）
src/three/stage.js        3Dの描画、画質の自動調整（重いと 高→中→低 に下げる）
src/three/stadium.js      ピッチ、ゴール、スタンドと観客、屋根と照明、広告ボード、光
src/three/player.js       人型の選手（試作版）とポーズ
src/three/scenes.js       タイトルの背景、ビハインドカメラの試作
src/data/*.json           J1 20クラブ、選手731人、カップ戦用の仮名クラブ60（scripts/build_data.py の出力）
public/                   そのまま配信するもの（manifest、アイコン、観客音）
data/raw/*.csv            Jリーグ公式サイトの選手一覧から作った元データ（2026年12月時点）
data/選手データ_確認用.xlsx  能力値の確認用
scripts/build_data.py     元データ → 能力値の計算 → src/data/*.json と確認用の xlsx
scripts/sim_league.py     他会場の計算式でリーグを3,000シーズン回し、バランスを確かめる
scripts/make_icons.py     アプリのアイコンを描く（cairo）
scripts/audio_gen.py      観客音の合成（LEGEND GOALS から。public/audio/*.mp3 の元）
tests/smoke.py            起動・manifest・オフライン起動・更新の案内・試作画面のテスト
tests/shot.py             画面を撮るだけ（title / camtest）
docs/                     ビルドの出力（GitHub Pages がここを配信する。手で編集しない）
```

## 4. ビルド・テスト・公開

```sh
npm install
npm run dev        # 開発サーバー（同じWi-Fiのスマホからも開ける）
npm run build      # docs/ に出力。sw.js と version.json も作る
python3 tests/smoke.py
python3 tests/shot.py camtest 3.5
python3 scripts/build_data.py && python3 scripts/sim_league.py   # データを作り直したとき
```

- テストは Playwright（pip の playwright 1.63.0 と同梱の Chromium）。WebGL は swiftshader で描くので fps は実機よりかなり低い。
- テストでは localStorage に `quality:'high'` を入れてから開く（自動だと遅さを検知して画質が下がるため）。
- 変更したら `npm run build` で docs/ を作り直し、docs/ もコミットする（Pages は docs/ をそのまま配信する）。

## 5. 座標とルール

- ピッチ：x は左右（−34〜34）、z は前後（−52.5〜52.5）、y は高さ（m）。自分たちの攻撃方向は −z（画面の奥）。ゴール幅 ±3.66、バー 2.44。
- スタンドは角の丸い長方形を一周する帯（stadium.js の ringPts / band）。
- 選手モデルは +z ではなく −z を向いて作る（face() が向きを合わせる）。足が地面に着くよう pose() の最後で高さを合わせる。

## 6. PWA で気をつけること

- 公開URLは /legend-road/ の下なので、パスはすべて相対（vite の base は './'）。
- Service Worker はビルドに含まれる全ファイルを先読みする。中身が変わったときだけ版が上がり、画面に「新しい版があります」を出す。押すと切り替わって再読み込み。
- iPhone は最初のタップまで音が出せない。タイトルのタップで AudioContext を有効にする。
- iPhone はホーム画面に追加した後、端末の空き容量が少ないとデータが消えることがある。セーブには書き出し・読み込みを付ける（フェーズ5）。

## 7. いまの状態

- フェーズ0（計画）・フェーズ1（仕様と画面設計）完了。フェーズ2（土台・PWA公開・見た目の試作）進行中。
- できているもの：ビルドとテスト、PWA（manifest・Service Worker・アイコン・オフライン起動・更新の案内）、タイトル画面、設定、ビハインドカメラの試作（試作の人型で）。
- 次：選手モデルを作り直し、走る・止まる・蹴るのアニメーションをつける（Claude Fable 5.2 で）。実機で fps を見る。
