// 背中の名前（ユニフォームの背中に入る英字）。three.js も JSON も読まない（node のテストでも使う）
// - 実在の選手：Jリーグ公式の英語表記の大文字の部分（scripts/build_data.py が players.json の back に入れる。名は en から）
// - 架空の名前（エディットの「まとめて架空」・ゲームの中の新人）：下の表の読み
// - エディットで直した名前：カタカナ・ひらがなはローマ字に。漢字は表にある名字だけ（なければ空。エディットで背中の表記を入れられる）
// - 同じクラブに同じ背中の選手がいるときは、名の頭文字をつける（「Y.SUZUKI」）。頭文字も同じなら、背番号の小さいほうはそのまま

// 架空の名字と名の読み（edit.js の FAM・GIV と career/season.js の FAM・GIV）
const FAM = {
  青山: 'AOYAMA', 赤井: 'AKAI', 秋元: 'AKIMOTO', 浅野: 'ASANO', 天野: 'AMANO', 荒木: 'ARAKI', 有村: 'ARIMURA', 飯田: 'IIDA', 池上: 'IKEGAMI', 石原: 'ISHIHARA',
  泉: 'IZUMI', 市川: 'ICHIKAWA', 今井: 'IMAI', 岩崎: 'IWASAKI', 上田: 'UEDA', 内田: 'UCHIDA', 大石: 'OISHI', 大野: 'ONO', 岡本: 'OKAMOTO', 小野寺: 'ONODERA',
  尾崎: 'OZAKI', 片山: 'KATAYAMA', 金子: 'KANEKO', 川島: 'KAWASHIMA', 菊地: 'KIKUCHI', 北村: 'KITAMURA', 工藤: 'KUDO', 久保田: 'KUBOTA', 栗原: 'KURIHARA', 小島: 'KOJIMA',
  小松: 'KOMATSU', 酒井: 'SAKAI', 桜井: 'SAKURAI', 島田: 'SHIMADA', 白石: 'SHIRAISHI', 杉山: 'SUGIYAMA', 関: 'SEKI', 高木: 'TAKAGI', 竹内: 'TAKEUCHI', 田村: 'TAMURA',
  千葉: 'CHIBA', 辻: 'TSUJI', 土屋: 'TSUCHIYA', 寺田: 'TERADA', 徳永: 'TOKUNAGA', 中川: 'NAKAGAWA', 中野: 'NAKANO', 永井: 'NAGAI', 西田: 'NISHIDA', 野口: 'NOGUCHI',
  橋口: 'HASHIGUCHI', 服部: 'HATTORI', 浜田: 'HAMADA', 原: 'HARA', 平野: 'HIRANO', 福田: 'FUKUDA', 藤井: 'FUJII', 古川: 'FURUKAWA', 星野: 'HOSHINO', 堀: 'HORI',
  前川: 'MAEKAWA', 松井: 'MATSUI', 丸山: 'MARUYAMA', 三浦: 'MIURA', 水野: 'MIZUNO', 宮本: 'MIYAMOTO', 村田: 'MURATA', 望月: 'MOCHIZUKI', 森田: 'MORITA', 安田: 'YASUDA',
  矢野: 'YANO', 柳: 'YANAGI', 山内: 'YAMAUCHI', 横山: 'YOKOYAMA', 吉川: 'YOSHIKAWA', 若林: 'WAKABAYASHI', 和田: 'WADA', 渡部: 'WATANABE', 大塚: 'OTSUKA', 川口: 'KAWAGUCHI',
  佐藤: 'SATO', 鈴木: 'SUZUKI', 高橋: 'TAKAHASHI', 田中: 'TANAKA', 伊藤: 'ITO', 渡辺: 'WATANABE', 山本: 'YAMAMOTO', 中村: 'NAKAMURA', 小林: 'KOBAYASHI', 加藤: 'KATO',
  吉田: 'YOSHIDA', 山田: 'YAMADA', 佐々木: 'SASAKI', 山口: 'YAMAGUCHI', 松本: 'MATSUMOTO', 井上: 'INOUE', 木村: 'KIMURA', 林: 'HAYASHI', 斎藤: 'SAITO', 清水: 'SHIMIZU',
  山崎: 'YAMAZAKI', 森: 'MORI', 池田: 'IKEDA', 橋本: 'HASHIMOTO', 阿部: 'ABE', 石川: 'ISHIKAWA', 山下: 'YAMASHITA', 中島: 'NAKAJIMA', 石井: 'ISHII', 小川: 'OGAWA',
  前田: 'MAEDA', 岡田: 'OKADA', 長谷川: 'HASEGAWA', 藤田: 'FUJITA', 後藤: 'GOTO', 近藤: 'KONDO', 村上: 'MURAKAMI', 遠藤: 'ENDO', 青木: 'AOKI', 坂本: 'SAKAMOTO',
};
// 名は頭文字だけ使う（同じ名字が同じクラブにいるとき）
const GIV = {
  晃: 'Akira', 旭: 'Asahi', 篤: 'Atsushi', 彩斗: 'Ayato', 一真: 'Kazuma', 岳: 'Gaku', 和真: 'Kazuma', 奏: 'Kanade', 叶夢: 'Kanamu', 克也: 'Katsuya',
  寛太: 'Kanta', 公平: 'Kohei', 航大: 'Kodai', 康介: 'Kosuke', 恒: 'Hisashi', 湊斗: 'Minato', 朔: 'Saku', 聡: 'Satoshi', 志門: 'Shimon', 修平: 'Shuhei',
  俊: 'Shun', 翔吾: 'Shogo', 新: 'Arata', 仁: 'Jin', 翼: 'Tsubasa', 惺: 'Sei', 蒼真: 'Soma', 大悟: 'Daigo', 大地: 'Daichi', 拓真: 'Takuma',
  健: 'Ken', 尚吾: 'Shogo', 剛: 'Tsuyoshi', 哲平: 'Teppei', 透: 'Toru', 直也: 'Naoya', 永遠: 'Towa', 昇: 'Noboru', 一颯: 'Issa', 颯: 'Hayate',
  春樹: 'Haruki', 光希: 'Koki', 秀人: 'Hideto', 大河: 'Taiga', 博: 'Hiroshi', 風太: 'Futa', 誠: 'Makoto', 雅: 'Masashi', 学: 'Manabu', 湊: 'Minato',
  稔: 'Minoru', 保: 'Tamotsu', 康平: 'Kohei', 勇気: 'Yuki', 悠人: 'Yuto', 雄大: 'Yudai', 佑: 'Tasuku', 洋平: 'Yohei', 頼: 'Rai', 凌太: 'Ryota',
  大輝: 'Daiki', 颯太: 'Sota', 蓮: 'Ren', 陸: 'Riku', 悠真: 'Yuma', 大和: 'Yamato', 陽翔: 'Haruto', 海斗: 'Kaito', 翔太: 'Shota', 拓海: 'Takumi',
  健太: 'Kenta', 優斗: 'Yuto', 亮: 'Ryo', 駿: 'Shun', 輝: 'Hikaru', 隼人: 'Hayato', 涼介: 'Ryosuke', 直樹: 'Naoki', 航: 'Wataru', 光: 'Hikaru',
  樹: 'Itsuki', 慎也: 'Shinya', 和也: 'Kazuya', 晴: 'Haru', 凌: 'Ryo', 奏太: 'Sota', 大翔: 'Hiroto', 悠斗: 'Yuto', 蒼: 'Ao', 瑛太: 'Eita',
  遼: 'Ryo', 圭: 'Kei', 匠: 'Takumi', 琉生: 'Ryusei', 快: 'Kai', 迅: 'Jin', 凪: 'Nagi', 泰成: 'Taisei',
};
// 架空の外国籍の選手（edit.js の KF・KL）。背中は名字（KL）
const KANA_FOREIGN = {
  アドリアン: 'ADRIAN', アンドレ: 'ANDRE', イゴール: 'IGOR', ヴィトール: 'VITOR', エドゥ: 'EDU', エリック: 'ERIC', カイオ: 'CAIO', ギリェルメ: 'GUILHERME', クレベル: 'KLEBER', ジョアン: 'JOAO',
  セルジオ: 'SERGIO', ダニーロ: 'DANILO', ティアゴ: 'TIAGO', ネルソン: 'NELSON', ファビオ: 'FABIO', フェリペ: 'FELIPE', ブルーノ: 'BRUNO', ヘナン: 'RENAN', マルコス: 'MARCOS', ラウル: 'RAUL',
  アウベス: 'ALVES', アラウージョ: 'ARAUJO', カルドーゾ: 'CARDOSO', コスタ: 'COSTA', ゴメス: 'GOMES', サントス: 'SANTOS', シウバ: 'SILVA', ソウザ: 'SOUZA', 'ダ ロシャ': 'DA ROCHA', ディアス: 'DIAS',
  ナシメント: 'NASCIMENTO', ネヴェス: 'NEVES', バローゾ: 'BARROSO', フェレイラ: 'FERREIRA', ペレイラ: 'PEREIRA', メロ: 'MELO', モラエス: 'MORAES', ヒベイロ: 'RIBEIRO', ロペス: 'LOPES', ヴィエイラ: 'VIEIRA',
};
export const FAM_ROMA = FAM, GIV_ROMA = GIV, FOREIGN_ROMA = KANA_FOREIGN;

