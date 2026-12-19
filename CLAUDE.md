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

## 0. 次にやること（2026-12-17、ゆうてぃーの決定「全部やろう」）

下の 1〜5 を順番に、**1つずつ別のスレッドで**進める（Opus 5.5。Claude のプロジェクト「LEGEND ROAD」の中。下の §1）。終わったら「状態」を書きかえ、中身は §7 に残す。

| 順 | やること | 中身 | 状態 |
|---|---|---|---|
| 1 | セットプレーを自分で蹴る | FK・CK・PK・スローイン（いまは AI が蹴る）。なぞって狙う、壁を越えて落ちる FK。**キックオフは AI のままでよい** | できた（PR #36、マージ済み）。実機の確認待ち |
| 1.5 | 実機の感想への対応（2026-12-17 昼） | キックオフの立ち位置、外に出たボール、ゴールキック、スティックを固定、右の指だけで操作（パスの要求・決断スローの選び方） | できた（PR #38、マージ済み）。実機の確認待ち |
| 1.6 | 実機の感想への対応（2026-12-17 夕） | キックオフ（始めの並び・FW が蹴る）、決断スローのあとの操作、まんなかの決断スロー、決断スロー中のタックル、ユニフォームの配色を本物に、肌の色を出身に、セットプレーのカメラを切り替えに、CK の理由 | できた（ブランチ match-look → PR。中身は §7「実機の感想への対応（2026-12-17 夕）」）。実機の確認待ち |
| 1.7 | 実機の感想への対応（2026-12-18） | 蹴る足（送る向きで左右を選ぶ）と「両足」、名前と背番号が重ならない、GK が大きく横っ飛び（見た目だけ）。つづき（同日夜）：GK が取ったボールと手、背中の名前をそろえる（だれにも出さない）、背番号の確認。つづき（12-19）：GK がはじく球の手とボール | できた（PR #48・#52、マージ済み（#52 は 2026-12-19、ゆうてぃーの OK「弾く時も合わせて修正したらマージしていいよ」）。中身は §7「実機の感想への対応（2026-12-18）」とそのつづき、「GK がはじく球」）。実機の確認待ち。背中の名前は「だれにも出さない」（ゆうてぃーの決定） |
| 2 | 試合エンジンの薄いところ | シュートの多くがミドル、クロスとスルーパスが少ない。**キックの軌道・さわった判定（2026-12-17 夕の実機の感想）もここで**。#40 の感想（GK の向き・ゴールのあとの反応・勝手に歩く）も | できた（PR #41、マージ済み。中身は §7「試合エンジンの薄いところ（2026-12-17）」）。実機の確認待ち |
| 3 | かんたん操作 | タップで移動＋なぞる（仕様書「かんたん（片手）」）。決断スローはタップで選ぶ | できた（PR #43、マージ済み。中身は §7「かんたん操作（2026-12-17）」）。実機の確認待ち |
| 4 | 3D の試合に効かせる | 難易度・スキル・天気・ナイター | できた（PR #49、マージ済み。中身は §7「3D の試合に効かせる（2026-12-18）」）。実機の確認待ち。やさしいの強さ・練習試合の天気のくじ（雨 20%）はこのまま（2026-12-19、ゆうてぃー「いいよ」） |
| 5 | GK の操作のしくみ＋動きの組みこみ | 構え・飛ぶ向き・キャッチかはじくか。public/motions の 19 の動きを anim.js に組みこむ（練習の clip.js と同じ形の anim.play。practice-spec/BRIEF2.md §3）：GK のダイブ・起き上がり、トラップ、スライディング、走り・キック・止まる・切り返し・ヘディング・喜ぶ（2026-12-17、ゆうてぃー「いいよ」。Fable ではなくここでソーイが）。GK の横っ飛び・起き上がりは 2026-12-18 に試合の見た目だけ先に入れた（matchview の gkDive。clip.js をそのまま使う） | できた（PR #50、ゆうてぃーの OK でマージ。中身は §7「GK の操作と動きの組みこみ（2026-12-19）」）。既知の問題 2 つ（ゴールキックを自分で・クロスをヘディングで）も直した。実機の確認待ち。つづき：走る・蹴る動きのモーションキャプチャを試した（PR #54。ゆっくり走るときだけ CMU のジョグ。キック・止まる・切り返しは手で作る動きのまま。§7「走る・蹴る動きのモーションキャプチャを試合で試した」） |
| 6 | 背中の名前を全員に（2026-12-18、ゆうてぃー「今後入れるから記録しておいて」） | いまは だれにも出さない（§2）。入れるときは：731人のローマ字（Jリーグ公式の英語表記。この作業環境では jleague.co・jleague.jp がネットの設定で止められているので、使えるようにしてもらう）を背番号・クラブ・生年月日と照合して players.json に。外国籍の選手は名字か愛称かを1人ずつ。架空の名前モード（edit.js）・新人（ゲームの中で作る名前）・カップ戦の仮名クラブ・エディットで直した名前の英字も決める。自分の選手は選手作成の「背中の表記」を戻す。**全員そろってから出す**（ゆうてぃー「しっかり確認してから反映すること」）。kit.js は o.name を渡せば描ける | できた（ブランチ claude/project-thread-1uubda → PR #51。#50 のあとに、ゆうてぃーの OK でマージ。中身は §7「背中の名前を全員に（2026-12-19）」）。実機の確認待ち。外国籍の選手の決め方はゆうてぃーの OK、FC東京 #18 は KENTO（ゆうてぃー） |
| 7 | はじめのチュートリアルと操作方法のページ（2026-12-19、ゆうてぃー「試合開始時に毎度操作方法を出すのはちょっと微妙だから、初めにチュートリアルを作ってもいいかもね。それ以降は操作方法のページを作っておくとか」） | いまはキックオフのたびに案内（play.js の howto。操作の型・セットプレー・天気の1行目）が出る。はじめて試合をするときにチュートリアル（動かす・パス・シュート・決断スロー・セットプレーなど、スタンダードとかんたんの両方）、そのあとは遊び方（howto.js）か試合のメニューから開ける操作方法のページに。キックオフの案内は天気・出場の1行だけにする | できた（PR #53、ゆうてぃーの OK「改行の位置などは調整して、そうしたらマージしていいよ」でマージ。中身は §7「チュートリアルと操作方法のページ（2026-12-19）」）。実機の確認待ち |
| 8 | 試合のバランス（2026-12-19、ゆうてぃー「優先順位は任せる。完成に向けて進めて」） | シュートのブロックが少ない（2.7%。J1 は 2割ほど）、オフサイドがやや多い（3.4/試合）、決断スローになる 1対1 が減った（ボットで 0.65〜0.88 回/試合）。戦力差（強い側の勝ち）はくずさない | できた（ブランチ claude/project-thread-kz303h → PR #56。中身は §7「試合のバランス：ブロック・オフサイド・1対1（2026-12-19）」）。マージはゆうてぃーの OK のあと。実機の確認待ち |

次の候補（2026-12-19、ソーイの優先順。ゆうてぃー「優先順位は任せる。完成に向けて進めて」）。上から1つずつ別のスレッドで：

| 順 | やること | わけ・中身 | 状態 |
|---|---|---|---|
| 9 | スローインの投げる動き | 毎試合なんども出るのに、いまは立ったまま投げる（蹴る動きもしない）。動き throw_in（両手で頭の上から。助走なし・あり）を Gemini に Blender で発注書（motion-spec/BRIEF3.md）→ ソーイが anim.play でつなぐ | まだ |
| 10 | ユニフォームの配色と外国籍の選手の背中を実物と見くらべる | 実名のゲームなので、まちがいはリリースの前に直す。kits.js の CLUB_KITS（パンツ・ソックス・2nd はソーイの知識から）を 26/27 の実物と表にして、ちがう所をゆうてぃーに見てもらう。背中は build_data.py の BACK_FIX へ | まだ |
| 11 | 雨の音 | 雨の試合は練習試合のくじで 2 割、キャリアでは 6 月に多い。いまは観客の声だけ。CC0 の雨の録音（Freesound）を audio-spec の発注書で Gemini に → ソーイが msound.js でつなぐ（ナイターの雨も） | まだ |
| 12 | エディットの利き足に「両足」・キャリアの途中で背中の表記を変える | どちらも小さい（edit.js・screens/edit.js、キャリアのメニュー）。1つのスレッドでまとめて | まだ |
| 13 | 選手作成で目・鼻・口を1つずつ選ぶ | パーツのモーフ 14（looks.js の PARTS）はもうある。画面（create.js の「見た目」）に、目・鼻・口・まゆを3〜4段で選ぶ所を足す（face_ui.py で3機種） | まだ |
| 14 | シュートのブロックをもう少し（いま 12% 前後） | 2 割に近づけるには、攻めの AI が混んだ所からも打つ（シュートが増える）作りがいる。8 のあと、実際に遊んで足りなければ | 見送り（様子見） |

並べて進めるもの：

| だれ | やること | 発注書・ブランチ | 状態 |
|---|---|---|---|
| Gemini | アウェイ席の観客の声 | audio-spec/BRIEF3.md・PROMPT3.md、ブランチ audio-away | 届いた（PR #37）。ソーイがつないだ（ブランチ away-trap-pk → PR #42）。ゆうてぃーが耳で聞き比べて案B（ミラントア、CC0）に決めた。案A の4ファイルは消した |
| Gemini | 練習のミニゲームに、トラップ・ダイブを使うメニュー | practice-spec/BRIEF2.md・PROMPT2.md、ブランチ practice-motions | 届いた（PR #39）。ソーイがつないだ（ブランチ away-trap-pk）。練習メニューに trap・pk、練習のスティックも左下に固定 |
| Gemini 4 Carbon | 選手の顔と髪の仕上げ（前髪おろし・センターパート、髪のまだら、顔 12・つぶれて見える原因、耳・まゆの色など） | face-spec/BRIEF.md・PROMPT.md、ブランチ face-hair | 届いた（PR #44）。ソーイが確かめ、遠くの選手の顔の影を直し、欧米・アフリカの顔立ちを足して PR #45（ブランチ claude/project-thread-0m5gcn。中身は §7「Carbon の顔と髪を確かめた」「欧米・アフリカの顔立ち」）。ゆうてぃーの OK でマージ（2026-12-18）。つづき：日本人の顔に寄せた（ゆうてぃー「日本人はもっと寄せられる」「参考資料の調査も」→ PR #46、ブランチ claude/project-thread-0m5gcn。中身は §7「日本人の顔に寄せる」）。ゆうてぃーの OK でマージ（2026-12-18）。つづき：顔をパーツごとに（ゆうてぃー「顔は各パーツかな」→ PR #47、ブランチ claude/project-thread-0m5gcn。中身は §7「日本人の顔：パーツごとに」）。つづき：ゆうてぃー「鼻が低すぎる」「眉毛も濃い」「口分厚くない？」、そのあと正面の口・上くちびる・人中の直しも → 同じ PR #47 に積んだ（§7「鼻・まゆ・口の直し」）。つづき：ゆうてぃーの発注文「マネキンのようにのっぺり・全員同じ顔」の 1（質感・光）と 2（目元・表情）も同じ PR #47 に（§7「顔の質感と光、目元」）。つづき：発注文「目・鼻・口がほぼコピペ。一瞬で別人とわかるレベルに」→ パーツのモーフ 14・まゆ 6・生え際 3・顔のタイプ 4 も同じ PR #47 に（§7「顔のパーツの作り分け」）。つづき：ゆうてぃー「広げすぎてネタ顔。Jリーグの選手名鑑に並んでいても違和感のない4人に」→ 幅を戻し、黒目を大きく、前髪・センターパートを頭に沿わせた（同じ PR #47。§7「ネタ顔を防ぐ見直し」）。つづき：ゆうてぃー「日本人だけ古い海外ゲームのアジア人モブ。サカつくのような、さわやかでクリーンなセミリアルに」→ 目・まゆ・陰・髪を作り直した（同じ PR #47。§7「さわやかなセミリアルへ」）。つづき：ゆうてぃー「めちゃくちゃ良くなった。最後の微調整として困り眉・すぼまった口・生え際の黒い線だけ」→ 同じ PR #47 に（§7「仕上げ：困り眉・口元・生え際」）。つづき：ゆうてぃー「造形は変えず、2つの描画バグだけ（向かって右のほおのへこみ・生え際の黒い横帯）」→ 同じ PR #47 に（§7「描画バグ：ほおのへこみ・生え際の帯」）。つづき：ゆうてぃー「目と口の2か所だけを構造から（肌・輪郭・髪は変えない）」→ 同じ PR #47 に（§7「目と口：まつげの線・虹彩・口を閉じる」）。ゆうてぃーの OK でマージ（2026-12-18。くちびるの色はこのまま）。「AI に描かせた顔の絵を見本に寄せる」は見送り（2026-12-18、ゆうてぃー「顔と背中はもうおっけー」） |
| Gemini 4 Neon（Gemini アプリ。画像は Nano Banana 3） | タイトル画面とアプリのアイコン（2026-12-19、ゆうてぃー「タイトル画面とアイコンを Gemini に作ってもらおうと思う」）：ロゴ（SVG）、タイトル画面の配置と最初の演出（3D の背景はそのまま、選手がボタンに隠れない）、ホーム画面のアイコン（60pt・29pt でわかる形、元は SVG で毎回同じバイト）。はじめに案を3つ見せて、ゆうてぃーが選ぶ | title-spec/BRIEF.md・PROMPT_APP.md（Gemini アプリに貼る文。Antigravity 用は PROMPT.md）、いまの見た目は title-spec/ref/。組みこみはソーイ（ブランチ claude/project-thread-gbslou） | 届いた（2026-12-19。3つの案からゆうてぃーが案1「翼」に決め、見本の画像 A〜F が届いた。SVG のコードはなし）。ソーイがロゴ・アイコンを SVG で描き直し、タイトル画面に組みこんだ（ブランチ claude/project-thread-gbslou → PR #57。中身は §7「タイトル画面とアイコン（2026-12-19）」）。マージはゆうてぃーの OK のあと。実機（ホーム画面のアイコン・はじめの演出）の確認待ち。画像生成 AI の絵そのものはゲームに入れていない（形と色の見本）。規約は title-spec/LICENSES.md |

---

## 1. 進め方

- リリースまでを9フェーズ（0 計画 〜 8 リリース）に分ける。各フェーズの終わりに「フェーズN 完了報告」を出し、ゆうてぃーの「つぎに」で次へ進む。
- 完了報告の形：できたこと／確認のしかた（URL・手順・見てほしい点）／既知の問題と持ち越し／決めてほしいこと。
- このリポジトリが正本。変更はブランチ → PR → ゆうてぃーがチャットでOK → ソーイが main にマージ（Pages に反映）。
- ゆうてぃーにしかできない作業（リポジトリ作成、Pages の設定、実機での確認）は、手順をつけて頼む。
- 作業ごとのおすすめモデル（2026-12-17 に変更。ゆうてぃーは Claude の Pro プランで、Pro では Fable は使ったぶんだけの別料金＝usage credits）：
  ぜんぶ Claude Opus 5.5 で進める（ロジック・3D・試合エンジンは high、土台・不具合修正・リリースは medium）。Fable 5.2 は、ゆうてぃーが別料金でよいと言ったときだけ。
  Gemini 4 Carbon（2026-12-17、ゆうてぃー「Antigravity で使える」）：有料の Google AI Pro の Antigravity で使える（Google の枠。別料金なし）。力は Opus 5.5 と同じくらい〜少し上、Fable より下（Artificial Analysis の総合 Fable 65・Carbon 60・Opus 5.5 59）。トークンを多めに使う。
  → Fable 待ちだった仕事のうち、ほかとつながりの少ない「顔と髪」は Carbon に発注書で頼む。つながりの強い「動きの組みこみ」は §0 の 5 でソーイが（ゆうてぃー「いいよ」）。
- 分担（2026-12-17、ゆうてぃー「Opus 5.5 でいいところまで全体的に作る」「CLI で枠組みを作る」）：入口と出口がはっきりした、ほかとつながりの少ない仕事は Gemini（Antigravity・Gemini CLI。Google の枠）に
  発注書（○○-spec/BRIEF*.md）＋ブランチで頼み、ソーイが確かめてつなぐ（練習・動き・音・Blender の動き）。試合エンジン・操作・カメラ・キャリア・UI のように、つながりの強いところはソーイが作る。
- Claude のプロジェクト「LEGEND ROAD」で進める（2026-12-17 に移った）。1つの仕事＝1つのスレッド（長いスレッドほど枠を多く使う）。前の話は CLAUDE.md に残す。
  - 次の仕事は、ゆうてぃーがプロジェクトのチャットで頼み、新しいスレッドで始まる。スレッドは CLAUDE.md の §0 を読んで始めるので、**次のチャットに貼る文章はもう作らない**（2026-12-17、ゆうてぃー「新しいプロジェクトに移動してるから、新しいプロンプトを最後に送る流れは変える必要がある」。前は「チャットを変えるときは、次のチャットに貼る文章をそのまま送る」だった）。
  - スレッドの終わりは、完了報告（上の形）と、§0 の「状態」・§7 の書きかえ。次にやることは §0 の表で分かるようにしておく。
  - Gemini（Antigravity）はプロジェクトの外なので、頼む文はいままでどおり PROMPT*.md に書き、中身をスレッドにも貼る（コードの枠に入れて）。

## 2. 決まっていること（経緯つき）

- 公開：Public リポジトリ＋GitHub Pages（main の /docs）。URLを知っている人が遊べる。宣伝はしない（2026-12-15）。
- 実在名：クラブ名・選手名とも実名。エンブレムと実際のユニフォームのデザインは使わず、クラブカラーのオリジナル。選手データは src/data/players.json にまとめ、いつでも一括で架空名に差し替えられるようにしておく。
- 操作できるのは GK を含む全ポジション。操作の型は「スタンダード（左スティック＋右でなぞる・弾く）」と「かんたん（タップで移動＋なぞる）」。
- ユニフォームは実際の配色（2026-12-17 夕、ゆうてぃー「デザインの話ではなく配色ね。マリノスはトリコロールで上から青白赤、文字類は白」）：シャツ・パンツ・ソックス・背番号の色を本物に。デザイン（柄の細部・エンブレム）は使わない。縦じまのクラブ（FC東京・G大阪）は縦じまだけ。
- キックオフは FW（いなければトップ下・ウイング・中盤）が蹴る。DF・GK は蹴らない。自分が FW でセンターにいちばん近ければ自分が蹴る（蹴るのは AI）（2026-12-17 夕）。
- セットプレーのカメラは、入るときと出るときに切り替え（カット）。なめらかに動かさない（2026-12-17 夕、ゆうてぃー「ぐにゃぐにゃなってる」）。
- 試合エンジンは「形を優先」（2026-12-17、ゆうてぃーの決定）：30m より遠いミドルを減らし、箱の中のシュート・サイドの深い所からのクロス・裏へのスルーパスを増やす。
  試合の時間を縮めている（前後半4分で90分）ので、そのぶんシュートは 1チーム 7.5本前後になる。仕様書の目標を「前後半4分で 7.5〜10本、うち枠内 3〜5本」に直した（前は 9〜14本。本数は試合の長さに比例）。
- 3D の試合の戦力差は、上位3と下位3の試合で強い側の勝ちが 5割強（52〜56%・分け 21〜25%）。両チームの総合の差を縮める割合 EVEN は 0.2（2026-12-17、ゆうてぃー「戻そう」。試合エンジンの形を変えて 43% まで下がったため）。
- 自分の選手は、操作していないとき勝手に動かない（自動の位置どりは既定で切る。自分あてのパスだけは受けに行く）。GK はいつもボールを向く（2026-12-17、ゆうてぃー「操作してないのに勝手に歩かなくていい」「GK がずっと後ろを向いていた」）。
- 利き足は 右足・左足・両足（2026-12-18、ゆうてぃー「両利きも選べるといいね」）。両足は逆足のずれ（1.35 倍）がないかわりに、選手作成で能力に振れるポイントが 3 少ない（ソーイの案に、ゆうてぃー「両足の減らすポイントはいいよ」2026-12-18）。蹴る足は、送る向きが体の右なら左足・左なら右足が自然で、利き足でないときは横へ大きいほど逆足で蹴る（engine.js の pickFoot）。
- 背中の名前は全員に出す（2026-12-19。前は「だれにも出さない」だった。2026-12-18 夜、ゆうてぃー「背中の名前は統一して欲しいだけ。全員入れるならしっかり確認してから反映すること」「今後入れるから記録しておいて」→ §0 の 6）。
  実在の選手は Jリーグ公式の英語表記（data/raw/en）の大文字の部分＝姓。外国籍の選手（登録名がぜんぶ大文字）は、ブラジル出身は登録名のまま（LEO CEARA）、ほかの国は姓（MITCHELL DUKE → DUKE）、16文字以上は姓だけ（scripts/build_data.py の back_of。ゆうてぃー「いいよ」2026-12-19）。
  実際のユニフォームが決まりとちがう選手は build_data.py の BACK_FIX に1人ずつ（FC東京 #18 橋本 拳人＝KENTO。#42 の橋本 健人と英語の表記が同じ HASHIMOTO Kento。ゆうてぃー「#18はKENTOらしいよ」2026-12-19）。
  同じクラブに同じ背中がいると名の頭文字（Y.SUZUKI。頭文字も同じなら背番号の小さいほうはそのまま。src/backname.js の clubBacks。移籍・新人のあとは、いまのクラブで決め直す）。
  架空の名前・新人・カップ戦の仮名クラブは名前の読み（backname.js の表）、エディットで直した名前はカナなら読み・表にない漢字は空（エディットで背中の表記を入れられる）。自分の選手は選手作成の「背中の表記」（姓から自動で入る）。
  エディットの「まとめて」で「出さない」も選べる（背番号だけ。edit.js の noBack・backsOn）。kit.js は 15文字まで横につめて描く（背番号の上 3cm あけて）。
- スタンダードのスティックは左下の決まった場所（2026-12-17、ゆうてぃー「固定の方が良かった」。仕様書の「親指を置いた場所にスティックが出る」は変更）。スティック以外の操作は、パスの要求も決断スローの選び方も、ぜんぶ右の指でできるようにする（同日）。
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
src/audio.js              音（最初のタップで有効化、効果音、quiet）。観客の声：bed と bed_hot を熱さ heat で混ぜる・反応 react（強さの順と、鳴るあいだざわめきを下げる）・hush・スローでこもらせる muffle。
                          アウェイ席：away（応援の大きさ・左右・中立は半分）と awayReact（roar・ooh・cheer）。ホームのダッキングと静けさは受けない
src/screens/msound.js     試合の音（試合をする・見るで共通）：蹴る音（強い・弱い）・ヘディング・ポスト・主審の笛（反則・オフサイド・キックオフ＝短、前後半の終わり＝長）。
                          createCrowd＝観客の声の鳴らし方（ボールの場所から熱さ、シュート・セーブ・ポスト・外れ・ゴール・ドリブル・試合終了の反応。ホームとアウェイで変える。アウェイ席も）。setEar＝カメラ（アウェイ席の左右の向き）
src/pwa.js                Service Worker の登録、更新の案内、ホーム画面への追加の案内
src/sw-template.js        Service Worker のひな形（版とファイル一覧はビルド時に埋める）
src/ui.js                 DOM の部品（トースト、シート、切り替えボタン）
src/screens/title.js      タイトル画面と設定。ロゴは src/assets/title-logo.svg（?raw で読む）。タグラインとボタンのあいだを測って、3D の選手をそこへ入れる（scene.view('title', 枠)）。はじめて開いたときだけ 1.2 秒の演出（2回目は 0.25 秒）
src/assets/title-logo.svg ロゴ（翼・LEGEND ROAD・J1 CAREER MODE。文字は Oswald の輪郭）。scripts/title/build_title.py が作る。手で編集しない
src/screens/camtest.js    試合カメラの試作の画面（スコア、ミニマップ、fps）。いまは開発用（window.__LR.goCameraTest()）
src/screens/watch.js      試合を見る（試作）：スコア・時計・ミニマップ・出来事の帯（ゴール・ポスト・警告・オフサイド・PK・交代）・速さ ×1/×2/×4・カメラ 広く/近く・試合終了のカード
src/three/matchview.js    試合エンジンの試合を3Dで描く：22人とボールをコマの間で補間、キック・構え、カメラ（自分が GK のときはゴールの後ろから）、ボールの真下の影、GK の横っ飛びと起き上がり（public/motions の gk_dive・gk_getup を clip.js で再生。見た目だけで、止めるかはエンジンのまま。動きが読めないときは横へ倒れる。手のひらをボールの来る所へ寄せる probeReach、寝た体を地面に合わせる settle）、
                          正面の球へ手を出す gkReach、取ったボールを胸に抱える holdArms（ボールは手のひらのあいだ heldBall）、横っ飛びの手をボールの来る所へ向ける aimArms、止める球（取る・はじく）の描くボールを手に合わせる drawnBall、
                          受け手のトラップ（足・胸。届く高さで）・ヘディング・スライディング・ゴールのあと喜ぶ（anim.play。receiveMo・playMo・moTick）、さわった選手の踏みこみ
src/three/kits.js         ユニフォームの色：J1 20クラブの実際の配色 CLUB_KITS（1st・2nd のシャツ・パンツ・ソックス・文字）と clubKit、表にないクラブはクラブの2色から kitFor、
                          ホームが 1st・アウェイは色が近ければ 2nd の teamKits（a・b は { club, colors, home }）、GK の色。試合・練習で共通
src/three/ball3d.js       3Dのボールの見た目（makeBall）。試合・練習で共通
src/play/gesture.js       指の動きの判定（タップ・ダブルタップ・弾く・なぞる・長押し・スティック。仕様書の初期値は G）。試合と練習で共通。長押しのまま動かすと、なぞる（e.long）
src/play/ground.js        画面の点 ⇄ 芝の上の点（toGround・toScreen・lineToGround）、画面の点 → ゴールの面（toPlaneZ）
src/play/controls.js      試合の操作：指の動き → humanInput・humanAct。操作の型は設定の control（スタンダード＝スティック＋なぞる／かんたん＝タップで移動・長押しでダッシュ・なぞってドリブル）。
                          なぞった線の意味（シュート／パス／スペース。かんたんはドリブル・走る道・スルーパスも）、スロー（なぞる・決断・一手。設定のスローの強さ）、決断スローの文字・矢印のタップ。
                          GK（どちらの型でも同じ）：弾いて跳ぶ（向き・長さ・高さ）、枠へのシュートと相手の PK のスロー、クロスの落ちる所の輪をタップで飛び出す、相手へ弾く・なぞると寄せる、持ったら味方へなぞる
src/play/duel.js          1対1 の決断スロー（画面なし）：条件 duelSpot、縦へ・中への向き、上乗せ duelBonus（タイミング・空いている側）、スローの進行 createDirector（決断 → 実時間の勝負 → 決断の後の一手、クールダウン）
src/play/tutorial.js      チュートリアルの中身（画面なし）：場面（スタンダード 7・かんたん 8・GK 4）・めあて・できたかの判定・進み方 createTutorial。エンジンの drill で場面を作る
src/screens/tutorial.js   チュートリアルの画面：めあてのカード（とばす）・できたかの知らせ・はじめと終わりのカード。runTutorial(L, track, { next, onDone })
src/screens/manual.js     操作方法のページ（スタンダード・かんたん・GK のタブ、指の動きの絵つき）。試合のメニュー・設定・遊び方・タイトルの「試合をする」から
src/screens/gicon.js      指の動きの絵（動く SVG。tap・double・hold・swipe・curve・fast・flick・stick）。練習・チュートリアル・操作方法で共通
src/play/overlay.js       芝の上に描くもの：足元のガイド、なぞった線（蹴る＝ライム、走る・運ぶ＝白）、受け手の輪、スペースの点、ゴールの照準、寄せる相手の印、決断スローの2本の矢印（文字は出さない）、
                          かんたん操作の行き先（残りの道の細い帯と輪）、GK：相手のクロスが落ちる所の白い輪（land）
src/screens/play.js       試合をする（試作）：スコア・時計・ミニマップ（自分を輪で）・スティック・自分の名前とスタミナ・操作の知らせ・ボールが画面の外の印・キックオフの案内（天気・出場の1行。さわるか 6 秒で消える）・右上のメニュー（⏸）・スローの暗がりと色落ち・
                          決断スローの表示（× 0.25 と残り・「縦へ突破」「中へカットイン」・どっちで勝負する？）と結果の歓声／どよめき・試合終了（評価点と記録）。GK の案内（跳べ！・PK・キャッチ）と記録（セーブ・失点）
src/practice/             練習のミニゲーム（Gemini 4 Neon と Gemini が作った。shoot・pass・trap・duel・gk・pk。index.js の GAMES、runPractice(menu, ctx)）。
                          common/clip.js＝src/three/clip.js をそのまま出すだけ（2026-12-19 に試合と共通の場所へ移した）
                          common/（hud.js＝説明 → 3・2・1 → プレー → 結果の共通の進行、scene.js＝3D の部品と後片付け、rng.js）、ゲームごとに logic.js（画面なし）と view.js
