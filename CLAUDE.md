# LEGEND ROAD（開発メモ / CLAUDE.md）

スマホ縦画面で、自分の分身1人を操作してJ1でプロ生活を送るサッカーゲーム（昔のウイイレ「ビカム・ア・レジェンド」がモチーフ）。
ホーム画面に追加して遊ぶWebアプリ（PWA）として、GitHub Pages で公開する。

- 呼び方：Claude は「ソーイ」、ユーザーは「ゆうてぃー」。返答は日本語。
- 公開URL：https://y-s-apps.github.io/legend-road/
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
- 選手の3Dモデル（2026-12-15、ゆうてぃーの判断）：見た目の作り込みは外のAI（GPT 6.3 Astra）に作ってもらう。発注セットは model-spec/（仕様書・見本GLB・UVテンプレート・検査スクリプト）。骨17本・回転0の気をつけ姿勢・正面−Z・UV の割り付けを今の手作りモデル（body.js / kit.js）と同じにしてあるので、届いた GLB は gltfPlayer.js でそのまま差し込める。動きはゲーム側（anim.js）が作る。届くまでは今の手作りモデルを使う。
- スロー：なぞる操作と勝負どころの選択に必要な分だけ。試合時間の1割以下。バイタルエリアの1対1（縦へ突破か、中へカットインか）は強めのスロー → 選んだら実時間 → 抜いた後のクロス・シュートでまた短くスロー。
- スローの音：入る瞬間に低い「ドゥン」、観客の声はこもって静かになる、成功で一気に歓声・失敗でどよめき。スロー中に観客の声をふつうに流すのは違和感が出るのでしない。
- 能力値（2026-12-15、ゆうてぃーの指摘「出場時間やスタッツを踏まえて」「多角的な根拠で」「出ていなくても期待値は入れてよい」）：
  - 総合力＝土台65.5＋クラブ補正（±3、2025J1:特別大会:今季＝20:15:65）＋監督の信頼（出場時間の割合、今季:特別大会＝75:25、最大+9.5）＋プレー内容（Football LAB のCBPを90分あたりにして同じポジション内で比較、−3.5〜+5）＋長い実績（最大+1.5）。若手の割引は出て結果を出すほど小さく。82超は0.7倍。
  - 今季が半期たったので今季を重く見る（2026-12-15、ゆうてぃー）。特別大会のプレー内容は半分の重み。
  - 出場が少ない選手の数字は平均に寄せる（900分ぶん）。CBPはチームの戦い方で増減するのでチーム平均の3割を差し引く。GKのセーブは軽く見る。
  - 潜在＝年齢の伸びしろ ×「実際の活躍（若くして出場・内容）」と「期待値（世代別代表・A代表・アカデミーから早期昇格）」の高いほう。どちらも低い21歳以下は4割、22〜24歳は6割。
  - 結果：クラブ戦力（上位14人の平均）69.4〜75.9（上位5つは今季の上位5つと同じ）、最高81。確認用 xlsx の「根拠」列に選手ごとの理由。

## 2.5 細部の決まり（2026-12-15、ゆうてぃー「UI はこだわって欲しい」「蹴るモーションひとつとってもこだわって欲しい」）

- 直したら、かならず自分の目で確かめる。UI は tests/uishots.py の3機種、動きは tests/kick.py・tests/anim.py のコマ撮りと数字。「たぶん大丈夫」で出さない。
- 画面：
  - 3D とUIは画面の下の端まで（iPhone のホーム画面アプリでは innerHeight がステータスバーぶん短い。viewport.js の appSize と --app-h を使う。`100%`・`inset: 0` だけに頼らない）。
  - 上下の安全域（--st・--sb）を守る。同じ段に並ぶ部品は高さをそろえ、縦の真ん中をそろえる（試合画面：上の段 44px、下の段 48px）。
  - 文字が部品に重ならない。日本語の改行は文節で（`word-break: keep-all`＋`<wbr>`、または短く言い直す）。1文字だけの行や、語の途中の改行を作らない。
  - 使えないボタンは、地を不透明のまま文字とふちだけ暗くする（全体を薄くすると後ろの3Dが透ける）。
