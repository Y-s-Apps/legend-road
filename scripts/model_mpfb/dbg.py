# 開発用：形だけの GLB を書いて、tests/dev/meshview.html で撮る
import json, struct, subprocess, sys, time, base64, io, os
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def write_static(path, meshes):
    """meshes: [(name, P, T, C or None)]"""
    bin_ = bytearray(); views, accs, ms, nodes = [], [], [], []
    def add(arr, target, ctype, typ, mm=False):
        while len(bin_) % 4: bin_.append(0)
        raw = arr.tobytes(); views.append({'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(raw), 'target': target}); bin_.extend(raw)
        a = {'bufferView': len(views) - 1, 'componentType': ctype, 'count': len(arr) if typ != 'SCALAR' else arr.size, 'type': typ}
        if mm: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
        accs.append(a); return len(accs) - 1
    for name, P, T, C in meshes:
        at = {'POSITION': add(np.asarray(P, np.float32), 34962, 5126, 'VEC3', True)}
        if C is not None: at['COLOR_0'] = add(np.asarray(C, np.float32), 34962, 5126, 'VEC3')
        ms.append({'name': name, 'primitives': [{'attributes': at, 'indices': add(np.asarray(T, np.uint32).ravel(), 34963, 5125, 'SCALAR')}]})
        nodes.append({'mesh': len(ms) - 1, 'name': name})
    while len(bin_) % 4: bin_.append(0)
    g = {'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(nodes)))}], 'nodes': nodes, 'meshes': ms, 'buffers': [{'byteLength': len(bin_)}], 'bufferViews': views, 'accessors': accs}
    js = json.dumps(g).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
    open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(bin_)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\0') + bytes(bin_))

def shoot(glb, out, views, w=360, h=480, opts=None, cols=None, labels=None):
    """views: [dict(pos=[x,y,z], look=[x,y,z], fov=30)]。1枚の JPEG に並べる"""
    from playwright.sync_api import sync_playwright
    from PIL import Image, ImageDraw
    if not os.path.abspath(glb).startswith(ROOT):       # リポジトリの外のファイルは tests/out へ写してから開く
        import shutil; dst = os.path.join(ROOT, 'tests/out', '_view_' + os.path.basename(glb)); shutil.copy(glb, dst); glb = dst
    rel = os.path.relpath(os.path.abspath(glb), ROOT)
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8791', '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.5)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            pg = b.new_page(viewport={'width': w, 'height': h}); pg.on('pageerror', lambda e: print('ERR', e))
            pg.goto(f'http://127.0.0.1:8791/tests/dev/meshview.html?w={w}&h={h}'); pg.wait_for_function('window.ready === true', timeout=60000)
            pg.evaluate('([u, o]) => window.load(u, o)', ['/' + rel, opts or {}])
            cols = cols or len(views); rows = (len(views) + cols - 1) // cols
            im = Image.new('RGB', (w * cols, h * rows)); d = ImageDraw.Draw(im)
            for i, v in enumerate(views):
                du = pg.evaluate('(v) => window.shot(v)', v)
                im.paste(Image.open(io.BytesIO(base64.b64decode(du.split(',')[1]))).convert('RGB'), ((i % cols) * w, (i // cols) * h))
                if labels: d.text(((i % cols) * w + 6, (i // cols) * h + 4), labels[i], fill='#b6f23a')
            im.save(out, quality=90); b.close()
    finally: srv.terminate()

def ring(cx, cy, cz, d, names=('front', 'qf', 'side', 'qb', 'back'), fov=30, up=0.06):
    A = {'front': (0, -1), 'qf': (0.6, -0.8), 'side': (1, 0), 'qb': (0.6, 0.8), 'back': (0, 1), 'left': (-1, 0), 'qfl': (-0.6, -0.8)}
    return [dict(pos=[cx + A[n][0] * d, cy + d * up, cz + A[n][1] * d], look=[cx, cy, cz], fov=fov) for n in names]
