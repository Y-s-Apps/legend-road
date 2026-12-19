# LEGEND ROAD（仮）フェーズ1：クラブ・選手データを作る
# 入力: data/raw/<slug>.csv（Jリーグ公式サイトの選手一覧）、data/raw/flab/*.csv・flab100/*.csv（Football LAB の選手データ）
# 出力: data/out/clubs.json, players.json, cup_clubs.json, 選手データ_確認用.xlsx
import csv, json, hashlib, os, datetime, re, glob, math, statistics
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'data', 'raw')
OUT = os.path.join(ROOT, 'src', 'data')
XLSX_DIR = os.path.join(ROOT, 'data')
os.makedirs(OUT, exist_ok=True)
SEASON_START = datetime.date(2026, 8, 1)

# ---- J1 20クラブ（色はクラブカラー、戦力・スタイル・布陣はソーイの推定の初期値） ----
CLUBS = [
 # slug, 名前, 略称, ホームタウン, 色1, 色2, 戦力, スタイル, 布陣
 ('kashima','鹿島アントラーズ','鹿島','茨城県鹿嶋市など','#B0122C','#1B2A4A',78,'バランス','4-4-2'),
 ('mito','水戸ホーリーホック','水戸','茨城県水戸市など','#1C3F94','#FFFFFF',66,'ハイプレス','4-4-2'),
 ('urawa','浦和レッズ','浦和','埼玉県さいたま市','#E60012','#111111',74,'バランス','4-2-3-1'),
 ('chiba','ジェフユナイテッド千葉','千葉','千葉県千葉市・市原市','#FFD400','#00733E',66,'ハイプレス','4-4-2'),
 ('kashiwa','柏レイソル','柏','千葉県柏市','#FFE100','#111111',76,'ポゼッション','3-4-2-1'),
 ('ftokyo','FC東京','FC東京','東京都','#1B3C8D','#D7000F',73,'バランス','4-4-2'),
 ('tokyov','東京ヴェルディ','東京V','東京都','#00874A','#FFFFFF',69,'ハイプレス','3-4-2-1'),
 ('machida','FC町田ゼルビア','町田','東京都町田市','#0B3B8C','#C9A227',76,'ハイプレス','3-4-2-1'),
 ('kawasakif','川崎フロンターレ','川崎F','神奈川県川崎市','#2B8ACD','#111111',75,'ポゼッション','4-2-3-1'),
 ('yokohamafm','横浜F・マリノス','横浜FM','神奈川県横浜市など','#0050A0','#E60012',72,'ポゼッション','4-3-3'),
 ('shimizu','清水エスパルス','清水','静岡県静岡市','#F39800','#14284B',69,'バランス','3-4-2-1'),
 ('nagoya','名古屋グランパス','名古屋','愛知県名古屋市など','#D7000F','#F5B800',71,'カウンター','3-4-2-1'),
 ('kyoto','京都サンガF.C.','京都','京都府京都市など','#5B2C83','#FFFFFF',74,'ハイプレス','4-3-3'),
 ('gosaka','ガンバ大阪','G大阪','大阪府吹田市など','#0050A0','#111111',73,'ポゼッション','4-2-3-1'),
 ('cosaka','セレッソ大阪','C大阪','大阪府大阪市など','#E4007F','#14284B',72,'ポゼッション','4-2-3-1'),
 ('kobe','ヴィッセル神戸','神戸','兵庫県神戸市','#8B0026','#111111',77,'ハイプレス','4-3-3'),
 ('okayama','ファジアーノ岡山','岡山','岡山県岡山市など','#A6192E','#14284B',68,'カウンター','3-4-2-1'),
 ('hiroshima','サンフレッチェ広島','広島','広島県広島市','#5C2D91','#FFFFFF',77,'ハイプレス','3-4-2-1'),
 ('fukuoka','アビスパ福岡','福岡','福岡県福岡市','#00205B','#B5B5B5',70,'カウンター','3-4-2-1'),
 ('nagasaki','V・ファーレン長崎','長崎','長崎県長崎市など','#F08300','#004EA2',68,'バランス','4-4-2'),
]

# ---- クラブ補正（±3まで）：実際の成績から計算。決め打ちの「戦力」は使わない ----
# 2025 J1 最終勝点（38試合）。横浜FM・名古屋・東京Vは15〜17位で勝点は概算。昇格3クラブは対象外
PTS2025 = dict(kashima=76,kashiwa=75,kyoto=68,hiroshima=68,kobe=64,machida=60,urawa=59,kawasakif=57,gosaka=57,
               cosaka=52,ftokyo=50,fukuoka=48,okayama=45,shimizu=44,yokohamafm=43,nagoya=43,tokyov=43)
# 2026 J1百年構想リーグ 最終順位
RANK100 = dict(kobe=1,kashima=2,cosaka=3,ftokyo=4,machida=5,nagoya=6,hiroshima=7,kawasakif=8,gosaka=9,tokyov=10,
               okayama=11,urawa=12,yokohamafm=13,shimizu=14,kashiwa=15,kyoto=16,nagasaki=17,mito=18,fukuoka=19,chiba=20)
# 26/27 J1 順位表（2026年12月中旬、勝点・試合数）
NOW = dict(ftokyo=(44,19),kashiwa=(38,18),machida=(37,18),hiroshima=(35,19),kobe=(33,18),yokohamafm=(31,19),
           kawasakif=(31,19),okayama=(26,19),kashima=(25,18),urawa=(24,19),nagoya=(23,19),kyoto=(22,18),chiba=(22,19),
           shimizu=(22,19),mito=(20,19),gosaka=(19,18),cosaka=(19,19),tokyov=(18,19),nagasaki=(15,19),fukuoka=(8,19))