- ピッチとゴールは競技規則の寸法どおり（線 12cm、センターサークルとアークは半径 9.15m、アークはペナルティエリアの線とちょうど交わる、spot 22cm、コーナーアーク 1m、ゴールは内寸 7.32×2.44m・ポストとバー 12cm）。
- 動き：
  - キーフレームは単調な3次曲線でつなぐ（anim.js の key）。キーで止まらない（当たる瞬間がいちばん速い）。
  - 地面に着いている足は、すべらせない（キックは ground で足を決め、footLock の slide を呼ぶ側が root から引く）。足が地面にめり込まない（kick.py で 1cm 未満）。
  - キックは走りの足の運びに合わせて始める（軸足が前へ振り出されるところまで待つ。gate）。最後の一歩を大きく、軸足はボールの横、振りかぶりで逆の腕を開く、ひざは当たる直前に伸ばす、足首は固める、振り抜きは高く、軽く跳んで蹴り足で着地。
  - 当たる瞬間の足の甲は、軸足の母指球から前 8cm・横 20cm・高さ 8cm（シュート）。ボールはそこへ寄せる（scenes.js）。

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
src/three/body.js         選手の体。骨17本のスキンメッシュを数値から作る（外部の3Dデータなし）。形は全選手で共有
src/three/kit.js          選手のテクスチャ1枚：シャツ（柄・背番号・名前）、顔と髪の生え際、色見本
src/three/anim.js         動き：立つ・歩く・走る・止まる・蹴る（シュート／パス）・守備の構え・GKの構え
src/three/player.js       体＋テクスチャ＋動きを組み立てる makePlayer、試作用のユニフォーム KITS
src/three/scenes.js       タイトルの背景、ビハインドカメラの試作（ドリブル → シュート → 止まる）
src/three/gltfPlayer.js   外で作った選手モデル（GLB）を読み、makePlayer と同じ形の選手にする（必要なときだけ import() で読む）
src/three/lab.js          動きの確認用の場面（開発用。window.__LR.lab() で開く。spawnGLB で GLB も出せる）
model-spec/               3Dモデルの発注セットの元：SPEC.md（仕様書）、PROMPT.md（GPTへの指示）、check_model.py（検査）、
                          reference_player.glb（見本）、uv_template.png、texture_example.png、skeleton.json、参考画像
