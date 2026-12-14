# LEGEND ROAD（仮）フェーズ1：クラブ・選手データを作る
# 入力: data/raw/<slug>.csv（Jリーグ公式サイトの選手一覧から作成）
# 出力: data/out/clubs.json, players.json, cup_clubs.json, 選手データ_確認用.xlsx
import csv, json, hashlib, os, datetime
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
        return 3.0 * (0.5 * c + 0.2 * h + 0.3 * l)
    return 3.0 * (0.6 * c + 0.25 * h - 0.15)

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

players, clubs_out = [], []
for slug, name, short, town, c1, c2, _old, style, form in CLUBS:
    adj = club_adj(slug)
    path = os.path.join(RAW, slug + '.csv')
    club = dict(id=slug, name=name, short=short, hometown=town, colors=[c1, c2],
                adj=round(adj, 2), style=style, formation=form, roster='ok' if os.path.exists(path) else 'pending')
    clubs_out.append(club)
    if not os.path.exists(path):
        continue
    rows = list(csv.DictReader(open(path, encoding='utf-8')))
    max_apps = max([num(r['出場']) for r in rows] + [1])
    for r in rows:
        nm, pos = r['選手名'], r['ポジション']
        apps, goals = num(r['出場']), num(r['ゴール'])
        ht, wt = int(r['身長']), int(r['体重'])
        age = age_on(r['生年月日'])
        gpa = goals / apps if apps else 0
        share = apps / max_apps
        ovr = 65.5 + adj + share * 9
        if pos in ('FW', 'MF'):
            ovr += min(gpa * 9, 4) if apps >= 5 else 0
        if age < 19: ovr -= 6
        elif age < 22: ovr -= 3
        elif age >= 34: ovr -= 3
        elif age >= 31: ovr -= 1
        ovr += STAR.get(nm, 0) + noise(nm, 'o', 2)
        if ovr > 77: ovr = 77 + (ovr - 77) * 0.6
        ovr = clamp(ovr, 45, 88)
        dp = detail_pos(pos, ht, gpa, nm)
        a = {}
        if dp == 'GK':
            for k in FIELD_ATTRS:
                a[k] = clamp(ovr - 30 + noise(nm, k, 6), 20, 70)
            a['jmp'] = clamp(ovr - 6 + (ht - 186) * 0.6 + noise(nm, 'j', 3))
            a['cmp'] = clamp(ovr - 4 + min(max(age - 22, 0), 8) * 0.6 + noise(nm, 'c', 3))
            for k, off in zip(GK_ATTRS, [3, 1, -2, 2, -6]):
                a[k] = clamp(ovr + off + (ht - 186) * (0.3 if k in ('gkr', 'gkc') else 0) + noise(nm, k, 4))
        else:
            t = T[dp]
            for k in FIELD_ATTRS:
                v = ovr + t['def_' if k == 'def' else k] + noise(nm, k, 4)
                if k in ('hed', 'jmp'): v += (ht - 178) * 0.5
                if k in ('spd', 'acc'): v -= (ht - 178) * 0.25 + max(0, age - 29) * 1.2
                if k == 'sta': v -= max(0, age - 30) * 1.5
                if k == 'phy': v += (wt / (ht / 100) ** 2 - 22) * 1.5
                if k == 'cmp': v += min(max(age - 22, -4), 8) * 0.6
                if k == 'sht' and apps >= 3: v += min(gpa * 20, 8)
                a[k] = clamp(v)
        # 潜在：年齢による伸びしろに、今季の活躍（出場の多さ・ゴール）を掛ける。出ていない若手は控えめ
        luck = h(nm, 'p') % 100 / 100
        proof = min(1.0, share * 1.5 + (min(gpa, 0.5) * 0.8 if pos in ('FW', 'MF') and apps >= 3 else 0))
        if age <= 19:
            room = (23 - age) * 3.0 + 3 + luck * 7
        elif age <= 21:
            room = (23 - age) * 2.6 + 2 + luck * 6
        elif age <= 24:
            room = (27 - age) * 1.5 + luck * 4
        elif age <= 27:
            room = (28 - age) * 0.8 + luck * 2
        else:
            room = 0
        if age <= 21:
            room *= 0.4 + 0.6 * proof
        elif age <= 24:
            room *= 0.6 + 0.4 * proof
        pot = ovr + room
        if age <= 24 and h(nm, 'late') % 20 == 0:
            pot += 4  # 大化けする選手（約5%）。出場が少なくても起こりうる
        players.append(dict(
            id=f'{slug}-{r["背番号"]}', club=slug, num=int(r['背番号']), name=nm,
            pos=pos, pos_detail=dp, foot='右', age=age, born=r['生年月日'], birthplace=r['出生地'],
            height=ht, weight=wt, hg=r['HG'] == '1', apps=apps, goals=goals,
            ovr=ovr, pot=clamp(pot, ovr, 94), attrs=a))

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
json.dump(players, open(os.path.join(OUT, 'players.json'), 'w'), ensure_ascii=False)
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
 '・総合力・潜在・各能力はソーイの推定。リーグ共通の土台に、今季の出場数とゴール、年齢、実績の上乗せ（最大+3）を足した初期値。',
 '・クラブごとの補正は±3まで。2025年J1の勝点、2026年J1百年構想リーグの順位、26/27の順位表（12月中旬）を 3:2:5 で混ぜて計算。',
 '・クラブの戦力は、所属選手の上位14人の平均。決め打ちの数字は使っていない。',
 '・潜在は、その選手が伸びきったときの総合力。年齢による伸びしろ（19歳以下は最大+25前後）に、今季の活躍（出場の多さ、MF・FWはゴールも）を掛ける。試合に出ていない21歳以下は伸びしろが4割、主力として出ている若手は満額。約5%は大化けして+4。上限94（自分の選手は上限なし）。',
 '・細かいポジション（CB/SB/DMF など）と利き足は公式データにないので仮。利き足は全員「右」にしてある。',
 '・ゲーム内のエディットで、名前・能力・ポジション・利き足を直せるようにする。',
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