def club_adj(slug):
    c = max(-1, min(1, (NOW[slug][0] / NOW[slug][1] - 1.37) / 0.8))
    h = 1 - (RANK100[slug] - 1) / 9.5
    if slug in PTS2025:
        l = max(-1, min(1, (PTS2025[slug] / 38 - 1.37) / 0.63))
        return 3.0 * (0.65 * c + 0.15 * h + 0.2 * l)   # 今季を重く（半期たったので）
    return 3.0 * (0.75 * c + 0.15 * h - 0.1)

# 実績のある選手への上乗せ（最大+3。ソーイの判断・エディットで調整可）
STAR = {
 '早川 友基':3,'鈴木 優磨':3,'レオ セアラ':3,'植田 直通':2,'柴崎 岳':1,'三竿 健斗':1,
 '西川 周作':2,'マテウス サヴィオ':3,'渡邊 凌磨':2,'金子 拓郎':1,
 '小泉 佳穂':2,'細谷 真大':3,'古賀 太陽':2,'久保 藤次郎':1,
 '長友 佑都':2,'森重 真人':1,'アレクサンダー ショルツ':3,'キム スンギュ':2,'長倉 幹樹':1,'室屋 成':1,
 '昌子 源':2,'相馬 勇紀':3,'谷 晃生':2,'望月 ヘンリー海輝':2,'小川 航基':2,'西村 拓真':1,
 '脇坂 泰斗':3,'伊藤 達哉':2,'マルシーニョ':2,'家長 昭博':2,'大島 僚太':1,'山本 悠樹':1,
 '喜田 拓也':2,'天野 純':2,'谷村 海那':2,'ジョルディ クルークス':2,'ジェイソン キニョーネス':2,'宮市 亮':1,'朴 一圭':2,
 '稲垣 祥':3,'シュミット ダニエル':2,'藤井 陽也':2,'マテウス カストロ':2,'森島 司':1,
 'ラファエル エリアス':3,'鈴木 義宜':1,'福岡 慎平':1,
 '宇佐美 貴史':3,'中谷 進之介':2,'半田 陸':2,'イッサム ジェバリ':1,'一森 純':1,
 '香川 真司':3,'中村 航輔':2,'田中 駿汰':2,'ルーカス フェルナンデス':2,
 '大迫 勇也':3,'武藤 嘉紀':3,'酒井 高徳':2,'権田 修一':2,'井手口 陽介':1,'山川 哲史':2,'マテウス トゥーレル':2,
 '大迫 敬介':3,'荒木 隼人':2,'川辺 駿':2,'佐々木 翔':1,'塩谷 司':1,'浅野 拓磨':2,'鈴木 章斗':1,
 '江坂 任':2,'立田 悠悟':1,'山口 蛍':2,'チアゴ サンタナ':1,'マテウス ジェズス':1,
 '北川 航也':1,'オ セフン':1,'染野 唯月':1,'森田 晃樹':1,'マテウス':1,'ジャーメイン 良':1,
 '渡邉 新太':1,'田口 泰士':1,'永石 拓海':1,
}

FIELD_ATTRS = ['spd','acc','sta','phy','jmp','drb','ctl','spa','lpa','sht','pow','hed','crv','def','tkl','off','cmp']
GK_ATTRS = ['gkr','gkc','gko','gkp','gkk']
ATTR_JA = {'spd':'スピード','acc':'加速','sta':'スタミナ','phy':'フィジカル','jmp':'ジャンプ','drb':'ドリブル',
 'ctl':'ボールコントロール','spa':'ショートパス','lpa':'ロングパス','sht':'シュート','pow':'キック力','hed':'ヘディング',
 'crv':'カーブ','def':'守備意識','tkl':'ボール奪取','off':'攻撃センス','cmp':'落ち着き',
 'gkr':'GK反応','gkc':'GKキャッチ','gko':'GK飛び出し','gkp':'GKポジショニング','gkk':'GKキック'}

# ポジション別のテンプレート（総合力からの差）
T = {
 'CB': dict(spd=-6,acc=-6,sta=0,phy=6,jmp=6,drb=-14,ctl=-8,spa=-4,lpa=-2,sht=-20,pow=-4,hed=6,crv=-14,def_=8,tkl=8,off=-16,cmp=0),
 'SB': dict(spd=4,acc=4,sta=6,phy=-2,jmp=-4,drb=-4,ctl=-2,spa=0,lpa=0,sht=-14,pow=-4,hed=-6,crv=0,def_=4,tkl=4,off=-2,cmp=-2),
 'DMF':dict(spd=-4,acc=-4,sta=6,phy=4,jmp=0,drb=-6,ctl=0,spa=4,lpa=4,sht=-8,pow=0,hed=-2,crv=-4,def_=6,tkl=6,off=-4,cmp=2),
 'CMF':dict(spd=-2,acc=0,sta=6,phy=0,jmp=-4,drb=-2,ctl=2,spa=6,lpa=4,sht=-4,pow=0,hed=-6,crv=0,def_=0,tkl=0,off=2,cmp=2),
 'OMF':dict(spd=2,acc=4,sta=0,phy=-6,jmp=-8,drb=6,ctl=6,spa=4,lpa=0,sht=0,pow=-2,hed=-10,crv=4,def_=-14,tkl=-12,off=6,cmp=0),
 'WG': dict(spd=8,acc=8,sta=0,phy=-6,jmp=-8,drb=6,ctl=2,spa=-2,lpa=-6,sht=2,pow=0,hed=-10,crv=2,def_=-18,tkl=-16,off=6,cmp=-2),
 'SS': dict(spd=2,acc=4,sta=-2,phy=-2,jmp=-4,drb=4,ctl=4,spa=0,lpa=-6,sht=4,pow=0,hed=-4,crv=0,def_=-18,tkl=-16,off=8,cmp=2),
 'CF': dict(spd=-2,acc=-2,sta=-4,phy=6,jmp=4,drb=-4,ctl=0,spa=-6,lpa=-10,sht=6,pow=6,hed=6,crv=-6,def_=-20,tkl=-18,off=8,cmp=4),
}

