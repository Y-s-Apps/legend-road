# MPFB2（MakeHuman）の素体を読む：形の係数を当て、関節・骨の重み・補助の形・MPFB の UV を取り出す。
# 素材はすべて CC0（MPFB2 の LICENSE.ASSETS.md）。コードは使っていない（データの形式だけ）。
# 座標：MPFB は デシメートル・正面 +Z・人物の左が +X。ここで メートル・正面 −Z・人物の右が +X に直す（Y 軸まわりに 180° 回す）。
import os, gzip, json
import numpy as np

DATA = os.environ.get('MPFB_DATA') or next((p for p in (os.path.expanduser('~/.cache/legend-road/mpfb2/src/mpfb/data'), '/tmp/lr/mpfb/repo/src/mpfb/data') if os.path.isdir(p)), None)

def target_delta(n, targets):
    """係数の組 [(名前, 重み)] → 頂点ごとの移動（n×3。メートル、正面 −Z・右 +X）。重みは負でもよい（逆向きに当てる）"""
    D = np.zeros((n, 3))
    for name, w in targets:
        idx, d = [], []
        for t in gzip.open(os.path.join(DATA, 'targets', name + '.target.gz'), 'rt'):
            if t.startswith('#') or not t.strip(): continue
            a = t.split(); idx.append(int(a[0])); d.append([float(a[1]), float(a[2]), float(a[3])])
        if idx: D[idx] += w * np.array(d)
    return D * [-0.1, 0.1, -0.1]

class Base:
    def __init__(self, targets):
        V, VT, faces, grp = [], [], {}, None
        for line in open(os.path.join(DATA, '3dobjs/base.obj')):
            if line.startswith('v '): V.append([float(x) for x in line.split()[1:4]])
            elif line.startswith('vt '): VT.append([float(x) for x in line.split()[1:3]])
            elif line.startswith('g '): grp = line.split()[1]
            elif line.startswith('f '):
                c = [t.split('/') for t in line.split()[1:]]
                faces.setdefault(grp, []).append(([int(t[0]) - 1 for t in c], [int(t[1]) - 1 for t in c]))
        V = np.array(V)
        self.V = V * [-0.1, 0.1, -0.1] + target_delta(len(V), targets)          # → メートル、正面 −Z、右 +X
        self.VT = np.array(VT); self.faces = faces
        self.groups = json.load(open(os.path.join(DATA, 'mesh_metadata/basemesh_vertex_groups.json')))
        self.rig = json.load(open(os.path.join(DATA, 'rigs/standard/rig.game_engine.json')))
        wj = json.load(open(os.path.join(DATA, 'rigs/standard/weights.game_engine.json')))['weights']
        self.bones = sorted(self.rig.keys())
        W = np.zeros((len(V), len(self.bones)), np.float32)
        for b, lst in wj.items():
            if lst: a = np.array(lst); W[a[:, 0].astype(int), self.bones.index(b)] = a[:, 1]
        s = W.sum(1, keepdims=True); self.W = W / np.where(s > 0, s, 1)
    def group(self, name):
        return np.concatenate([np.arange(a, b + 1) for a, b in self.groups[name]])
    def joint(self, name):                     # 関節＝小さな立方体の中心
        return self.V[self.group(name)].mean(0)
    def head(self, bone):                      # 骨の付け根
        return self.joint(self.rig[bone]['head']['cube_name'])
    def tris(self, grp):                       # 三角形（頂点の番号, MPFB の UV の番号）
        T, TT = [], []
        for f, t in self.faces[grp]:
            T.append([f[0], f[1], f[2]]); TT.append([t[0], t[1], t[2]])
            if len(f) == 4: T.append([f[0], f[2], f[3]]); TT.append([t[0], t[2], t[3]])
        return np.array(T), np.array(TT)