// カタカナ（ひらがなも）→ ローマ字（ヘボン式。長音は書かない：オオノ→ONO、サトウ→SATO。J リーグの表記と同じ）
const K1 = {
  ア: 'A', イ: 'I', ウ: 'U', エ: 'E', オ: 'O', カ: 'KA', キ: 'KI', ク: 'KU', ケ: 'KE', コ: 'KO', サ: 'SA', シ: 'SHI', ス: 'SU', セ: 'SE', ソ: 'SO',
  タ: 'TA', チ: 'CHI', ツ: 'TSU', テ: 'TE', ト: 'TO', ナ: 'NA', ニ: 'NI', ヌ: 'NU', ネ: 'NE', ノ: 'NO', ハ: 'HA', ヒ: 'HI', フ: 'FU', ヘ: 'HE', ホ: 'HO',
  マ: 'MA', ミ: 'MI', ム: 'MU', メ: 'ME', モ: 'MO', ヤ: 'YA', ユ: 'YU', ヨ: 'YO', ラ: 'RA', リ: 'RI', ル: 'RU', レ: 'RE', ロ: 'RO', ワ: 'WA', ヲ: 'O', ン: 'N',
  ガ: 'GA', ギ: 'GI', グ: 'GU', ゲ: 'GE', ゴ: 'GO', ザ: 'ZA', ジ: 'JI', ズ: 'ZU', ゼ: 'ZE', ゾ: 'ZO', ダ: 'DA', ヂ: 'JI', ヅ: 'ZU', デ: 'DE', ド: 'DO',
  バ: 'BA', ビ: 'BI', ブ: 'BU', ベ: 'BE', ボ: 'BO', パ: 'PA', ピ: 'PI', プ: 'PU', ペ: 'PE', ポ: 'PO', ヴ: 'VU',
  ァ: 'A', ィ: 'I', ゥ: 'U', ェ: 'E', ォ: 'O',
};
const K2 = {
  キャ: 'KYA', キュ: 'KYU', キョ: 'KYO', シャ: 'SHA', シュ: 'SHU', ショ: 'SHO', シェ: 'SHE', チャ: 'CHA', チュ: 'CHU', チョ: 'CHO', チェ: 'CHE', ニャ: 'NYA', ニュ: 'NYU', ニョ: 'NYO',
  ヒャ: 'HYA', ヒュ: 'HYU', ヒョ: 'HYO', ミャ: 'MYA', ミュ: 'MYU', ミョ: 'MYO', リャ: 'RYA', リュ: 'RYU', リョ: 'RYO', ギャ: 'GYA', ギュ: 'GYU', ギョ: 'GYO',
  ジャ: 'JA', ジュ: 'JU', ジョ: 'JO', ジェ: 'JE', ビャ: 'BYA', ビュ: 'BYU', ビョ: 'BYO', ピャ: 'PYA', ピュ: 'PYU', ピョ: 'PYO',
  ファ: 'FA', フィ: 'FI', フェ: 'FE', フォ: 'FO', ティ: 'TI', ディ: 'DI', デュ: 'DYU', トゥ: 'TU', ドゥ: 'DU', ウィ: 'WI', ウェ: 'WE', ウォ: 'WO',
  ヴァ: 'VA', ヴィ: 'VI', ヴェ: 'VE', ヴォ: 'VO', ツァ: 'TSA', イェ: 'YE',
};
export function kanaToRoma(s) {
  const t = String(s).replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
  let out = '', i = 0, sokuon = false, n = false;   // n：直前がン
  while (i < t.length) {
    const two = t.slice(i, i + 2), one = t[i];
    let r = K2[two]; if (r) i += 2; else { r = K1[one]; i += 1; }
    if (one === 'ッ') { sokuon = true; continue; }
    if (one === 'ー') continue;   // 長音は書かない
    if (r == null) { if (/[\s・＝=]/.test(one)) { out += ' '; n = false; continue; } return null; }   // カナでない字（漢字など）
    if (n && /^[BMP]/.test(r)) out = out.slice(0, -1) + 'M';   // ン＋バ行・パ行・マ行は M（ホンマ→HOMMA、サンペイ→SAMPEI）
    if (sokuon) { out += r.startsWith('CH') ? 'T' : r[0]; sokuon = false; }
    out += r; n = one === 'ン';
  }
  // 長い母音をつめる（オウ・オオ→O、ウウ→U。J リーグの表記と同じ）
  return out.replace(/OU/g, 'O').replace(/OO/g, 'O').replace(/UU/g, 'U').trim();
}