def h(s, salt=''):
    return int(hashlib.md5((s + salt).encode()).hexdigest(), 16)

def noise(s, salt, amp):
    return (h(s, salt) % (2 * amp + 1)) - amp

def clamp(v, lo=25, hi=95):
    return max(lo, min(hi, int(round(v))))

def age_on(dob):
    y, m, d = map(int, dob.split('/'))
    b = datetime.date(y, m, d)
    a = SEASON_START.year - b.year - ((SEASON_START.month, SEASON_START.day) < (b.month, b.day))
    return a

def detail_pos(pos, height, gpa, name):
    if pos == 'GK':
        return 'GK'
    if pos == 'DF':
        return 'CB' if height >= 181 else 'SB'
    if pos == 'MF':
        if height >= 179:
            return 'DMF'
        if height <= 170 or gpa >= 0.2:
            return 'OMF'
        return 'CMF' if h(name, 'mf') % 2 else 'DMF'
    if height >= 183:
        return 'CF'
    if height <= 172:
        return 'WG'
    return 'SS' if gpa < 0.3 else 'CF'

def num(v):
    return int(v) if v not in ('-', '', None) else 0

# ---- 実際の試合データ（Football LAB の「選手データ」） ----
# 今季（2026/27 J1、12月中旬まで）と、その前の2026特別大会（百年構想リーグ）。どちらもシーズン合計。
# CBP（チャンスビルディングポイント）＝ゴールの可能性を高めたプレーを点数にしたもの。項目ごとに 90分あたりへ直して使う。
FLAB = os.path.join(RAW, 'flab')
FLAB100 = os.path.join(RAW, 'flab100')
CATS = ['攻撃', 'パス', 'クロス', 'ドリブル', 'パスレシーブ', 'シュート', 'ゴール', '奪取', '守備', 'セーブ']
CUR_ONLY = {'パス', 'クロス', 'ドリブル'}     # 特別大会は取っていない項目
OLD_W = 0.5                                  # 特別大会の重み（今季が半期たったので、今季を重く）
AMBIG = {'エドゥアルド'}                      # 同名の別人がいる名前は、同じクラブの記録だけ使う

def key(s):
    return re.sub(r'[\s　・]+', '', s)