scripts/model_spec/       発注セットを作る（build_kit.py → dist/legend-road_3dmodel_order.zip）、glb.py（GLB の読み書き）
src/data/*.json           J1 20クラブ、選手731人、カップ戦用の仮名クラブ60（scripts/build_data.py の出力）
public/                   そのまま配信するもの（manifest、アイコン、観客音）
data/raw/*.csv            Jリーグ公式サイトの選手一覧から作った元データ（2026年12月時点）
data/raw/flab/*.csv       Football LAB の選手データ（26/27 J1、12月中旬までの合計）
data/raw/flab100/*.csv    Football LAB の選手データ（2026特別大会＝百年構想リーグ）
data/選手データ_確認用.xlsx  能力値の確認用
scripts/build_data.py     元データ → 能力値の計算 → src/data/*.json と確認用の xlsx
scripts/sim_league.py     他会場の計算式でリーグを3,000シーズン回し、バランスを確かめる
scripts/make_icons.py     アプリのアイコンを描く（cairo）
scripts/audio_gen.py      観客音の合成（LEGEND GOALS から。public/audio/*.mp3 の元）
tests/smoke.py            起動・manifest・オフライン起動・更新の案内・試作画面のテスト
tests/shot.py             画面を撮るだけ（title / camtest）
tests/anim.py             選手モデルと動きのコマ撮り（model / gait / kick / stop / stance / kits）→ tests/out/anim_*.jpg
tests/camshots.py         試合カメラの試作を決めた時刻まで進めて撮る → tests/out/cam_*.png、title.png
tests/dev/gaitcheck.mjs   走りの1周期の関節角と腰の高さを数字で出す（node tests/dev/gaitcheck.mjs 速さ）
tests/glb.py              GLB の選手を検査し、ゲームに読み込んで今の選手と並べて撮る（python3 tests/glb.py 届いた.glb）→ tests/out/glb_compare.jpg
tests/face.py             GLB と顔の画像で、頭と首をゲームの光で撮る（python3 tests/face.py player.glb face_01.png …）→ tests/out/face_review.jpg
tests/look.py             描き方（光り方・映り込み・法線マップ）を並べて撮る（python3 tests/look.py player.glb face_01.png head_detail.png scalp_short.png normal_map.png [--closeup]）
tests/uishots.py          UI の細部を見る：3機種（se 375×667・15 393×852・max 430×932）で、ホーム画面アプリの状態も再現して全画面を撮る → tests/out/ui_*.png、ui_sheet.jpg。3Dが画面の下まで届いているかも数字で
tests/kick.py             キックを走りながら蹴って、数字（軸足のすべり・つま先と地面・当たる位置）とコマ撮りで確かめる（python3 tests/kick.py shot|pass [L] [quick]）
tests/dev/headcmp.html    開発用：GLB を形だけ（肌色1色）で、頭のアップを同じ光で撮る
src/viewport.js           画面の本当の大きさ（iPhone のホーム画面アプリで innerHeight が短くなる不具合の対策）。CSS の --app-h
scripts/model_spec/mpfb_pure.py  MPFB2 の素体に係数をそのまま当てた体を GLB にする（届いたモデルが MPFB2 の形をどれだけ動かしたか見比べる）
scripts/model_mpfb/       選手モデルを MPFB2 の素体（CC0）から作る：fetch_mpfb.sh（素材を取る）→ assemble.py --tex --hi（public/models/ に書く）
                          mpfb.py（素体・係数・関節・重みを読む）、pose.py（気をつけの姿勢・指・17本の骨）、build.py（足を外す・軽くする・部位に切る）、
                          assemble.py（服の殻とふちの段・スパイク・UV・陰・GLB）、head.py（目・髪・顔と生え際の画像）、meshops.py（切る・ならす・軽くする・陰）、
                          faces.py（顔のパターン＝MPFB の顔の係数の組）、dbg.py＋tests/dev/meshview.html（形だけを撮る）、assets/boots.npz（スパイク。GPT の1回目の形）
public/models/            選手モデル：player.glb（試合用）、player_hi.glb（アップ用）、face_01.png、head_detail.png、scalp_full／fade／buzz.png（地肌に見える髪）、hair_strands.png・hair_strands_curly.png（毛流れ）
src/three/models.js       モデルと画像を読みこむ。spawnPlayer(o, 'hi'|'game'|'far')。読めないときは手作りの体（makePlayer）
src/three/looks.js        見た目の選択肢（three.js なし。画面の選択肢にもそのまま使える）：HAIR_STYLES 8・HAIR_COLORS 7・FACES 6・SKINS 6、randomLook(rnd)＝選手ごとの決まった見た目
tests/variety.py          髪型・髪色・顔を、ゲームと同じ読みこみで並べて撮る（styles|colors|faces|face|parts|mouth|mix。--models DIR で public に置く前のモデルを見る）→ tests/out/variety_*.jpg
tests/closeup.py          GLB の選手の顔・上半身・全身を、アップ用の光で大きく撮る
docs/                     ビルドの出力（GitHub Pages がここを配信する。手で編集しない）
```

## 4. ビルド・テスト・公開

```sh
npm install
npm run dev        # 開発サーバー（同じWi-Fiのスマホからも開ける）
npm run build      # docs/ に出力。sw.js と version.json も作る
python3 tests/smoke.py
python3 tests/shot.py camtest 3.5
python3 tests/anim.py            # 選手の見た目や動きを変えたら、コマ撮りを見て確かめる
python3 tests/camshots.py        # 試合カメラでの見え方（走り・シュート前後）
python3 scripts/build_data.py && python3 scripts/sim_league.py   # データを作り直したとき
python3 scripts/model_spec/build_kit.py   # 選手の形・UV を変えたら、発注セット（見本GLB・テンプレート）も作り直す
python3 tests/glb.py player.glb          # 届いた選手モデルを調べて、ゲームでの見え方を撮る
```

- テストは Playwright（pip の playwright 1.63.0 と同梱の Chromium）。WebGL は swiftshader で描くので fps は実機よりかなり低い。
- テストでは localStorage に `quality:'high'` を入れてから開く（自動だと遅さを検知して画質が下がるため）。
- 変更したら `npm run build` で docs/ を作り直し、docs/ もコミットする（Pages は docs/ をそのまま配信する）。

## 5. 座標とルール

- ピッチ：x は左右（−34〜34）、z は前後（−52.5〜52.5）、y は高さ（m）。自分たちの攻撃方向は −z（画面の奥）。ゴール幅 ±3.66、バー 2.44。
- スタンドは角の丸い長方形を一周する帯（stadium.js の ringPts / band）。
- 選手モデルは −z 向き、身長1.80m基準、腕を真下に下ろした姿勢で作る。右は +x。身長と体格は makePlayer の height / build で拡大する。
- 選手は1人1メッシュ（描画1回）。色は頂点ではなくテクスチャから取る。画像の左上を原点として：上半分＝シャツを一周（合わせ目は右わき。0.25 が前の中心、0.5 が左わき、0.75 が背中の中心）、その下の左半分＝頭（0.25 が顔の正面、合わせ目は後頭部）、右半分＝予備、いちばん下＝色見本16マス。区画のさかい目に 8/1024 のすき間。割り付けは body.js・kit.js・model-spec/SPEC.md で共有。three.js の手作りモデルは v が下から上、GLB は上から下（読み込むときテクスチャの flipY を false にする）。
- 動きは anim.update(dt, 速さ) を毎フレーム呼ぶだけ。位置と向きは呼ぶ側が root に入れる（向きは急に飛ばさず turnTo でなめらかに。飛ぶと体の傾きが暴れる）。蹴るときは anim.kick({ type: 'shot'|'pass', foot: 'R'|'L', power }) で、戻り値がボールに当たるまでの秒数。構えは anim.mode = 'jockey' | 'gk' | 'move'。
- 関節の向き：もも・腕の x は＋が前、ひざ（shin）とひじ（fore）は曲げる量を正で持つ。腰の高さは、足が着いているあいだは足の裏から、両足が浮いているあいだは山なりに決める（anim.js の plant と update の最後）。
- 走りは速さで変わる（歩き0.9、ジョグ3.2、走り6.0、全力8.6 m/s の目安をつなぐ）。2歩ぶんの長さは 1.25＋0.37×速さ（m）。

## 6. PWA で気をつけること

- 公開URLは /legend-road/ の下なので、パスはすべて相対（vite の base は './'）。
- Service Worker はビルドに含まれる全ファイルを先読みする。中身が変わったときだけ版が上がり、画面に「新しい版があります」を出す。押すと切り替わって再読み込み。
- iPhone は最初のタップまで音が出せない。タイトルのタップで AudioContext を有効にする。
- iPhone はホーム画面に追加した後、端末の空き容量が少ないとデータが消えることがある。セーブには書き出し・読み込みを付ける（フェーズ5）。

## 7. いまの状態

- フェーズ0（計画）・フェーズ1（仕様と画面設計）完了。フェーズ2（土台・PWA公開・見た目の試作）進行中。
- できているもの：ビルドとテスト、PWA（manifest・Service Worker・アイコン・オフライン起動・更新の案内。実機で機内モード起動を確認済み）、タイトル画面、設定、選手の3Dモデルと動き（立つ・歩く・走る・止まる・蹴る・構える）、ビハインドカメラの試作（ドリブル → シュート）。
- 公開：https://y-s-apps.github.io/legend-road/ （main の /docs）。
- フェーズ2の完了報告は出した（2026-12-15。実機で見た目・動き・カメラは「かなり良かった」）。
- GPT の1回目（2026-12-15）：体は良い。首が柱・顔がのっぺり・耳が板・髪がヘルメット → 仕様書を v1.1 に（頭と首の座標、陰と顔の画像を必須、body 5,800／1人 6,600 三角形）、修正のお願い（model-spec/FIX_round1.md、指摘の画像 model-spec/feedback/）。見本モデルの首も細すぎたので太くした（body.js）。1回目の GLB（体・骨・UV・頂点カラー・髪5種・手袋・LOD）はゲームでそのまま動いた。検査の数字：首の前後 0.103m、うなじと後頭部の差 6.2cm、顔全体が約1cm前（口とあごが出ている）。
- 「首に顔をかぶせたフィギュアみたい」（ゆうてぃー）の原因：頭が底のふさがった別の殻で、首の筒がその中へ 6.8cm 刺さっていた。見本 v1.0 が同じ作りだった（見本の誤り）。→ body.js の首と頭を、えりの中から頭のてっぺんまで1本の筒に（あごの下の面、前が細い断面 rxf、うなじは首の重みを残す）。kit.js のあごの影の帯はやめた（お面のふちに見えるため）。検査は「首と頭が一続きの皮膚」でないと NG、あごの下に辺が12本以上集まる頂点は注意。断面図は scripts/model_spec/neck_section.py（左.glb 右.glb 出力.png）。
- GPT の2回目（2026-12-15）：首と頭は一続きになり検査合格。ただし「のっぺり、リアルさがない。あごがなく真っ直ぐ」（ゆうてぃー）。測ると、えらの張り出し 3mm（目安 6mm 以上）、下くちびるとあご先のあいだのくぼみ 1mm（3mm 以上）、首の幅 0.126m（0.12 まで）。法線マップは手描きで弱い。→ 仕様書 v1.2：MPFB2（Blender の人体ジェネレーター。素体と付属素材は CC0）の素体から作ってよい（ゆうてぃーの判断）、アップ用 player_hi.glb（body 16,000 三角形まで。ゆうてぃーの判断）、eyes メッシュ、髪の毛流れ（右の真ん中の左半分＝hairtex、右半分＝eyes）、法線マップは焼き付けで必須、あごの目安。修正のお願いは model-spec/FIX_round2.md、あごの図は scripts/model_spec/jaw_figure.py。Gemini の「写実の人物」プロンプトは仕様書 13 章の表で、使うもの・使わないもの（A ポーズ、色の焼き付け、何十万の三角形）に分けた。
- GPT の3回目（2026-12-15）：MPFB2 の素体を使い、検査はすべて合格。でも正面のあごまわりが崩れた（ゆうてぃー「横顔はまだマシだけど、どうしてこうなる」）。原因：MPFB2 の顔は正しい（同じ係数で mpfb_pure.py で組み立てると自然）が、GPT が仕様書と検査の頭・首・あごの数値（ソーイの簡易な見本から作った目安）に合わせるため、頭を平均 5〜8mm、口のまわりを最大 2cm、首の上を最大 3.4cm 動かした。首の後ろには古い体とのつなぎ目のギザギザ。→ 数値で形を縛るやり方の限界。次の進め方はゆうてぃーに相談中。
- 選手モデルの作り方を変更（2026-12-15、ゆうてぃー「確実な方で」）：GPT に頼むのをやめ、ソーイが MPFB2 の素体からスクリプトで作る（scripts/model_mpfb/ に置く予定）。素体の形は動かさない。
  - MPFB2（github.com/makehumancommunity/mpfb2）：素材は CC0（LICENSE.ASSETS.md、base.obj の頭書き、weights.*.json の license）。コードは GPL なので取り込まない（データだけ使う）。取得は git の sparse checkout（src/mpfb/data/3dobjs・targets・rigs/standard・mesh_metadata・poses）。
  - base.obj（hm08）：単位はデシメートル、正面 +Z、y=0 は腰のあたり。'body' グループが体。補助の形：helper-l-eye／r-eye（目玉）、helper-hair（髪の下地）、helper-tights（体にぴったりの服の下地）、helper-skirt、歯・舌・まつげ。関節は joint-* の小さな立方体の中心（mesh_metadata/basemesh_vertex_groups.json の頂点範囲）。
  - 腕は A ポーズ（上腕が真下から約 40°）。気をつけにするには肩を中心に約 40° 下ろす（重みで変形）。
  - 骨：rigs/standard の game_engine（53本、CC0 の重みつき）を17本にまとめる：pelvis→hips、spine_01→spine、spine_02・03・clavicle→chest、neck_01→neck、head→head、upperarm→arm、lowerarm→fore、hand＋指→hand、thigh→leg、calf→shin、foot＋ball→foot。
  - 形の係数：GPT の mpfb_targets.txt（日本人の青年、身長 1.80m、筋肉やや多め）を出発点に。
  - 手順の予定：① 係数を当てる → ② 1.80m・正面 −Z・腕を下ろす → ③ 17本の骨と重み（関節は MPFB の位置） → ④ ユニフォーム（helper-tights などで厚み、すそ・そで口）と区分 → ⑤ UV（シャツ一周・頭一周・色見本） → ⑥ 区分ごとに減らす（試合用 5,800／アップ用 16,000） → ⑦ 目・髪・顔の画像を MPFB の目・まゆ・口の位置に合わせて作る → ⑧ 陰と法線マップを高精細から → ⑨ GLB に書き出し、check_model・tests で確かめ、ゲームの選手を差し替え。
  - 検査（check_model.py）の頭・首・あごの数値の目安は、ソーイの簡易な見本から作ったもの。MPFB2 の形には当てはめない（構造の検査だけ使う）。
- MPFB2 からの選手モデル 第1版（2026-12-15）：scripts/model_mpfb で作り、ゲームに入れた（タイトル＝アップ用、操作選手＝試合用、ほかの選手＝遠く用の軽い体 body_lod1）。
  - 形は MPFB2 のまま（頂点はもとの頂点の一部。軽くするときも動かさない＝pymeshlab の QEM で optimalplacement なし）。係数は pose.py の TARGETS（アジア・男性・青年、筋肉やや多め、整った比率）。
  - 骨の位置は MPFB2 の関節（腰 0.975、股関節 0.97、ひざ 0.508、足首 0.08、肩 1.437、ひじ 1.17、手首 0.90）。anim.js は骨の長さを骨から読むようにした（this.dim）。
  - 服：体を部位に切り（そで＝腕の重み 0.5、えり＝首とのさかい目から 2cm、すそ・パンツ・ソックスは高さ）、外へふくらませた殻にして、ふちに段を張る。布は輪切りの凸包まで張る（背すじ・おしりに沿わせない）。すその線は水平に保つ。
  - UV：シャツは体の軸まわり・高さ（えりの帯だけは首からの距離）、頭は軸まわり・高さ（HEAD_Y は見本と同じ）、ほかは色見本。目は目の区画（黒目＝真ん中、半径＝区画の幅の 0.2）、髪は毛流れの区画の 2×2 タイル。
  - 顔の画像は、もとの細かさの頭から作る：くちびる（MPFB のマスク画像）、まつげの線（目玉にふれる まぶたのふち）、まゆ（線で描く）、くぼみの明暗（光線で計算）、生え際（head.py の HAIRLINE）。
  - 髪：地肌の殻を重ね、外ほど毛束をまばらに（hair_strands.png の透明で切り抜く）。short・volume。buzz は生え際の画像だけ。
  - 三角形：試合用 7,600（body 6,660・髪 700・目 280）、遠く用 body 2,900、アップ用 19,900。
  - 道具：pip の pymeshlab（libOpenGL.so.0 がないと軽くする機能が読めない → libGL.so.1 への symlink を pymeshlab/lib に置く）、trimesh＋embreex（光線）、opencv。
  - まだ粗いところ：まゆの形、試合用の顔の角ばり（アップでは player_hi を使う）、髪のまだら、パンツがおしりに沿いすぎ、手の指。法線マップは未着手。顔・体格の作り分けも未着手。
- キック（2026-12-15）：軸足の固定、走りに合わせた入り、ground（どの足が地面か）、単調3次のキー、シュートとパスの作り直し。試合カメラの場面も軸足を固定し、ボールを足の甲へ寄せる。
- UI（2026-12-15）：ペナルティアークが離れていた（角度 0.93 → asin(5.5/9.15)）。ピッチの寸法を競技規則どおりに。iPhone のホーム画面アプリで下に黒い帯（viewport.js）。試合画面の説明文がカードに重なり変な所で改行（1行に）。使えないボタンの透け。スコアと戻るボタン、説明文とカードの高さをそろえた。
- 描き方（2026-12-15）：部位ごとの粗さ（kit.js の roughnessTexture。肌 0.58・髪 0.5・目 0.1・布 0.74〜0.9）を手作りモデルと GLB の両方に。GLB は法線マップ（o.normalMap。glTF の UV に合わせて縦を反転して読む）、映り込み（o.envMap）、髪の毛流れ（o.hairStrands → 色は kit の hairtex、透けは strandAlpha の alphaMap、両面）、目（o.eyes）。lab.look({env, closeup}) でアップ用の光、tests/look.py で描き方を並べて撮る。
- 顔の画像：kit.js は o.headDetail（ソフトライト）・o.face・o.beard・o.scalp（髪型ごとの地肌の髪。白＝髪の色）を受け取って「肌 → 明暗 → 顔 → ひげ → 地肌の髪」の順に描く。なければ今の簡単な顔と決め打ちの生え際。tests/face.py で頭のアップと試合カメラを撮る。
- 選手モデルの仕上げ・髪型・髪色・顔（2026-12-15、ブランチ model-polish。ゆうてぃー「粗いところは直そう」「髪型は何パターンか」「髪色と顔のパターンも数個」）：
  - 髪型 8：short・volume（アップバング）・fade・twoblock・mash・curly（パーマ）・mohawk（ソフト）・buzz。head.py の STYLES（lift＝浮かせる厚み、slide＝たれる長さ、edge＝刈り上げ）。GLB に hair_<id>。
  - 髪の描き方：髪だけ別の材質（色＝髪の色×毛流れの画像の明るさ、透明で切り抜き）。毛流れの画像は 1024px をそのままの細かさで使う（UV を 4 倍して 2 引く。以前は色の画像の 256px の区画に縮めていて、まだらだった）。髪色は o.hair に色を渡すだけ。
  - 毛の流れ：地肌に沿ってすべり、髪の束のふちをこえたら真下へたれる（前髪・耳にかかる髪）。髪の殻は粗いので、弦のたるみぶんは必ず浮かせる（浮かせないと地肌がのぞいて、はげて見える）。
  - 顔 6：a（素体）・b シャープ・c やわらか・d がっしり・e 彫りが深い・f 厚いくちびる。faces.py（MPFB の顔の係数。CC0）。body・body_lod1・eyes のモーフ face_b〜f（動く頂点だけ＝sparse）。
    ゲームは読みこむときにモーフを形へ焼きこむ（gltfPlayer.js の faceGeometry。o.faceShape：'b' か { b: 0.5, d: 0.3 } のようにまぜる）。髪の下の頭と、えりより下は変えない（髪・服は共通のまま）。人種の係数は頭ごと動くので、髪の下の頭の平均の動きを引く。
  - 直したところ：えり・そで・すその線が波うつ（布のならしが面に沿って頂点を動かしていた → 面に垂直な向きだけ）、そでとえりの線は もとの細かさの場で二分法（slice_mesh の refine）、
    試合用の顔の角ばり（肌の法線は もとの細かさの素体から）、口が開いて見える（くちびるの合わせ目の法線を前へ向ける＋陰を浅く）、まゆ（やわらかい形＋毛の線。位置は直線補間で写す）、目の光、手の指（曲げを浅く）、耳（軽くするときに残す）、パンツ（おしりから まっすぐ下がる）。
  - 大きさ：player.glb 760KB、player_hi.glb 1.55MB、docs 全体 4.2MB（前は 3.1MB）。三角形：試合用 1人 8,200、アップ用 19,800。重みは 0〜255 の整数。
  - 確かめたこと：tests/smoke.py（ALL OK）、tests/camshots.py（タイトルと試合カメラで表示）、tests/variety.py の一覧（髪型・髪色・顔）。
  - まだ確かめていない・残り：実機の fps（三角形と材質が増えた）、tests/kick.py・anim.py・uishots.py の回し直し（動きのコードは変えていないが、手の形と骨は作り直した）、
    試合用の耳が角ばる、volume と short が似ている、e・f の鼻が少し長い、まゆは髪色に合わせていない（黒のまま）、ひげ、体格の作り分け、法線マップ。
  - ゆうてぃーの感想（2026-12-15、一覧を見て。Fable 5.2 に戻ってから直す）：
    - 短い髪ばかり → ひたいに前髪がおりる髪型（三笘薫・中村俊輔のような、眉にかかる長めの前髪）と、センターパート（真ん中で分けて左右へ流す）を足す。
      作り方のめど：slide を前だけ長く（生え際をこえて眉の上まで）、分け目は q.x で左右へ流す向きを変え、分け目の地肌を scalp に描く。毛束が板に見えないよう、前髪は殻を多めに。
    - 髪のまだらがまだ残る（とくに試合用。透明の切り抜きで殻どうしのすき間が見える）。
    - 顔のパターンが少ない。顔がつぶれて見える（横に広く平たい感じ）。全体に似ている。
      調べること：アップの撮り方（距離 0.62m・fov 28 のゆがみ）か、素体（asian-male-young）の頭の幅か。mpfb_pure.py の形と並べて測る。
      直し方のめど：係数をもっと強く・組み合わせを増やす（目の大きさと形・鼻の高さと幅・口・あご・ほお骨・頭の縦横・年齢感）、顔を 12 くらいに、体格（やせ・がっしり・背）も作り分ける。
- 次（2026-12-15、ゆうてぃー：Fable 5.2 の週の上限が近いので、Opus 5.5 で進められるところを先に）：
  - Opus 5.5（high）で進められる：選手作成の画面（名前・ポジション・利き足・見た目。looks.js の選択肢と spawnPlayer のアップ表示）、キャリアのロジック（日程・他会場・評価点・成長・移籍。仕様書どおり）、セーブと書き出し。
  - Fable 5.2（high）に戻ってから：フェーズ3（試合エンジン）、選手モデルの残り（上の「残り」）。
- 更新の知らせ：iPhone はアプリが裏で閉じられると、次に開いたとき案内なしで新しい版になる。そのときは「新しい版になりました」を出す（pwa.js の gotVersion）。設定の「アプリの版」で版の番号と「更新を確かめる」。
- 選手モデルでまだやっていないこと：GKのダイブ、ヘディング、スライディング、トラップ、倒れる・喜ぶ動き、顔の作り分け、長袖インナー、クラブごとのユニフォーム（フェーズ3〜4で必要になったら足す）。