ws = wb.create_sheet('選手')
short = {c['id']: c['short'] for c in clubs_out}
cols = FIELD_ATTRS + GK_ATTRS
sheet(ws, ['クラブ','背番号','名前','登録Pos','推定Pos','年齢','身長','体重','今季出場','今季ゴール','総合（推定）','潜在（推定）','利き足（仮）'] + [ATTR_JA[k] for k in cols],
      [[short[p['club']], p['num'], p['name'], p['pos'], p['pos_detail'], p['age'], p['height'], p['weight'], p['apps'], p['goals'],
        p['ovr'], p['pot'], p['foot']] + [p['attrs'].get(k, '') for k in cols] for p in players],
      [8, 6, 22, 8, 8, 6, 6, 6, 8, 8, 10, 10, 10] + [9] * len(cols))

ws = wb.create_sheet('仮名クラブ')
sheet(ws, ['区分','クラブ名（仮名）','戦力（推定）','色'], [[c['cat'], c['name'], c['strength'], c['colors'][0]] for c in cup], [18, 24, 12, 10])
for i, c in enumerate(cup, start=2):
    ws.cell(i, 4).fill = PatternFill('solid', fgColor=c['colors'][0][1:])

xlsx = os.path.join(XLSX_DIR, '選手データ_確認用.xlsx')
wb.save(xlsx)
print('clubs', len(clubs_out), 'players', len(players), 'cup', len(cup))
top = sorted(players, key=lambda p: -p['ovr'])[:15]
print('TOP:', [(p['name'], short[p['club']], p['pos_detail'], p['ovr']) for p in top])
print('young pot:', [(p['name'], p['age'], p['ovr'], p['pot']) for p in sorted(players, key=lambda p: -p['pot']) if p['age'] <= 21][:8])
import statistics
print('ovr mean/min/max', round(statistics.mean(p['ovr'] for p in players), 1), min(p['ovr'] for p in players), max(p['ovr'] for p in players))