def fnum(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0

def load_flab(d):
    out = {}
    for f in sorted(glob.glob(os.path.join(d, '*.csv'))):
        club = os.path.basename(f)[:-4]
        for r in csv.DictReader(open(f, encoding='utf-8')):
            out.setdefault(key(r['選手名']), []).append((club, r))
    return out

CUR, OLD = load_flab(FLAB), load_flab(FLAB100)
OLD_G = {}
for rows in OLD.values():
    for club, r in rows:
        OLD_G[club] = max(OLD_G.get(club, 18), math.ceil(fnum(r['出場時間']) / 90))

def gather(db, k, club):
    rows = db.get(k, [])
    if k in AMBIG:
        rows = [x for x in rows if x[0] == club]
    if not rows:
        return None
    t = dict(min=0.0, apps=0, starts=0, clubs=[x[0] for x in rows], **{c: 0.0 for c in CATS})
    for _, r in rows:
        t['min'] += fnum(r['出場時間'])
        t['apps'] += int(fnum(r.get('出場')))
        t['starts'] += int(fnum(r.get('先発')))
        for c in CATS:
            t[c] += fnum(r.get(c))
    return t

# ---- 代表歴（期待値の根拠）。JFA・Jリーグ公式の発表から ----
YOUTH_EVENTS = {
    'U-21 アジア大会2026': ['ピサノアレックス幸冬堀尾', '荒木琉偉', '永野修都', '森壮一朗', '大関友翔', '保田堅心', '中島洋太朗', '嶋本悠大', '横山夢樹'],
    'U-23 アジア杯2026': ['荒木琉偉', '関富貫太', '永野修都', '森壮一朗', '大関友翔', '小倉幸成', '嶋本悠大', '横山夢樹'],
    'U-22 アジア杯予選2025': ['稲垣篤志'],
    'U-20 W杯2025': ['中村圭佑', 'ピサノアレックス幸冬堀尾', '荒木琉偉', '森壮一朗', '大関友翔', '平賀大空', '小倉幸成', '横山夢樹', '中島洋太朗', '神田奏真'],
    'U-19 北中米遠征2026': ['萩裕陽', '鈴木楓', '大川佑梧', '林駿佑', '濱﨑健斗', '長璃喜', '仲山獅恩', '徳村楓大', '姫野誠', '徳田誉', '尾谷ディヴァインチネドゥ', '吉田湊海'],
    'U-19 モーリスレベロ2026': ['小川煌', '関德晴'],
    'U-17 W杯2025': ['藤井翔大', '元砂晏翔仁ウデンバ', '小林志紋', '野口蓮斗', '平島大悟', '姫野誠', '長南開史', '和田武士', '吉田湊海', '倉橋幸暉', '田中義峯', '藤田明日翔'],
}
YOUTH_TIER = {'U-21 アジア大会2026': 2, 'U-23 アジア杯2026': 2, 'U-20 W杯2025': 2, 'U-22 アジア杯予選2025': 1,
              'U-19 北中米遠征2026': 1, 'U-19 モーリスレベロ2026': 1, 'U-17 W杯2025': 1}
YOUTH = {}
for ev, ns in YOUTH_EVENTS.items():
    for n in ns:
        YOUTH.setdefault(n, []).append(ev)
SENIOR = {'早川友基': '2026', '中野就斗': '2026', '相馬勇紀': '2026', '小川航基': '2026',
          '大迫敬介': '2025', '長友佑都': '2025', '望月ヘンリー海輝': '2025', '荒木隼人': '2025',
          '細谷真大': '2025', '大関友翔': '2025'}

def expectation(k, age, hg):
    """出場が少ない若手の「期待値」（0〜1）。世代別代表、A代表、アカデミーからの早期昇格"""
    e, why = 0.0, []
    evs = YOUTH.get(k, [])
    if evs:
        best = max(YOUTH_TIER[x] for x in evs)
        e = (0.75 if best == 2 else 0.6) + 0.12 * (len(evs) - 1)
        why.append('世代別代表（' + '・'.join(evs) + '）')
    if k in SENIOR:
        e = max(e, 0.9)
        why.append('A代表（' + SENIOR[k] + '）')
    if hg and age <= 19:
        e = max(e, 0.35)
        why.append('アカデミーから' + str(age) + '歳でトップ登録')
    return min(e, 1.0), why

# ---- 細かいポジション：今季のプレー内容（90分あたり）から。データが少なければ身長などで仮置き ----
def detail_pos(pos, ht, gpa, name, p90, cur_min):
    if pos == 'GK':
        return 'GK'
    if cur_min >= 270:
        cr, dr = p90['クロス'], p90['ドリブル']
        if pos == 'DF':
            if cr >= 0.22 and not (ht >= 186 and cr < 0.35):
                return 'SB'
            return 'CB'
        if pos == 'MF':
            if cr >= 0.30 and p90['守備'] >= 0.6:
                return 'SB'          # ウイングバック
            if cr + dr >= 0.45:
                return 'WG'
            if p90['奪取'] >= 12 and p90['シュート'] + p90['ゴール'] < 1.6:
                return 'DMF'
            if p90['シュート'] + p90['ゴール'] + p90['パスレシーブ'] >= 3.0:
                return 'OMF'
            return 'CMF'
        if cr + dr >= 0.55 or (dr >= 0.25 and p90['パスレシーブ'] < 2.0):
            return 'WG'
        return 'CF' if ht >= 182 or p90['パスレシーブ'] >= 1.9 else 'SS'
    # データが少ない選手（従来の仮置き）
    if pos == 'DF':
        return 'CB' if ht >= 181 else 'SB'
    if pos == 'MF':
        if ht >= 179:
            return 'DMF'
        if ht <= 170 or gpa >= 0.2:
            return 'OMF'
        return 'CMF' if h(name, 'mf') % 2 else 'DMF'
    if ht >= 183:
        return 'CF'
    if ht <= 172:
        return 'WG'
    return 'SS' if gpa < 0.3 else 'CF'

# 総合力に効くプレーの重み（ポジション別）
PERF_W = {
    'GK':  {'セーブ': .35, '守備': .4, '攻撃': .25},   # セーブは受けたシュート数に左右されるので控えめ
    'CB':  {'守備': .4, '奪取': .3, '攻撃': .3},
    'SB':  {'攻撃': .3, 'クロス': .15, '奪取': .25, '守備': .2, 'パスレシーブ': .1},
    'DMF': {'奪取': .4, '攻撃': .35, '守備': .25},
    'CMF': {'攻撃': .35, '奪取': .3, 'パスレシーブ': .15, 'シュート': .2},
    'OMF': {'攻撃': .3, 'パスレシーブ': .2, 'シュート': .25, 'ゴール': .25},
    'WG':  {'攻撃': .3, 'ドリブル': .15, 'シュート': .25, 'ゴール': .3},
    'SS':  {'ゴール': .35, 'シュート': .3, 'パスレシーブ': .2, '攻撃': .15},
    'CF':  {'ゴール': .4, 'シュート': .3, 'パスレシーブ': .3},
}

# ---- 1回目：全選手の実績を集める ----
recs, clubs_out = [], []
for slug, name, short, town, c1, c2, _old, style, form in CLUBS:
    adj = club_adj(slug)
    path = os.path.join(RAW, slug + '.csv')
    clubs_out.append(dict(id=slug, name=name, short=short, hometown=town, colors=[c1, c2],
                          adj=round(adj, 2), style=style, formation=form, roster='ok' if os.path.exists(path) else 'pending'))
    if not os.path.exists(path):
        continue
    for r in csv.DictReader(open(path, encoding='utf-8')):
        nm, pos, k = r['選手名'], r['ポジション'], key(r['選手名'])
        apps, goals = num(r['出場']), num(r['ゴール'])
        ht, wt, age = int(r['身長']), int(r['体重']), age_on(r['生年月日'])
        cur, old = gather(CUR, k, slug), gather(OLD, k, slug)
        cm = cur['min'] if cur else 0.0
        om = old['min'] if old else 0.0
        meff = cm + OLD_W * om
        p90 = {}
        for c in CATS:
            if c in CUR_ONLY:
                p90[c] = cur[c] / cm * 90 if cm > 0 else None
            else:
                tot = (cur[c] if cur else 0) + OLD_W * (old[c] if old else 0)
                p90[c] = tot / meff * 90 if meff > 0 else None
        p90z = {c: (v if v is not None else 0.0) for c, v in p90.items()}
        s_cur = cm / (NOW[slug][1] * 90)
        s_old = None
        if old:
            s_old = min(1.0, om / (max(OLD_G.get(c, 18) for c in old['clubs']) * 90))
        trust = s_cur if s_old is None else max(0.75 * s_cur + 0.25 * s_old, 0.7 * s_old, s_cur)
        gpa = goals / apps if apps else 0
        dp = detail_pos(pos, ht, gpa, nm, p90z, cm)
        exp, why = expectation(k, age, r['HG'] == '1')
        recs.append(dict(slug=slug, adj=adj, r=r, nm=nm, k=k, pos=pos, dp=dp, apps=apps, goals=goals, ht=ht, wt=wt, age=age,
                         cur=cur, old=old, cm=cm, om=om, meff=meff, p90=p90, s_cur=s_cur, s_old=s_old, trust=min(trust, 1.0),
                         exp=exp, why=why))

# ---- 2回目：同じポジションの中で比べる（z値）。少ない出場時間ほど平均に寄せる ----
def zscores(group):
    z = {}
    for c in CATS:
        ref = [x['p90'][c] for x in group if x['p90'][c] is not None and (x['cm'] if c in CUR_ONLY else x['meff']) >= 600]
        if len(ref) < 5:
            continue
        mu = statistics.mean(ref)
        sd = statistics.pstdev(ref) or 1
        z[c] = (mu, sd)
    return z

ZREF = {dp: zscores([x for x in recs if x['dp'] == dp]) for dp in PERF_W}
for x in recs:
    zr, zs = ZREF[x['dp']], {}
    for c in CATS:
        if c not in zr or x['p90'][c] is None:
            zs[c] = 0.0
            continue
        m = x['cm'] if c in CUR_ONLY else x['meff']
        raw = max(-2.5, min(3.0, (x['p90'][c] - zr[c][0]) / zr[c][1]))
        zs[c] = raw * m / (m + 900)          # 900分ぶんの「平均」を混ぜて、少ない出場の偶然を抑える
    x['z'] = zs
    x['perf'] = sum(w * zs.get(c, 0) for c, w in PERF_W[x['dp']].items())

# CBPはチームの戦い方（ボールを持つ時間の長さなど）でも増減する。クラブの強さは成績（クラブ補正）で見ているので、
# チーム全体の平均（出場時間で重み付け）の3割を差し引き、「チームの中でどれだけ効いているか」に寄せる
TEAM_PERF = {}
for slug in {x['slug'] for x in recs}:
    g = [x for x in recs if x['slug'] == slug and x['meff'] > 0]
    TEAM_PERF[slug] = sum(x['perf'] * x['meff'] for x in g) / max(1, sum(x['meff'] for x in g))
for x in recs:
    x['perf'] -= 0.3 * TEAM_PERF[x['slug']]

# ---- 3回目：総合力（ovr）と各能力 ----
players = []
for x in recs:
    nm, k, age = x['nm'], x['k'], x['age']
    rel = min(1.0, x['meff'] / 1500)
    trust_pts = 9.5 * x['trust'] ** 0.85                     # 監督の信頼＝出場時間
    perf_pts = max(-3.5, min(5.0, 4.8 * x['perf']))          # プレー内容（同ポジション比）
    if x['dp'] == 'GK':
        perf_pts *= 0.6                                       # GKの数字はチームの守備に左右される
    youth = -6 if age <= 18 else -4 if age <= 20 else -2 if age <= 22 else 0
    youth_pts = youth * (1 - rel)                            # 若さの割引は、出て結果を出していれば消える
    vet = -2 if age >= 35 else -1 if age >= 33 else 0
    star_pts = STAR.get(nm, 0) * 0.5                         # 長い実績（代表・タイトル）
    ovr = 65.5 + x['adj'] + trust_pts + perf_pts + youth_pts + vet + star_pts + noise(nm, 'o', 1)
    if ovr > 82:
        ovr = 82 + (ovr - 82) * 0.7
    ovr = clamp(ovr, 45, 88)
    dp, ht, wt, z = x['dp'], x['ht'], x['wt'], x['z']
    a = {}
    if dp == 'GK':
        for kk in FIELD_ATTRS:
            a[kk] = clamp(ovr - 30 + noise(nm, kk, 6), 20, 70)
        a['jmp'] = clamp(ovr - 6 + (ht - 186) * 0.6 + noise(nm, 'j', 3))
        a['cmp'] = clamp(ovr - 4 + min(max(age - 22, 0), 8) * 0.6 + noise(nm, 'c', 3))
        gz = dict(gkr=3 * z['セーブ'], gkc=2 * z['セーブ'], gko=3 * z['守備'], gkp=1.5 * (z['セーブ'] + z['守備']), gkk=3 * z['攻撃'])
        for kk, off in zip(GK_ATTRS, [3, 1, -2, 2, -6]):
            a[kk] = clamp(ovr + off + gz[kk] + (ht - 186) * (0.3 if kk in ('gkr', 'gkc') else 0) + noise(nm, kk, 3))
    else:
        t = T[dp]
        sz = dict(spa=3 * z['パス'], lpa=2 * z['パス'] + 1.5 * z['クロス'], crv=3 * z['クロス'],
                  drb=3.5 * z['ドリブル'], ctl=1.5 * (z['ドリブル'] + z['パス']), off=3 * z['パスレシーブ'],
                  sht=3 * z['シュート'] + 2 * z['ゴール'], pow=1 * z['シュート'], cmp=2 * z['ゴール'],
                  tkl=3.5 * z['奪取'], def_=3.5 * z['守備'], sta=3 * (x['trust'] - 0.5))
        for kk in FIELD_ATTRS:
            kd = 'def_' if kk == 'def' else kk
            v = ovr + t[kd] + sz.get(kd, 0) + noise(nm, kk, 2)
            if kk in ('hed', 'jmp'): v += (ht - 178) * 0.5
            if kk in ('spd', 'acc'): v -= (ht - 178) * 0.25 + max(0, age - 29) * 1.2
            if kk == 'sta': v -= max(0, age - 30) * 1.5
            if kk == 'phy': v += (wt / (ht / 100) ** 2 - 22) * 1.5
            if kk == 'cmp': v += min(max(age - 22, -4), 8) * 0.6
            a[kk] = clamp(v)
    # ---- 潜在：年齢の伸びしろ ×（実際の活躍か、期待値の高いほう） ----
    luck = h(nm, 'p') % 100 / 100
    base_room = {16: 22, 17: 21, 18: 19, 19: 17, 20: 15, 21: 13, 22: 11, 23: 9, 24: 7, 25: 5, 26: 3.5, 27: 2}.get(age, 22 if age < 16 else 0)
    base_room += luck * (3 if age <= 24 else 1.5 if age <= 27 else 0)
    proof = min(1.0, x['trust'] * 1.2 + max(0.0, x['perf']) * 0.6)  # 若くして出ている・内容が良い
    ev = max(proof, x['exp'])
    if age <= 21:
        room = base_room * (0.4 + 0.6 * ev)
    elif age <= 24:
        room = base_room * (0.6 + 0.4 * ev)
    else:
        room = base_room
    pot = ovr + room
    late = age <= 24 and h(nm, 'late') % 20 == 0
    if late:
        pot += 4   # 大化け（約5%）。出場が少なくても起こりうる
    pot = clamp(pot, ovr, 94)
    # ---- 根拠（確認用Excelに出す） ----
    ev_txt = []
    if x['cm'] > 0:
        ev_txt.append(f"今季{int(x['cm'])}分（出場の{round(x['s_cur'] * 100)}%）")
    if x['om'] > 0:
        ev_txt.append(f"特別大会{int(x['om'])}分")
    if not ev_txt:
        ev_txt.append('J1出場なし')
    good = sorted([(v, c) for c, v in x['z'].items() if c in PERF_W[dp] and v >= 0.5], reverse=True)[:2]
    bad = sorted([(v, c) for c, v in x['z'].items() if c in PERF_W[dp] and v <= -0.5])[:1]
    if good: ev_txt.append('強み：' + '・'.join(c for _, c in good))
    if bad: ev_txt.append('弱み：' + '・'.join(c for _, c in bad))
    ev_txt += x['why']
    if late: ev_txt.append('大化けの可能性')
    r = x['r']
    players.append(dict(
        id=f"{x['slug']}-{r['背番号']}", club=x['slug'], num=int(r['背番号']), name=nm,
        pos=x['pos'], pos_detail=dp, foot='右', age=age, born=r['生年月日'], birthplace=r['出生地'],
        height=ht, weight=wt, hg=r['HG'] == '1', apps=x['apps'], goals=x['goals'],
        min_cur=int(x['cm']), min_old=int(x['om']),
        ovr=ovr, pot=pot, attrs=a,
        _ev='、'.join(ev_txt), _trust=round(x['trust'], 2), _perf=round(x['perf'], 2), _exp=round(x['exp'], 2)))

# ---- 背中の名前：Jリーグ公式の英語ページの表記（data/raw/en/<slug>.csv）。クラブ・生年月日・背番号で照合する ----
# 表記は「SURNAME Given」か、外国籍の選手は登録名がぜんぶ大文字（「LEO CEARA」）
# 同じクラブに同じ背中の選手がいるときは、ゲームの中で名の頭文字をつける（「Y.SUZUKI」。src/backname.js の clubBacks）
EN_DIR = os.path.join(RAW, 'en')
# 背中の表記：公式の英語表記の大文字の部分（日本の選手は姓）。外国籍の選手（登録名がぜんぶ大文字）は、
# ブラジル出身は登録名のまま（愛称で登録している。LEO CEARA）、ほかの国は姓＝いちばん後ろの語（ヨーロッパと同じ。MITCHELL DUKE → DUKE）。
# 16文字以上は姓だけ（HENRIQUE TREVISAN → TREVISAN）。日本生まれの選手（SANI BROWN）は大文字の部分のまま
def back_of(en, birthplace=''):
    words = en.split()
    up = [w for w in words if re.fullmatch(r"[A-Z][A-Z'.-]*", w)]
    assert up, en
    b = ' '.join(up)
    foreign = len(up) == len(words) and not re.search(r'[都道府県]$', birthplace or '')
    if len(up) > 1 and (len(b) >= 16 or (foreign and birthplace != 'ブラジル')):
        b = up[-1]
    return b
def ini_of(en, back=''):   # src/backname.js の iniOf と同じ
    ws = en.split(); low = [w for w in ws if not re.fullmatch(r"[A-Z][A-Z'.-]*", w)]
    return low[0][0].upper() if low else (ws[0][0] if back and len(ws) > 1 and ' '.join(ws) != back else '')
# 実際のユニフォームの背中が上の決まりとちがう選手（ゆうてぃーが確かめたもの）
# FC東京 #18 の橋本 拳人は「KENTO」（#42 の橋本 健人と英語の表記が同じ HASHIMOTO Kento。2026-12-19）
BACK_FIX = {'ftokyo-18': 'KENTO'}
EN_ROWS = {}
for f in sorted(glob.glob(os.path.join(EN_DIR, '*.csv'))):
    EN_ROWS[os.path.basename(f)[:-4]] = list(csv.DictReader(open(f, encoding='utf-8')))
for p in players:
    c = [r for r in EN_ROWS[p['club']] if r['生年月日'] == p['born']]
    if len(c) > 1:
        c = [r for r in c if r['背番号'] == str(p['num'])]
    assert len(c) == 1, ('英語表記が見つからない', p['id'], p['name'], p['born'])
    assert c[0]['背番号'] == str(p['num']), ('背番号がちがう', p['id'], c[0])
    p['en'] = c[0]['英語表記']
    p['back'] = BACK_FIX.get(p['id']) or back_of(p['en'], p.get('birthplace', ''))
    p['_ini'] = ini_of(p['en'], p['back'])

# ---- カップ戦で当たるJ1以外のクラブ（すべて仮名） ----
J2 = ['蒼浜ユナイテッド','白嶺FC','北斗原SC','朝凪ヴェルテ','霧ヶ丘アストロス','鳴海原FC','千早サルヴァ','灯台岬FC',
      '風早レイズ','錦浦ブルーズ','雪見野FC','大凪シーガルズ','紅葉台アトラス','星ヶ浦SC','琥珀川FC','若葉野ユナイテッド',
      '港南ドルフィンズ','翠嶺FC','東雲ステラ','黒潮ウィンズ']
J3 = ['春日野FC','銀杏台SC','鹿嶺アルペン','夕凪ユナイテッド','宵ヶ浜FC','天霧SC','茜原ロッソ','松浦岬FC',
      '竹ノ台FC','桐生沢FC','渚野ブリーズ','雲雀丘FC','月見坂SC','青葉台レンジャーズ','碧川FC','野分ユナイテッド',
      '白砂FC','鷹ノ巣SC','稲穂原FC','汐見台アズーリ']
AM = [('蒼陵大学','大学'),('北辰体育大学','大学'),('明桜大学','大学'),('青嵐大学','大学'),('紫苑学院大学','大学'),
      ('白鷺大学','大学'),('暁峰大学','大学'),('翔洋大学','大学'),
      ('森ノ里電工SC','社会人'),('鉄城製鉄FC','社会人'),('青海運輸FC','社会人'),('若潮重工SC','社会人'),
      ('北原ガスFC','社会人'),('杜の街FC','地域'),('海燕クラブ','地域'),('山吹FC','地域'),('浜風SC','地域'),
      ('葛葉クラブ','地域'),('菜の花FC','地域'),('石楠花FC','地域')]
PALETTE = ['#2E7D32','#1565C0','#C62828','#6A1B9A','#EF6C00','#00838F','#AD1457','#283593','#558B2F','#4E342E',
           '#F9A825','#37474F','#0277BD','#D84315','#7B1FA2','#00695C']
cup = []
for i, n in enumerate(J2):
    cup.append(dict(id=f'j2-{i+1:02d}', name=n, cat='J2相当', strength=60 + h(n) % 7, colors=[PALETTE[h(n) % 16], '#FFFFFF']))
for i, n in enumerate(J3):
    cup.append(dict(id=f'j3-{i+1:02d}', name=n, cat='J3相当', strength=54 + h(n) % 7, colors=[PALETTE[h(n) % 16], '#FFFFFF']))
for i, (n, kind) in enumerate(AM):
    cup.append(dict(id=f'am-{i+1:02d}', name=n, cat='アマチュア（' + kind + '）', strength=45 + h(n) % 10, colors=[PALETTE[h(n) % 16], '#FFFFFF']))

for c in clubs_out:
    top = sorted([p['ovr'] for p in players if p['club'] == c['id']], reverse=True)[:14]
    c['strength'] = round(sum(top) / len(top), 1)
json.dump(clubs_out, open(os.path.join(OUT, 'clubs.json'), 'w'), ensure_ascii=False, indent=1)
json.dump([{k: v for k, v in p.items() if not k.startswith('_')} for p in players], open(os.path.join(OUT, 'players.json'), 'w'), ensure_ascii=False)
json.dump(cup, open(os.path.join(OUT, 'cup_clubs.json'), 'w'), ensure_ascii=False, indent=1)

# ---- 確認用のExcel ----
wb = Workbook()
HEAD = Font(bold=True, color='FFFFFF'); FILL = PatternFill('solid', fgColor='14284B')
def sheet(ws, header, rows, widths):
    ws.append(header)
    for c in ws[1]:
        c.font = HEAD; c.fill = FILL; c.alignment = Alignment(horizontal='center')
    for r in rows: ws.append(r)
    for i, w in enumerate(widths): ws.column_dimensions[chr(65 + i) if i < 26 else 'A' + chr(65 + i - 26)].width = w
    ws.freeze_panes = 'B2'

ws = wb.active; ws.title = '説明'
for line in [
 'LEGEND ROAD（仮） 選手データ（確認用）  作成：ソーイ  ' + datetime.date.today().isoformat(),
 '',
 '・名前、背番号、ポジション、生年月日、出生地、身長・体重、出場・ゴールは、Jリーグ公式サイトの各クラブの選手一覧（2026年12月時点）から。',
 '・二種登録など背番号のない選手は入れていない。',
 '・総合力（ovr）はソーイの推定。次の5つを足して決める（すべて根拠のある数字から）。',
 '　① リーグ共通の土台 65.5（82を超える分は0.7倍に圧縮）',
 '　② クラブ補正（±3）：2025年J1の勝点、2026特別大会の順位、26/27の順位表（12月中旬）を 20:15:65 で混ぜる（今季が半期たったので今季を重く）。',
 '　③ 監督の信頼（0〜+9.5）：出場時間の割合。今季と特別大会を 75:25 で混ぜる（ケガで今季少ない選手のため、特別大会の70%か今季の値の高いほうを下限に）。プレー内容も特別大会は半分の重み。',
 '　④ プレー内容（−3.5〜+5）：Football LAB のCBP（攻撃・パス・クロス・ドリブル・パスレシーブ・シュート・ゴール・奪取・守備・セーブ）を90分あたりにし、同じポジション同士で比べる。出場が少ないほど平均に寄せる（900分ぶんの平均を混ぜる）。CBPはチームの戦い方でも増減するので、チーム平均の3割を差し引く。',
 '　⑤ 長い実績（最大+1.5）：A代表やタイトルなど。若さの割引（18歳以下−6〜22歳−2）は、出場して結果を出しているほど小さくなる。33歳以上は−1〜−2。',
 '・各能力は、ポジションの型（CB/SB/DMF/CMF/OMF/WG/SS/CF）に、その選手のプレー内容の強み・弱みを足す（例：ドリブルのCBPが多い→ドリブル↑、奪取が多い→ボール奪取↑）。スピード・高さ・体の強さは身長・体重・年齢から。',
 '・潜在は、年齢の伸びしろ（16歳22〜27歳2、28歳以上0）×「実際の活躍」か「期待値」の高いほう。',
 '　実際の活躍＝若くして出場している・内容が良い。期待値＝世代別代表（U-17W杯・U-19・U-20W杯・U-23アジア杯・U-21アジア大会）、A代表、アカデミーから早くトップ登録。',
 '　どちらも低い21歳以下は伸びしろの4割、22〜24歳は6割から。約5%は大化けして+4。上限94（自分の選手は上限なし）。',
 '・「根拠」の列に、出場時間・強み・弱み・代表歴などを書いてある。',
 '・細かいポジション（CB/SB/DMF など）と利き足は公式データにないので仮。利き足は全員「右」にしてある。',
 '・ゲーム内のエディットで、名前・能力・ポジション・利き足を直せるようにする。',
 '・英語表記は、Jリーグ公式サイトの英語版の各クラブの選手一覧（2026年10〜12月に保存された版）から。クラブ・生年月日・背番号ですべて照合した。「背中」はユニフォームの背中に入る表記（大文字の部分。外国籍の選手はブラジル出身なら登録名のまま、ほかの国は姓。16文字以上は姓だけ。同じクラブに同じ名前がいるときは名の頭文字をつける）。',
]:
    ws.append([line])
ws.column_dimensions['A'].width = 120

ws = wb.create_sheet('クラブ')
sheet(ws, ['略称','クラブ名','ホームタウン','戦力（上位14人の平均）','スタイル','布陣','色1','色2','収録人数','成績からの補正'],
      [[c['short'], c['name'], c['hometown'], c['strength'], c['style'], c['formation'], c['colors'][0], c['colors'][1],
        len([p for p in players if p['club'] == c['id']]), c['adj']] for c in clubs_out],
      [8, 24, 22, 12, 12, 10, 10, 10, 10, 20])
for i, c in enumerate(clubs_out, start=2):
    ws.cell(i, 7).fill = PatternFill('solid', fgColor=c['colors'][0][1:])
    ws.cell(i, 8).fill = PatternFill('solid', fgColor=c['colors'][1][1:])

for c in clubs_out:
    ps = [p for p in players if p['club'] == c['id']]
    for p in ps:   # src/backname.js の clubBacks と同じ（頭文字も同じなら、背番号の小さいほうはそのまま）
        dup = [q for q in ps if q['back'] == p['back']]
        same = sorted((q for q in dup if q['_ini'] == p['_ini']), key=lambda q: q['num'])
        p['_back2'] = f"{p['_ini']}.{p['back']}" if len(dup) > 1 and p['_ini'] and not (len(same) > 1 and same[0] is p) else p['back']
ws = wb.create_sheet('選手')
short = {c['id']: c['short'] for c in clubs_out}
cols = FIELD_ATTRS + GK_ATTRS
sheet(ws, ['クラブ','背番号','名前','英語表記（公式）','背中','登録Pos','推定Pos','年齢','身長','今季出場','今季ゴール','今季分','特別大会分','信頼','内容','期待','総合（推定）','潜在（推定）','根拠'] + [ATTR_JA[k] for k in cols],
      [[short[p['club']], p['num'], p['name'], p['en'], p['_back2'], p['pos'], p['pos_detail'], p['age'], p['height'], p['apps'], p['goals'],
        p['min_cur'], p['min_old'], p['_trust'], p['_perf'], p['_exp'], p['ovr'], p['pot'], p['_ev']] + [p['attrs'].get(k, '') for k in cols] for p in players],
      [8, 6, 20, 24, 14, 7, 7, 5, 5, 7, 7, 7, 8, 6, 6, 6, 9, 9, 60] + [8] * len(cols))

ws = wb.create_sheet('仮名クラブ')
sheet(ws, ['区分','クラブ名（仮名）','戦力（推定）','色'], [[c['cat'], c['name'], c['strength'], c['colors'][0]] for c in cup], [18, 24, 12, 10])
for i, c in enumerate(cup, start=2):
    ws.cell(i, 4).fill = PatternFill('solid', fgColor=c['colors'][0][1:])

xlsx = os.path.join(XLSX_DIR, '選手データ_確認用.xlsx')
wb.save(xlsx)
print('clubs', len(clubs_out), 'players', len(players), 'cup', len(cup))
print('team perf', {k: round(v, 2) for k, v in sorted(TEAM_PERF.items(), key=lambda t: -t[1])})
print('ovr mean/min/max', round(statistics.mean(p['ovr'] for p in players), 1), min(p['ovr'] for p in players), max(p['ovr'] for p in players))