// 名前（「姓 名」）→ { back, ini }。読めなければ null
export function backFromName(name) {
  const s = String(name || '').trim().replace(/\s+/g, ' ');
  if (!s) return null;
  if (KANA_FOREIGN[s.split(' ').slice(1).join(' ')] || KANA_FOREIGN[s.split(' ')[0]]) {
    const [f, ...l] = s.split(' '), last = l.join(' ');
    const back = KANA_FOREIGN[last] || kanaToRoma(last) || KANA_FOREIGN[f];
    return back ? { back, ini: (KANA_FOREIGN[f] || kanaToRoma(f) || '')[0] || '' } : null;
  }
  const [fam, ...g] = s.split(' '), giv = g.join(' ');
  const back = FAM[fam] || kanaToRoma(fam);
  if (!back) return null;
  const gi = GIV[giv] || (giv ? kanaToRoma(giv) : '') || '';
  return { back: back.replace(/[^A-Z .'-]/g, ''), ini: gi ? gi[0].toUpperCase() : '' };
}

// 自分の選手の背中：選手作成で入れた表記。なければ名前から（カナ・表の名字）
export const backOfMe = (me) => cleanBack(me?.back).trim() || backFromName([me?.last, me?.first].filter(Boolean).join(' '))?.back || '';

// 公式の英語表記（「HAYAKAWA Tomoki」）の名の頭文字。外国籍の選手（ぜんぶ大文字）は、姓だけにしたときだけ最初の語の頭文字（「MITCHELL DUKE」→ M）
export const iniOf = (en, back = '') => {
  const ws = String(en || '').split(' ').filter(Boolean), low = ws.find((w) => !/^[A-Z][A-Z'.-]*$/.test(w));
  return low ? low[0].toUpperCase() : back && ws.length > 1 && ws.join(' ') !== back ? ws[0][0] : '';
};

// 背中の英字として使える形にする（入力欄・エディット）：全角を半角に、大文字に、英字・空白・ピリオド・ハイフンだけ、15文字まで（公式の表記のいちばん長い背中は 15 文字）
export const cleanBack = (v) => String(v || '').replace(/[Ａ-Ｚａ-ｚ．－　]/g, (c) => (c === '　' ? ' ' : String.fromCharCode(c.charCodeAt(0) - 0xfee0))).toUpperCase().replace(/[^A-Z .\-]/g, '').replace(/\s+/g, ' ').slice(0, 15);

// クラブの中で同じ背中が重なったら、名の頭文字をつける（p.back0＝もとの背中、p.ini＝名の頭文字 → p.back）
export function clubBacks(players) {
  const by = new Map();
  for (const p of players) {
    if (p.back0 == null) { p.back0 = p.back || ''; p.ini = p.ini ?? iniOf(p.en, p.back); }   // エディットを通していないデータ（node のテスト）は公式の表記のまま
    if (p.backFixed) { p.back = p.back0; continue; }   // エディットで入れた表記はそのまま
    const k = `${p.club}|${p.back0 || ''}`; if (!by.has(k)) by.set(k, []); by.get(k).push(p);
  }
  for (const [, ps] of by) {
    if (ps.length < 2 || !ps[0].back0) { for (const p of ps) p.back = p.back0 || ''; continue; }
    const byIni = new Map(); for (const p of ps) { const k = p.ini || ''; if (!byIni.has(k)) byIni.set(k, []); byIni.get(k).push(p); }
    for (const [ini, qs] of byIni) {
      qs.sort((a, b) => (a.num ?? 99) - (b.num ?? 99));
      // 頭文字でも分けられない（同じ読みの名）ときは、背番号の小さいほうはそのまま
      qs.forEach((p, i) => { p.back = ini && !(qs.length > 1 && i === 0) ? `${ini}.${p.back0}` : p.back0; });
    }
  }
  return players;
}
