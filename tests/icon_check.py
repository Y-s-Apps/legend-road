# アプリのアイコンを確かめる：python3 tests/icon_check.py
# - manifest と index.html が指すアイコンがあり、大きさが合う。apple-touch-icon と maskable は角まで不透明（iPhone は透明を黒にする）
# - maskable の安全な円（半径 40%）の外に、星とボールがはみ出さない（道と地だけ）
# - 作り直すと毎回同じバイト（scripts/title/build_title.py）
# - 小さく見たとき：iPhone のホーム画面（60pt）・設定（29pt）の大きさに縮めて、明るい地・暗い地に並べる → tests/out/icon_small.png
import os, sys, json, re, hashlib, subprocess, tempfile, shutil
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
ICONS = os.path.join(ROOT, 'public/icons')
ok = True
def check(name, cond, info=''):
    global ok
    ok = ok and bool(cond)
    print(('  OK  ' if cond else '  NG  ') + name + (f'  {info}' if info else ''))

man = json.load(open(os.path.join(ROOT, 'public/manifest.webmanifest'), encoding='utf-8'))
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
want = [(i['src'], int(i['sizes'].split('x')[0]), i.get('purpose', 'any')) for i in man['icons']]
want += [(re.search(r'rel="icon"[^>]*href="\./([^"]+)"', html).group(1), 64, 'favicon'), (re.search(r'rel="apple-touch-icon"[^>]*href="\./([^"]+)"', html).group(1), 180, 'apple')]
for src, size, purpose in want:
    p = os.path.join(ROOT, 'public', src)
    if not os.path.exists(p): check(f'{src} がある', False); continue
    im = Image.open(p)
    check(f'{src}：{size}×{size}', im.size == (size, size), f'{im.size}・{os.path.getsize(p):,} B')
    a = im.convert('RGBA').getchannel('A')
    if purpose in ('maskable', 'apple'):
        check(f'{src}：角まで不透明', a.getextrema()[0] == 255)
    else:
        check(f'{src}：まんなかは不透明', a.getpixel((size // 2, size // 2)) == 255)

# maskable：安全な円（半径 0.4×大きさ）の外は、道と地の色だけ（星の金・ボールの白がない）
m = Image.open(os.path.join(ICONS, 'maskable-512.png')).convert('RGB'); S = m.size[0]
bad = 0
for y in range(0, S, 2):
    for x in range(0, S, 2):
        if (x - S / 2) ** 2 + (y - S / 2) ** 2 <= (0.4 * S) ** 2: continue
        r, g, b = m.getpixel((x, y))
        if r > 225 and g > 225 and b > 225: bad += 1            # ボールの白
check('maskable：安全な円の外にボールがない', bad == 0, f'{bad} 点')

# 作り直すと同じバイト（いまのファイルを取っておき、作り直してくらべ、元に戻す）
def digest():
    return {f: hashlib.md5(open(os.path.join(ICONS, f), 'rb').read()).hexdigest() for f in sorted(os.listdir(ICONS)) if f.endswith('.png')} | \
           {'title-logo.svg': hashlib.md5(open(os.path.join(ROOT, 'src/assets/title-logo.svg'), 'rb').read()).hexdigest()}
before = digest()
tmp = tempfile.mkdtemp()
try:
    for f in os.listdir(ICONS): shutil.copy(os.path.join(ICONS, f), tmp)
    shutil.copy(os.path.join(ROOT, 'src/assets/title-logo.svg'), tmp)
    r = subprocess.run([sys.executable, os.path.join(ROOT, 'scripts/title/build_title.py')], capture_output=True, text=True)
    after = digest()
    diff = [k for k in before if before[k] != after.get(k)]
    check('作り直すと同じバイト（ロゴ・アイコン）', r.returncode == 0 and not diff, ', '.join(diff) or r.stderr[-200:])
finally:
    for f in os.listdir(tmp):
        shutil.copy(os.path.join(tmp, f), os.path.join(ROOT, 'src/assets/title-logo.svg') if f == 'title-logo.svg' else os.path.join(ICONS, f))
    shutil.rmtree(tmp)

# 小さく見る：iPhone のホーム画面のアイコン 60pt（3 倍で 180px）と、設定・通知の 29pt（2 倍で 58px）。角の丸みは iOS と同じくらい（22%）
src = Image.open(os.path.join(ICONS, 'apple-touch-icon.png')).convert('RGBA')
sheet = Image.new('RGB', (40 + 2 * (180 + 58 + 87 + 60), 300), '#d9dde4')
d = ImageDraw.Draw(sheet); d.rectangle((sheet.width // 2, 0, sheet.width, 300), fill='#1a1d24')
x = 20
for bg in range(2):
    for px in (180, 87, 58):
        im = src.resize((px, px), Image.LANCZOS)
        mask = Image.new('L', (px, px), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, px - 1, px - 1), radius=round(px * 0.225), fill=255)
        sheet.paste(im, (x, 150 - px // 2), mask); x += px + 20
    x = sheet.width // 2 + 20
sheet.save(os.path.join(OUT, 'icon_small.png'))
print('tests/out/icon_small.png')
print('ALL OK' if ok else '問題あり')
sys.exit(0 if ok else 1)