tests/practice_sim.mjs    練習のロジックを画面なしで（何もしない・ふつう・うまいボット、能力55と80の差、止まり、決定性）
tests/practice_ui.py      練習の画面を3機種で撮る（説明・プレー中・結果。pk はスローも）→ tests/out/pr_*
tests/practice_motion.py  練習の動き（トラップ・PK のダイブと起き上がり・セービングのダイブ）のコマ撮りと数字（足のすべり・めり込み・ボールと届く時刻・回転の飛び）→ tests/out/pr_motion_*
practice-spec/            練習のミニゲームの発注書：BRIEF.md（仕様・入口と出口・合格テスト）、PROMPT.md（Antigravity に貼る文）。REPORT.md は Gemini が書く
motion-spec/              選手の動き（モーションキャプチャ）の発注書：BRIEF.md・PROMPT.md。Gemini が public/motions/*.json と LICENSES.md・REPORT.md を作る
audio-spec/               観客の声と試合の音（本物の録音）の発注書：BRIEF.md・PROMPT.md。Gemini が public/audio/*.mp3 を差し替え、LICENSES.md・REPORT.md を書く
face-spec/                選手の顔と髪の仕上げの発注書（Gemini 4 Carbon）：BRIEF.md・PROMPT.md。Carbon が REPORT.md と前後の画像 shots/ を書く
title-spec/               タイトル画面とアプリのアイコンの発注書（Gemini）：BRIEF.md・PROMPT_APP.md（Gemini アプリ用）・PROMPT.md（Antigravity 用）、いまの見た目 ref/。REPORT.md・LICENSES.md・前後の画像 shots/・AI の絵と打った文 ai/・ロゴとアイコンの元の SVG src/（build_title.py が書く）
src/three/stage.js        3Dの描画、画質の自動調整（重いと 高→中→低 に下げる）
src/three/stadium.js      ピッチ、ゴール、スタンドと観客、屋根と照明、広告ボード、光。空と光の組 SKY（昼・夜 × 晴れ・くもり・雨・雪。skyKey）、雨でぬれた芝、雨と雪の粒（makePrecip。カメラのまわりだけ）
src/three/body.js         選手の体。骨17本のスキンメッシュを数値から作る（外部の3Dデータなし）。形は全選手で共有
src/three/kit.js          選手のテクスチャ1枚：シャツ（柄・背番号・名前。字の本当の高さ＝measureText で帯に合わせる）、顔と髪の生え際、色見本
src/three/anim.js         動き：立つ・歩く・走る・止まる・蹴る（シュート／パス）・守備の構え・GKの構え（手で作る動き）＋ public/motions の動きの再生 anim.play(id, opts)・playing・stopClip(fade)。preloadMotions で先に読む。
                          ゆっくり走るとき（1.2〜5.1 m/s）は CMU のジョグ run_jog を手で作る走りの位相に合わせて重ねる（RUN_MO。anim.runMo で切れる。読めていなければ手で作る走りのまま）
src/three/clip.js         public/motions の動き（17本の骨の回転の JSON）を読む・再生する（Gemini が練習用に作った）。loadClip・clipNow・playClip（root・lock・auto）・tickClips・tickAuto・fadeClips。
                          接地と空中で root の伸ばし方を分ける、足の固定と2本の骨の IK、めり込みの持ち上げ（practice-spec/REPORT2.md §6）
src/three/player.js       体＋テクスチャ＋動きを組み立てる makePlayer、試作用のユニフォーム KITS
src/three/scenes.js       タイトルの背景、ビハインドカメラの試作（ドリブル → シュート → 止まる）
src/three/gltfPlayer.js   外で作った選手モデル（GLB）を読み、makePlayer と同じ形の選手にする（必要なときだけ import() で読む）
src/three/lab.js          動きの確認用の場面（開発用。window.__LR.lab() で開く。spawnGLB で GLB も出せる。motions(ids) で public/motions を先に読む）
model-spec/               3Dモデルの発注セットの元：SPEC.md（仕様書）、PROMPT.md（GPTへの指示）、check_model.py（検査）、
                          reference_player.glb（見本）、uv_template.png、texture_example.png、skeleton.json、参考画像
scripts/model_spec/       発注セットを作る（build_kit.py → dist/legend-road_3dmodel_order.zip）、glb.py（GLB の読み書き）
src/data/*.json           J1 20クラブ、選手731人、カップ戦用の仮名クラブ60（scripts/build_data.py の出力）
public/                   そのまま配信するもの（manifest、アイコン、観客音）
data/raw/*.csv            Jリーグ公式サイトの選手一覧から作った元データ（2026年12月時点）
data/raw/flab/*.csv       Football LAB の選手データ（26/27 J1、12月中旬までの合計）
data/raw/flab100/*.csv    Football LAB の選手データ（2026特別大会＝百年構想リーグ）
data/raw/en/*.csv         Jリーグ公式の英語版の選手一覧（背番号・英語表記・生年月日）。背中の名前のもと。取り方と照合は data/raw/en/README.md
data/選手データ_確認用.xlsx  能力値の確認用
scripts/build_data.py     元データ → 能力値の計算 → src/data/*.json と確認用の xlsx
scripts/sim_league.py     他会場の計算式でリーグを3,000シーズン回し、バランスを確かめる
scripts/title/            タイトルのロゴとアプリのアイコンを作る：build_title.py（ロゴとアイコンの SVG → title-spec/src/、文字を輪郭にしたロゴ → src/assets/title-logo.svg、PNG → public/icons/。cairosvg。毎回同じバイト）、
                          outline_text.py（SVG の <text font-family="Oswald"> を HarfBuzz で並べて輪郭のパスに。fontTools・uharfbuzz）。前の scripts/make_icons.py はやめた
scripts/audio_gen.py      観客音の合成（LEGEND GOALS から。2026-12-17 に本物の録音へ替えたので、いまは使っていない）
scripts/audio_fetch/      本物の録音を取って整える（Gemini。fetch.py＝Freesound からライセンスを確かめて取る（--verify で確かめるだけ）、process.py＝切り出し・音量・ループ、process_away.py＝アウェイ席の4ファイル）。元の録音は raw/（.gitignore）
public/audio/             観客の声と試合の音 14（観客の声 7＝bed・bed_hot・swell・ooh・groan・roar・cheer_b はミラントアの同じ録音、cheer_j＝ゆうてぃーが J1 の観客席で撮った録音、kick・kick_soft・post・whistle_short・whistle_long・slow）。出どころは audio-spec/LICENSES.md
                          アウェイ席の声 4：away_bed・away_roar・away_ooh・away_cheer（ミラントアの同じパックの別の部分を、遠くに聞こえるように加工。CC0。モノラル）
scripts/audio_user/       ゆうてぃーが撮った録音から作る音：make_cheer_j.py（cheer_j.mp3）。元の録音は raw/（.gitignore。リポジトリには入れない）
tests/audio_check.py      音の長さ・音量（LUFS・ピーク）・ループのつなぎ目・大きさを測る。tests/audio_preview.html は試聴のページ（npm run dev で開く）
scripts/mocap/            CMU のモーションキャプチャ → 17本の骨（Gemini。fetch.py・asf_amc.py・retarget.py・skeleton.py・build.py）。元のデータは raw/（.gitignore）
public/motions/           選手の動き 19：CMU から 10（run_jog・run_sprint・shot_r/l・pass_r/l・stop・cut_180・header・celebrate）、Blender で手作り 9（gk_dive_r/l・gk_getup・gk_getup_l・slide_r/l・trap_r/l・trap_chest。CC0）。
                          試合で使うのは gk_dive_r/l・gk_getup・gk_getup_l・trap_r/l・trap_chest・header・slide_r/l・celebrate（anim.play）と run_jog（ゆっくり走るときに重ねる。anim.js の RUN_MO）。
                          全力の走り・キック・止まる・切り返しは手で作る動きのまま（§7「GK の操作と動きの組みこみ」「走る・蹴る動きのモーションキャプチャを試合で試した」）
scripts/blender/          Blender の動きを作る（Gemini。build_motions.py・motions_def.py・common.py。blender --background --python scripts/blender/build_motions.py）。.blend は raw/（.gitignore）
tests/motion_check.py     動きの数字（足のすべり・めり込み・ループのつなぎ目・ひざとひじ）。tests/motion_render.py＝前・横・後ろのコマ撮り、tests/dev/motion_view.html＝再生のページ
tests/smoke.py            起動・manifest・オフライン起動・更新の案内・試合を見る・試作画面のテスト
tests/shot.py             画面を撮るだけ（title / camtest）
tests/anim.py             選手モデルと動きのコマ撮り（model / gait / kick / stop / stance / kits）→ tests/out/anim_*.jpg
tests/camshots.py         試合カメラの試作を決めた時刻まで進めて撮る → tests/out/cam_*.png、title.png
tests/dev/gaitcheck.mjs   走りの1周期の関節角と腰の高さを数字で出す（node tests/dev/gaitcheck.mjs 速さ）
tests/dev/run_slip.mjs    走りの足のすべりを、手で作る走りと CMU のジョグを重ねた走りで数字に（node tests/dev/run_slip.mjs [速さ ...]。骨は player.glb）
tests/dev/run_mo.py       走りのコマ撮りを、手で作る走りと CMU のジョグで並べる（python3 tests/dev/run_mo.py [速さ ...]）→ tests/out/run_mo.jpg
tests/glb.py              GLB の選手を検査し、ゲームに読み込んで今の選手と並べて撮る（python3 tests/glb.py 届いた.glb）→ tests/out/glb_compare.jpg
tests/face.py             GLB と顔の画像で、頭と首をゲームの光で撮る（python3 tests/face.py player.glb face_01.png …）→ tests/out/face_review.jpg
tests/look.py             描き方（光り方・映り込み・法線マップ）を並べて撮る（python3 tests/look.py player.glb face_01.png head_detail.png scalp_short.png normal_map.png [--closeup]）
tests/title_ui.py         タイトル画面を3機種で（python3 tests/title_ui.py [se 15 max]）：はじめの演出をコマで止めて撮る（CDP で CSS の時計を止める）、ロゴ・ボタン・版が重ならない、3D の選手がタグラインとボタンのあいだ、演出 1.2 秒まで・2回目 0.25 秒・動きを減らす設定で 0、ブラウザの追加の案内つき → tests/out/tl_*
tests/icon_check.py       アプリのアイコン：大きさ・不透明・maskable の安全な円・作り直して同じバイト、60pt・29pt に縮めた絵 → tests/out/icon_small.png
tests/uishots.py          UI の細部を見る：3機種（se 375×667・15 393×852・max 430×932）で、ホーム画面アプリの状態も再現して全画面を撮る → tests/out/ui_*.png、ui_sheet.jpg。3Dが画面の下まで届いているかも数字で
tests/kick.py             キックを走りながら蹴って、数字（軸足のすべり・つま先と地面・当たる位置）とコマ撮りで確かめる（python3 tests/kick.py shot|pass [L] [quick] [mo] [sp=速さ]。mo＝CMU のジョグを読んでから）
tests/dev/headcmp.html    開発用：GLB を形だけ（肌色1色）で、頭のアップを同じ光で撮る
src/viewport.js           画面の本当の大きさ（iPhone のホーム画面アプリで innerHeight が短くなる不具合の対策）。CSS の --app-h
scripts/model_spec/mpfb_pure.py  MPFB2 の素体に係数をそのまま当てた体を GLB にする（届いたモデルが MPFB2 の形をどれだけ動かしたか見比べる）
scripts/model_mpfb/       選手モデルを MPFB2 の素体（CC0）から作る：fetch_mpfb.sh（素材を取る。targets はぜんぶ）→ assemble.py --tex --hi（public/models/ に書く。約8秒、毎回同じバイト）
                          mpfb.py（素体・係数・関節・重みを読む）、pose.py（気をつけの姿勢・指・17本の骨）、build.py（足を外す・軽くする・部位に切る）、
                          assemble.py（服の殻とふちの段・スパイク・UV・陰・GLB）、head.py（目・髪・顔と生え際の画像）、meshops.py（切る・ならす・軽くする・陰）、
                          faces.py（顔のパターン＝MPFB の顔の係数の組）、dbg.py＋tests/dev/meshview.html（形だけを撮る）、assets/boots.npz（スパイク。GPT の1回目の形）
public/models/            選手モデル：player.glb（試合用）、player_hi.glb（アップ用）、face_01.png（くちびる・まつげ）、brows.png（まゆ。白＝髪より少し暗い色でぬる）、brows_thin.png・brows_thick.png（まゆの作り分け。赤＝ストレート・緑＝アーチ・青＝下がり眉）、hairline.png（生え際の形。赤＝M字・緑＝直線・青＝丸み）、head_detail.png（くぼみの明暗と肌の色ムラ。ソフトライト）、face_rough.png（顔のつや）、scalp_full／fade／buzz／part.png（地肌に見える髪。part＝センターパートの分け目）、hair_strands.png・hair_strands_curly.png（毛流れ）
src/three/models.js       モデルと画像を読みこむ。spawnPlayer(o, 'hi'|'game'|'far')。読めないときは手作りの体（makePlayer）
src/three/looks.js        見た目の選択肢（three.js なし。画面の選択肢にもそのまま使える）：HAIR_STYLES 10・HAIR_COLORS 7・FACES 12（a〜l。parts＝そのパターンで強めるパーツ）・SKINS 6・RACES 6（顔立ち。選手作成に出るのは4）・EYE_COLORS 6、
                          PARTS 14（目・鼻・口・まゆのモーフ face_<id> と重みの範囲）・BROW_SHAPES・HAIRLINES・FACE_TYPES 4（精悍・童顔・シャープ・ワイルド。見比べる見本）、
                          faceMix(o)＝顔のパターン＋顔立ちのモーフの重み、randomLook(rnd, o, origin)＝選手ごとの決まった見た目、
                          originOf(p)＝出生地と名前から出身（jp・kr・mix・br・eu・af・la・me・sea）。肌・顔・髪の色・顔立ち・目の色の出やすさを出身で変える
tests/variety.py          髪型・髪色・顔を、ゲームと同じ読みこみで並べて撮る（styles|colors|faces|races|face|parts|mouth|mix|camcmp|look|types。look＝顔 4 × 3 方向で質感と光、types＝顔のタイプ 4 × 3 方向、--light close|game|create＝アップ用・スタジアム・選手作成の画面の光。races＝顔立ち 6 × 顔 8、--view far6 で 6m から。--models DIR で public に置く前のモデルを見る。--race eu で顔立ち。立ち姿の揺れは毎回同じ位置で撮る。アップは 1.6m・視野 11.5°、--cam wide で前の 0.62m・28°）→ tests/out/variety_*.jpg
tests/face_check.py       選手モデルの検査：大きさと三角形の上限、骨の位置（main とのずれ 3mm 未満）、メッシュ・モーフの名前と looks.js の id、出やすさの配列の長さ、日本人の同じ顔の割合（25% 以下）
tests/face_ui.py          選手作成の「見た目」を3機種でスクロールして撮り、髪型 10・顔 12 のボタンがはみ出さない・2行にならないかを見る → tests/out/face_ui_*
tests/closeup.py          GLB の選手の顔・上半身・全身を、アップ用の光で大きく撮る
src/career/               キャリアの中身（画面なし。node でも動く）：
                          rng.js（シード付き乱数。状態に位置を保存）、data.js（クラブと選手。setData で渡す）、attrs.js（能力・ポジションの型・総合力・成長のポイント）、
                          schedule.js（J1 38節の日程・日付）、cups.js（ルヴァンカップ・天皇杯の組み合わせ・勝ち上がり・延長とPK）、league.js（他会場の結果・順位表・得点ランキング）、match.js（自分の試合の簡易計算と評価点。試合エンジンができるまでの仮）、
                          season.js（表彰・移籍のオファー・期限付き移籍・オフシーズン・契約・背番号の打診・引退とレジェンド度・ほかの選手の1年＝worldStep）、
                          skills.js（スキル15：条件・覚える・近さ）、info.js（試合の会場・キックオフ・天気。日付とクラブから決まる）、
                          career.js（選手作成・入団オファー・1週間の流れ・メンバー発表・信頼度・成長）、save.js（セーブ3枠・書き出し・読み込み）、index.js（ブラウザ用の入口。データを読み、自動セーブ）、
                          live.js（自分の試合を試合エンジンで行う準備 liveSetup と、結果の取りこみ liveResult）
src/match/                試合エンジン（画面なし。node でもブラウザでも動く。three.js も DOM も使わない）：
                          const.js（寸法・物理・調整のつまみ TUNE・難易度 DIFFICULTY・天気 WEATHER_FX）、ball.js（ボールの物理・ポストとバー・道すじの予測・パスとシュートの強さを解く。浮き球は loftFor＝種類ごとの仰角と逆回転。芝のちがいは setSurface）、
                          team.js（布陣4つの役割・先発の自動選択・攻守の立ち位置・GK の立ち位置）、ai.js（寄せる・カバー・マーク・サポート・裏への走り・
                          ゴール前への走りこみ・ボールを持った選手の判断＝シュート／パス／クロス／ドリブル／1対1／クリア）、
                          engine.js（1コマ 1/30 秒の進行・蹴る足（pickFoot）・さわる・タックル・GK のセーブ・オフサイド・反則とカード・PK・FK・CK・スローイン・ゴールキック・交代・時計とアディショナルタイム・記録・チュートリアルの場面 drill）、
                          stats.js（記録の数と評価点。career/match.js の DELTA と同じ）、setup.js（クラブと選手のデータから試合の cfg を作る exhibition）
src/screens/create.js     選手作成（名前 → ポジション → 見た目 → 能力 → かくにん。上に3Dの選手。titleScene の view・setMe）
src/screens/offers.js     入団オファー（3クラブ・出場の見込み・背番号）
src/screens/career.js     キャリアの画面：5つのタブ（ホーム・選手・順位・ニュース・記録）と1週間の流れ（練習・メンバー発表・試合・結果）、メニュー
src/screens/slots.js      セーブの3枠を選ぶシート（新しく始める・続きから・ファイルから読みこむ）
src/screens/hall.js       殿堂（引退した選手の一覧。セーブの枠とは別に端末に残る。タイトルの「殿堂」）
src/edit.js               エディットの中身（three.js なし）：まとめて架空（選手名・クラブ名）・背中の名前を出すか（noBack、backsOn）、ひとりずつの名前・利き足・背中の表記、クラブ名と略称。localStorage に保存し、すべてのセーブに効く。
                          editPlayers が背中（back）も決める
src/backname.js           背中の名前（three.js なし）：カナ → ローマ字（kanaToRoma。長音なし・ン＋b/m/p は M）、名前 → 背中と名の頭文字（backFromName。架空の名前・新人の名字と名の読みの表）、
                          自分の選手 backOfMe、入力を英字にそろえる cleanBack、同じクラブの重なりに頭文字 clubBacks
src/screens/edit.js       エディットの画面（まとめて・クラブ・選手のタブ。設定から開く）
src/screens/howto.js      遊び方（設定・キャリアのメニュー・はじめての週のカードから開く）
src/screens/cutil.js      キャリアの画面の道具（クラブ色の帯と文字色、印、アイコン）。career.css が見た目
tests/career_sim.mjs      キャリアを画面なしで回す：node tests/career_sim.mjs check（総合力の式）| rating（評価点）| season（1シーズン自動）| offers | trace 回数 ポジション 出身
                          | multi 年数 ポジション 出身（何シーズンも。表彰・戦力・選手数・セーブの大きさ）| growth 年数（自分の伸び方を5人ぶん。LR_COST=4,6,10,20,40 で必要なポイントを試せる）
tests/career_ui.py        キャリアの画面を通しで操作して撮る（python3 tests/career_ui.py 15 se max）→ tests/out/cv_機種_画面.png、cv_sheet_機種.jpg。はみ出しとエラーも調べる
tests/match_sim.mjs       試合エンジンを画面なしで回す：one | many 回数（仕様書の目標と比べる）| strength 回数（戦力差）| passes（パスの種類と成否・判断）| flow（保持の場所）| shots 回数（シュートの場所・どこから来たか・パスの種類）| check 回数（止まる・エラー・極端な点）| trace（記録を JSON に）
                          HALF=5 で前後半の長さを変えられる
tests/dev/match_draw.py   開発用：trace を上から見た図にして並べる（ゲームの画面ではない。AI の動きを目で確かめるためだけ）
tests/dev/match_video.py  開発用：trace を上から見た動画にする
tests/dev/flights.mjs     開発用：蹴る種類ごとの軌道（最高点・飛ぶ時間・落ちる角度と速さ）を数字で（node tests/dev/flights.mjs）
tests/dev/contacts.mjs    開発用：蹴る瞬間のボールの瞬間移動と、守備者がさわったときの距離・角度・速さ（node tests/dev/contacts.mjs [リポジトリ] 回数。main と比べるときは git worktree のパス）
tests/dev/watch_event.py  開発用：試合を見る（3D）で、決めた出来事（goal・save・kick:cross・kick:through・out:corner など）の前後を動画に（ページの中で時刻を探してから撮る）
tests/weather.py          試合をする（3D）を 晴れ・くもり・雨・雨のナイター・雪・晴れのナイター で撮り、案内の1行目の天気と「★ スキル名」の知らせを見る（python3 tests/weather.py se 15 max）→ tests/out/wx_*
tests/watch.py            試合を見る（3D）を決めた組み合わせ・シードで撮る（python3 tests/watch.py 15 se max）→ tests/out/wt_機種_*.png、wt_sheet_機種.jpg
tests/dev/watch_clip.py   開発用：試合を見る（3D）の動画（開始秒・長さ・wide|near）
tests/dev/watch_frame.py  開発用：ボールが画面の見える範囲（上下の UI を除く）から外れる割合を数える（wide|near 秒）
tests/gesture_sim.mjs     指の動きの判定を画面なしで確かめる（node tests/gesture_sim.mjs）
tests/tutorial_sim.mjs    チュートリアルを画面なしで（node tests/tutorial_sim.mjs 回数 standard|easy|gk|all bot|idle）：ボットがめあてどおりに操作して最後まで進むか・かかる時間・やりなおし・エラー
tests/tutorial.py         チュートリアルを指の動きで（python3 tests/tutorial.py 15 se max [std easy gk] [first]）：場面ごとにスティック・タップ・なぞる・弾くで進むか、カードが画面の中か。first＝はじめての試合の前の「やってみますか？」・キックオフの案内が1行・メニュー・操作方法のページ → tests/out/tu_*
tests/setpiece_sim.mjs    セットプレーを画面なしで（node tests/setpiece_sim.mjs ai|bot|idle|lab 回数）：AI の直接 FK・PK・CK の数字、自分がキッカーの回数と結果、lab＝決めた場所の FK・PK・CK をねらいごとに（LAB=fk,pk,ck）
tests/setpiece.py         セットプレーを画面で（python3 tests/setpiece.py 15 se max）：FK・CK・PK・スローインの待ち（案内・カメラ）→ なぞる → 蹴る（PK は 0.3倍、壁が跳ぶ）→ tests/out/sp_*
tests/human_sim.mjs       人の操作をボットで試す（node tests/human_sim.mjs 回数 idle|bot|easy|mix ポジション。GK は idle|bot|ai（ai＝同じ試合を AI の GK で。くらべる用）。DIFF=easy|hard・WX=rain|snow・SKILLS=all か id,id で難易度・天気・自分のスキル。どれかを入れると、くわしい数字とスキルが効いた回数も）。止まり・エラーと自分の記録、自分あてのクロスを頭・胸・足のどれでさわったか（XDBG=1 でそれ以外のわけ）。GK はゴールキックの本数も。easy＝かんたん操作のボット（タップ・なぞった道・長押し。道からのずれ、操作していないのに自分で動いた距離）
tests/duel_sim.mjs        決断スローを画面なしで（node tests/duel_sim.mjs 回数 smart|random|idle|tap ポジション）。回数・成功の割合（能力・選び方）・スローの時間の割合。tap＝文字をタップした選び方（pickSide）
tests/duel.py             決断スローを画面で（python3 tests/duel.py 15 se max [easy]）：0.25倍・矢印と文字の位置・こもる音 → 弾く → 勝負 → 一手の 0.35倍。tests/out/du_*（easy は due_*）
tests/easy.py             かんたん操作を画面で（python3 tests/easy.py 15 se max）：スティックなし・タップで走って止まる・走る途中で自分をタップで止まって呼ぶ・長押しでダッシュ・なぞってドリブル（白い線・道からのずれ）・自分をタップで止まる・味方をタップでパス。tests/out/ea_*
tests/dev/crowd_rec.py    開発用：観客の声を、ゲームと同じ鳴らし方で実時間で録る（mp3）と、熱さ・反応の記録（json）。試合を見る 75秒（ホームとアウェイのゴール入り）と決断スロー
tests/play.py             試合をするを、指の動きを送って試して撮る（python3 tests/play.py 15 se max）→ tests/out/pl_*。スティックで進む・なぞるでスロー・シュートになるかも数字で
tests/gk.py               自分が GK の試合をするを撮る（python3 tests/gk.py se 15 max）：タイトルで GK を選ぶ・シュートで 0.3倍と「跳べ！」・弾いて跳ぶ・クロスの輪をタップで飛び出す・持ったら投げる・相手の PK（山をはる・助走 0.3倍）・ゴールキックをなぞって蹴る → tests/out/gk_*
tests/dev/motions_play.py 開発用：試合をするで、自分のトラップ・胸トラップ・ヘディング（クロス）・スライディング・喜ぶをコマ撮りで並べる → tests/out/mo_*.jpg
tests/dev/play_clip.py    開発用：試合をするの動画
tests/dev/play_bot_clip.py  開発用：試合をするを、ボット（または決めたスティックの動き moves）で操作して撮る。変な動き・止まり方を目で探す
tests/career_live.mjs     キャリアの試合を試合エンジンで行う流れを画面なしで（node tests/career_live.mjs 試合数 ポジション idle|bot）。先発・ベンチ・記録・信頼度・成長
tests/career_play.py      キャリアの試合を3Dで遊ぶ流れを撮る（メンバー発表 → 試合をする → 試合結果）→ tests/out/cp_*
tests/extras_ui.py        設定・エディット・遊び方・セーブの書き出しを操作して撮り、キャリアで架空の名前が出るか・実名に戻るかを見る（python3 tests/extras_ui.py 15 se max）→ tests/out/ex_*。
                          名前を直すと背中の表記が変わるか・背中の表記を入れられるか・背中の名前を出さないにできるかも
tests/backname_sim.mjs    背中の名前を画面なしで（node tests/backname_sim.mjs）：カナ → ローマ字、読みの表がそろうか、731人の背中（形・長さ・同じクラブの重なり）、まとめて架空、エディット、新人、自分、カップ戦の仮名クラブ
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
node tests/career_sim.mjs season 8       # キャリアの数字を変えたら（評価点・成長・信頼度・オファー）
python3 tests/career_ui.py 15 se max     # キャリアの画面を変えたら
```

- ビルドの道具は Vite 7（2026-12-16 に 5 から上げた。npm audit の弱点 2つ＝開発サーバーの esbuild・vite を直すため。Node 20.19 か 22.12 以上が要る）。8 は Rolldown に変わる大きな変更なので、上げるときはテストを全部回す。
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
- キャリアの土台（2026-12-15、ブランチ career-core、Opus 5.5。フェーズ5の先取り）：
  - できたもの：タイトル（新しく始める・続きから＝セーブ3枠）→ 選手作成（3Dで見た目）→ 入団オファー → 1週間（火曜の練習 → 金曜のメンバー発表 → 土曜の試合 → 結果 → 次の週）× 38節 → シーズン終了。
    タブ：ホーム（モックどおり）・選手（能力と成長）・順位（順位表・得点・アシスト・日程）・ニュース・記録。セーブは自動（操作のたび）、メニューからファイルに書き出し。
  - 仮のもの：練習はメニューを選ぶだけ（ミニゲームは後で）。自分の試合は簡易計算で、時計を進めて出来事を見せるだけ（3Dの試合エンジンができたら、match.js の「プレーの数」を実際の試合から数えたものに置きかえる）。画面に「仮」と出している。
  - 決めた数字（仕様書から。tests/career_sim.mjs で確かめた）：
    - 総合力＝ポジションの型を引いた能力の重みつき平均（型で高い項目ほど重い。GK は GK の5項目とジャンプ・落ち着き）。データの総合力との差は平均 0.7 以内。
    - 評価点：総合68・先発90分で 6.2〜6.4（目標 6.0〜6.5）。総合74で 6.4〜6.7。CF（総合68）は34試合で約12点、ハットトリックは年 0.3 回。
    - 他会場：仕様書の式そのまま。1シーズン自動で、優勝の勝点 71、最下位 34、1試合 2.56点（仕様書の 3,000シーズンと同じ）。
    - 練習は週1回で、仕様書の「1回 3〜6 ポイント」の週2回ぶん（6〜12。年齢の倍率つき）。信頼度は練習で −2〜+4、試合で（評価点−6.0）×7（−5〜+7）。
    - メンバー発表：同じ枠（布陣ごとの GK・CB・SB・CM・AM・WG・CF）の序列＝総合力＋0.3×（信頼度−50）＋コンディション。ほかの選手の信頼度は出場時間の割合から（いちばん出ている選手で 80）。
    - GK の能力は上げるのに2倍のポイント（GK の総合力は7項目に集中して伸びが速いため）。控えの GK はほとんど出ない。
    - 中盤の真ん中は1クラブ平均 8.4 人と層が厚い（ほかは 3〜7 人）。ゆうてぃー「守備的MF は少し緩めてもいい」（2026-12-15）→ 近い枠にも入れる（career.js の ALT：
      守備的MF＝中盤の真ん中 +1.5・センターバック −1.5、セントラルMF＝2列目 −2、攻撃的MF＝真ん中・ウイング −2 など）。ベンチは中盤の真ん中だけ3人（ほかは1〜2人）。
    - 新人の1シーズン（自動。DMF・CMF・CB・OMF は40人ずつ、ほかは16人ずつ）：高卒は GK 0・DMF 7・CB 10・SB 13・CMF 14・WG 15・OMF 18・CF 21 試合、
      大卒は GK 1・DMF 13・CB 16・SB 19・CMF 21・OMF 22・WG 23・CF 27 試合。緩める前の DMF は高卒 2.5・大卒 7、CMF は高卒 2.6・大卒 5 試合だった。
      総合は1シーズンで +6〜8。守備的MF の高卒は、第15節ごろからベンチ、終盤に先発。GK は控えのままがふつう（けがの交代がまだないため）。
    - オファー：中位〜下位から2つ（自分のポジションが手薄なクラブほど来やすい）、上位から1つ。
  - 週の流れとカップ戦・けが（2026-12-15、ブランチ career-season）：
    - 1シーズンは「週」の並び（s.weeks。月曜はじまり）。週の中は日付の順に J1（土曜）とカップ戦（水曜）。自分のクラブの試合ごとに 発表 → 試合 → 結果、ほかの試合はその前に裏で計算（career.js の findNext・simItem）。
      phase：week（練習の前）→ trained（発表の前。week.cur）→ announced → played → （次の自分の試合があれば trained）→ done → 次の週。
    - ルヴァンカップ：1回戦（J1 18＋仮名30）→ 2回戦 → 3回戦（9〜10月の水曜、1試合制、下のカテゴリーがホーム）→ 準々決勝（11月）・準決勝（3月）はホーム＆アウェイ、シード2つは準々決勝から → 決勝（5月、国立、中立）。
      天皇杯：2回戦（8月下旬。J1 20＋仮名44）→ 3回戦（9月）→ ラウンド16（12月）→ 準々決勝・準決勝（12月下旬）→ 決勝（1月1日、国立）。同点は延長（約3分の1の時間）→ PK。
    - カップ戦の早いラウンドは主力（出場の割合 0.55 以上）を休ませる（序列 −4）。ほかの選手は毎試合 6% でいない（けが・出場停止）。
    - けが：出場時間に応じて（90分で約1.4%、調子が悪いと上がる）、練習で 0.3%。1〜6週。けがのあいだはリハビリ（成長2ポイント）、信頼度が週に −1。
    - 出場停止：J1 の警告4枚ごとに1試合、退場は次の同じ種類（J1／カップ戦）の1試合。
    - 月間MVP：月が変わったら、その月の J1 の得点＋0.6×アシスト。自分は3試合以上で、平均評価点も足す。
    - 1シーズン自動（16人ずつ）：カップ戦は 0〜4試合、けがの欠場は年 0.5週ほど。リーグの数字は変わらず（優勝71・最下位33・1試合2.54点）。
  - シーズンのつなぎ（2026-12-15、ブランチ career-offseason、Opus 5.5）：
    - 流れ：最終節のあと seasonEnd（表彰の画面）→「オフシーズンへ」→ offseason（決めごとのカード）→「27/28シーズンを始める」→ 次の年の week。引退すると retired（殿堂入りの画面）→ タイトルへ。
    - 表彰（season.js の seasonAwards）：MVP・得点王・アシスト王・ベストイレブン（GK1・DF4・MF4・FW2）・ベストヤング（21歳以下）・J1優勝。ほかの選手は「ゴール＋0.7×アシスト＋0.12×総合＋順位＋出場の割合」、自分は平均評価点も。自分は20試合以上（MVP は25試合）。
    - オフシーズン（offseason）：その年の記録を me.history に、期限付き移籍から戻る、年齢+1、衰え、ほかの選手の1年（worldStep）、上位2クラブがルヴァンのシード、契約の年数−1、決めごと（s.pending）を作る。
      決めごと：引退（40歳で強制、33歳から総合が最高より4下がるか64未満で打診）・契約更新（満了の年）・移籍のオファー（夏。満了で更新しなければ「出るしかない」）・背番号の打診（平均6.7以上・20試合以上）・期限付き移籍（出場6試合未満で24歳以下）。
      冬の窓は J1 第20節の週（オファーは夏 0.22・冬 0.12 の関心度から最大3つ）。移籍希望（メニュー）を出すと関心度が上がり、信頼度 −10。決めごとのカードは週のはじめと終わり（week・done）だけ出す（メンバー発表のあとに移籍しないように）。
    - 年俸（表示と記録だけ）：360万円×1.08^(総合−50)、20歳以下は0.8倍。
    - 自分の伸び方（2026-12-15、数字で決めた。node tests/career_sim.mjs growth）：
      - 1上げるのに必要なポイントは 〜59:4・60台:6・70台:10・80台:20・90台:40（仕様書は 80台16・90台25。それだと高卒の OMF が23歳で総合90、26歳で96になった）。attrs.js の COST。
      - 年齢の倍率：23歳まで1.2・29歳まで1・32歳まで0.8・34歳まで0.5・35歳から0.3。31歳からはスピード・加速・スタミナ・ジャンプを上げられない（career.js の locked。選手タブに「31歳からは上がらない」）。
      - 衰え：31〜32歳はスピード・加速 −1〜2、33〜34歳は スピード・加速・スタミナ −3〜6 とジャンプ・フィジカル −1〜3、35歳からは −5〜8・−2〜4 とほかの能力も −0〜2（仕様書の「1〜3」では総合がほとんど下がらなかった）。
      - 結果（いちばん効率よく振ったとき）：高卒 OMF は 21歳80・25歳91・30歳97がピーク・37歳90。大卒 CF は 29歳90・32歳94・39歳85。GK は下がりにくい（GK の項目は衰えないため）。CB は35歳で総合92で引退の打診。
    - ほかの選手の1年（worldStep）：潜在に向けて成長、29歳から衰え、引退（33歳から。37歳で 85%）、海外へ移籍（28歳以下・総合78以上、4%＋3%×(総合−78)）、各クラブ2〜4人の入れ替え、新人（ポジションの足りない人数と、はじめの人数まで）、出場の割合の作り直し。
      14シーズン回して：クラブ戦力は 75.9〜69.4 → 75〜79 の上限で落ち着く、選手数は 731 → 約750、優勝の勝点は 62〜78。
    - 自分が GK のとき：上手いほど相手の得点の一部を止める（match.js。GK の3項目の平均が74を超えた分 ×1%、最大22%）。止めた分は大きなセーブとして評価点に入る（総合93で平均6.8）。
    - セーブの大きさ：新人は小さな形（data.js の packRookie／rookie）、去年までにやめた新人は消す、やめた選手は { x } だけ。14シーズンで約210KB（log は今季の分だけで約30KB）。やめた選手も D.byId に残す（名前が引けるように。ロスターには入れない）。
    - 殿堂：引退すると s.hall（名前・ポジション・年齢・シーズン数・クラブ・通算・表彰・レジェンド度）を save.js の addHall で端末に残す。タイトルの「殿堂」で一覧（hall.js）。
      レジェンド度（legend）：通算の出場・ゴール・アシスト・タイトル・表彰を点に。S 700・A 450・B 260・C 120 点以上。
  - 設定・エディット・遊び方（2026-12-15、ブランチ career-extras、Opus 5.5）：
    - 設定に足したもの：試合時間（前半・後半それぞれ 2〜5分、既定4分。2026-12-16 に3分から変更。前の既定のままの保存は4分に移す＝settings の ver 2）、難易度（やさしい・ふつう・むずかしい。相手の反応と寄せだけ、能力は変えない）。どちらも 3Dの試合から効く（settings の matchMin・difficulty）。
      ほかに「エディットを開く」「セーブをファイルに書き出す」（slots.js の pickSlot('export')）「遊び方を見る」。
    - エディット：まとめて（選手名・クラブ名を 実名／架空）、クラブ（正式な名前と略称6文字）、選手（名前と利き足。利き足は公式データにないので全員「右」になっている）。
      ひとりずつ直した名前は、まとめての切り替えより優先。ゲームの中の新人ははじめから架空。キャリアを開いたまま直しても、career/index.js の onEdit で当て直す。
      架空のクラブ名は「ホームタウンの地名＋FC・SC・ユナイテッド・シティ」（実在の愛称は使わない。edit.js の FICT_CLUBS）。架空の選手名は id から決まる（カタカナだけの名前はカタカナの名前に）。
    - 遊び方：めざすこと・1週間の流れ・信頼度・成長・コンディションとけが・移籍と契約・シーズンの終わり・引退と殿堂・セーブ・試合について。はじめてのシーズンの最初の週はホームに「はじめに」のカード。
    - 対戦カードのクラブ名：5文字以上は小さく、7文字以上は地名と呼び名のあいだで2行に（カップ戦の仮名クラブ「青葉台レンジャーズ」など）。
  - スキルと試合の情報（2026-12-15、ブランチ career-skills、Opus 5.5）：
    - スキル 15（フィールド12・GK3）：能力と通算の出場数で覚える（例：ドリブル80・30試合で「キレのある切り返し」）。成長で能力を上げたときと試合のあとに調べ、ニュース・トースト・結果の画面に出す。
      選手タブに覚えたスキルと「次に覚えられそう」3つ（条件と近さ）。効き目は3Dの試合から（試合エンジンで skills.js の id を見る）。
      自動で8シーズン：高卒 CF は7つ、GK は3つ、CB は4つ。
    - 試合の情報：メンバー発表の画面に会場（「鹿島のホーム（鹿嶋市）」、決勝は国立競技場）・キックオフ（夏の土曜は18〜19時半、冬は13〜15時、水曜は19時台、元日は14時。18時からナイター）・天気（晴れ・くもり・雨。6月は雨が多い。雪は降雪地域の12月・2月だけで、いまの J1 にはない）。
  - まだのもの（フェーズ5・6の残り）：練習のミニゲーム、3Dの試合（試合時間・難易度・操作の型・スロー・スキル・天気とナイターをここで使う）。
- 試合エンジン（フェーズ3の中身、2026-12-16、ブランチ match-engine、Opus 5.5 の超高。ゆうてぃー「Opus で進めていい」）：
  - 画面なしで22人とボールを動かす（src/match/）。いまは全員 AI で、アプリからは「試合を見る」（下）だけで使う。操作・キャリアの試合への組みこみはこれから。
  - 時間：実時間で動かし、時計だけ速い（前後半それぞれ halfMin 分で45分）。ボールと選手は実際の速さ（全力 6.3〜8.9 m/s、パス 10〜15 m/s、シュート 21〜28 m/s）。
  - ボール：空気の抵抗・曲がり・バウンド・転がり・ポストとバー。グラウンダーのパスの強さは閉じた式、浮き球とシュートは数値で解く（浮き球は表にしておく）。道すじを予測して、受け手・相手・GK がそれを見て動く（ずれたら作りなおす）。
  - 判断の考え方：場所の価値 V（ゴールの見える角度＝xG の目安＋ゴールへの近さ＋サイドの深い位置はクロスのぶん）を、成功の見込みで重みづけして比べる。
    パスは相手が先に着けるかを通り道の5点で調べ、受け手の空き・前へ進む量を足す。失ったときは相手にとっての価値を引く。ドリブルは遅いぶん少し損。シュートは xG の目安×2.3〜2.6。
  - 能力：ab() で 60 を中心に TUNE.spread 倍（0.72。2026-12-17 に 1.0、abil 1.0）。1対1（beatP）は能力差10で 60%（仕様書どおり）。タックルの成功・反則、受ける・競り合いの重み、パス・シュートのずれ、GK の届く範囲と取り方に効く。
  - GK：シュートの道すじから、反応（0.25 秒前後）のあとに届く範囲（立って 0.75m、時間があれば最大 4.25m）で止めるかを決める。最後の 0.45 秒で飛ぶ。キャッチかはじくか（はじくと半分はゴールラインの外＝CK）。クロスは手で取りに行く。
  - ルール：オフサイド（パスの瞬間の位置。ときどき出し手が見誤る）、反則（後ろからは多い）とカード（決定機の阻止は退場あり）、PK（約75%）、直接FK（壁）、CK、スローイン、ゴールキック、交代（55分から、3回・5人まで。1チーム約4人）、アディショナルタイム。
  - 試合の長さ（2026-12-16、ゆうてぃー「1にしよう」）：既定を前後半4分に。シュートなどの数は試合の長さに比例する（前後半2分で4.5本、3分で7本、4分で8〜9本、5分で11本）ので、3分では目標の 9本に届かなかった。
  - 結果（前後半4分。150〜200試合）：得点 2.43、シュート 9.3/チーム（枠内 4.4）、パス成功 75%、反則 6.1・警告 1.07、オフサイド 2.4、CK 2.9、ホーム 41・27・33%、
    戦力差6（上位3と下位3）で強い側 57%・分け 24%・負け 20%、総合66〜70の選手（80分以上）の評価点 6.35・GK 6.38、1対1 能力差10で 60%、PK 約75%、オウンゴール 3〜5%、交代 1チーム約4人。100試合でとまる試合なし。1試合 0.6 秒（node）。
  - まだ薄いところ：シュートの多くがミドル（ボックスの外）、クロスとスルーパスが少ない。（直接 FK は 2026-12-17 に作り直した。下の「セットプレーを自分で蹴る」）→ 2026-12-17 に直した（下の「試合エンジンの薄いところ（2026-12-17）」）
  - 試合を見る（試作。2026-12-16）：タイトルの「試合を見る」で、ランダムな2クラブの AI どうしの試合を3Dで見られる（main.js の goWatch。テストでは window.__watchTeams・__watchSeed で決められる）。
    - 描き方：エンジンは 1/30 秒ごとに進み、3D はコマの間を補間（p.px/pz → x/z）。全員 spawnPlayer('far')。蹴る出来事（kickStart）で anim.kick、GK は構え、寄せる・マークで近いときは jockey。ピッチにいない選手は隠す。
    - ユニフォーム：ホームはクラブの1色目、アウェイは白か2色目。色が近いとアウェイを替える（teamKits）。GK は黄・緑・オレンジ・紫から両チームのシャツと離れた色。スコアの帯とミニマップの点もユニフォームの色。
    - カメラ：攻めているチーム（ボールを持つチームが 1.2 秒、再開は 0.3 秒続いたら切り替え）の後ろから、攻めるゴールの向きを見る。切り替えはボールのまわりをピッチの内側を通って半周（約1.5秒）。
      広く＝17m 後ろ・10.5m 上・視野 55°。近く＝8m 後ろ・3.6m 上・視野 70°（ボールを追うので、操作選手を追う仕様書の 6.5m・3.4m より引いて、ボールを画面の下3割に）。
      縦長の画面は横の視野がせまい（広くで約24°）ので、見る先の左右はボールに速く追いつかせ、カメラは ボールに近づきすぎない・横にずれすぎないように押さえる。ボールが見える範囲（上下の UI を除く）から外れるのは 広く 0.8%・近く 0.3%（watch_frame.py、240秒）。
      背中側のゴールに近いとき（ゴールキックなど）は少し高くして見下ろし、ゴールラインの 6m 外で止める。
    - 「試作」と出している。音は観客のざわめきに、シュートで盛り上がり・セーブとポストでどよめき・ゴールで歓声・試合終了で拍手。
  - 確かめ方：node tests/match_sim.mjs many 100 / strength 200 / check 100（HALF の既定は4）。動きは trace → tests/dev/match_draw.py（並べた図）・match_video.py（動画）。3D は tests/watch.py。
- 操作（フェーズ4の中身。2026-12-16、ブランチ play-controls、Opus 5.5）：タイトルの「試合をする」で、ホームの CF を操作する練習試合（試作）。キャリアの試合への組みこみはこれから。
  - エンジン（engine.js の「操作」）：cfg.me＝チーム0の選手の id。自分のチームはいつもチーム0（−z へ攻める＝カメラの向きと同じ）。
    humanInput(M, { stick })＝毎フレームのスティック（ピッチの上の向きと強さ・ダッシュ）。humanAct(M, cmd)＝1回の指示：pass（to・P・loft・spin）／shot（tx・ty・power・spin・chip）／cut・stepover・burst／call／press／slide／move。
    戻り値 ok・queued（ボールが届いたら蹴る＝ダイレクト。1.6秒まで）・no。
  - 人の選手：持っているときは止まって持つ（AI の判断はしない）。スティックがないときは「自動の位置どり」（AI の目標へゆっくり。自分あてのパスとこぼれ球は走る。cfg.assist で切れる）。
    スティックを離して 1.2 秒は止まる。人が操作している1秒は、AI は自分を寄せ・追いかけの役に数えない（ai.js の manual）。
  - パス：味方へ＝足もと（ふつう）／浮き球（速く描く・42m 以上）。スペースへ＝その点で遅くなる強さ（4 m/s）、先に着ける味方が走る。サイドの深い所から箱の中へ浮き球＝クロス。
    線のふくらみ＝曲がり（spin。曲がるぶん逆へ向けて蹴るので、狙った点の近くへ届く）。「パスをちょうだい」は AI の持ち主が、通る見込み 0.42 以上なら出す。
  - シュート：線の終わりをゴールの面に写した点を狙う（枠の外 1.2m まで。ボールからゴールまで 42m 以内）。速く描くとループ。ずれは AI より小さめ（0.032）で、シュート力・落ち着き・寄せ・利き足は同じように効く。
  - ドリブル：弾く向きと走る向きで、後ろ＝切り返し（1対1 の見込み +6%）・横＝またぎ（+3%）・前＝持ち出し（ボールを 6.4 m/s で前へ出して追う）。ダブルタップも持ち出し。近くに相手がいなければ向きを変えるだけ。
  - 守り：相手をタップ＝2.5 秒寄せる（近づくとタックル。AI と同じ見込み）。相手のほうへ弾く＝スライディング（滑りながらボールにさわれば奪う。後ろからは反則 +45%）。スライディングの動きはまだない（体はそのまま滑る）。
  - セットプレー（FK・CK・スローイン・PK）は自分がキッカーなら自分で蹴る（2026-12-17。下の「セットプレーを自分で蹴る」）。キックオフ・ゴールキックは AI。GK の操作はまだ。（→ 2026-12-19 に GK の操作、自分が GK ならゴールキックも自分で。下の「GK の操作と動きの組みこみ」）
  - カメラ：仕様書のビハインド（後ろ 6.5m・高さ 3.4m・視野 70°、32m 先を見る。カメラの試作と同じ）。ボールが画面の外なら、ふちに白い三角。
  - 線と印（overlay.js）：なぞった線は自分（ボール）から出るように描く。受け手の足もとに輪、スペースには点、シュートはゴールの面に金の輪。文字は出さない（LEGEND GOALS と同じ）。
  - スロー：なぞっている間 0.5倍（最長 1.5 秒）。画面のまわりを暗くし、観客の声を小さく。ほかのスロー（決断スロー・ドゥンの音）はまだ。
  - 確かめたこと：human_sim（bot・CF 20試合）でエラー・止まり 0、自分は 1試合あたりシュート 1.2・ゴール 0.65・パス 5.4/8.7。AI だけの試合の数字は変わらない。tests/play.py（3機種）でスティックで 2秒 9m 進む・なぞるとスロー 0.5・シュートになる。
  - まだのもの：GK の操作、スライディング・トラップ・ヘディング・スローインの動き、難易度・スキル・天気。（決断スローとスローの音、セットプレー、かんたん操作は 2026-12-17 に入れた。下）
- キャリアの試合を3Dで（2026-12-16、ブランチ career-live、Opus 5.5）：メンバー発表で先発かベンチなら「試合をする」と「結果だけ見る（いままでの簡易試合）」を選べる。
  - 準備（career/live.js の liveSetup）：自分のクラブはいつもチーム0。ホームかアウェイかは home の印だけ（決勝は中立）。先発なら自分のポジション（なければ近いポジション）の枠で、いちばん総合の低い選手と代わる。
    ベンチなら、出る見込み（簡易試合と同じ：0.45＋(信頼度−40)×0.006、0.3〜0.8。GK は 0.03）で出番の分（56〜82分。GK は 30〜80分）を決める。出番がなければ { noEntry }（簡易試合で「出番なし」）。
    自分の選手は id 'me'（能力・利き足・身長・コンディション・見た目はキャリアの自分）。カップ戦の仮名クラブは選手のデータがないので、強さから決まった18人を作る（synthRoster）。
  - エンジン：ベンチの自分は cfg.meSubAt の分を過ぎた最初の止まったプレーで、同じ（なければ近い）グループのいちばん疲れた選手と代わる（meSub）。AI の交代は自分を下げない（けが・スタミナ 0.3 未満だけ）。
  - 画面：main.js の playCareerMatch → startLive（試合をすると共通）。出番の前は画面なしで進めて、入るところから遊ぶ（そのあいだの出来事は出さない）。
    案内の1行目に「J1 第◯節・ホーム／アウェイ・◯分から出場」。自分がピッチにいない（交代・退場）ときは「早送り」（4倍）。戻るボタンは「試合をやめますか？（残りは自動で進める）」。
    試合終了の「試合結果へ」で、liveResult の結果を playRound(s, eng) に渡す（出場時間は 90 分まで。ゴールとアシストは id で、他会場の得点ランキングにも入る）。結果の画面・信頼度・成長ポイント・けが・警告は簡易試合と同じ。
  - 確かめたこと：career_live（先発・ベンチをまぜて9試合）でエラー・止まり 0、記録・信頼度・成長が入る。career_play（3D の流れ）OK。career_ui（簡易試合の流れ）・career_sim season・smoke も OK。
- 操作の手ざわり（2026-12-16、ブランチ play-feel、Opus 5.5。ゆうてぃーが実機で「試合をする」を遊んで：「走って止まるとき滑るよう。すぐ止まれない・向きを変えられない」「キックオフに来る相手2人がちょこちょこ来る」「変な動きが多い」）：
  - 自分の選手（engine.js の move）：加速は AI の 1.3 倍、速さを落とすほう（止まる・曲がる・切り返す）は 3.2 倍。離すと全力から 0.6 秒・2.1m で止まる（前は 1 秒たっても 4.5 m/s）。
    真後ろへの切り返しは 0.67 秒で速さ 0（前は 1.5 秒でも止まらなかった）、全力のまま 90° 曲がるのに 0.63 秒。向きの変わり：エンジン 16/秒、3D 18/秒。
  - キックオフ（kickoffSpot）：2トップのように同じ点になる味方を左右に分ける。守る側は円の外へ押し出したあとで重なるので、円の上で角度をずらす。separate はちょうど重なった2人も左右に分ける。
  - AI の「ちょこちょこ」：寄せる・カバーの役が毎コマ入れかわって2人とも止まっていた → 前のコマの選手をひいき（寄せる 0.35 秒・カバー 0.2 秒ぶん）。マークの相手は前と同じなら 2.5m ぶんひいき、サポートは続けている選手を 4m ぶんひいき。
    立ち位置を保つ役（shape・mark・support・cover・gk）は、止まっているとき 0.7m 未満のずれでは動き出さず、近いときは距離×1.6 m/s でゆっくり寄る（CALM）。
    目標の動く速さを足して追う案（feedforward）は動きはなめらかになったが、得点が 2.3 → 3.1、オフサイドが 2.4 → 1.4 に変わったのでやめた。
  - 結果（200試合）：得点 2.23・シュート 9.3・xG 1.36・パス成功 75%・反則 6.0・OF 2.56（前：2.30・9.4・1.28・75%・6.2・2.38）。human_sim・play.py・practice_sim・career_live・smoke OK。
- 次（2026-12-15、ゆうてぃー：Fable 5.2 の週の上限が近いので、Opus 5.5 で進められるところを先に）：
  - Opus 5.5（high）で進められる：選手作成の画面（名前・ポジション・利き足・見た目。looks.js の選択肢と spawnPlayer のアップ表示）、キャリアのロジック（日程・他会場・評価点・成長・移籍。仕様書どおり）、セーブと書き出し。
  - Fable 5.2（high）に戻ってから：フェーズ3（試合エンジン）、選手モデルの残り（上の「残り」）。
- 練習のミニゲームは Gemini 4 Neon に頼む（2026-12-16、ゆうてぃー「そうしよう」）：
  - わけ：試合エンジン・操作・カメラ・UI はつながりが強いのでソーイが続ける。ミニゲームは入口と出口がはっきりしていて、ほかとぶつかりにくい。
  - 発注書は practice-spec/BRIEF.md。さわってよいのは src/practice/**・tests/practice_*・practice-spec/REPORT.md だけ。ブランチ practice-minigames → PR → ソーイがレビューして、docs を作り直してマージ（ゆうてぃーの OK のあと）。
  - キャリアとのつなぎ（ソーイ側。済み）：練習の画面で GAMES にあるメニューを選ぶと main.js の playPractice が全画面で遊ばせ、score（0〜100）を C.train(s, menu, { score, stats, summary }) に渡す。ないメニューはいままでどおり自動。
    テストでは window.__LR.goPractice(menu, me) でキャリアなしで開ける（戻り値は window.__practiceResult）。
  - 操作の判定（src/play/gesture.js）は試合と共通。練習で覚えた操作が試合でそのまま使えるように、Gemini にも独自の判定を作らせない。
  - 届いたもの（2026-12-16、PR #22。マージ済み）：シュート練習（6球）・パス回し（30秒のロンド）・1対1（攻め3・守り2）・セービング（シュート6＋クロス2）。点数は 何もしない 0・ふつう 43〜65・うまい 87〜89、能力55→80 で +10〜17。
    ソーイが直したもの：説明のカードが出ている間も右上の戻るが押せる（.pr-top を幕より上に）、結果が出たあとの戻るは「おわる」と同じ（点数を捨てない）。
    Gemini から本体への頼みごと（REPORT.md の5）：GK のダイブ・スライディング・トラップ・フェイントの動き、キック・ポスト・笛の音、練習場らしい観客の少ないスタジアム、GK 練習でネットを透かす。
    決めたこと（2026-12-16、ゆうてぃー）：GK の本数は8本のまま。戻るは確認をはさむ（3・2・1 とプレー中は止めてから「練習をやめますか？」。説明のときはすぐ戻る。結果のあとは「おわる」と同じ）。
  - 確かめのシート（ui.js の ask）は5つめの引数でやめるほうの文字を変えられる（既定は「やめる」）。「試合をやめる／続ける」「練習をやめる／続ける」「引退する／現役を続ける」のように、同じ文字のボタンが2つ並ばないようにする。
- 更新の知らせ：iPhone はアプリが裏で閉じられると、次に開いたとき案内なしで新しい版になる。そのときは「新しい版になりました」を出す（pwa.js の gotVersion）。設定の「アプリの版」で版の番号と「更新を確かめる」。
- 実機の感想への対応（2026-12-16 夜、ブランチ practice-confirm → PR #24、Opus 5.5）：
  - 試合：ボールが画面の外の印（白い三角）が残って増える → iPhone では filter をかけた要素を left/top で毎コマ動かすと前の絵が残る。transform だけで動かし、filter をやめて SVG に（play.js・style.css の .ballmark）。
    まだ残るなら、どの印かをスクショで聞く。
  - 音：試合をやめても観客の声が鳴りつづけた → audio.quiet()（ざわめきを下げ、鳴っている歓声も止める）を、タイトル・キャリア・練習のあと・キャリアの試合のあとで呼ぶ。メニューでは観客の声を流さない（タイトルのタップでは音を有効にするだけ。LEGEND GOALS と同じ）。
    合成の観客の声は「波の音のよう」なので、本物の録音に替える（Gemini に頼む。audio-spec/）。
  - 背中の表記：日本語入力の変換中に value を書きかえて、確定のたびに文字が増えた → 変換中（isComposing）はさわらず、compositionend と blur で英字にそろえる。全角の英字は半角に（create.js）。
  - 下が切れる（ゆうてぃー「全部の画面」）：iOS 26 は、キーボードを閉じたあと visualViewport の位置が戻らず、固定の要素がずれる不具合がある（Apple の開発者フォーラム・WebKit Bugzilla に報告多数）。
    文字の入力から離れたら scrollTo(0, 0) と --app-h の入れなおし（viewport.js）。設定に「画面の情報」（ブラウザかホーム画面アプリか・screen・inner・visualViewport・app-h・安全域）を出し、まだ切れるならスクショをもらう。
    - 続き（PR #25）：ゆうてぃーのスクショ（iPhone 393×852 のホーム画面アプリ）で、下に 59pt（ステータスバーの高さ）の黒い帯が「最初から」。
      ホーム画面アプリでキーボードを一度出すと、強制終了するまで高さが縮んだままになる不具合もある（scrollTo や visualViewport では直らない。画面いっぱいの要素を一瞬 display:none にすると測りなおす）→ heal()。
      iOS 26 のホーム画面アプリで navigator.standalone が true でない場合に備えて、iOS（navigator に standalone がある）で display-mode が standalone・fullscreen でも screen の高さを使う。
      「画面の情報」に display-mode・vh・lvh・svh・dvh・clientHeight・#ui の高さを足した。強制終了してから開いても帯が出るかと、この行のスクショで原因をしぼる。
    - 続き（2026-12-17、ブランチ viewport-vh）：画面の情報は inner 793・svh／dvh 793・vh／lvh 852・#ui 852。#ui の高さは足りているのに 793 から下が描かれない
      ＝ iOS 26 の不具合（WebKit bug 301108：black-translucent＋viewport-fit=cover のホーム画面アプリは、表示がステータスバーぶん短く、その外は描かれない）。
      直し方：ホーム画面アプリのときだけ html を 100vh（852）にする（開いて約1秒で表示が画面いっぱいに広がる。resize で --app-h も入れなおす）。
      body・#stage・#ui・シート・#rotate は fixed をやめ、body の中の absolute に。ブラウザのタブでは 100vh がツールバーの下に届くので使わない。
      参考：github.com/LivingSparks10/ios-pwa-status-bar-gap（3回とも帯なし）。エミュレーターでは出ないので、実機で確かめる。
      → 実機で帯が消えた（2026-12-17、ゆうてぃー「フル画面になったよ」）。
  - 下から出るシートががくがく（2026-12-17、ゆうてぃー）：暗がりを background の色で変えていて画面いっぱいを毎コマ描き直していた＋3D の描画と取りあっていた。
    → 暗がりは ::before の opacity、シートは translate3d と will-change（GPU だけで動く）。置いて2コマ待ってから動かす。シートが動く 0.34 秒は 3D を描かず、開いているあいだは2コマに1回（ui.js の sheets、stage.js の tick）。
    「試合をやめますか？」が出ているあいだは試合を止める。テストの環境（swiftshader）で、開く間のコマが 600ms に 3 → 23（17ms ずつ）。
  - 観客の声（2026-12-17、ゆうてぃー「ふだんとゴールの歓声が違いすぎて、ものすごく違和感」）：ざわめきとゴール・盛り上がり・惜しいが、ぜんぶ別の会場・別のマイクの録音だった。
    → 同じスタジアム（FC St. Pauli のミラントア、itmightgetloud のパック「Sound Of Sankt Pauli」、5つとも CC0）の録音にそろえる。発注書 audio-spec/BRIEF2.md・PROMPT2.md（ブランチ audio-millerntor、Gemini）。
    ゲームの作り（FIFA・NFL の観客の音と同じ考え）：ざわめきは強さ2段（bed・bed_hot）をなめらかに混ぜ、反応を上に重ね、反応の間はざわめきを少し下げる。ゴールの余韻は bed_hot へつなぐ。場内の音楽・アナウンス・チャントは入れない。
  - 確かめのシート（ui.js の ask）：5つめの引数でやめるほうの文字（「試合をやめる／続ける」など。同じ「やめる」が2つ並んでいた）。
  - 練習：戻るは 3・2・1 とプレー中は止めてから確認（ゆうてぃーの決定）。説明のカードは1行のめあて＋指の動きの絵（動く SVG。hud.js の gestureIcon、opts.howto）。
    プレー中の案内 api.coach(kind, html)（1対1：DF が近いと「弾いて抜く」、抜いたら「なぞってシュート」、守りは「タップで寄せる」）。
    シュート練習：助走 2.5m → 0.6 秒で軸足の位置へ → 蹴る動きの当たる時刻に合わせてボールが出る（logic.setHit）。カーブは ふくらみ 0.1 で 0.5〜0.7m 曲がる（前はほとんど曲がらなかった）。
    パス回し：味方と相手の動きを加速・減速つき（moveToward）にして、ぶるぶるをなくした。味方は 0.5 秒ごとに立ち位置を決め、はっきり良いときだけ変える。
    味方のパスは通る道だけ（laneSafe：相手が反応 0.3 秒のあと 2.6 m/s で寄っても届かない）。ふさがっていれば、空いた味方へ回すか、浮き球で自分へ。転がしたパスが相手に引っかかったら止める（点は引かない）。
    ダイレクト：自分へのパスが飛んでいる間にタップ・なぞると、届いた瞬間に蹴る（+1.5点）。強さ：なぞる速さで 0.6〜1.5 倍。
    キャリアの練習の結果：「成長ポイント（選手タブで能力に）」「監督の信頼度（メンバー発表で先発に近づく）」をいまの値つきで説明し、「能力を上げる」で選手タブへ。
  - 試合のカーブ：なぞった線のふくらみと、ボールの曲がる向きが逆だった（線が右へふくらむ → ボールも右へふくらむ＝spin は負）。強さも 0.7 まで → 4.5 まで（controls.js・engine.js。パスは 2.5 まで）。
  - 入団：オファーの3つのほかに「ほかのクラブを選ぶ」（J1 の20クラブ。入団テストに合格した扱い。career.js の offerAt）。ゆうてぃー「希望のチームに入れる選択肢が欲しい」。
  - 選手作成：スパイクの色を選ぶと足もとのアップ（scenes.js の view 'feet'。ボールは隠す）。
  - 戦力差（ゆうてぃー「Jリーグは、対戦すると戦力差をそれほど感じない」「自分の活躍で勝たせて優勝させられないとつまらない」）：
    - 3Dの試合：両チームの先発の総合の平均の差を 45% 縮める（engine.js の evenOut、setup.js の EVEN＝0.45。自分の選手は動かさない。チームの中の差はそのまま）。上位3と下位3で 強い側 56・19・25% → 49・27・24%。→ 2026-12-17 に 0.2（下の「試合エンジンの薄いところ」）。
    - 簡易試合（match.js）：自分がクラブの戦力を上まわる分の 0.55 倍（最大 +8.8）を、出ている時間の割合だけクラブの戦力に足す。高卒 OMF を10年回すと、総合 83 の年から G大阪が優勝 5回（勝点 71〜83）。総合 95 で 44 ゴールは多めかもしれない。
    - 他会場の結果の式は変えない（シーズン全体では強いクラブが上に来る）。
  - テスト：career_ui・career_play は練習でミニゲームのないメニュー（フィジカル）を選び、結果のあと「ホームへ」。play.py は運ぶ途中でとられたら、ゴールの前で持たせてなぞる → シュートを確かめる。
  - Gemini への2つの発注（2026-12-16、ゆうてぃー「動画などを調査して」「Gemini に調査させるのは？」）：
    - 動き（motion-spec/）：CMU のモーションキャプチャ（すべての用途に無料、製品に入れてよい、データの転売だけだめ）から、走り・シュート・パス・止まる・切り返し・トラップ・ヘディング・GK のダイブ・スライディングを、17本の骨の回転（休みの姿勢＝回転 0）の JSON に変換。
      放送の動画・NC・ND・研究専用・Mixamo は使わない。組みこみ（anim.js で再生・混ぜる）はソーイ（Fable 5.2 向き）。
    - 音（audio-spec/）：CC0・CC BY の本物の録音（Freesound など）。Pixabay・GDC バンドルは再配布の条件があるので使わない。実在のクラブのチャント・音楽は使わない。耳での確認はゆうてぃー。
- Gemini の2つ目・3つ目の仕事（2026-12-17、PR #26 動き・#27 音。ソーイが確かめて、ブランチ assets-in でまとめて入れた）：
  - 音：Freesound の CC0 の録音 11（ソーイがすべての出どころのページで CC0 を確かめた）＋スローの「ドゥン」は合成。ぜんぶで 0.9MB（docs 全体 5.8MB）。cheer_s.mp3 は使っていなかったので消した。
    つなぎ：試合をする・見るで蹴る音・ポスト・笛（msound.js）、スローでこもらせて「ドゥン」（audio.muffle）、ざわめきは 0.6（録音が −26 LUFS と小さめ）。練習でも蹴る音。設定に「クレジット」。
  - 動き：CMU（サブジェクト 10・11・16・35・142・143）から10。trap・GK のダイブ・スライディングは CMU になく、ほかの無料のデータは NC・研究専用なので取れなかった
    （Gemini の案：数式で作る／ゆうてぃーの動画から MediaPipe で起こす／Quaternius の CC0 の手付けの動き）。player.glb の骨（腰 0.975）に合わせて足を地面につけてある。
    → 決めたこと（2026-12-17、ゆうてぃー「1と3」）：トラップ・GK のダイブ・スライディングは、anim.js で数式（キーフレーム）で作る＋Quaternius の CC0 の動きを探して17本の骨に移す（使えるものがあれば）。どちらも Fable 5.2 で。
    → Gemini に Blender で作ってもらう（発注書 motion-spec/BRIEF2.md・PROMPT2.md、ブランチ motion-blender。gk_dive_r/l・gk_getup・slide_r/l・trap_r/l・trap_chest）。観客の声の仕事のあとに頼む。
    shot_r は助走つきで 1.9 秒（当たるのは 1.25 秒）。試合では当たる 0.35 秒前あたりから混ぜて使う。
- 選手モデルでまだやっていないこと：GKのダイブ、ヘディング、スライディング、トラップ、倒れる・喜ぶ動き、顔の作り分け、長袖インナー、クラブごとのユニフォーム（フェーズ3〜4で必要になったら足す）。
- 観客の声の鳴らし方と、1対1 の決断スロー（2026-12-17、ブランチ crowd-duel。Gemini の PR #31（ミラントアの録音）をソーイが確かめて取りこんだ）：
  - 確かめたこと：5つの元の録音のページで CC0 を確認。tests/audio_check.py ALL OK（bed −25・bed_hot −21・swell −19・ooh −18・groan −19・cheer −17・roar −15 LUFS、roar の最後の2秒と bed_hot の差 +2.0 dB、13ファイルで 1.42MB）。
    スペクトログラムと、音程の線・くり返すリズムを数字で調べて、roar に場内の曲（ゴール曲は 829455 の 25 秒あたりから。使ったのは 0.95〜12.6 秒）・チャントがないこと。耳での確認はゆうてぃー。
    bed と bed_hot は発注書の表と元の録音が入れかわっている（穏やかなほうを bed に。Gemini の判断。同じパックなのでよい）。
  - 鳴らし方（audio.js・msound.js の createCrowd。FIFA・NFL の観客の音と同じ考え）：
    - ざわめきは bed と bed_hot を「熱さ」で混ぜる（等しいパワーで。上がるときは 1〜2 秒、冷めるときは 3〜4 秒）。熱さはボールを持つチームが相手のゴールに近いほど高い（40m から上がり 12m で最大）。
      ホームの攻めは 0.15〜1、アウェイの攻めは 0.15〜0.49（スタンドはホームの観客が多い）。CK・ゴール前の FK は 0.75 以上、PK は 1。中立（決勝）はどちらにも 0.75。
    - 反応：シュート＝swell（xG が高いほど大きく）、ホームのシュートが止められた・ポスト＝ooh、ホームの GK が止めた＝拍手（cheer）、ホームのシュートが枠の外＝groan、相手の陣地でドリブルで抜いた＝swell の山だけ、
      ホームのゴール＝roar（ざわめきは半分に下げ、終わりの2.6秒で戻す。そのあと 14 秒は bed_hot のまま、ゆっくり冷める）、アウェイのゴール＝groan と静けさ（ざわめき 0.6 倍で 6 秒）、試合終了＝勝てば拍手、負ければ groan。
      強い反応（roar ＞ ooh・groan・cheer ＞ swell）が鳴っているあいだは弱いものを重ねない。新しい反応は前の反応をすっと消す。どの反応のあいだもざわめきを少し下げる（0.5〜0.8 倍）。
    - 大きさは録音どおり（試合 1.0。前は 0.6）。練習は 0.22 のまま（観客の少ない練習場）。練習の audio.play('roar' など) は react に回る。
    - 録って確かめる：python3 tests/dev/crowd_rec.py → tests/out/crowd_watch.mp3・crowd_duel.mp3。
  - 決断スロー（仕様書「スローと音の演出」。src/play/duel.js、engine.js の humanAct 'duel'・duelGo）：
    - 条件：自分がボールを持ち、相手ゴールから 30m 以内、前 2.5〜7.5m に DF が1人（ほかの相手が自分から 4m・DF から 2.5m より近くにいない。もう抜いた後ろの相手は数えない）。攻撃（自分のチームが持っているあいだ）で1回。スローがあった攻撃が終わってから 4 秒はなし。
    - 0.25 倍、最長 2.0 秒（落ち着き 40→0.8 倍、95→1.2 倍）。足元から2本の矢印（縦へ＝ライム：外を前へ、中へ＝金：内へななめ）と、矢印の先に「縦へ突破／抜いてクロス」「中へカットイン／切り込んでシュート」（モックどおり）。
      上に「× 0.25」と残りの時間の線、下に「どっちで勝負する？／行きたい方へ弾く。なぞればパス・シュート」。画面の端を暗く・色を落とす（#stage の filter saturate 0.62）。観客の声はドゥンのあとこもって 0.45 倍。
    - 行きたい方へ弾く（近いほうの矢印。後ろへ弾いたらふつうの切り返し）→ 実時間に戻る。DF の横へ運んで、2.3m まで近づいたら（1.2 秒まで）仕掛ける。DF が 4.5m より離れていれば勝負なしで抜ける。
      成否＝beatP（ドリブル・加速・スピード 対 守備意識・ボール奪取・加速）＋タイミング（選んだときの DF との距離：1.6m 未満 −6%、〜3.2m +7%、〜4.5m +3%、〜6m −2%、それより遠い −8%）＋空いている側（DF が寄っている逆を選ぶと最大 +7%）。12〜88%。
      抜いたら選んだ向きへ持ち出して追う（縦は 6.8 m/s で大きく、中は 5.0 m/s で短く）。なぞればパス・シュート（決断スローは終わり、なぞるスローへ）。
    - 決断の後の一手：自分が抜いた直後（ゴールまで 36m 以内）に 0.35 倍・1.0 秒。1回の攻撃で2回まで（決断のあとと、弾く切り返し・またぎで抜いたとき）。このあいだは歓声を消さない（こもらせない）。
    - 音：抜いた＝こもりをすぐ戻して cheer（途中から）と swell の山 → 0.3 秒で歓声が最大、熱さ 1 を 3 秒。止められた＝groan。画面の右下に「縦へ抜けた！」「止められた」。
    - 設定「スローの強さ」が効くようにした（なぞるスローにも）：標準＝仕様書どおり、控えめ＝等速との中間（0.25→0.63）、なし＝等速で暗がりも音もなし（矢印と選ぶ時間はある）。
    - 数字（node tests/duel_sim.mjs 100、WG）：1試合 3回ほど（CF 2回）。勝負になったものの成功は、空いている側をよい間合いで選ぶと 62%、でたらめに選ぶと 51%。beatP が高いほど勝つ（44〜69%）。
      スローの時間は決断＋一手で試合の 1〜1.5%（なぞるスローは別。仕様書の上限は 1割）。AI だけの試合（match_sim）と human_sim の数字は main と同じ。
    - 確かめたこと：tests/duel.py（3機種で 0.25 倍・矢印と文字が画面の中で重ならない・こもる音 → 弾いて実時間 → 抜いて 0.35 倍）、play.py・career_play・practice_ui・watch・smoke OK。
  - まだのもの：実機での音の聞こえ方（耳での確認）、アウェイの観客席の声（いまはホームの観客だけ）、決断スローの矢印の見やすさ（実機で）。（かんたん操作の決断スロー＝タップで選ぶは 2026-12-17 に入れた。下の「かんたん操作」）
- Jリーグの観客の声を足した（2026-12-17、ブランチ crowd-jleague。ゆうてぃーが J1 の試合のゴールのあとを観客席で撮った動画 6.3 秒を「歓声の参考に」持ってきた → 「使えるところがあるなら使いたい」）：
  - 数字で比べると、声の高さの分布と音量の揺れはミラントアの歓声とほとんど同じ。違いは手拍子（と、スマホが観客席の中にあるぶんの低い音）。
  - 使ったのは盛り上がりの山（はじめの 1.6 秒）を除いた、手拍子まじりの部分。1.2〜1.8 秒の切れ端に切って左右べつべつに並べ直した 20 秒のループ（scripts/audio_user/make_cheer_j.py → public/audio/cheer_j.mp3、−21 LUFS、314KB）。
  - 聞き比べ（A＝いままで／B＝重ねる）でゆうてぃーが B に決めた。ホームのゴール（中立も）の 3 秒後から 0.64（歓声が鳴っているあいだ）→ 0.8 で重ね、熱さが冷めるのに合わせて消す（createCrowd の goalAt・audio.layer）。アウェイのゴールでは重ねない。
  - 設定のクレジットを今の素材に直した（Freesound は itmightgetloud と効果音の5人、「ゴールのあとの手拍子まじりの歓声：作者が J1 の観客席で撮った録音」）。
  - 動画に応援歌・場内の音楽・アナウンスが入っていないかは、ソーイは耳で確かめられない（数字では音楽らしい音程の線はなかった）。入っていたら、ゆうてぃーに言ってもらってその部分を外す。
- ゆうてぃーの決定（2026-12-17）：Gemini の Blender の動き（PR #32）のライセンスは CC0 のままでよい。トラップの作り直しと gk_getup_l は motion-spec/FIX2.md で Gemini に頼んだ（実行中）。
- Gemini の Blender の動き（2026-12-17、PR #32。ソーイが確かめてマージ）：GK の横っ飛び（左右）・起き上がり（左右）・スライディング（左右）・インサイドのトラップ（左右）・胸トラップの 9。ぜんぶキーフレームの手作り（CC0。ゆうてぃーの決定）。
  - Quaternius は使っていない（公式のライセンス QAL v1.0（2026-08-28）が「改変しても単体の素材として再配布してはいけない」になっていて、公開リポジトリに置けない。ソーイも確認）。
  - 1回目のトラップは足を横へ 77cm・高さ 22cm に振り上げていて横蹴りに見えた → FIX2.md で作り直し（横 21cm・前 28cm・高さ 7cm・胸 +6.6cm・引く幅 13cm）。tests/motion_check.py にトラップの数字と「横っ飛びの最後 → 起き上がりの最初」が同じ姿勢かの検査が入った。
  - 長さ：横っ飛び 1.27 秒（reach 0.60・land 0.87）、起き上がり 1.07 秒（up 0.87）、スライディング 1.40 秒（touch 0.77・rest 1.23、腰は 3.3m 前へ）、トラップ 0.77 秒（touch 0.40）、胸トラップ 0.90 秒（touch 0.43）。
  - ゲームに組みこむとき：横っ飛びの終わりの位置に起き上がりの動きを足して 0.1 秒ほどで混ぜる。スライディングは root の動きをゲームの速さに合わせる。トラップは touch の少し前から再生してボールが届く時刻に合わせる。
- セットプレーを自分で蹴る（2026-12-17、ブランチ setpieces、Opus 5.5。§0 の 1。ゆうてぃー「なぞって狙う、壁を越えて落ちる FK。キックオフは AI のままでよい」）：
  - キッカー（engine.js の pickTaker）：CK＝カーブ、PK＝シュート＋落ち着き、直接ねらう FK＝カーブ＋シュート、クロスの FK＝カーブ＋ロングパス、スローイン・ふつうの FK＝いちばん近い選手。自分も候補（仕様書「キック精度と信頼度で選ばれる」）。
    cfg.meSet：'auto'（キャリア。能力＋（信頼度−50）×0.2、−6〜+10。cfg.meTrust は live.js が入れる）／'all'（タイトルの「試合をする」。攻めの CK・FK・PK はいつも自分、スローインとふつうの FK は攻めの3分の2で 14m 以内なら自分）。キックオフ・ゴールキックは AI のまま。
  - 流れ：キッカーがボールの所に着くと R.ready（出来事 'setpiece'）。**時計は止まる**。15 秒なにもしなければ AI がかわりに蹴る。蹴るまでボールは置いた場所（b.pin）。
    humanAct をそのまま使う（ready のあいだは humanRestart へ）。controls.js：スティックを消して画面のどこからでもなぞれる、なぞってもスローにしない、味方をタップ＝その味方へ。なぞる速さ＝強さ（power。短辺/秒 0.6→0、3.0→1）、ふくらみ＝カーブ。
    - CK：線の終わり＝落ちる点へクロス（速くなぞるほど低く速い：仰角 0.52→0.30、カーブはカーブの能力で 0.6〜1.2 倍）。近くの味方へ＝ショートコーナー。
    - 直接 FK：ゴールへなぞる＝シュート（20〜27 m/s）。壁を越えて落ちる弾道を fkSolve で探す（速いほうから、順回転＝ボールの縦の回転 top を強めながら、壁の上を 12cm 余って越えるもの。順回転はカーブの能力で 0.4〜1.6）。低くねらうと壁に当たる。ゴールでなければパス（相手の箱の中へはクロス）。
    - PK：ゴールへなぞる＝コース。助走 0.8 秒（kick.runup。蹴る動きは当たる 0.36 秒前から）、助走から蹴るまで 0.3倍・蹴ったあと 0.5 秒（実時間）も 0.3倍（仕様書）。GK は蹴る前に山をはる（左 41%・右 41%・まんなか 18%）。読みが当たれば隅・高い・強いほど止めにくい（penSave）。強く蹴るほどずれる。
    - スローイン：味方をタップ・なぞる（25m まで）。投げる動きはまだないので、蹴る動きはしない（立ったまま投げる）。
  - ボール（ball.js）：縦の回転 top（順回転で下へ曲がる。ay −= top×曲がりの強さ×横の速さ）。aim(…, spin, top)。
  - 壁：直接 FK は 22m より近ければ4人、ほかは3人。**前は壁がボールの後ろ（自分のゴール側）に立っていた（座標の取りちがえ）のを直した**。蹴るまで動かない（wallUntil、最長 1.4 秒）、蹴ったら跳ぶ（3D で 0.38m）。ジャンプした頭（身長＋0.6×jumpH＋ボールの半径）より低いと 92% で当たる（overWall）。
    GK は壁と反対の側に立ち、壁でボールが見えるのが 0.15 秒遅れる（FK_REACT）。AI の FK も同じ弾道の探し方（ずれは技術＝カーブとシュートで決まり、ふつうのシュートより小さい）。
  - **GK のセーブの時刻のずれを直した**（gkPlanTick）：道すじは 0.05 秒ごとなので、決めた時刻より先にボールがゴールラインを越えて「止めるはずが入る」ことがあった → ボールが GK の前後の位置まで来たら決める。
    このためセーブが増えた（はじいたこぼれ球と CK も増えた）。match_sim many 100：得点 2.26→2.29、シュート 9.3→9.9（枠内 4.4→4.8）、xG 1.25→1.51、CK 2.58→3.27、セーブ 7.0→7.6、GK の評価点 6.39→6.54。仕様書の目標の中（得点は下のはし）。
  - 数字（node tests/setpiece_sim.mjs）：AI どうし 80試合で直接 FK 1試合 0.35本・ゴール 7%（壁 11%・セーブ 39%）、PK 73%、CK のあと 8 秒以内のゴール 11%。
    lab（自分が蹴る、16〜24本ずつ）：壁の側の上隅 21〜46%、GK の側の上隅 0〜21%、低く 4〜13%（壁に 75〜88%）、強く 4〜29%（近いと壁に当たりやすい）。AI のキッカーは 8〜13%。PK は隅・低く 75%、真ん中 50〜63%。
    bot（練習試合と同じ）：自分がキッカーの回数 1試合 FK 1.2・CK 1.9・PK 0.05・スローイン 0.1（CF）。idle（なにもしない）でも止まらない。
  - 画面：案内（上の真ん中、出来事の帯の下。「FK／ゴールへなぞって壁の上を越える。速くなぞると強い」など。play.js の SETP）。セットプレーのあいだはスティックを消し、ミニマップを薄く。
    カメラ（matchview.js の setPieceCam）：ボールの後ろから、FK・PK＝ゴール、CK＝ゴール前（後ろは広告の板まで）、スローイン＝ピッチの内の前。蹴ったら 0.4 秒で戻る（CK はボールがゴール前でキッカーがコーナーの近くにいるあいだ、5 秒まで）。スティックを倒したらすぐ戻る。
    相手のゴールラインの近くでは、ふだんのカメラを少し高くして見下ろす（CK のあとにスタンドばかり映っていた）。遊び方の「試合について」にセットプレーを足した。
  - 確かめたこと：tests/setpiece.py（3機種で FK・CK・PK・スローイン：案内が画面の中で重ならない、ボールとねらう所が画面に見える、なぞると蹴る、PK は 0.3倍、FK の壁が跳ぶ、エラー 0）、
    setpiece_sim ai・bot・idle・lab、match_sim many 100、human_sim、duel_sim、career_live、practice_sim、gesture_sim、smoke、play.py・duel.py（3機種／15）、career_play、watch、practice_ui。
  - 残り：スローインの投げる動き（public/motions にない）、CK のカメラは縦長の画面ではゴール前が小さい（実機で見てもらう）、自分の GK のときの相手の PK（§0 の 5）、キャリアで自分がキッカーに選ばれる割合（実際に遊んで）。
- 実機の感想への対応（2026-12-17 昼、ブランチ play-fixes、Opus 5.5。ゆうてぃー「キックオフの時相手ボールなのに自分や他の選手がセンターサークル内にいる」「ボールが外に出たはずなのにそのままゴールキックの位置に戻る」「ゴールキックが全然飛んでない」「ボールの要求含めて右指でできるように」「スティックも固定の方が良かった」「スローの時の選択にも影響」）：
  - キックオフ（engine.js の deadTick）：全員が自分の陣地に戻り、相手はセンターサークルの外になるまで待つ（前はキッカーが着いたらすぐ蹴っていて、戻りきっていない選手がいた。30試合で 115回中、位置のおかしい選手 230人 → 0）。
    遠い選手（12m より遠い）と、時間になっても戻っていない選手は走る。6 秒すぎても戻れない選手は立ち位置へ（30試合で 0人）。キッカーはそのときセンターにいちばん近い前の選手（前はゴールのあと自陣の深くにいる CF を待って、着かずに飛ばしていた）。
    ゴールのあとの間を 3.9 → 5.0 秒に（喜ぶ・戻る）。ゴールからキックオフまで平均 8.2 秒（最大 10 秒）。
  - 外に出たボール（setRestart の o.out）：スローイン・CK・ゴールキックは、すぐに再開の場所へ置かず、0.9 秒は外へ転がる（広告の板の手前で止まる）のを見せてから置く。キッカーはボールを取りに行く。再開はそれから 0.35 秒あと以降。
  - ゴールキック：相手はペナルティエリアの外へ（競技規則）、出るまで待つ。短くつなぐのは 11m 以上先の味方だけ（7m 以下の、ほとんど飛ばないゴールキックをなくした）。30試合で 166本、距離の中央値 35m。
  - スティック（gesture.js の fixed・center）：試合は左下の決まった場所（中心＝左から 72px・下の安全域から 96px、style.css の .play .stick と同じ。play.js の stickCenter で部品の位置そのものを渡す）。中心から 100px の円の中に触れるとスティック、ほかはぜんぶジェスチャー。
    つまみは中心から 56px まで。練習のミニゲームは「置いた所に出る」のまま（Gemini が src/practice を作業中なので、そろえるのはその PR のあと。hud.js に stick の輪を出して fixed にする）。
  - 右の指だけで：だれもいない所をタップ＝パスを要求（味方が持っているとき。自分をタップも今までどおり）。決断スローは、行きたい方（矢印・文字のあたり）をタップでも選べる（タップした芝の点への向きで近いほうの矢印）。文言は「行きたい方をタップか弾く」。
    はじめの案内に「あいている所をタップでパスを要求」、遊び方の「試合について」も直した。
  - テスト：gesture_sim（固定のスティック・円の外はジェスチャー・左の真ん中のタップ・左下からの弾く）、play.py（あいている所をタップでパスを要求）、duel.py（文字をタップで選ぶ／弾いて選ぶ を交互に）。
- 実機の感想への対応（2026-12-17 夕、ブランチ match-look、Opus 5.5。ゆうてぃーのスクショ2枚：神戸×福岡 1' で相手のキックオフなのに大迫（自分）がボールの所、名古屋×柏 1' で自分がキックオフの所にいるのに味方が走ってきて蹴る）：
  - キックオフ（engine.js）：試合の始めは、いつもチーム0 のキックオフの並びで置いてから、キックオフのチームをくじで決めていた（相手ボールなのに自分たちが円の中 → 走って出ていく）。
    → くじを先に引いて、その並びで置く（placeKickoff。キッカーはボールの後ろ 0.6m）。後半も同じ。
    キッカー（kickoffTaker）：FW → トップ下 → ウイング → 中盤の順で、そのグループのうちセンターにいちばん近い選手。自分（cfg.me）も入る（前は自分を外していたので、センターにいる自分の横へ味方が走ってきた）。
    途中で代えるのは同じグループのもっと近い選手だけ。30試合×3（CF・SB・AM で操作）でキックオフ 350回：キッカーはすべて CF、始めの並びと蹴る瞬間の反則の位置 0。
  - 決断スロー（duel.js・controls.js・play.js）：
    - まんなか（|x| < 10m）では「右へ抜く／左へ切り返す」「抜いてシュート」（前は どこでも「縦へ突破・抜いてクロス」で、中央突破なのにクロスと出ていた）。サイドはいままでどおり。文字は出したときのまま変えない。
    - 選んだあと：下の真ん中に「勝負！ 自動で仕掛ける（抜けたら なぞってシュート／クロス）」→ 抜いたら「いまだ！ なぞってシュート（弾けば持ち出す）」（ゆうてぃー「そのあとの操作がわからない」）。
      抜いたあとの一手のめあては、選んだ矢印のめあて（縦へ突破＝クロス）。真ん中に来ていればシュート（afterHint）。結果の文字はまんなかでは「抜けた！」。
    - 決断スローで選んでいるあいだ（M.duelHold）と、選んだ勝負のあいだ（p.duel）は、DF はタックルしない（engine.js の tackles）。勝負は feint（beatP＋上乗せ）だけで決まる（ゆうてぃー「一瞬スローになってそのまま取られる」）。
    - 矢印の文字は下の「どっちで勝負する？」に重ねない（se でまんなかのとき重なっていた）。tests/duel.py にまんなかの文字と重なりの確かめを足した。
  - ユニフォーム（kits.js の CLUB_KITS）：20クラブの 1st（伝統の配色）と 2nd（多くは白。広島 26/27 はシルバー、長崎はベージュ）。ホームのチームが 1st、アウェイはシャツが近い（またはシャツがやや近くてパンツも近い）と 2nd、それでも近ければ濃紺。
    パンツ・ソックス・2nd の一部はソーイの知識からで、26/27 の実物で確かめていない（ゆうてぃーに違うところを言ってもらう）。練習のユニフォームも clubKit。
  - 肌の色（looks.js の originOf・randomLook の3つ目）：players.json に国籍はないので出生地で。日本生まれは日本人に多い肌（褐色・濃いは出ない）、日本生まれで名前にカタカナ（いまの J1 では 26人。アフリカにルーツのある選手が多い）は濃いめも、
    ブラジル・韓国・ヨーロッパなど・アフリカは それぞれの出やすさ。試合の選手は cfg の選手データ（birthplace と名前）から。カップ戦の仮名クラブは日本。数：jp 589・mix 26・br 54・eu 39・kr 15・ほか 8。
  - セットプレーのカメラ（matchview.js）：入るとき・出るときは切り替え（カット）で、0.25 秒だけ暗くして明ける（hooks.fade。CSS の transition は止まることがあるので、描画のコマで動かす）。
    蹴ったあとは、ボールの行き先を見せてから戻す（PK 1.8 秒・FK 1.5 秒・CK は今までどおり 5 秒まで・スローイン 0.5 秒）。ふだんのカメラは位置と向きを同じ速さで追う（前は向きが遅れてゆがんで見えた）。
  - CK の理由（engine.js の出来事 'out'：kind・by・how）：出来事の帯に「CK（◯◯に当たった）」「CK（◯◯がはじいた）」「CK（◯◯のクリア）」（ゆうてぃー「ゴールキックかと思ったら触ってたらしくコーナーになった」）。
    さわった見た目（はじく動き・当たる瞬間）と判定そのものは、試合エンジンのチャット（engine-depth）で。
  - キックの軌道（ゆうてぃー「キックの軌道もかなり酷い」）は engine-depth のチャットに渡した。
  - 確かめたこと：match_sim many 150（得点 2.27・シュート 9.7・CK 3.13・反則 5.8。main は 2.22・9.8・3.17・5.8）、human_sim（CF・SB）、duel_sim（smart・random）、setpiece_sim bot、career_live、
    tests/duel.py・setpiece.py（3機種。暗転が明けること）・play.py・watch.py・smoke・career_play・practice_ui、キックオフの画面（4組）。
- 試合エンジンの薄いところ（2026-12-17、ブランチ engine-depth、Opus 5.5。§0 の 2。ゆうてぃー「形を優先」。#40 の感想「キックの軌道もかなり酷い」「触ってたらしくコーナーになった」「GK がずっと後ろを向いていた」「ゴールに入ってからの反応が遅い」「操作してないのに勝手に歩かなくていい」も）：
  - 原因（main を node tests/match_sim.mjs shots で調べた）：シュートの 75% が箱の外（平均 31.5m）。30〜36m の「射程に入った瞬間」のシュートが 43%。
    スルーパスは遅く（着いたとき 4.5 m/s）、相手が先にボールの止まる点に着くので箱の中へは 0 本。ゴール前 20m で運ぶ向きの符号がちがい、後ろへ運んでいた（ai.js の goalA）。
    攻めの形とオフサイドで、箱に入るのはほぼクロスだけ（1チーム 1.3回）。逆に箱の中の決まりやすさは高すぎた（AI がポストぎりぎりを狙い、GK の届く範囲が小さい）。
  - 直したこと（つまみは const.js の TUNE の最後のまとまり）：
    - シュートの価値 shotV（ai.js）＝xG の目安×shotMul 2.8 − 28m より遠いぶんを longShot 0.005×(距離−28)^1.5 で引く。サイドの深い所（|x|>9、ゴールから 38m 以内）に場所の価値 wideV 0.12（クロスのため）。
    - スルーパス：裏（相手の最終ラインより 2m 以上奥）へ走る味方だけ。速さは受け手が着く時刻に合わせて 11〜5.5 m/s から選び、止まる点は受け手と守備者の競争で見る。通る見込み thMin 0.5 未満は出さない。
    - 守備の最終ラインを defLine 5m 下げた（team.js。裏のスペースを残す）。GK は 10m 前後のシュートで前へ出る（gkOut）。
    - 箱の中：AI は枠の内側を狙う（aimIn）、ずれ shotErr 1.8 倍、GK の届く範囲 +gkReach 1.2m。自分の箱の横からのボールは、圧力があるとゴールラインの外へクリア（ckClear。CK が増える）。
    - シュートの速さ 24.5 m/s＋0.2×(シュート力−50)（前は 21〜28 で、遠いと山なりのループになっていた）。人は ×(0.8＋0.25×強さ)。
    - 戦力差：spread 0.72 → 1.0（形が変わって弱い側が 35% 勝つようになったため）。それでも強い側の勝ちが 43% だったので、ゆうてぃー「戻そう」で EVEN 0.45 → 0.2（setup.js。0.45・0.3・0.25・0.2・0 を 300〜600試合ずつ比べて、main の 52% に近い 0.2）。
    - 退場：裏へのパスで決定機の阻止が倍（0.11 → 0.24）になったので、条件をゴールから 26m 以内に、箱の中（PK）は退場 15%・外は 45%（前は 30m・55%）。退場 0.10。
  - 結果（前後半4分。many 150・strength 200・shots 100）：
    | | main | いま |
    |---|---|---|
    | 得点／試合 | 2.22 | 2.56 |
    | シュート／チーム（枠内） | 9.8（4.8） | 7.5（3.6） |
    | 箱の外のシュート | 75%（平均 31.5m） | 52%（27.1m） |
    | 6m の中 | 4% | 7% |
    | クロス／チーム（成功） | 3.7（30%、26m から） | 6.4（41%、18m から） |
    | スルーパス／チーム（成功） | 1.7（75%、箱の中で受ける 0） | 4.7（58%、シュートの 12%・その半分は箱の中） |
    | ヘディングのシュート | ― | 1.4／チーム |
    | パス成功 | 76% | 75% |
    | 反則・警告・退場 | 5.8・1.0・0.12 | 6.1・1.3・0.13 |
    | オフサイド | 2.4 | 3.3 |
    | CK | 3.2 | 2.6 |
    | 強い側（戦力差6）勝ち・分け・負け | 52・25・24% | 56・21・23%（EVEN 0.2。0.45 のままだと 43・28・29%） |
    得点はシュートの xG の合計とほぼ同じになった（main は xG 1.6 に得点 2.2。いまは 2.5 と 2.5）。評価点：GK 6.41・CB 6.51・CF 7.3（ゴールが増えた）。
  - キックの軌道（tests/dev/flights.mjs。main → いま）：浮き球に逆回転（top）と種類ごとの仰角（ball.js の loftFor：浮き球 26°（35m より遠いと 31°）・ロング 34°・クロス 23°）。
    30m の浮き球 22.3 m/s・最高 4.9m → 21.1・4.6m、50m 30.5・11.4m → 28.9・10.1m、ゴールキック 55m 最高 13.3m、28m のシュート 23 m/s・26°・最高 4.3m（ループ）→ 26.5〜30.5 m/s・15〜19°・2.7〜3.4m。
    loftV0 の不具合：最高点が届く高さより低いと、着地して転がったぶんを「届いた」と数えていた（20m のクロスを 9.6 m/s で蹴っていた）→ 地面に着いたら届かない扱い。
    蹴る瞬間にボールが 0.35m 前へ瞬間移動していた（launch。中央値 0.20m、26% が 0.3m 以上）→ 持っているときに足もとへ寄せておき、瞬間移動 0。3D はボールの真下に影（高さがわかる）。
  - さわった判定（tests/dev/contacts.mjs、30試合）：守備者がさわる距離の中央値 0.75m（広すぎない）。はじいた向きの変わりが 15° 未満が 26% → 2%（さわったら必ず 20° 以上変える＝turn）。
    速いボール（14 m/s より速い）は、受け手でない選手のさわる半径を 0.45m まで小さく（速いシュート・パスに体が届いたように見えていた）。シュートのブロックは体の 0.75m 以内、出来事 'block'・'touch' で 3D の選手がボールの側へ踏みこむ。
  - GK・ゴール・自分の選手：GK はキック以外ずっとボールを向く（走っていても）。飛びつきは横へ倒れる（matchview の dive。本物の gk_dive の動きは Fable で）。
    ゴールに入ったボールはネットの中で止まる（netTick：奥 1.9m・横・屋根）。決断の後の一手のスローは蹴った瞬間に終わる（シュートが飛ぶあいだとゴールの瞬間は実時間）。
    自動の位置どりは既定で切った（engine.js の M.hin.assist。cfg.assist === true で入る）。
  - 確かめたこと：match_sim many 150・strength 200・check 100（止まり・エラー 0。2分ハーフで片方シュート 0 が 2試合）、setpiece_sim ai 80（CK 2.6・ゴール 15%、PK 78%、直接 FK 10%）、
    human_sim（bot CF 20・SB 12：止まり・エラー 0。自分のシュート 0.95・ゴール 0.25）、duel_sim smart WG 60（1試合 0.93回・成功 70%）、
    tests/watch.py・play.py・duel.py（3機種）・setpiece.py・smoke、試合を見る（3D）の動画（tests/dev/watch_event.py：goal・save・kick:cross・kick:through・out:corner・kick:loft）。
  - 残り：シュートのブロックは 2%（実際の J1 は 2割ほど）。決断スローになる 1対1 が減った（main 2.8 → 0.9〜1.5回／試合。ラインが下がりサイドからの攻めが増えたため）。
    オフサイドが 3.3 に増えた。自動の位置どりを切ったので、ボットの human_sim では自分の関わりが減る（実際に遊ぶ人はスティックで動く）。
- 顔と髪の仕上げを Gemini 4 Carbon に頼む（2026-12-17、ゆうてぃー「Antigravity で Gemini Carbon が使える。Fable の代わりにならないかな」→ ソーイの案「顔と髪は Carbon、動きの組みこみはソーイ」に「いいよ」）：
  - 発注書 face-spec/BRIEF.md・PROMPT.md、ブランチ face-hair。中身：前髪おろし（fringe）・センターパート（center）、髪のまだらとぎざぎざ、顔 6 → 12（a〜f の id は残す）と「つぶれて見える」原因（カメラか素体か）を数字で、試合用の耳・アップバング・e と f の鼻・まゆを髪の色に。余裕があれば体格のモーフ・法線マップ。
  - 守らせること：骨の位置は 3mm 未満のずれ、メッシュとモーフの名前・UV・いまの id、大きさ（player.glb 1,000KB・player_hi.glb 2,000KB まで）と三角形の上限、作り直しは毎回同じバイト。さわってよいのは scripts/model_mpfb・public/models・looks.js などの決まった所だけ。
  - 作り直せることを確かめた：fetch_mpfb.sh が顔の targets（head・nose・chin など）を取っていなかった（macrodetails だけ）ので、targets をぜんぶ取るように直した。そのうえで assemble.py --tex --hi が、いまの public/models と1バイトもちがわないファイルを作った（8秒）。
  - いまの見た目（tests/variety.py）：顔はアップで横に広くほおがふくらんで見え、a・b・c がよく似ている。試合用の髪は、毛先とてっぺんの輪郭が階段のようにぎざぎざ（twoblock・mash・volume・curly）、後ろに点々の穴（fade・twoblock）、short と volume が正面から同じ。
- Carbon の顔と髪を確かめた（2026-12-17、PR #44。ソーイが確かめて、ブランチ claude/project-thread-0m5gcn でつないだ）：
  - 届いたもの：髪型 10（fringe＝前髪おろし・center＝センターパート。分け目は scalp_part.png）、顔 12（a〜f の id と性格はそのまま、g 切れ長・h 童顔・i 面長・j たれ目・k 大人顔・l くっきり）、
    まゆを brows.png に分けて髪の色より少し暗くぬる（gltfPlayer.js の browColor・kit.js）、髪の材質に alphaToCoverage とミップマップの濃さの補い（材質は1つのまま）、遠く用は切り抜きのしきい値を下げる、試合用の耳・アップバング・e と f の鼻。
  - 「顔がつぶれて見える」の原因（REPORT の数字）：素体 asian-male-young の頬骨の幅が 15.5cm（日本人の平均 14〜14.5cm）＋アップの撮り方（0.62m・28° で顔の真ん中が +24% 大きく写る）。
    → pose.py の TARGETS に骨を動かさない頭の係数（head-scale-horiz-decr 0.4 など）で 14.35cm に。tests/variety.py・closeup.py は 1.6m・11.5° で撮る。ゲームの選手作成のカメラ（scenes.js の 'face'）は約 3m から撮っていてゆがみは出ていない。
  - ソーイが確かめたこと：§6 の範囲の外は変えていない。骨の位置のずれ 0.000mm、メッシュ・モーフの名前と id はそろう、player.glb 927KB・player_hi.glb 1,873KB、試合用 1人 8,470・アップ用 19,545 三角形、body_lod1 2,978（上限の中）。
    作り直しは同じ環境では毎回同じバイト。Carbon の環境（Windows）とソーイの環境（Linux）では、形・骨・画像の画素は同じで、小数の丸め（1e-18 の符号）と PNG の圧縮だけちがう（main でも同じ）。外の素材はなし（MPFB2 の CC0 だけ。作り直すと画像が画素まで同じ）。
    face_check・face_ui（3機種）・smoke・camshots・watch・anim model・variety（全モード）・closeup・career_ui（3機種）OK。
    career_ui は Linux の決まったフォントの場所（NotoSansCJK-Bold.ttc）を読むので、フォントがない環境ではシートを作るところで止まる（個々の画面は撮れる）。
  - ソーイが直したこと：遠く用の体（body_lod1）で、正面を向いた選手の鼻の下に黒いかたまりが出た（6〜10m から見ると、ちょびひげか開いた口に見える。12 の顔すべて）。
    原因は軽くした粗い三角形で、鼻の下の下向きの面（光が当たらない）が上唇まで広がること。→ assemble.py の face_light(flat)：顔の正面の真ん中（鼻〜口）の頂点の陰を浅くし、法線を正面へ寄せる（遠く用 0.6、試合用 0.35。アップ用は変えない）。player.glb だけ作り直した。
  - 見た目で残っているところ（ゆうてぃーに見てもらう）：前髪おろしの毛先が四角い歯のようにそろって見える、明るい髪色（金・アッシュ）で毛流れの画像がジグザグの縞に見える、明るい色のパーマが木目のよう、
    試合用の後頭部に縦の合わせ目がうっすら、fade の刈り上げの上に段（ふち）が見える。体格のモーフと頭の法線マップは見送り（大きさの余裕を残すため）。
- 欧米・アフリカの顔立ち（2026-12-17、PR #45 に追加。ゆうてぃー「顔がアジア系ばかり。日本人を中心に、欧米やアフリカの顔を作って欲しい」）：
  - わけ：素体が asian-male-young 1.0 なので、どの顔もアジア系。欧米・アフリカは「彫りが深い（e）」「厚いくちびる（f）」が人種の係数を 0.72 入れていただけだった。
  - 作り：faces.py に顔立ちのモーフ eu（caucasian 1.0、鼻先が垂れないよう整える）と af（african 1.0、同じく）。顔のパターン a〜l に重ねて使う（looks.js の faceMix。e・f はもとの 0.72 を引いてから重ねる）。
    RACES：アジア・欧米・アフリカ・南米（eu 0.6＋af 0.35）＋自動だけの欧米ミックス（eu 0.55）・アフリカミックス（af 0.6）。EYE_COLORS：茶・こげ茶・ヘーゼル・緑・青・灰（kit.js の o.eyeColor）。
  - 出し方：日本生まれ（jp）・韓国・東南アジアはアジアのまま（乱数も引かないので、日本人選手の見た目は前と同じ）。ほかは出身の race の重み×肌の色との合い方で決める（731人で アジア 613・欧米 75・アフリカ 13・南米 12・アフリカミックス 11・欧米ミックス 7）。
    欧米系は目の色も（青・緑・ヘーゼルなど）。アジア以外では切れ長（g）を出にくく。タイトル・練習の選手は e・f の半分ほどを欧米・アフリカに。
  - 選手作成：「顔」の下に「顔立ち」（4つ）、「肌の色」の下に「目の色」。かくにんの見た目に顔立ちの名前。顔立ちを選んでも肌の色は自動では変えない。
  - 遠くの選手（body_lod1）の直し：アフリカの顔立ちは鼻が広く、鼻の下が黒い穴に見えた → face_light でモーフの法線も正面へ寄せる（後ろ向きに近い法線は正面に）。
    欧米の顔立ちで、粗い三角形が鼻の横で裏返って細い黒い線 → assemble.py の unfold：モーフ1つずつと「顔のパターン＋顔立ち」の組み合わせで裏返る三角形を探し、その頂点の動きを弱める（組み合わせでは顔立ちのほうだけ）。
  - 大きさ：player.glb 1,023,172 B（上限 1,024,000 B まであと 0.8KB）、player_hi.glb 2,046,680 B（上限まで 1.3KB）。次に何か足すときは上限を見直すか、モーフを軽くする。
  - 確かめたこと：face_check（ALL OK。顔立ちのモーフ・ボタン・日本人はアジアのまま）、face_ui（3機種で 26 ボタン 1行）、smoke、watch 15、career_ui 15、variety races（アップ・試合用・6m の遠く用）。
- 日本人の顔に寄せる（2026-12-18、ブランチ claude/project-thread-0m5gcn → PR #46、Opus 5.5。ゆうてぃー「日本人はもっと寄せられる」「数字だけでなく、参考資料の調査も必要」）：
  - 資料（読んで、同じ点を選手モデルで測った）：
    - Miyazato ほか（本土の日本人男性 30人の顔を 3D で計測）：顔の高さ G-Sgn 140.0・鼻の高さ Se-Sn 53.7・鼻の下からあご Sn-Sgn 67.7・目じりの間 Ex-Ex 99.7・顔の幅 Zy-Zy 149.4mm、鼻すじの角度 143.4°。本土の日本人は弥生系の形が多い（顔が縦に長め、鼻の付け根が低く平ら）。
    - Miyajima ほか 1996（日本人と欧米人の横顔）：日本人男性の鼻唇角（鼻の下とくちびるの角度）は約 91°（欧米人 102°）、くちびるは E ライン（鼻先とあご先を結ぶ線）に対して 3〜4mm 前。
    - Bronfman 2015（東アジア人の顔のまとめ）：上下のあごがやや前に出て、あご先は引っこみ、鼻は低め。Farkas 2005：北米の白人より鼻の幅・目と目の間が広く、目の横幅が短く、口が小さく、下あごが広い。
    - Ban ほか 2013（縄文系と弥生系）：弥生系は一重で目が細く上まぶたが厚い、縄文系は二重で目が大きく まゆが低くまっすぐ。九州大学の博物館（Yonemoto 2026）も弥生系は顔が縦に長く鼻の付け根が平ら。
    - 頭の形：日本人の頭示数（頭の幅÷長さ）は 84〜85（前後に短く幅が広い）。Matsuda 2023：日本人男性の小鼻の幅 42mm（高齢者の CT）。
  - 測ると（顔 a）：縦（顔の高さ 141・鼻 53.6・鼻の下からあご 65.5mm）は合っていたが、横がぜんぶせまかった（目じりの間 91・瞳の間 58・顔の幅 141・小鼻 34・口 45mm）。頭は前後に長く（219mm、頭示数 65）、鼻先が少し上を向いていた（鼻唇角 97°）。
    原因：MPFB の男性の頭がもともと前後に長い形＋Carbon が「つぶれて見える」の対策で入れた head-scale-horiz-decr 0.40（骨の平均の値と皮膚の上の値を比べていたので、せまくしすぎた）。
  - 直したこと（pose.py の TARGETS。骨を動かす係数は使わない。関節のずれは最大 0.29mm）：head-scale-horiz-decr 0.40 → 0.16、後頭部を平らに（head-back-scale-depth-decr 0.8）、こめかみを少し広く（forehead-temple-incr 0.5・head-invertedtriangular 0.15。1.0・0.3 だと電球のような頭に見えた）、
    目を外へ（eye-trans-out 0.22）、小鼻（nose-scale-horiz-incr 0.32）、口（mouth-scale-horiz-incr 0.22）、鼻先を少し下へ（nose-point-down 0.15）、口もとを少し引く（mouth-trans-backward 0.10）。
    faces.py：c（やわらか）・d（がっしり）はもとから幅があるので広げすぎないよう弱めた（c の head-round 0.46 → 0.30・ほおのふくらみ 0.42 → 0.32、d の横幅 0.16 → 0.04・あごの幅 0.54 → 0.48）。
    head.py：くちびるの色のふちをぼかし、上くちびるを少し濃く、合わせ目を細く。鼻の穴のまわりの陰をならす（NOST）。
  - 結果（顔 a）：顔の高さ 141.2・鼻 54.5・目じりの間 97.5・瞳の間 63.1・顔の幅 148.8・小鼻 37.9・口 48.9mm、鼻唇角 91.6°、E ライン 上 0.3・下 0.9mm、頭の長さ 219 → 198mm・幅 142 → 151mm（頭示数 76。骨を動かさずに寄せられるのはここまで）。
    欧米・アフリカの顔立ちも同じ土台に乗るので、日本人より顔の幅がせまい（約 140mm）のは資料どおり。
  - 大きさ：player.glb 1,040,316 B（face_check の上限を 1,000KB → 1,100KB に。前は残り 0.8KB で、頭の形を少し変えるだけで髪の頂点の数がゆれて越えた）、player_hi.glb 2,025,696 B。三角形：試合用 1人 8,418・アップ用 19,489。
  - 確かめたこと：face_check（ALL OK）、face_ui（3機種）、smoke、watch 15、camshots、variety（faces・races・6m の遠く用・mouth。前と後を同じカメラで並べた）。
  - 残り：まぶた（一重・奥二重）とまゆの形（まっすぐ）はまだ（次に寄せるならここ。MPFB に eyefold・epicanthus の係数がある）。鼻の穴とくちびるの合わせ目のぎざぎざは形（粗い三角形）から。
    遠く用の体は、光の当たらない側のほおに斜めの影が出やすい（6m を望遠で見たとき。main でも同じくらい粗い）。
- 日本人の顔：パーツごとに（2026-12-18、ブランチ claude/project-thread-0m5gcn → PR #47、Opus 5.5。ゆうてぃー「顔は各パーツかな」）：
  - 資料：PMC5587258（男性のまゆは山を作らず平らで太め。東アジア人はまゆの位置が高く上まぶたが広い。瞳の中心〜まゆの上のふちが 25mm より下は男性の眼瞼下垂の目安）、Yoon & Ahn 2019（韓国人の瞳〜まゆ 23mm）、
    PMC10371930（オーストラリアの研究の東アジア人：目の幅 25.5・高さ 8.7・目頭の間 35.2mm）、PMC3725905（日本人男性 23人のうち 10人は二重の線が見えない）、PMC5665901（中国系の男性は一重が多い）。人の虹彩（黒目）は約 11.7mm。
  - まゆ（head.py の BROW_Y・bx・by・bh）：上のふちが瞳から 19mm と低く、山と下がった眉尻で欧米ふうだった → 24mm に上げ、山なしの平らで太め（太さの半分 3.9mm から眉尻へ細く）。
  - 黒目（kit.js）：MPFB の目玉は直径 30mm と大きく、虹彩の半径（区画の幅の 0.2）が 14mm になっていた → 0.165（約 11.6mm）。白目が少し見える。
  - 目（pose.py）：正面から見える目が幅 21.3・高さ 6.9mm（資料 25.5・8.7mm）。eye-scale-incr 0.3・eye-height2-decr 0.3 で切れ長に（幅と高さはほぼそのまま、見える面積 113 → 119mm²。幅だけを広げる係数は MPFB にない）。
  - 口（assemble.py の face_light）：上下のくちびるの間に白い筋が出て、口が少し開いて歯が見えるようだった。素体の口は閉じている（合わせ目は前の面から 6mm 奥、すき間 1mm 未満）が、軽くした体ではすき間が開き、
    口の奥の面（光が届かない。頭の画像の横顔のあたりを使う）が肌の色で明るく、映り込みでも白く光っていた（画面の点から当たる三角形を調べて分かった）。
    → 合わせ目のまわり（くちびるでいちばん奥の頂点の上下 4mm）は明るく持ち上げず半分に、合わせ目より奥で光が届かない頂点は 0.2 倍に。どちらも法線を正面へ向ける（映り込みを小さく）。
    軽くするときに合わせ目の頂点を残す案・顔の画像に暗い帯を描く案も試したが、筋は消えなかった（筋の正体が奥の面だったため）。
  - 撮る道具：tests/variety.py は立ち姿の揺れの位置（anim.t）が毎回でたらめで、撮るたびに顔の位置と向きが少しずれていた → 0 にそろえた（前と後を同じ姿勢で並べられる）。--race で顔立ちも選べる。
  - 大きさ：player.glb 1,030,764 B、player_hi.glb 2,018,840 B。三角形：試合用 1人 8,416・アップ用 19,495。骨のずれ 最大 0.29mm。作り直しは毎回同じバイト。
  - 確かめたこと：face_check（ALL OK）、face_ui（3機種）、smoke、watch 15、camshots、variety（faces・mouth・races の 6m の遠く用。アフリカ・欧米の顔立ちの口も）。
  - 残り：まぶた（一重・奥二重）はまだ（MPFB の eyefold・epicanthus）。まゆの位置は顔立ちで共通（欧米の顔立ちも高めのまゆ）。
    試合用（player.glb）の口は粗い三角形のため、合わせ目の暗さが上くちびるに斜めにかかるところがある（アップには使わない）。鼻の穴のぎざぎざは形から。

- 鼻・まゆ・口の直し（2026-12-18、PR #47 に追加。ゆうてぃー「鼻が低すぎる気がする」「眉毛も濃い」「口分厚くない？」）：
  - 測ると：鼻先の出っぱり Sn-Prn 20mm・付け根から鼻先 N-Prn 45mm は香港の中国人男性の資料（18.7・44.7mm）なみ。低く見えたのは鼻すじの付け根（目玉のいちばん前から 4.8mm しか出ていない）。
    くちびるの赤いところの高さは上 8.3・下 7.6mm（中国人の若い男性の資料は 10.2・11.0mm）で厚すぎはしないが、下くちびるが 9mm 前へ出て、色も濃かった。
  - 鼻（pose.py）：nose-greek-incr 0.40・nose-trans-forward 0.40・nose-scale-depth-incr +0.15・nose-point-down +0.20（付け根 4.8 → 7.9mm、鼻先 +4mm、鼻唇角 96°）。
  - くちびる：mouth-lowerlip/upperlip-volume-decr 0.35・0.25、height-decr 0.25・0.20（下くちびる 7.6 → 6.4mm）。色（head.py）は 0.40 → 0.28 で、ふちを細く。上くちびるの濃さ 0.20 → 0.12。
  - まゆ（head.py）：太さの半分 3.9 → 3.4mm、濃さはぬりつぶし 0.84 → 0.50・上限 0.94 → 0.74（地肌がすけて見える）。
  - 形を変えると、軽くした体の三角形の選ばれ方が変わり、2つ出た → 直した（assemble.py）：
    - 試合用のあごの下に、とがった明るい三角形：くちびるの画像の白いところに、あごの下の皮膚（UV の島のさかい目）がまじり、合わせ目と取りちがえていた → くちびるのいちばん前から 3cm より奥は数えない。
    - 遠く用（body_lod1）の目が黒い穴：目頭の奥（光線の陰 0.42）の頂点が残った → 目玉のまわりの頂点を暗くしすぎない（0.64 以上）、遠く用の顔の重み face_w 2.0 → 1.5（1.5・2.0・3.0 を 6m から見くらべた）。
  - 大きさ：player.glb 1,024KB、player_hi.glb 2,020KB。三角形：試合用 1人 8,420・アップ用 19,489・遠く用 body 2,984 以下。骨のずれ 最大 0.29mm。
  - 確かめたこと：face_check（ALL OK）・smoke・face_ui（3機種）・watch 15、variety（faces・mouth・races の 6m の遠く用）。
  - つづき（ゆうてぃー「横顔はマシになったけど、正面の口がのっぺり」）：形は変えず、顔の画像（head.py）だけで立体に見せた。くちびるの色を少し戻して芯を濃く（0.28 → 0.36、ふちのぼかしは小さく）、上くちびるは下向きで暗いので濃く（0.12 → 0.30）、下くちびるの下に影（下くちびるの形を 4mm 下へずらした所。0.50）、下くちびるのふくらみに少し明るい所。くちびるの上で明暗の画像（head_detail）を平らにする量 0.65 → 0.20（形の陰を消していた）。GLB は変わらない（画像だけ）。
    そのあと「全部上が分厚くない？」→ 上くちびるの色は上のふち 約 2mm にのせず（肌の色のまま）、濃くするのは合わせ目に近い下の半分だけ（0.26）。これも画像だけ。
    そのあと「口を横に伸ばせる？口角をあげるというか」→ 口を広げて口角を上げた（mouth-scale-horiz-incr +0.33・mouth-angles-up 0.60）が、「これも違う」「人中（鼻の下〜くちびる）が長すぎる」で戻した。
    人中：鼻の下〜くちびるの合わせ目 Sn-Sto は 21.7mm で平均の内だったが、上くちびるの色を上のふちから 約 2mm けずったぶん、肌の部分が長く見えていた。
    → 口を少し上へ（pose.py の mouth-trans-up 0.60。Sn-Sto 21.7 → 19.3mm、口の下〜あご先はそのぶん長く）、上くちびるの色のけずりは 約 1mm に（head.py）。
    口を動かしたら、遠く用（body_lod1）の目じりの奥（まぶたの裏。法線が内・下向き）の頂点が残り、目じりからほおへ黒いくさびが出た → 遠く用だけ、目のまわりの法線を正面へ寄せる（assemble.py の face_light、0.8）。遠く用の目は少し薄く見える（6m の望遠でも目の形はわかる）。
  - 残り：E ライン（鼻先とあご先の線）よりくちびるが 2〜3mm 奥になった（日本人の資料は 3〜4mm 前。鼻を高くしたため）。遠く用の口の合わせ目は、近くで見ると明るい三角形がある（6m では見えない）。
- 顔の質感と光、目元（2026-12-18、PR #47 に追加。ゆうてぃーの発注文「PS2〜PS3 世代のマネキンのようにのっぺり」「全員同じ顔」の 1 と 2。3＝顔のばらつき・生え際は、見てもらってから）：
  - 原因：選手作成の画面はスタジアムの光のままで、太陽が選手の後ろ（顔は空の青と芝の緑の照り返しだけ）。肌の陰は色のない灰色を掛けるだけ。顔のつやは一律 0.56。目は白目と黒目の絵と光の点だけ。
  - 肌のシェーダー（gltfPlayer.js の skinShader。MeshStandardMaterial の onBeforeCompile）：粗さの画像の赤＝肌の印（kit.js の roughnessTexture。頭の区画と、肌・腕・手・耳の色見本）のところだけ
    ① 直接の光を赤ほど深く回りこませる（wrap lighting。赤 0.32・緑 0.13・青 0.07＝疑似 SSS。影のふちが赤茶に）、② まわりの光（半球の光）は明るさを保って暖かい色へ 55% 寄せる（1.07・0.98・0.91）、
    ③ 頂点の陰は赤を残して青を多く落とす（pow 0.86・1.0・1.12。強く 0.72・1.22 にすると、影の側のほおが打ち身のような赤茶のまだらに見えた）。試合の選手も同じ（軽さは変わらない。シェーダーの数行）。
  - 肌の色ムラ（head.py → head_detail.png を色つきに。kit.js がソフトライトで重ねる。128＝変えない）：血色（ほお・鼻先・まぶた・耳。緑 −14・青 −11）、額のわずかな黄み（青 −18）、口のまわり〜あごの青み（ひげそり跡。赤 −14・青 +7）、
    くぼみの陰は赤を 0.8 倍・青を 1.22 倍落とす。ソフトライトは明るい色ほど効きが弱いので差は大きめ。face_01.png のほおの赤み（上ぬり）はやめた。
  - 顔のつや（head.py → face_rough.png、512×256。roughnessTexture が頭の区画に描き、そのときは 1024 四方）：ふつう 0.60、T ゾーン（額の真ん中・鼻すじ・鼻先）0.46、くちびる 0.40、ほお 0.66。目のつや 0.1 → 0.06。
  - 選手作成の画面の光（stadium.js の portraitLight、scenes.js・lab.js）：顔・全身・足もとのときだけ、左前の上から暖かい光（1.15）と、右前から弱い光（0.45）。太陽は後ろからのふちの光になる。影は落とさない。
    tests/variety.py の --light create が同じ光（--light game が前の選手作成の画面と同じ）。
  - 目（kit.js）：上まぶたの影（目玉の上のほうを暗く。強いと目が細く眠そうに見えたので 0.55 から）、光の点をくっきり大きく、下にぬれたつやの淡い光。
  - 形（pose.py）：口角は水平のまま。ほお骨（cheek-bones-incr 0.30）と眉間（eyebrows-trans-forward 0.25）を少し前へ。
  - 大きさ：player.glb 1,033KB（変わらず）、player_hi.glb 1,983KB、head_detail.png 120KB（色つき）、face_rough.png 10KB。
  - 確かめたこと：face_check（ALL OK）、face_ui（3機種。選手作成の画面で顔が前から照らされる）、smoke、watch 15、variety（look の game→create・close、mouth、races の 6m の遠く用）。
  - 残り：遠く用（body_lod1）の目は、6m の望遠で見るとオレンジの細い線（目玉のメッシュがなく、まぶたの頂点の陰に暖かい色がのる。試合の距離では 1 画素ほど）。
    影の側のほおの血色が、斜めから見るとうっすら赤いまだら。部屋の映りこみ（環境マップ）は選手作成の画面には入れていない（重さのため。つやは前からの光で出る）。
- 顔のパーツの作り分け（2026-12-18、PR #47 に追加。ゆうてぃーの発注文「4人を並べると、輪郭とまゆの角度以外は目・鼻・口がほぼコピペ」「AI が破綻を恐れて数値を控えめにすると変化が見えない。一瞬で別人とわかるレベルまで」）：
  - 原因：パーツを別々に変えるしくみがなく、目・鼻・口は顔のパターン 12 の中に少しずつ（係数 0.15〜0.45、動くのは 1〜3mm）入っているだけ。まゆは全員同じ画像。見比べた4人は全員「ショート」。
  - パーツのモーフ 14（faces.py の PARTS → GLB の face_<id>。looks.js の PARTS が重みの範囲。1.0 でいままでの 2〜3 倍）：
    目＝eye_narrow（切れ長・一重寄り）・eye_round（ぱっちり・二重寄り）・eye_tilt（＋ツリ目／−タレ目）・eye_wide（横幅）・eye_apart（間隔）、
    鼻＝nose_high（細く高い鼻すじ）・nose_broad（太い鼻すじ）・nose_bulb（団子鼻）・nose_long（長さ）、口＝lip_thick（厚さ）・mouth_wide（横幅）・mouth_low（人中の長さ）、
    まゆ＝brow_low（＋目とまゆが近く眉骨が前／−遠い）・brow_angle（＋眉頭が下がる／−八の字。強いと怒った顔）。eye_narrow・eye_round・nose_high は ＋だけ（faces.py の ONE_WAY）。
    はじめの強さでは、白目が出すぎ（eye_round）・鼻の穴が上を向いて大きい（nose_bulb 10mm）・とがった口（lip_thick の前への厚み）・まゆが目にのる（brow_low）だったので弱めた。
  - faceMix（looks.js）：顔のパターン＋そのパターンの parts（FACES の parts。例：g 切れ長 → eye_narrow 0.7・eye_tilt 0.5）＋顔立ち＋選手ごとの o.parts を足して、範囲に収める。
    gltfPlayer.js の faceGeometry はいままでどおり、モーフを形に焼きこむ（選手ごとに形がちがうので、ジオメトリも選手ごと）。
  - 選手ごと（randomLook の最後の randomParts）：パーツを1つずつ別に選ぶ（切れ長とぱっちり、高い鼻すじと太い鼻すじは、どちらか1つ）。まゆ（形・太い・濃さ・上下 ±2mm）と生え際も。
    ほかの選び方の乱数の順は前と同じ（肌・顔・髪・顔立ちは変わらない）。アジア以外の顔立ちでは切れ長を出にくく。
  - まゆ（head.py → brows_thin.png・brows_thick.png。kit.js の o.brow＝{ shape, thick, dens, dy }）：細い・太い × ストレート・アーチ（眉山）・下がり眉。o.brow がなければ前の brows.png。
  - 生え際（head.py → hairline.png。kit.js の o.hairline＝'m'|'straight'|'round'）：M字（真ん中だけ 6mm 下）・直線（ひたいを 7mm 下げて水平）・丸み（真ん中 9mm 下げ、こめかみへ丸く）。
    地肌に見える髪として髪の色でぬる（3D の髪の殻は変えない）。頭の区画の画素は 横＝頭のまわりの角度・縦＝高さ なので、画素から直接作る。
  - 顔のタイプ 4（looks.js の FACE_TYPES。tests/variety.py types）：精悍・彫り深（大人顔＋がっしり、太いストレート眉、切れ長、高い鼻、薄いくちびる、ツーブロック）、
    童顔・丸み（童顔＋やわらか、ぱっちり、短い鼻、細いアーチ眉、マッシュ・丸い生え際）、シャープ・面長（面長＋シャープ、細く長い鼻、人中長め、センターパート）、
    ワイルド・ごつい（がっしり、団子鼻・太い鼻すじ・広い口、ぼうず・M字）。
  - 口（ゆうてぃー「少し半開きに見える」）：合わせ目の線 0.50 → 0.30（赤茶に）、上くちびるの合わせ目側の濃さ 0.26 → 0.18、合わせ目の頂点を暗くする量 0.5 → 0.3、口の中 0.8 → 0.65。
  - 目の光（ゆうてぃー「まだ目に光が見えない」）：粗さの画像の青に光の点（kit.js の CATCH。kit の目と同じ位置）、肌のシェーダーがそこを自分で光らせる（まぶたの影の中でも白い）。
    目の区画は肌の印（赤）を 0.45 に（空の青い光で白目が青白く見えた）。
  - 大きさ：player.glb 1,100KB（上限を 1,100 → 1,200KB に）、player_hi.glb 2,089KB（2,000 → 2,200KB に）。モーフはパーツ 1つで 試合用 3〜5KB・アップ用 3〜11KB。
    遠く用（body_lod1）では、パーツの動きはほとんど残らない（粗い三角形で、動く頂点が少ない）。unfold はパーツの −1 と、パーツどうし・顔のパターンとのでたらめな組み合わせ 24 も調べる。
  - 確かめたこと：face_check（ALL OK）・face_ui（3機種）・smoke・watch 15、variety（types を選手作成の光とスタジアムの光で、mix、races の 6m の遠く用、mouth）。
  - 残り：前髪の毛先のぎざぎざ（透明の切り抜き。前からある）、正面でほお骨の影の側が少しまだら、選手作成の画面でパーツを選ぶ UI はまだ（いまは顔のパターン 12 にパーツをのせただけ）。
- ネタ顔を防ぐ見直し（2026-12-18、PR #47 に追加。ゆうてぃー「ランダム12人は『みんな同じ顔』から脱却。でも4タイプは怒ったゴリラ・驚いた子供・極端な面長のネタ顔」「20代の自然な日本人選手（爽やか〜精悍）に見える範囲に」）：
  - まゆ（faces.py）：角度のモーフ brow_angle 0.6 → 0.22（約 35%）、眉骨の前への出 brow_low の trans-forward 0.45 → 0.15（下へは 0.55 → 0.45）。顔のパターンの中のまゆの角度・眉骨も約 40% に（b・c・d・e・g・j・k・l）。
    まゆの画像（head.py）：アーチの眉山 4.6 → 3.2mm、下がり眉の眉尻 6.2 → 3.8mm、太いまゆを少し細く（1.25 → 1.15 倍）。
  - 輪郭・中顔面：面長（i）の縦の伸び・あごの長さ・四角さ・ほおのこけを半分、シャープ（b）・大人顔（k）・切れ長（g）のほおのこけを半分、がっしり（d）の四角さ・えらを少し弱く。
    鼻の長さ・人中（looks.js の PARTS）は前の半分の範囲（±0.5・−0.3〜0.5）。
  - 目の開き：ぱっちり（eye_round）の縦の開きを約 60% に、範囲は 0.8 まで。童顔（h）・やわらか（c）・たれ目（j）・くっきり（l）の縦の開きも約 55%。上まぶたが黒目の上を少し隠す。
  - 黒目（kit.js の IRIS）：区画の幅の 0.165 → 0.187（約 13% 大きく。白目が目立って三白眼ぎみに見えた）。
  - 口：口の横幅は −0.3 まで（小さくしすぎない）、薄いくちびるは −0.45 まで（口が開いて見えた）、口角を上げる係数（c・h・j）を半分。
  - ほかの範囲：団子鼻 0.7・太い鼻すじ 0.8 まで。選手ごとの乱数の幅も合わせて狭めた（乱数を引く回数は同じ）。
  - 顔のタイプ 4：輪郭の重みの合計を 1 前後に（精悍 k 0.6＋d 0.25、童顔 h 0.7＋c 0.4、シャープ i 0.8＋b 0.4、ワイルド d 0.8＋k 0.2）、パーツは 0.5 前後まで、まゆは薄めで角度 0〜0.1。
  - 髪（head.py の STYLES）：生え際からたれる毛が外へ開く量 fd（既定 0.44）を、前髪おろし 0.10・センターパート 0.12・ツーブロックとマッシュ 0.22 に（ひたい・顔の横に沿う）。
    前髪おろしはふくらみを減らし、毛先の長さを3つの波で不ぞろいに。センターパートは横への開き（curtain）を 3 割、ふくらみを少なく。ツーブロックは上の髪のかぶさりを短く、マッシュは耳にかからない短いマッシュに。
    毛流れの画像（hair_strands.png）：毛先の長さを毛束ごとに大きくばらつかせる（内側の殻も。そろうとパッツンの線に見えた）。
    選手ごとの髪型は、サッカー選手に多い定番（ショート・アップバング・ツーブロック・マッシュ・ソフトモヒカン・ぼうず）を多めに。
  - 大きさ：player.glb 1,092KB、player_hi.glb 2,063KB。三角形：試合用 1人 8,430・アップ用 19,493。
  - 確かめたこと：face_check（ALL OK）・smoke、variety（types を選手作成の光で、styles、mix、races の 6m の遠く用）。
  - 残り：ツーブロック・フェードの上の髪は、まだ前のふちが平らで帽子のように見える。センターパートは片側の毛束が目じりの上へ大きくかかる。正面でほお骨の影の側が少しまだら。
- さわやかなセミリアルへ（2026-12-18、PR #47 に追加。ゆうてぃー「外国人選手は自然なのに、日本人だけ『古い海外ゲームのアジア人モブ』。実写寄りのベースで目を細く・鼻を低くするステレオタイプな変形と、髪型のシルエットが原因」
  「サカつくのような、さわやかでクリーンなセミリアル（ややアニメ・スポーツゲーム寄り）に」。サカつくそのものの絵柄はまねせず、その方向のオリジナル）：
  - 日本人のベース顔（pose.py の TARGETS。顔立ちの土台なので欧米・アフリカにも少し効く）：切れ長（eye-height2-decr 0.3）をやめ、上まぶたを上げて縦幅と丸み（height1-incr 0.14・height2-incr 0.16・eyefold-up 0.30）。
    ほおのこけ（cheek-volume-decr 0.1）をやめて少しふっくら（incr 0.06）、head-fat-decr 0.18 → 0.08、若く（head-age-decr 0.20）、鼻を少し短く（nose-scale-vert-decr 0.12。中顔面をコンパクトに）。
  - 顔のパターン（faces.py）：切れ長（g）のつり上がりと細さを半分以下に、シャープ（b）のつり上がりを 1/3 に、大人顔（k）のほうれい線・目の下のふくらみ・口角の下がりをやめ、年齢を 0.48 → 0.22。
  - 選手ごと（looks.js）：切れ長は 4 割 → 1 割（0.2〜0.5）、つり目・たれ目は ±0.6 → ±0.25、下がり眉は 2 割 → 1 割。FACES の parts の eye_tilt も小さく。
  - 黒目（kit.js の IRIS）0.187 → 0.205、中を少し明るく・ふち（輪部）を細く暗く。まゆ（head.py の bx）：眉尻を 46.5 → 40mm に、細いまゆを少し太く（0.66 → 0.80 倍）。
  - 陰（gltfPlayer.js の肌のシェーダー。全員に効く）：直接の光を smoothstep で少し段に（トゥーン寄り。肌だけ 45%）、影の底（まわりの光）を 22% 持ち上げ、ふちに うすいリムライト（0.28）、
    頂点の陰は浅いくぼみ（0.35〜0.85）だけ最大 55% 消す（口の合わせ目・鼻の穴のような深い所はそのまま）、赤の回りこみを 0.32 → 0.24（影の側のほおが赤茶のまだらに見えた）。
    顔の明暗と色ムラの画像（head_detail）は半分の濃さ（kit.js の o.detailAlpha、既定 0.5）。
  - 肌の色（looks.js の SKINS）：明るい 4 つを少し明るく・あたたかく（#f0caa4・#ebbb92・#e2ad82・#d49a6e）。
  - 髪の色：黒 #17130f → 青みのダークチャコール #2a2a30、こげ茶 #2e1f15 → #3d2b20。天使の輪（gltfPlayer.js の髪の材質）：毛の向き＝頭に沿った上向きとして、毛に直角な帯のつや（Kajiya-Kay。光は上の前から決め打ち、0.15）。
  - 髪の形（head.py）：tuft＝頭の中心から見た向きで約 8cm ごとのふくらみ（房）、clump＝前髪の毛先の房（左右に約 3cm ごと）。
    ① short＝爽やかショート・斜め前髪（てっぺんに房、前髪は +x へ流して斜めにたらす。流れる先ほど長く、毛先は房に、生え際の前を少し立ち上げ）、② volume＝アップバング・ツンツン（立ち上がりを房ごとにとがらせる）、
    ③ mohawk＝ソフトモヒカン（まんなかの帯を房に）・twoblock（上に房、前の毛先も房）、④ center＝毛先を房に、⑤ buzz・fade はそのまま。髪型の id・名前・ボタンは変えていない。
  - 顔のタイプ 4：精悍＝ソフトモヒカン、童顔＝爽やかショート（こげ茶）、シャープ＝センターパート、ワイルド＝アップバング。切れ長をやめ、ぱっちりを少し。
  - 大きさ：player.glb 1,063KB、player_hi.glb 2,060KB。三角形：試合用 1人 8,410・アップ用 19,470。
  - 確かめたこと：face_check（ALL OK）・smoke、variety（types・styles・mix を選手作成の光で、races の 6m の遠く用）。
  - 残り：天使の輪は弱め（強いと髪がぬれたプラスチックのように見えた）。ソフトモヒカンは正面から少しとがって見える。前髪の毛先のぎざぎざ（透明の切り抜き）、童顔の口が少しとがって見える。
- 仕上げ：困り眉・口元・生え際（2026-12-18、PR #47 に追加。ゆうてぃー「めちゃくちゃ良くなった。今のベースと髪型は壊さずに、最後の微調整として2点だけ」）：
  - 困り眉：まゆの画像（head.py）の眉尻の下がりを小さく（ふつう 4.0 → 1.6mm、ストレート 1.2 → 0.5mm で眉尻が眉頭より 0.9mm 上、アーチ 5.0 → 3.4mm、下がり眉 3.8 → 3.0mm）。
    眉頭を少し下げる（pose.py の eyebrows-angle-down 0.14）。選手ごとのまゆの角度は −0.25〜0.65（キリッと寄り。前は ±0.7）、たれ目（j）の八の字 −0.6 → −0.4、やわらか（c）の八の字 0.06 → 0.03。
  - 口元：口の幅（mouth-scale-horiz-incr 0.22 → 0.32、約 49.5mm）、前への出っぱりを少し減らす（mouth-scale-depth-decr 0.15。すぼめた口に見えない）。童顔（h）の口をせまくする係数をやめ、上くちびる 0.10 → 0.05、
    やわらか（c）の下くちびる 0.20 → 0.12。選手ごとの口の横幅は −0.15〜0.75。口角は上げていない（前に「これも違う」）。
  - 生え際の黒い線：原因は2つ。① 生え際の上の地肌に塗った髪（kit.js の o.scalp）にも肌の光り方（リムライト・陰の持ち上げ）が効いて灰色の帯に光っていた →
    肌のシェーダーで、色が髪の色に近い所（sRGB で 0.025〜0.06）は肌として扱わない（gltfPlayer.js の skinShader(mat, hair)、uniform lrHair）。② 髪の殻のふちが地肌から浮いて、内側の暗い殻（明るさ 0.5）が黒い線に見えた →
    ふちから 14mm は浮きを 35% → 100%（head.py の root。弦のたるみ sag ぶんは残す）、ふちの内側の殻は 0.8 の明るさに。前髪をひたいへたらす fringe・center は変えない（root 1.0。浮きを減らすと毛束が折れ返った）。
  - ツーブロック：横と後ろのかぶさりを 4 割短く、頭に沿わせる（fd 0.22 → 0.12）、根元は 25%（root 0.25）。きのこの笠のようなふちが少し小さくなった。
  - 大きさ：player.glb 1,063KB・player_hi.glb 2,060KB（変わらず）。
  - 確かめたこと：face_check（ALL OK）・smoke、variety（types・styles を選手作成の光で、races の 6m の遠く用。黒いかけらなし）。
  - 残り：ツーブロックはまだ笠のふちが少し見える。刈り上げの首の後ろに明るい点（前から）。
- 描画バグ：ほおのへこみ・生え際の帯（2026-12-18、PR #47 に追加。ゆうてぃー「造形パラメータやデザインは変えず、明確な2つの描画バグだけを、原因を調べて報告してから直して」）：
  - 1．向かって右（本人の左）のほお・小鼻の横の、放射状の明るい筋と縦のへこみ（4タイプとも）：
    - 原因：形の左右差ではなかった（顔を左右反転して撮ると、筋は影の側へ移った）。素体とモーフ（パーツ・顔のパターン）の小さなでこぼこが法線の向きのばらつきになり、
      選手作成の画面の光（左前から）の影のふち＝向かって右で、肌のシェーダーのやわらかい段の陰（smoothstep。2026-12-18「さわやかなセミリアルへ」）に強められていた。
      法線の差分はもとの細かさの素体から作っていて、軽くしたせいではない（実行時に形から法線を作り直す案も試したが、粗い三角形のでこぼこがそのまま出て効かなかった）。
    - 直し方（build.py の face_variants の nsm）：アップ用（player_hi.glb）だけ、顔の肌の法線を、もとの細かさのまま 6 回ならす（くちびる・まぶたは除く。素体とモーフの両方）。
      形（頂点の位置）・陰の段・光は変えていない。試合用（player.glb）は変えていない（同じバイト）。
  - 2．生え際の黒い横帯（アップバング・ソフトモヒカン・爽やかショート）：
    - 原因：生え際を下げる画像（hairline.png。o.hairline＝M字・直線・丸み）が、3D の髪のふちの 6〜9mm 下まで髪の色を一様にぬり、下のふちも 0.6mm ほどでくっきり切れていた。
      これが 3D の髪のすぐ下の「濃い帯」に見えた。さらに前の直し（b272179）で、そこを肌の光り方から外していたので、ひたいより暗くなっていた。
    - 直し方：hairline.png を、3D の髪のふちで濃く、下げた線へ向かってまばら（縦の細い毛の筋）に、下のふちは 1.5mm ほどでぼかす（head.py の hair_band）。
      肌のシェーダーは、地肌にぬった髪の色のところでもひたいと同じ光り方にし、ふちの光（リムライト）だけ外す（gltfPlayer.js の skinShader。髪の量は肌の色と髪の色のあいだのどこにあるかで見る）。
  - 撮る道具：tests/variety.py typesbig（4タイプの正面アップを大きく）。前と後は /mnt/project-files/face-hair/描画バグ_正面アップ_前と後.jpg・描画バグ_拡大_前と後.jpg。
  - 大きさ：player_hi.glb 2,046KB（法線だけ変わった）、player.glb は同じ。
  - 確かめたこと：face_check（ALL OK）・smoke（ALL OK）、variety（typesbig・mix を選手作成の光で）。
  - 残り：影の側の口角に、小さな明るいくさび（くちびるの色のはしの外の肌。前からある。法線をならしても変わらなかった）。
- 目と口：まつげの線・虹彩・口を閉じる（2026-12-18、PR #47 に追加。ゆうてぃー「右のほおと生え際は完璧に直った。あとは目と口の2か所だけを構造から。肌・輪郭・髪型は変えない」）：
  - どちらでできているか（調べた）：口＝形（メッシュ）と頭の画像（face_01.png）。目＝目玉は別のメッシュ（MPFB の目玉、正面から見た平面の UV）で、白目・虹彩は kit.js が描く。まつげの線は頭の画像。
  - 口の「半開き・黒い帯」の原因：形。アップ用の体では、くちびるの合わせ目が前の面から 6.6mm 奥にあり、上くちびるの下向きの面が正面から 4〜5mm の暗い帯に見えていた（合わせ目には小さなすき間も）。
    「タラコ」の原因：MPFB のくちびるのマスクが、口角の近く（中心から 21mm）まで厚さ 6〜7mm のまま＝太い楕円。
  - 口の直し：
    - 形（assemble.py の seal_mouth。アップ用 player_hi.glb だけ）：合わせ目のまわりの面（前の面から 0.8mm より奥、合わせ目から上下 7mm まで）を合わせ目の高さへ寄せる（上 85%・下 60%）。口角の近くは寄せかたを弱める。モーフの動きも同じ割合で。法線は前へ。137 頂点。
    - 画像（head.py の mouth_line・mouth_fields）：くちびるの形を、合わせ目からの高さで描き直す。口角へ細く（(1−(x/xc)²)^0.55）、上くちびる 4.6mm・下 6.0mm（上がやや薄い）、真ん中に小さな M（キューピッドボウ）。
      色は肌になじむくすんだローズ（0.30）、上くちびるは少しだけ濃く、下くちびるにも少し色。合わせ目は細いこげ茶の1本の線（0.62）。合わせ目へ落ちこむ面はくちびるの色（暗くしない。閉じていない試合用の形でも黒い帯にしない）。
  - 目の直し：
    - まつげの線：前は目玉に近いまぶたの頂点に描いていたが、頭の画像は円筒に写すので、まぶたのふちの内側の面は外の面と同じ画素を使い、ほとんど残っていなかった（目じりの数か所だけ）。
      頭の画像に描きなおすと（光線で測った目のあきの上のふちから）、画素が粗く（1 画素 約 0.5mm）ぎざぎざになった。→ くっきりした線は目玉の上のほうに描く（kit.js）。
      見える所の上のふちは まぶた そのものなので、線の上のふちはいつもまぶたに沿う。線の下のふちは、目のあきの上のふち（中心の上 3.2mm、目じり・目頭へ下がる。head.py の eye_margins）より 0.75mm 下。目じりの側は少し太く、目頭は細くなる。
      頭の画像のまつげはうすく（0.62）残す（目じりの先のはね）。下まぶたはうすい茶の線。
    - 黒目：上のふちは もとの形で約 28% がまぶたに隠れている（あきは中心の上 3.2mm、黒目の半径 7.4mm）。線の下に、下へ 2mm ほどで消えるうっすらした影。
    - 虹彩：色を 3 割深く（o.eyeColor と #140a05 を 0.30 まぜる）、外の暗い輪を太く、瞳を少し小さく。目の光（白い点）はそのまま。
  - 前と後：/mnt/project-files/face-hair/目と口_正面アップ_前と後.jpg・目と口_拡大_前と後.jpg。tests/out/variety_typesbig_em_after.jpg（4タイプの正面アップ）、--detail game で試合用も。
  - 大きさ：player_hi.glb 2,048KB、player.glb は同じ（形は変えていない。画像 face_01.png は共通）。
  - 確かめたこと：face_check（ALL OK）・smoke（ALL OK）、variety typesbig（アップ用と試合用）。
  - 残り：まるい目（童顔）は線が少し太く見える。くちびるはうすめ（濃くしたければ色の量を上げる）。試合用（player.glb）の口の形は閉じていない（遠くでは見えない）。影の側の口角の小さな明るいくさび（前から）。
- アウェイ席の声と、練習のトラップ・PK ストップ（2026-12-17、ブランチ away-trap-pk、Opus 5.5。Gemini の PR #37・#39 をソーイが確かめて1本にした）：
  - 確かめたこと：どちらも発注書の「さわってよい範囲」の外は変えていない（#37 は public/audio/away_*・scripts/audio_fetch・tests/audio_*・audio-spec、#39 は src/practice・tests/practice_*・practice-spec/REPORT2.md）。
    ライセンス：案A の YleArkisto の3つ（#316719＝1994年のヨーロッパ陸上・ヘルシンキの五輪スタジアム、#316717＝1983年の世界陸上・同じスタジアム、#361690＝1971年のアイスホッケー・タンペレの屋内リンク）はページで CC BY 4.0 を確認。案B はミラントアの CC0（前に確認ずみ）。
    tests/audio_check.py ALL OK（22ファイル）。8ファイルとも、音程の線（歌・ホーン）は 0.2 秒より長く続かない（ソーイが数字で。耳での確認はゆうてぃー）。
    practice_sim ALL OK（trap 何もしない 0・ふつう 60・うまい 92・55→80 で +14、pk 9・60・100・+15。トラップは向きとタイミングで点が変わる）、practice_motion ALL OK（すべり 0.65cm 以下・めり込み 0・届く時刻の差 0.033 秒以下・回転の飛び 22°以下）、practice_ui 3機種 ALL OK、gesture_sim・smoke・career_ui・career_play・play.py OK。練習の JS は 99KB（上限 100KB）。
  - 気づいて直したこと：PK ストップで、隅への横っ飛びの体が縦長の画面の外へ出ていた（カメラが root の位置を追っていたが、動き（clip）は腰を動かす）→ カメラは腰の位置を追う（0.78 倍、速さ 6/秒）。
  - 案A の away_ooh だけは別の会場（1971年の屋内リンク）の録音（発注書は「4つは同じ観客」）。案A のほかの3つも、数千人ではなく陸上の大きなスタジアム。
  - アウェイ席の鳴らし方（msound.js の createCrowd・audio.js の away／awayReact）：席はアウェイのチームが攻めるゴールの裏（陣地は前後半で替わらない）。左右はカメラから見たその場所（真正面・真後ろはまんなか）。
    応援 away_bed は試合のあいだずっと（1.0）、アウェイのチームが迫ると最大 1.6、ホームに攻められると 0.8、ハーフタイム・試合終了 0.6。
    アウェイのゴール＝ホームのため息と静けさ（いままでどおり）に away_roar を重ね、応援は 9 秒 1.7 のあとゆっくり戻る。ホームのゴールのあとはアウェイ席が 9 秒静まる（0.45）。
    アウェイのチームのシュートが止められた・ポスト・ブロック・惜しい外れ（xG 0.08 より上）＝away_ooh、アウェイの GK の好セーブ・勝って（引き分けは小さく）試合終了・決断スローで自分（アウェイ）が抜いた＝away_cheer。中立（決勝）はチーム1 のサポーターとして半分の大きさ。
  - キャリアの練習：TRAINING に trap（ボールコントロール・ドリブル・落ち着き）と pk（GK の3項目）。GK は セービング・PK ストップ・パス回し・フィジカル、ほかの選手は GK の2つ以外（career.js の trainingFor）。
  - 練習のスティック：試合と同じ左下の決まった場所（hud.js の .pr-stick、gesture.js の center）。1対1 の下の案内はスティックの右に置き、文を短く（「弾いて抜き、なぞってシュート」）。
  - Gemini から本体への頼みごと（REPORT2 §6・REPORT3）：clip.js を anim.js に入れるときに引きつぐ6つ（root の接地と空中を分けて伸ばす、続けて再生するときは前の最後の姿勢から混ぜる、両足が着いているときの足の固定と2本の骨の IK、
    回転の速さの上限と slerpQuaternions の自分への上書き、全身のめり込みの持ち上げ、blendOut 中の root を戻さない）→ §0 の 5 で。トラップの操作（届く 1.5 秒前からの弾くの予約、届いて 0.25 秒までの遅れ、止めてから 1.0 秒の持ち出し）を試合の controls.js へ、
    試合の PK のゴール裏カメラで手前のネットを薄く（stadium.js）、トラップの音・キャッチの音・PK の笛。
  - ゆうてぃーの決定（2026-12-17）：
    - アウェイ席の声は案B（聞き比べ用の 32 秒を2つ録って、イヤホンで）。案A（YleArkisto）の4ファイル・CC BY のクレジット・設定の awayVoice・crowd_rec の a|b・試聴ページの切りかえを消し、案B のファイル名の _b を外した（away_*.mp3）。
      audio_check ALL OK（18ファイル、アウェイ 466KB）。前に awayVoice:'a' が保存された端末でも away_bed.mp3（ミラントア）を読む。
    - セービング練習は、横っ飛びのあと起き上がりを最後まで見せる（gk/logic.js の POST_DIVE＝2.3 秒。横っ飛びしなかった球は 1.18 秒のまま）。起き上がりの終わりは結果から 1.8〜2.3 秒（早めに跳ぶと横っ飛びがゆっくりになるため）。
      練習の長さ 26.1 → 32.5 秒、点数は変わらない。あいだも時計が進む（次の球とつながる）。

- かんたん操作（2026-12-17、ブランチ easy-controls、Opus 5.5。§0 の 3。仕様書「かんたん（片手）：行きたい場所をタップして移動し、長押しでダッシュ。ボールを持ったらなぞる操作で、空いた場所へなぞるとその線の通りにドリブル（LEGEND GOALS 型）」）：
  - 設定の「操作の型」（スタンダード／かんたん）で切りかえる。次の試合から効く（main.js の startLive が settings の control を見て、showPlay の easy と createControls の mode に渡す）。キャリアの試合も同じ。
  - かんたん（controls.js）：スティックなし（画面のどこでもジェスチャー。左下のスティックの絵も出さない＝.play.easy）。
    - タップ：芝の点へ走る（humanAct 'move'。ボールを持っていればその点へドリブル）。着いたら止まる。味方をタップ＝すぐパス（持っているとき）、自分をタップ＝パスをちょうだい（持っているときは その場で止まる＝'stop'）、
      走っているときに自分をタップ＝止まって呼ぶ。ボールを持つ味方をタップ＝パスをちょうだい、相手をタップ＝寄せる（スタンダードと同じ）。
    - 長押し：その点へダッシュ（知らせ「ダッシュ」）。長押しのまま指を動かすと、なぞった道をダッシュで（gesture.js の swipe の e.long）。
    - なぞる（ボールを持っている）：ゴールの枠＝シュート、味方の近く＝パス、あいている所＝その線のとおりにドリブル（30m まで。0.6m ごとに間引いて2回ならす。LEGEND GOALS の execute と同じ）。
      ただし、先に着ける味方がいれば（着く時間 0.25＋距離/12 秒のあいだに 7.5 m/s で 1.5m 以内まで来られる。5m 以上先）スルーパス、速くなぞったら（浮き球の速さ）浮き球のパス、36m より遠ければスペースへのパス。
    - なぞる（持っていない）：その道を走る（40m まで。裏へ抜ける・戻る）。自分へのパスが飛んでいるあいだは、スタンダードと同じダイレクト。
    - 線の色：蹴る線はライム、走る・運ぶ道は白。走っている間は、残りの道を細い帯で、行き先を輪で（overlay.js の route）。足元の矢印は行き先の向き。
    - 弾く・ダブルタップはスタンダードと同じ（ダブルタップの持ち出しは、タップした向きへ）。なぞるスロー（0.5倍）・決断スロー・セットプレーも同じ。
  - エンジン（engine.js）：humanAct 'move' に path（なぞった道）、'stop'。humanTick の followPath＝道の上でいちばん近い所から 3m 先を目標にする（途中で速さを落とさない。戻らない）。
    ボールを持った・失ったら止まる。行き先を決めたあとに自分あてのパスが出たら受けに行く。止まったプレー（setRestart）で行き先・寄せる・ダイレクトの予約を消す。
    **操作していないときは勝手に動かない（§2）はかんたんでも同じ**（行き先に着いたら止まる。自動の位置どりは切ったまま）。
  - 決断スロー（どちらの型でも）：文字（「縦へ突破」など）をタップ＝その側（director.pickSide。play.js の duelHit で文字のまわり 12px まで）、矢印の先から 64px 以内＝その側、ほかの所は前と同じ（タップした芝の点への向きで近いほうの矢印）。
  - 画面：はじめの案内（かんたん）「行きたい所をタップで移動（長押しでダッシュ）／なぞるとパス・シュート・ドリブル／味方をタップですぐパス／自分をタップでパスを要求」。設定の説明と遊び方の「試合について」にも。
  - 数字（node tests/human_sim.mjs 20 easy CF・12 easy SB）：止まり・エラー 0。なぞった道からのずれ 平均 0.32m、操作していないのに自分で動いた距離 最大 0.03m（ほかの選手に押される重なりよけの 0.6m は数えない）。
    自分（CF）：タッチ 20.7・パス 7.7/11.6・シュート 0.95・ゴール 0.4・評価点 6.6（スタンダードのボット：19.9・8.2/11.5・0.9・0.25・6.43）。スタンダードのボットの数字は main と同じ。
    duel_sim 60（smart と tap）：1試合 0.88回・成功 70%（勝負になったもの 62%）、スローは試合の 0.4%。setpiece_sim bot・gesture_sim（32）OK。
  - 確かめたこと：tests/easy.py（3機種：タップで 10m 走って 0.1m で止まる・着いたあと2秒で 0m・走る途中で自分をタップで止まって呼ぶ・長押しでダッシュ・なぞって白い線とスロー 0.5・ドリブルの道からのずれ 0.29m・自分をタップで止まる・味方をタップでパス）、
    tests/duel.py（3機種。スタンダードとかんたん。文字をタップで選んだ側が合う）、play.py・setpiece.py（3機種）、smoke、uishots（設定の説明）。
  - 残り：実機での手ざわり（タップの位置と走る速さ、長押しの 0.4 秒、ドリブルの道の長さ 30m）。GK の操作（§0 の 5）。練習のミニゲームはスティックのまま（Gemini の作業とぶつかるので、src/practice はさわっていない）。

- 実機の感想への対応（2026-12-18、ブランチ claude/project-thread-dmmygx → PR #48、Opus 5.5。ゆうてぃー「ボールの軌道は最初より良くなった。蹴る足は利き足固定？両利きも選べるといいね」「練習では背番号の上に名前があるのに試合ではない。背番号と名前が重なっている」「キーパーがあまり飛ばなくなった」）：
  - 蹴る足：実在の選手のデータは全員「右」。逆足は蹴る瞬間（doKick）にくじで決めていたが、3D はその前の kickStart で、前のキックの p.weak を見て足を選んでいた（3D の足と実際の足のちがい 4,308 回中 1,552 回）。
    → 蹴りはじめ（startKick）に pickFoot で足を決め、kickStart の出来事で 3D に渡す（ちがい 0）。送る向き（体の右か左か、正面から ±0.2 をこえたら）で自然な足を選び、利き足でないときは 20〜65%（横へ大きいほど）逆足、正面は 10%、自然な足が利き足なら 4%。
    逆足の割合（AI どうし）：グラウンダー 26→27%・シュート 20→19%・浮き球 28→20%・クロス 31→30%・スルーパス 33→24%（ほぼ同じ）。PK・ヘディング・クリアは利き足。
    両足（'B'）：いつも自然な足（正面はどちらでも）、逆足のずれなし。選手作成の利き足に「両足（能力 −3）」（career.js の BOTH_COST・freePoints・footName）。エンジンは footOf で「右・左・両」と R・L・B を読む。練習は両足を右足として扱う。
  - 背中の名前：試合は名前を渡していなかった（自分の選手も）。練習は漢字の名前を描いていて、下の部分が背番号にかかっていた。英字の「YAMADA」でも「10」の上に触れていた（字の高さをフォントの大きさから決め打ちしていたため）。
    → kit.js の text は measureText の字の本当の上下で帯に合わせる（背番号 1.155〜1.345m・名前 1.377〜1.423m、あいだ 3cm）。長い名前は横だけ詰める（maxW）。試合は自分の選手だけ cfg.meBack（live.js）、練習は me.back。12文字の名前も入る。
  - GK：#41 でシュートの線へ先に歩いて寄るようにしたので、飛ぶ距離が短く（エンジンの飛ぶ距離の中央値 1.0m）、3D は足もとを中心に横へ倒れるだけだった。セーブは 1試合 7.2 → 4.8（#41 の作りの変更）。
    エンジンの GK を変える案（構えて待つ・正面は立って取る）は、戦力差の試合で強い側の勝ちが 53 → 47% に下がった（止めるはずの球のあとにさわる不具合もあった）のでやめた。**エンジンの GK は main のまま**。
    → 見た目だけ（matchview.js）：シュートが来るとき、3D の GK は飛ぶ距離（最大 1.5m）を残して止まる（gkSetOff）。エンジンが dive に入ったら gk_dive_r/l を、届く時刻にボールが来るよう速さと始まりを合わせて再生（エンジンは diveP＝ボールが来る所・時刻・止めるか を残すだけ。乱数は使わない）。
    横の距離は rootScale で合わせる（止められない球は 6〜8.5 割の所まで）。正面（0.7m 未満）は飛ばない。着地して 0.25 秒で起き上がり（gk_getup。取ったボールは手のあいだに描き、GK が投げる・蹴るまでに起き上がる）、0.3 秒でエンジンの位置へ戻す。
  - 見張り（engine.js）：ボールを 2 m/s より速く運んでいるあいだも「止まり」と数えない（setpiece_sim で、CB が 15 秒ドリブルしたのを止まりと数えていた）。
  - 数字：match_sim strength（同じシード 1,200試合）強い側 勝ち 50・分け 22・負け 28%（main 51・25・24%）、得点 2.69（main 2.66）、セーブ 4.8（main 4.8）。
    setpiece_sim ai 80（PK 74%・直接 FK 23%・CK 13%）・bot 20（止まり 0）、human_sim（bot CF 20・easy SB 12）、duel_sim、career_live、career_sim season、practice_sim、gesture_sim OK。tests/match_sim.mjs に OFF（シードをずらす）を足した。
  - 確かめたこと：smoke、watch・play・duel・setpiece・easy・career_ui・practice_ui（3機種）、career_play（自分の背中の「YAMADA」と背番号）、試合を見る（3D）の動画（セーブ・ゴールの前後：構え → 横っ飛び → 取って起き上がる、はじいて CK）。
  - 残り：実機で GK の飛ぶ大きさ・起き上がる速さ。ほかの選手の背中の名前（ローマ字のデータがいる）。エディットの選手の利き足に「両足」はまだない。
- そのつづき（2026-12-18 夜、同じブランチ・PR #48。ゆうてぃー「GKは良くなったけどキャッチしたボールや手に違和感」「両足の減らすポイントはいいよ」「背中の名前は統一して欲しいだけ。全員入れるならしっかり確認してから反映すること。ちなみに背番号は正しいんだよね？」）：
  - GK をアップで撮って（ゴールの横・正面・地面の高さから。セーブの前後をコマ撮りし、手・腰・ボール・体のいちばん低い頂点の高さを数字で）見つけたこと：
    ①低いシュート（高さ 0.11m）なのに、取る瞬間の手は 0.94m・1.2m 手前にあり、ボールが手まで瞬間移動していた（動きの手の位置とボールの来る所を合わせていなかった）
    ②取ったあと、両手が 0.4〜0.9m 開いたまま、そのあいだにボールが浮いていた ③立ってからは、ボールがエンジンの位置（腰の横 1.0m）に浮いていた。
  - 直したこと（matchview.js。エンジンは変えていない）：
    - 横っ飛びのはじめに、reach（0.6 秒）のコマの姿勢を一度当てて手のひらの位置を測り（probeReach）、ボールの来る所（止められない球は手前）とのずれを reach までに体ごと寄せる（横・前後は 1.2m まで、高さは着地までに戻す）。低い球は低く、高い球は高く飛ぶ。取る瞬間の手とボールの来る所のずれ 1.4m → 0.2m 以内。
    - 取ったら 0.15 秒で胸の前で両手ではさむ形へ（holdArms：腕を前へ 0.65・内へ 0.5、ひじ 1.65）。寝ているあいだも、起き上がるあいだも、立って歩くあいだも同じ。ボールは手のひらのあいだに描く（heldBall）。取った瞬間は前のコマのボールから 0.08 秒で手へ寄せる。手を離したら 0.2 秒で足もとへ。
    - 抱える腕にすると、寝た姿勢を支えていた腕がなくなって体が 9cm 浮いた → 体の頂点（4 つに 1 つ）を骨で動かして、いちばん低い所を地面に合わせる（settle。めり込みはすぐ持ち上げ、浮きは着地の少し前から下ろす）。寝ているあいだの低い所 +0.09m → −0.006m。
    - 正面の球（横っ飛びしない 0.7m 未満）：来る 0.3 秒前から手をボールの高さへ出す（gkReach。高い球は腕を上げて最大 0.35m 跳ぶ、低い球は前へかがむ）。2.1m の球で手が 1.0m → 2.05m。
    - 起き上がりの動きで動いたぶん（約 0.2m）を位置に入れていなかったので、戻るときに飛んでいた → 入れた。
  - 背番号：players.json の 731人ぜんぶが Jリーグ公式の選手一覧（data/raw）と同じ。クラブの中の重なりなし、id（クラブ-背番号）とも一致。Football LAB（別の出どころ）とも 549人で一致（ちがい 0）。移籍・新人は空いている番号を使う（season.js）。
  - 背中の名前：だれにも出さない（§2）。選手作成の「背中の表記」、試合の自分の名前（cfg.meBack）、練習の名前をやめた。テスト（career_ui・career_play・face_ui）の入力もやめた。
  - 確かめたこと：GK のアップのコマ撮り（低い球の横っ飛びで取る・高い球の横っ飛びで取る・はじく・正面の高い球を立って取る）、smoke、watch・career_ui・face_ui・practice_ui・play・setpiece（3機種）、career_play。エンジンは変えていないので sim は前の結果のまま。
  - 残り：正面の低い球は、かがんでも手は 0.65m までしか下りない（取った瞬間に 0.08 秒で手へ寄せる）。練習のセービング・PK ストップは前のまま。（はじく球は 2026-12-19 に直した。下）
- GK がはじく球（2026-12-19、ブランチ claude/project-thread-dmmygx（main から作り直し）→ PR #52、Opus 5.5。ゆうてぃー「弾く時も合わせて修正したらマージしていいよ」）：
  - 原因：①低い球は、体を地面より下へは寄せられない（settle）ので、手のひらがボールの 0.2〜0.3m 上を通った。
    ②エンジンは、ボールが GK の前後の位置の近くに来たとき（決めた時刻か、GK の 0.25m 手前）に止め、はじいた球はそのときボールがいる所から向きを変える。
    そのため描くボールは、手を 1m 通りぬけてから戻ったり（低い球）、手の 0.6〜1.7m 手前で向きを変えたりした（高い球）。描くボールはエンジンの1コマ前から補間するので、なおさらずれる。
  - 直したこと（matchview.js。エンジンは変えていない）：
    - 横っ飛びのあいだ、腕を肩を中心に回して、手のひらをボールの来る所へ向ける（aimArms。1 ラジアンまで、届かなければひじを伸ばす。reach で最大、着地までに戻す。取ったら抱える腕にゆずる）。
    - 描くボール（drawnBall）：止める球が飛んでくるあいだは、手のひらの前 0.6m から手のひらへ寄せ、手のひらをこえない。エンジンが止めたときにまだ手の手前なら、そのままの速さで手まで運ぶ（2.5m まで）。
      手の所で止め（補間の1コマぶん、0.07 秒まで）、はなれたら、はじいた向きへ進みながら 0.15〜0.6 秒でエンジンのボールへ戻す（はじいた向きへ進む速さを、エンジンの 3 割より遅くしない）。止めたかどうかは出来事 'save' で見る（それた球には効かない）。
  - 結果（当たる瞬間の手とボールのずれ）：低い球 0.5m（手が 0.2m 上）→ 0.05m、まんなか 0.05m、高い球（バーの近く）0.7m（手の手前で向きを変えていた）→ 0.06m。取る球は前のまま（0.05〜0.07m）。
    前と後：/mnt/project-files/fix-1219/gk_parry_before_after.jpg。
  - 確かめたこと：GK のアップのコマ撮り（低い・まんなか・高い球をはじく、低い・高い球を横っ飛びで取る、正面の高い球を立って取る）、smoke、watch・play（3機種）、setpiece（15）、career_play。エンジンは変えていないので sim は前の結果のまま。
  - 残り：はじいた球が手をはなれてからエンジンのボールへ戻るあいだ（0.15〜0.6 秒）は、少しゆっくり進む。実機で見てもらう。

- 3D の試合に効かせる（2026-12-18、ブランチ claude/project-thread-00ukiu → PR #49、Opus 5.5。§0 の 4。PR #48（利き足・背中の名前・GK）の先に作った）：
  - 難易度（設定の「やさしい・ふつう・むずかしい」。const.js の DIFFICULTY）：自分が操作する試合だけ、相手チーム（チーム1）にだけ効く。能力は変えない。**ふつうは前とまったく同じ**（同じシードで human_sim の数字が1つもちがわない）。
    - 効かせたところ：ボールの行き先が変わってから AI が考えなおすまでの遅れ lag（やさしい 0.15 秒。むずかしいは自分たちのパスが出たらすぐ考えなおす quick）、パスに反応するまで react（1.5・0.6 倍）、
      持っている選手の判断の速さ decide（1.15・0.8 倍）、寄せる強さ press（0.7・1.35 倍）、寄せに行く距離 near、カバーの深さ cover、マークのきつさ mark、タックルを試みる割合 tackle（0.6・1.45 倍）、GK の反応 gk（1.12・0.9 倍）。
    - 数字（human_sim 40試合、ボット CF。勝ち・分け、自分の評価点、相手のシュート）：やさしい 58・23%・6.59・4.9本、ふつう 23・40%・6.42・8.9本、むずかしい 23・33%（負け 44%）・6.24・相手のタックルの試み 18本。
      ボットはうまくないので、人が遊ぶとどれも勝ちやすくなるはず。
  - スキル（career/skills.js の 15。自分の選手だけ：cfg.meSkills → p.skills。engine.js の has・skillEv）：効き目は能力 5〜10 ぶんほど。効いたら出来事 'skill' → 画面の右下に金の「★ スキルの名前」（1.6 秒。同じスキルは 8 秒に1回、トラップ・スルーパス・フィードは 25 秒に1回）。
    - キレのある切り返し：決断スローで「中へ」を選んだときと、弾く切り返し・またぎの上乗せが大きい。吸いつくトラップ：速いパス・浮き球・胸のトラップでこぼしにくい（雨でも）。
      一本のスルーパス：スルーパスのずれ 0.6 倍、相手の足が届きにくい。ピンポイントクロス／正確なフィード（GK）：クロス・浮き球・ゴールキック・スローのずれ 0.55 倍、クロスの受け手が頭で競り勝ちやすい。
      コントロールショット：巻いたシュートのずれ 0.6 倍。ミドルシュート：エリアの外から 2.5 m/s 速く、ずれ 0.7 倍。冷静なフィニッシュ：決定機のずれ 0.75 倍（落ち着きの割り増しなし）。
      打点の高いヘッド：ジャンプ +12cm、競り合いの重み 1.5 倍。裏への抜け出し：オフサイドの判定に 0.6m の余裕（そのボールにさわったら知らせ）。スライディング：遠くまで届き（+0.8 m/s）、反則になりにくい。
      読みの鋭い守備：パスに先に足が届く（+0.25m、重み 1.5 倍）。無尽蔵のスタミナ：スタミナの減り 0.65 倍。反応セーブ（GK）：14m 以内のシュートに反応 −0.06 秒・届く +0.35m。ハイボールに強い（GK）：高いボールに手が届き（+0.3m）、つかみやすい。
    - 数字（human_sim 40試合、ボット。スキル 15 をぜんぶ）：CF の評価点 6.42 → 6.47、終わりのスタミナ 0.74 → 0.86。WG 6.15 → 6.31（パスカット 0.15 → 0.65、失う 0.75 → 0.42）。
      効いた回数（40試合）：トラップ 45・スルーパス 39・ヘッド 16・読み 13・クロス 11・抜け出し 9・コントロール 8・フィニッシュ 8・スライディング 7・切り返し 6・ミドル 5。
      GK（AI の GK に3つをつけて 80試合）：止めた割合 65 → 72%、クロスをつかむ 0.49 → 0.60、GK のパス成功 57 → 63%。
  - 天気（const.js の WEATHER_FX。cfg.weather は career/info.js の試合の情報＝晴れ・くもり・雨、雪は降雪地域の12月・2月だけでいまの J1 にはない）：ふだんの芝は BALLP。
    雨：転がりの抵抗 0.78 倍（よく走る）、はね返り 0.42・はねたあとの勢い 0.93（滑る）、トラップの成功 −3.5%、GK のキャッチ −12%（はじく）。雪：転がり 1.75 倍（止まる）、走る速さ 0.96 倍、トラップ −4%、キャッチ −8%。
    ball.js の setSurface でその試合の芝に切りかえる（モジュールの変数。step・simulate のはじめに毎回入れる。練習のはじめは setSurface(null)）。くもり・晴れ・ナイターはエンジンでは同じ。
    数字：AI どうし 60試合で、雨は得点 2.53 → 2.41・パス成功 75 → 73.9%・GK のキャッチの割合 27 → 24%。雪は得点 2.79。ボット CF の雨は評価点 6.23（シュートが減る）。
  - 3D（stadium.js の SKY・skyKey・makePrecip、matchview.js）：昼（晴れは青空・くもりは灰色）と夜（暗い空に照明）、雨は灰色の空・ぬれた芝（少しつや）・斜めの筋、雪は白っぽい空と白い粒。照明の光の玉は夜と、昼の雨・雪（0.55 の明るさ）。昼の晴れ・くもりは消える。
    粒はカメラのまわり 24m だけ（Points 1回の描画。画質で 2,200・1,400・700 粒）。キックオフの案内の1行目に「・雨・ナイター」のように天気（play.js の wx）。
  - どこで決まるか：キャリアの試合は info.js の試合の情報（メンバー発表に出ている天気とナイター）がそのまま。タイトルの「試合をする」「試合を見る」は毎回くじ（晴れ 50%・くもり 30%・雨 20%、ナイター半分。main.js の pickSky）。
    テストでシードを決めたときはいままでどおり晴れのナイター（window.__playWx・__watchWx で決められる）。
  - 設定の難易度の説明を「3Dで遊ぶ試合から効きます」に、遊び方の「試合について」にスキルの知らせと雨を足した。
  - 確かめたこと：AI だけの試合（match_sim many 60）と、ふつう・晴れの human_sim（bot CF 20）は前と1つもちがわない。human_sim（難易度 3つ・雨・雪・スキル）、setpiece_sim bot、duel_sim、career_live、gesture_sim、止まり・エラー 0。
    tests/weather.py（3機種：6つの空、案内の1行目が画面の中で1行、「★ ミドルシュート」が画面の中）、smoke・play・watch・career_play・duel・setpiece・easy（15）。
  - 残り：雨の音（いまは観客の声だけ）。雪の芝（白くはしない）。やさしいが強すぎないか・むずかしいが難しすぎないかは実際に遊んで。スキルの効き目の大きさも。

- GK の操作と動きの組みこみ（2026-12-19、ブランチ claude/project-thread-vb5gqt → PR #50、Opus 5.5。§0 の 5。#49 の先に作った）：
  - 動きの再生（anim.js）：練習の clip.js を src/three/clip.js へ移し（練習の common/clip.js はそれを出すだけ）、anim.play(id, { from, rate, rootScale, blendIn, blendOut, root, lock })・anim.playing・anim.stopClip(fade) にした。
    anim.update(dt, 速さ) が手で作る動き（pose）のあとに、再生中の動きを重ねる（tickAuto）。蹴る（anim.kick）と再生中の動きは 0.1 秒で消える。root: false はその場で（位置はエンジンのまま）、lock: false は足を固定しない。
  - 試合に入れた動き（matchview.js。全員。見た目だけで、エンジンの結果は変わらない）：
    - GK の横っ飛び・起き上がり・取ったボールを抱える（#48 のつづきの作り。clip.js の playClip・tickClips をそのまま使う。横っ飛びを始めるときは、ほかの動きを止める）。
    - 受け手のトラップ：パスが届く 0.4 秒前（ゆっくり＝3.4 m/s 以下のとき）に、届く高さで 足（左右は来る側）・胸（0.75〜1.45m）・ヘディング（1.45〜2.7m、跳ぶ頂点を届く時刻に）。高さはボールが受け手の 0.75m に入った所で、区切りはエンジンのさわり方と同じ（2026-12-19 にそろえた）。受けながら 4.6 m/s をこえて走りだしたら、足がすべるのでトラップをやめる。
    - ヘディング（頭に当たった出来事で、跳んだところから）、スライディング（0.12 秒から 1.25 倍。その場で）、ゴールを決めた選手が喜ぶ（蹴る動きが終わってから。動きの root のとおりに走って跳び、0.4 秒でエンジンの位置へ戻る）。
    - 使っていないもの：run_jog・run_sprint・shot・pass・stop・cut_180。手で作る走り・キックは、エンジンの速さ・当たる時刻・ボールの位置に合わせてあり、差し替えると足がすべる・ボールに当たらない（決めてほしいことに）。
      → run_jog だけ、ゆっくり走るときに重ねるようにした（下の「走る・蹴る動きのモーションキャプチャを試合で試した」）。
  - GK の操作（仕様書の GK の表。engine.js。自分が GK のときだけで、AI どうしの試合は前と1つもちがわない＝match_sim many 20 が #49 と同じ数字）：
    - 立ち位置：AI と同じ自動（ai.js の gkAuto）＋スティックでずらす（最大 6m、離すと 2.5 秒で戻る）。AI の飛び出し（1対1・こぼれ球）は自分ではしない。
    - 枠へのシュート：跳ぶ方へ弾く（なぞってもよい）。横の距離＝線の長さ（画面の短辺で 8m）、高さ＝離した所が画面の上ほど高い。向きが合っていれば飛んでくる所へ 4〜5.5 割寄せる（反応の能力）。
      0.6m より近いのは立ったまま手を出す。届くか＝手と球の距離（高さは 0.7 倍）と届く半径 0.62＋0.3×反応、キャッチかはじくかは AI と同じ（雨・スキル・横に跳んだ距離）。跳ばなければ正面の球だけ立って取れる。
    - スロー：枠へのシュートは 0.3倍・最長 0.8 秒（跳んだら終わり）、相手の PK は助走から蹴るまで 0.3倍＋蹴ったあと 0.5 秒（仕様書）。画面は暗く・色を落とす（決断スローと同じ）、「跳べ！／跳ぶ方へ弾く。上へ弾くほど高く」。
    - 相手の PK：待っているあいだに弾くと山をはる（蹴った瞬間にその向きへ跳ぶ）。蹴ってから弾いてもよい（間に合えば）。AI のキッカーはふつうの PK と同じ ねらい・ずれ（助走 1.0 秒）。
    - クロス：落ちる所（2.3m の高さを下りながら通る所。自分の箱＋2m の中）に白い輪（overlay.land）。輪のあたり（自分の箱のあたり）をタップで飛び出す（gkRush。2.5 秒）。キャッチかパンチかは自動（AI と同じ）。
    - 1対1：相手へ弾く・なぞる・相手をタップ＝飛び出して寄せる。箱の中で GK が寄せたタックルは手で押さえる（取れたら持つ）。
    - 持ったら：味方へなぞる＝32m までの味方には投げる、速くなぞる・遠いときはパントキック。持っていられる時間は AI より 5 秒長い。ゴールキックも自分で蹴る（下の「つづき」）。
    - カメラ（matchview.js）：ゴールの後ろ 5.5m・高さ 5.6〜6.8m・視野 78°から、GK とボールのあいだ（ボール寄り）を見る。見る所は GK の 7〜17m 前まで（GK が画面の下 7割に残る）。クロスが上がったら落ちる所へ速く向ける。自分のゴールのネットは薄く（0.35）。
  - タイトルの「試合をする」：FW（点を取る）か GK（ゴールを守る）を選ぶシート。キャリアで自分が GK なら、そのまま GK の操作・案内・記録（セーブ・失点・パス）。テストでは window.__playPos = 'GK'。
  - 数字（node tests/human_sim.mjs 20 … GK。同じ試合）：AI の GK＝失点 1.50・止めた割合 66%。GK のボット（跳ぶ 0.1〜0.2 秒遅れ・ずれあり、クロスの半分に飛び出す、PK は 8 割で山をはる）＝失点 1.05・70%・跳んだ 3.1・飛び出し 3.2（キャッチ 1.3）・投げた 1.4・蹴った 4.6、PK 6本で止めた 2。
    なにもしない＝失点 1.80・20%。止まり・エラー 0。FW のボット（bot CF 20）は #49 と1つもちがわない。人は反応が遅れるので、ボットよりは止められないはず。
  - 確かめたこと：tests/gk.py（3機種）、tests/dev/motions_play.py（トラップ・胸トラップ・スライディング・喜ぶが出る）、match_sim many 20（#49 と同じ）、human_sim（GK・CF）、practice_sim・practice_motion・practice_ui（clip.js を移したので）、gesture_sim、setpiece_sim bot、duel_sim、career_live、
    smoke・play・duel・setpiece・easy・watch（15）・career_play。タイトルの「試合をする」で FW を選ぶ手順をテスト（play・duel・setpiece・easy と dev の2つ）に足した。
  - 残り：実機で GK の手ざわり（弾く長さと跳ぶ距離、スローの長さ、クロスの輪のタップ）、トラップ・ヘディング・喜ぶの見え方。
    パントのねらい。GK のスキル：反応セーブは人の GK でも届く半径 +0.15m、ハイボールに強い・キャッチのしやすさは AI と同じ式。
  - つづき：既知の問題 2 つ（2026-12-19、ゆうてぃー「どちらも修正したらマージしていいよ」）：
    - ゴールキックを自分で蹴る（自分が GK のとき。キッカーはいつも GK）：engine.js の HUMAN_SET に goalkick。相手がペナルティエリアの外に出てから案内「ゴールキック／味方をタップか、なぞって蹴る。遠くへは浮き球」。
      味方・なぞった所へ。22m より遠い・速くなぞったら浮き球、35m より遠いのは高く長く（long）。15 秒なにもしなければ AI がかわりに蹴る（ほかのセットプレーと同じ）。
      カメラ（setPieceCam）：ボールの後ろ 7.5m・高さ 5.2m・外へ 1.4m ずらして（ボールの後ろの GK でボールが隠れないよう）、前 16m を見る。ボールは画面の下 4 分の 1。蹴ったら 1.2 秒で GK のカメラへ。
      human_sim の GK のボット：0.5〜2 秒で、45% は 11〜30m の空いた味方へ、ほかは FW へ浮き球。1試合 3.2本。失点 0.90・止めた割合 70%、止まり・エラー 0。
    - 人の選手へのクロスをヘディングで：エンジンでは、人の選手が浮き球を受けに行く所を「頭の届く高さ（1.75m＋跳べる高さ）より下」に（ai.js の intercept の maxY。AI は 2.6m のまま）、
      自分あてのクロスは頭が 0.9m まで届く（ほかは 0.62m）。来る前になぞっていたら（ダイレクト）、シュートはそのねらいへ頭で（10〜14 m/s、ずれは AI のヘディングより小さい 0.075）、パスはその味方・その所へ頭で落とす。
      3D は上の「受け手のトラップ」の高さの区切りをエンジンとそろえた（前は胸トラップの動きを選んでから、頭に当たって跳ぶ動きに替わっていた）。
      human_sim（bot CF 30）：自分あてのクロス 1.9本/試合のうち、頭でさわった 7 → 11本（胸 0・足 2〜3）。ほかはオフサイド（ボットが裏で待つ）・ゴールキック・クリアなど。
    - 確かめたこと：match_sim many 20（前と同じ数字）、human_sim（bot CF 30・GK 20・easy SB 12）、setpiece_sim bot、duel_sim、tests/gk.py（3機種。ゴールキックを足した）・setpiece・play・watch・smoke・career_play、dev/motions_play（ヘディング）。
      テストの道具 testKick はボールの「止まった再開待ち」（frozen）も外す（dev のコマ撮りで、前の場面のオフサイドのあとボールが動かなかった）。

- 背中の名前を全員に（2026-12-19、ブランチ claude/project-thread-1uubda → PR #51、Opus 5.5。§0 の 6。#50 の先に作った。ゆうてぃー「全員入れるならしっかり確認してから反映すること」）：
  - 英語表記（data/raw/en、20クラブ）：Jリーグ公式の英語版の選手一覧を、ウェブの取得の道具の保存された版（2026-10-02〜12-18）から写した（この環境のコマンドからは jleague.jp が止められている）。
    731人をクラブと生年月日で探し、730人は1人だけ見つかって背番号もすべて同じ。のこりの京都 #27 植田 悠太は千葉の一覧（期限付き移籍）と公式の選手のページで確かめて足した。scripts/build_data.py は合わなければ止まる。
    日本の選手の読みは pykakasi とくらべ、姓がちがう 110人はぜんぶ目で見て、めずらしい読み（鳥海 TORIUMI・三竿 MISAO・圍 KAKOI など）だった。外国籍の 117人は登録名とカナを見くらべた。
    players.json に en（公式の表記）と back（背中）。確認用 xlsx の「選手」に「英語表記（公式）」「背中」の列。
  - 背中の決め方（§2）：日本の選手は姓。外国籍はブラジル出身なら登録名のまま、ほかの国は姓、16文字以上は姓だけ（短くした 36人は tests/backname_sim.mjs が一覧を出す）。
    同じクラブに同じ姓がいると名の頭文字（9組 19人：水戸 KATO・YAMASHITA、浦和 TANAKA、千葉 SUZUKI、FC東京 TANAKA、京都 KATO、C大阪 NAKAMURA、神戸 WATANABE、福岡 MAEDA ×3）。
    FC東京には英語の表記が同じ HASHIMOTO Kento が2人（#18 橋本 拳人 MF 1993年・#42 橋本 健人 DF 1999年）。#18 は実際の背中の KENTO（build_data.py の BACK_FIX。ゆうてぃー「#18はKENTOらしいよ」）、#42 は HASHIMOTO。いちばん長い背中は 15 文字（MARCUS VINICIUS など）。
  - ほかの名前：架空の名前（まとめて架空）・ゲームの中の新人・カップ戦の仮名クラブ（edit.js の fictName）は backname.js の読みの表（名字 120・名 98・外国籍 40。edit.js と season.js の名前ぜんぶ）。
    新人と移籍のあとは applyWorld で、いまのクラブの重なりを決め直す（新人はよくある姓なので、頭文字つきになりやすい）。練習のほかの選手は架空の名字（ユニフォームの色と背番号から。乱数は使わない）。
    エディット：選手ごとに「背中の表記」（名前を直すと、自分で入れていなければ名前に合わせて変わる）、一覧に背中、まとめてに「背中の名前 出す／出さない」。
    自分の選手：選手作成の「背中の表記」を戻した（姓を入れると自動で入る。カナ・よくある名字）。表記のない前のセーブは姓から（backOfMe）。
  - kit.js：名前の幅を 0.19 → 0.22（15文字の名前も横につめて読める）。
  - 確かめたこと：tests/backname_sim.mjs（ALL OK）、career_sim season・multi 3、career_live、practice_sim、gesture_sim、smoke、extras_ui・face_ui・career_ui・watch・practice_ui（3機種）、career_play、play（15）。
    試合（3D）で CAVRIC #77・SUZUKI #40、練習で TEST の背中を目で見た。名前の長さ 6〜15 文字を、試合用（2.2m）と遠く用（6.5m）で並べて撮った。career_ui の一覧の画像は、Noto のフォントがないときは wqy で作る。
  - ゆうてぃーの決定（2026-12-19）：外国籍の決め方はこのまま（「いいよ」）。FC東京 #18 は KENTO（はじめは #18 HASHIMOTO・#42 K.HASHIMOTO にしていた）。
  - 残り：外国籍の選手の背中は、1人ずつ実物のユニフォームでは確かめていない（ちがう選手が見つかったら BACK_FIX に足す）。エディットで表にない漢字の名前に直すと背中は空（背中の表記を入れれば出る）。
    キャリアの途中で自分の背中の表記を変える所はまだない。players の JS が 345KB に（en と back のぶん）。

- チュートリアルと操作方法のページ（2026-12-19、ブランチ claude/project-thread-000pjg → PR #53、Opus 5.5。§0 の 7。ゆうてぃー「試合開始時に毎度操作方法を出すのはちょっと微妙だから、初めにチュートリアルを作ってもいいかもね。それ以降は操作方法のページを作っておくとか」）：
  - チュートリアル：本物の 3D の試合（同じエンジン・同じ操作）で、場面を1つずつ作って やってみる。めあてのカード（上。「1 / 7 パス」・指の動きの絵・文・とばす）→ できたら「ナイスパス！」→ 次の場面。3回目もできなければ「だいじょうぶ。次へ進もう」。
    - スタンダード 7：動く（スティックで光る輪まで）・パス（味方をタップ）・パスを要求（あいている所をタップ）・シュート（ゴールへなぞる）・1対1（運ぶと決断スロー → 矢印か文字をタップ）・守る（相手をタップ）・FK（なぞって蹴る）。
      かんたん 8：動く（光る輪をタップ）・ドリブル（なぞる）・パス・パスを要求（自分をタップ）・シュート・1対1・守る・FK。GK 4：立ち位置（スティック）・シュートを止める（ゆっくり → 跳ぶ方へ弾く）・クロス（白い輪をタップ）・つなぐ（味方へなぞる）。
    - 場面の作り方（engine.js の drill(M, spec)）：M.drill があるあいだは時計が止まり（clockTick を呼ばない）、オフサイドなし、still の選手は動かない（向きだけボールへ）、hold の選手はボールを持って待つ（call なら、人が呼ぶと出す）。ほかの選手は遠くに並べる（parkZ）。drill(M, null) でおしまい。
      M.drill がないときは何も変わらない（match_sim many 20・human_sim CF・GK が前と1つもちがわない）。
    - 縦長の画面は横の視野がせまい（約 36°）ので、味方・めあては自分の前の少し横（横 4.5m・前 11〜12m）に置く（はじめは横 9m に置いて、画面の外だった）。
    - はじめと終わりのカード（試合は止まる。L.paused）：はじめ＝なにをやるか（約2分。時計は止まっている）、終わり＝ほかにできること 3つ（弾く・ダイレクト・CK など）と「操作方法はメニュー・設定で」、「もう一度」「試合をはじめる（おわる）」。
    - 見た目：スコア・時計・ミニマップ・名前・出来事の帯・キックオフの案内は出さない（.play.tut）。昼の晴れ、相手はふつう。カメラは場面ごとに切り替え（matchview の cut）。めあては芝の上の光る輪と上の三角（overlay の mark）。
  - いつ出るか：はじめて試合をするとき（タイトルの「試合をする」・キャリアの「試合をする」）、その操作の型（スタンダード・かんたん・GK）で1回だけ「まずは 操作のチュートリアルを やってみますか？（約2分）」（とばす／やってみる）。
    やったか・聞いたかは設定の tutorial（{ standard, easy, gk }）。テスト（navigator.webdriver）では聞かない（window.__tutorialTest で聞く）。タイトルの「試合をする」に「操作を練習する（チュートリアル）」（FW の操作・GK の操作）と「操作方法を見る」。
  - 操作方法のページ（manual.js）：スタンダード・かんたん・GK のタブ。動く・ボールを持ったら・持っていないとき・守る・1対1・セットプレー・スロー（GK は 立ち位置・シュート・クロス・1対1・持ったら（ゴールキックも）・相手の PK）。指の動きの絵つき。
    開くところ：試合の右上のメニュー（⏸。続ける・操作方法を見る・タイトルに戻る／試合をやめる／チュートリアルをやめる。開いているあいだは試合が止まる）、設定の「試合の操作」、遊び方の「試合について」の下、タイトルの「試合をする」。
  - キックオフの案内：操作の4行をやめて、天気・出場の1行だけ（「J1 第1節・アウェイ・晴れ・ナイター」）。さわるか 6 秒で消える（ベンチから入ったときも、入ってから 6 秒）。遊び方の「試合について」は短くして、くわしい操作は操作方法のページへ。
  - 右上の戻るボタンはメニュー（⏸）に（前はすぐタイトルへ戻っていた。キャリアは「試合をやめる」→ いままでどおり確かめのシート）。
  - 指の動きの絵（gestureIcon）は src/screens/gicon.js に移して共通に（練習の hud.js はそれを使う）。長押し（hold）を足した。
  - 確かめたこと：tutorial_sim（bot・idle。3つとも最後まで、エラー 0）、tests/tutorial.py（3機種で3つとも指の動きで最後まで。first：やってみますか？・キックオフの案内が1行・メニュー・操作方法の3つのタブ）、
    match_sim many 20・human_sim（bot CF 8・GK 6）は main と同じ数字、duel_sim、smoke・play・easy・gk・duel・setpiece・weather・extras_ui（15）・career_play・practice_ui（15）。
  - 改行の調整（ゆうてぃー「改行の位置などは調整して」）：文の中の見える空白（「近づくと 自動で」のような分かち書き）をやめ、区切りは <wbr>。2つの文のめあては「。」のあとで <br>（「相手をタップで寄せる。／近づくと自動で奪いにいく」）。
    「・」「＝」のあとでも折り返すので、並べる語は span.nw で1かたまりに（はじめのカード）、操作方法の「後ろ＝切り返し」は「後ろは切り返し」に。終わりのカードのボタンは折り返さない（se で「試合をはじめ／る」になっていた）。3機種で撮って見た。
  - 残り：実機で、めあての文の長さ・とばすの押しやすさ・約2分の長さ。チュートリアルの相手は止まっているので、実際の試合より易しい（1対1 の DF と GK だけ動く）。
- 走る・蹴る動きのモーションキャプチャを試合で試した（2026-12-19、ブランチ claude/project-thread-vb5gqt（main から作り直し）→ PR #54、Opus 5.5。ゆうてぃー「走る蹴る動きは前に作ったのとは別の話？それなら作ってもいいかもね」→「お願い」）：
  - 走り（使う）：anim.js の RUN_MO。CMU のジョグ run_jog（35_17。22 コマ・1周期 0.73 秒・3.2 m/s）の骨の回転を、手で作る走りの位相に合わせて重ねる。足の運び（1周期で進む長さ stride）は手で作る走りのまま。
    位相 0（左のももがいちばん前）＝CMU の 19 コマめ。速さ 1.2〜2.0 m/s で入り、4.5〜5.1 m/s で手で作る走りへ戻す。構え（守備・GK）のあいだは弱く、蹴るときは蹴り始めを待つあいだから 0.15 秒で消す（kc。前かがみから蹴る姿勢へ急に変わらないように）。
    mocap はコマごとのぶれ（ひざ・足首で 1 コマ 20〜35°）があるので、読みこんだときに前後のコマとならす（runCycle。ループなので先頭と最後もつなぐ）。腰の高さは手で作る走りと同じく足の裏から。
    試合（matchview の MOTIONS）で読む（22 人ぜんぶ。自分の選手も）。練習・タイトルは試合のあとなら同じものを使う。読めないときは手で作る走りのまま。
  - 数字（node tests/dev/run_slip.mjs。着いている足の動く速さ÷走る速さの中央値。0 がすべらない）：1.6 m/s 0.63 → 0.27、2.4 m/s 0.21 → 0.13、3.2 m/s 0.94 → 0.16、4.2 m/s 0.56 → 0.25。混ぜている途中の 4.8 m/s は 0.26 → 0.40（短いあいだだけ）。6 m/s からは同じ。
    腰は 3〜6cm 低い（ひざを曲げた走り）。めり込み 0。kick.py（mo、パス 3.2・4.5 m/s、シュート 3.5 m/s）は軸足の固定・当たる位置・つま先が前と同じ。
  - 使わないもの（わけ）：
    - 全力の走り run_sprint：1周期 11 コマで歩幅が 2.63m（手で作る走りの 7.16 m/s の歩幅は 3.9m）。重ねると足が大きくすべる。左右の脚もそろっていない。
    - キック shot_r/l・pass_r/l：助走が歩くくらいの速さ（1〜3 m/s）で、振りが小さく振り抜きが低い（CMU の人はサッカー選手ではない）。手で作るシュート（§2.5 の決まり：大きな最後の一歩・逆の腕を開く・高い振り抜き）のほうが力強い。
      並べた画像：/mnt/project-files/run-kick/kick_hand_vs_cmu.jpg。使うなら、ボールの位置と足の甲を合わせる（当たる 0.36 秒前からでは最後の一歩で 0.9m 進む）作りが要る。
    - 止まる stop・切り返し cut_180：stop は 6.6 m/s から 1.2 秒・3.9m で止まる。試合の自分の選手は 0.6 秒・2.1m で止まる（2026-12-16、ゆうてぃー「すぐ止まれない」で速くした）ので、合わせると倍の速さになる。cut_180 も同じ。
  - 道具：lab.motions(ids)、tests/kick.py の mo と sp=、tests/dev/run_mo.py（横からのコマ撮り）・run_slip.mjs（数字）。kick.py は Noto のフォントがないときは wqy で画像を作る。
    clip.js の root つきの動きを lab で見るときは、毎コマ位置を戻してから update する（root は動きのはじめからのずれを足すので、戻さないと積み重なる。試合は毎コマ エンジンの位置を入れなおしている）。
  - 確かめたこと：smoke、watch・play（3機種）、setpiece・gk（15）、career_play、practice_motion、kick.py（mo とふつう）、試合をするのコマ撮り（自分が走る）。エンジンは変えていないので sim は前の結果のまま。
  - 残り：実機で、ゆっくり走る選手の見え方（ひざを曲げた走り）と、ジョグと速い走りが入れかわる 4.5〜5.1 m/s のところ。

- 試合のバランス：ブロック・オフサイド・1対1（2026-12-19、ブランチ claude/project-thread-kz303h → PR #56、Opus 5.5。§0 の 8。ゆうてぃー「優先順位は任せる。完成に向けて進めて」）：
  - 原因（main を数えた。tests/match_sim.mjs に「ブロック ◯%（シュートのうち）」を足した）：
    - ブロック 2.7%：シュートの道すじ（0.05 秒ごとの点。速いシュートでは 1.2m おき）の「点」と守備の選手の近さ（0.75m）だけを見ていて、点と点のあいだをすり抜けていた。
      さらに、AI はシュートの通り道に相手がいると見込みを 0.62 倍していて、空いたコースを待ってから打っていた（シュートの時に通り道の 3m 以内に守備がいないのが 5〜6 割）。
    - オフサイド 3.4/試合：6 割がクロス。AI はクロスの受け手がオフサイドの位置かを見ていなかった（パスは見ていた）。のこりはスルーパス（構えのあいだに受け手が前へ出る）で、これはそのまま。
    - 決断スロー（ボットで CF 0.65・WG 0.88 回/試合）：ゴールから 30m 以内でボールを運んだ場面の多くは、DF が「真正面の 2.5〜7.5m」の外（近すぎる・ななめ前）だった。
  - 直したこと（つまみは const.js の TUNE の最後：blockReach・laneStep・laneK）：
    - ブロック（engine.js の shoot）：道すじを線分で見る。体の正面（0.45m）を通れば 85%、それより遠くても、振りかぶり（0.3 秒。ダイレクト 0.15、ヘディングなし）を見てから 3.5 m/s で足を伸ばす（最大 2.0m＋0.45m）。
      遠いほど当たりにくい（0.78 → 0.28）、守備意識で ±。腰より上は 0.35m まで、1.9m より上は届かない。早く通るところの選手から順に決める。PK はなし、壁は前のまま（overWall）。
      1m より遠い所へ当てるときは、通り道へすべりこむ（blockSlide。出来事 'slide' の block で 3D はスライディングの動き。タックルにはしない。人が操作している選手とチュートリアルではすべらない）。
      守備の選手がさわったシュートは、枠の外へ飛んでいてもブロックと数える（評価点は枠外と同じ）。
    - シュートコースを切る（ai.js の defendAI）：自分のゴールから 30m 以内では、2人目（カバー）はボールとゴールのあいだの通り道の 5m 先に立つ（前は 6.5m 先から真ん中へ 15% ずらしていた）。
      寄せていない選手のうち、通り道にいちばん近い1人が通り道へ 2.5m まで寄る（laneStep）。AI のシュートの見込みの通り道の相手 1人ごとの割合は 0.62 → 0.95（laneK。混んでいても打つ）。
    - オフサイド（ai.js の offPos）：クロスの受け手もオフサイドの位置なら選ばない（見誤りはパスより多い 50%、1.6m）。パスはいままでどおり（25%）。
    - 決断スロー（duel.js の DUEL）：DF が前 1.8〜9m（前は 2.5〜7.5m。選んでいるあいだ DF はタックルしないので近くてよい）、横のずれ 3.0＋0.3×前の距離まで（前は 2.4＋0.25×前。ななめ前の DF とも向き合う）。
  - 結果（前後半4分。many 150・strength 1,200・shots 40・duel_sim 30〜40）：
    | | main | いま |
    |---|---|---|
    | 得点／試合 | 2.35 | 2.66 |
    | シュート／チーム（枠内） | 7.4（3.5） | 8.1（3.8） |
    | ブロック（シュートのうち） | 2.7%（0.4本/試合） | 11〜14%（1.8本/試合。箱の外 16%・箱の中 12%・ヘディング 10%） |
    | オフサイド／試合 | 3.4（クロス 2.1・スルーパス 1.0） | 1.9〜2.0（クロス 0.4・スルーパス 1.0） |
    | CK／試合 | 2.9 | 3.1 |
    | パス成功・反則・警告 | 75%・5.7・1.1 | 76%・5.8・1.4 |
    | 強い側（戦力差 6）勝ち・分け・負け | 52・19・29%（300試合） | 49・26・25%（1,200試合。仕様書は 50・25） |
    | 決断スロー（smart のボット）CF・WG | 0.65・0.88 回/試合 | 1.07・1.23 回/試合（勝負になったものの成功 55%・52%。スローは試合の 0.5%） |
    得点が増えたのは、クロスがオフサイドで消えなくなったため（ブロックとコースを切る守備のぶんで、2.9 から 2.66 に戻った）。評価点：GK 6.39・CB 6.53・CF 7.07。
    human_sim（bot CF）：自分あてのクロスが 1.7 → 0.6 本/試合（ボットは裏で待ってオフサイドの位置にいることが多い。AI がそこへ上げなくなった）、評価点 6.61。
  - 確かめたこと：match_sim many 150・strength 1,200（OFF=0,300,600,900）・check 100（止まり・エラー 0。2分ハーフで片方シュート 0 が 1試合）、setpiece_sim ai 80（CK 2.5・ゴール 13%、直接 FK 23%、PK 74%）・bot 20、
    human_sim（bot CF 20・easy SB 12・bot GK 20：止まり・エラー 0）、duel_sim smart CF・WG、career_live 9、tutorial_sim all、smoke、watch・setpiece（15）、duel（3機種）。
  - 残り：ブロックは 2 割にはとどかない（§0 の 14。攻めの AI が混んだ所からも打つ作りがいる）。オフサイドの目安は、シュートの数にくらべて J1 と同じくらいなら 2.2〜2.5（いまは少し下）。
    実機で、ブロックのすべりこみの見え方と、決断スローの出る回数（近い DF・ななめ前の DF でも出る）。

- タイトル画面とアイコン（2026-12-19、ブランチ claude/project-thread-gbslou → PR #57、Opus 5.5。ゆうてぃー「タイトル画面とアイコンを Gemini に作ってもらおうと思う」→「Gemini アプリから Neon に頼むことにした」「Nano Banana 3 と指定したい」）：
  - 流れ：Gemini アプリに title-spec/PROMPT_APP.md を貼る → 3つの案（title-spec/ai/concept*.jpg）→ ゆうてぃーが案1「翼」に決める → 直しの文を貼る → 見本の画像 A〜F（ai/deliverables_sheet.jpg）。SVG のコードと打った文の記録は返ってこなかったので、ソーイが描き直した（ai/PROMPTS.md）。
  - 規約（title-spec/LICENSES.md）：Google 利用規約（2026-07-30）は、作った絵の持ち主を Google が主張しない。AI の学習に使う・人が作ったように見せるのはだめ → 設定のクレジットに「画像生成 AI（Google Gemini・Nano Banana 3）で作った案をもとに作成」。画像生成 AI の絵そのものはゲームに入れていない。
  - ロゴ（scripts/title/build_title.py → src/assets/title-logo.svg、18.6KB）：左右対称の翼（羽根 4 枚。曲がった帯を数式で。金のふちに白、いちばん下にライムの細い線）、LEGEND / ROAD は Oswald 700 を輪郭に（outline_text.py。文字のままと重ねてずれなし）、小見出し「J1 CAREER MODE ★」は金。
  - アイコン（public/icons/）：濃紺の地、奥へ細くなる道（金のふち・白い中央の線）、道の先の金の星、手前に大きなボール。29pt（58px）でも道とボールがわかる。maskable は 78% に縮めて道を下までのばす。
  - 画面（title.js・style.css）：音のボタン → ロゴ（横は画面の 86%・最大 340px、縦は画面の 19% まで）→ タグラインの帯（両はしが消える濃紺）→ あいている所 → ボタン（新しく始める・続きから・2×2。殿堂は金でトロフィー、設定は歯車。SE は 56・50・44px、ほかは 64・54・48px）→ 版。ホーム画面への追加の案内はボタンの上（並びの中）。
  - 3D（scenes.js の 'title'）：title.js がタグラインとボタンのあいだの枠を渡し、選手の全身（2.0m）が枠の 84% に入る距離・視野 50° で真後ろの少し右から。ボールは右足の少し前。はじめて開いたときだけ 1.2 秒で寄る（scene.intro）。選手が画面の左に寄ってボタンに隠れていたのを直した。
  - はじめの演出（CSS の transform と opacity だけ、fill は backwards）：文字 → 翼が開く → 小見出し → タグライン → 金の光が文字の上を走る → ボタンが下から順に。1.2 秒まで、出ているあいだも押せる。2回目は 0.25 秒、「視差効果を減らす」では演出なし。
  - 確かめたこと：tests/title_ui.py（3機種 ALL OK。選手の高さ SE 136・15 181・Max 242px）、tests/icon_check.py、smoke、uishots（3機種）、face_ui（3機種）、設定のクレジット。前と後は title-spec/shots/。くわしくは title-spec/REPORT.md。
  - 残り：実機で、ホーム画面のアイコンの見え方（60pt・29pt、明るい壁紙・暗い壁紙）、はじめの演出のなめらかさ、選手の見え方。ブラウザで追加の案内が出ているあいだは、SE で選手が小さい（41px）。
