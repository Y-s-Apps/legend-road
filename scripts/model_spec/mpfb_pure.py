# MPFB2 の素体（CC0）に、形の係数（GPT の mpfb_targets.txt と同じ書式）をそのまま当てた体を GLB にする。
# 届いたモデルが MPFB2 の形をどれだけ動かしたかを見比べるため（tests/dev/headcmp.html で同じ光で撮る）。
# 使い方：python3 scripts/model_spec/mpfb_pure.py MPFB2のdataフォルダ mpfb_targets.txt 出力.glb
#   MPFB2 の data は：git clone --depth 1 --filter=blob:none --sparse https://github.com/makehumancommunity/mpfb2.git
#                      git sparse-checkout set src/mpfb/data/3dobjs src/mpfb/data/targets/macrodetails
import sys, gzip, re, json, struct
import numpy as np
D, targets, out = sys.argv[1].rstrip('/') + '/', sys.argv[2], sys.argv[3]
V, F, grp = [], [], None
for line in open(D + '3dobjs/base.obj'):
    if line.startswith('v '): V.append([float(x) for x in line.split()[1:4]])
    elif line.startswith('g '): grp = line.split()[1]
    elif line.startswith('f ') and grp == 'body': F.append([int(t.split('/')[0]) - 1 for t in line.split()[1:]])
V = np.array(V)
for line in open(targets):
    m = re.match(r'\s*([0-9.eE+-]+)\s+data/(targets/\S+)', line)
    if not m: continue
    w = float(m.group(1))
    for t in gzip.open(D + m.group(2), 'rt'):
        if t.startswith('#') or not t.strip(): continue
        i, dx, dy, dz = t.split(); V[int(i)] += w * np.array([float(dx), float(dy), float(dz)])
used = sorted({i for f in F for i in f}); remap = {o: n for n, o in enumerate(used)}
P = V[used].copy()
P[:, 0] *= -1; P[:, 2] *= -1                                  # MakeHuman は正面 +Z → このゲームは正面 −Z
P -= [0, P[:, 1].min(), 0]; P *= 1.803 / P[:, 1].max()      # デシメートル → 足の裏 0、頭のてっぺん 1.803m
P[:, 0] -= (P[:, 0].max() + P[:, 0].min()) / 2
T = []
for f in F:
    f = [remap[i] for i in f]; T += [[f[0], f[2], f[1]], [f[0], f[3], f[2]]] if len(f) == 4 else [[f[0], f[2], f[1]]]
P, T = P.astype(np.float32), np.array(T, np.uint32)
pad = lambda b: b + b'\0' * ((4 - len(b) % 4) % 4)
pb, ib = P.tobytes(), T.tobytes(); bin_ = pad(pb) + pad(ib)
g = {'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [{'mesh': 0, 'name': 'body'}],
     'meshes': [{'name': 'body', 'primitives': [{'attributes': {'POSITION': 0}, 'indices': 1}]}], 'buffers': [{'byteLength': len(bin_)}],
     'bufferViews': [{'buffer': 0, 'byteOffset': 0, 'byteLength': len(pb), 'target': 34962}, {'buffer': 0, 'byteOffset': len(pad(pb)), 'byteLength': len(ib), 'target': 34963}],
     'accessors': [{'bufferView': 0, 'componentType': 5126, 'count': len(P), 'type': 'VEC3', 'min': P.min(0).tolist(), 'max': P.max(0).tolist()},
                   {'bufferView': 1, 'componentType': 5125, 'count': T.size, 'type': 'SCALAR'}]}
js = pad(json.dumps(g).encode()).replace(b'\0', b' ')
open(out, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(bin_)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\0') + bin_)
print(out, f'頂点 {len(P)}、三角形 {len(T)}')
