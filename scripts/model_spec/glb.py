# 小さな GLB の読み書き（外部ライブラリなし）。参考モデルの書き出しと check_model.py で共有する
import json, struct

COMP = {5120: ('b', 1), 5121: ('B', 1), 5122: ('h', 2), 5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}
NCOMP = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

def read_glb(path):
    data = open(path, 'rb').read()
    magic, ver, length = struct.unpack_from('<4sII', data, 0)
    if magic != b'glTF': raise ValueError('GLB ではありません（先頭が glTF ではない）')
    if ver != 2: raise ValueError(f'glTF のバージョンが 2 ではありません（{ver}）')
    off, gltf, binc = 12, None, b''
    while off < len(data):
        clen, ctype = struct.unpack_from('<I4s', data, off); off += 8
        chunk = data[off:off + clen]; off += clen
        if ctype == b'JSON': gltf = json.loads(chunk.decode('utf-8'))
        elif ctype == b'BIN\x00': binc = chunk
    return gltf, binc

def accessor(gltf, binc, i):
    a = gltf['accessors'][i]; bv = gltf['bufferViews'][a['bufferView']]
    fmt, size = COMP[a['componentType']]; n = NCOMP[a['type']]
    stride = bv.get('byteStride', size * n); base = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    out = []
    for k in range(a['count']):
        vals = struct.unpack_from('<' + fmt * n, binc, base + k * stride)
        if a.get('normalized'):
            m = {5121: 255, 5123: 65535, 5120: 127, 5122: 32767}[a['componentType']]
            vals = tuple(v / m for v in vals)
        out.append(vals if n > 1 else vals[0])
    return out

class Writer:
    def __init__(self):
        self.bin = bytearray(); self.views = []; self.accs = []
    def _view(self, raw, target=None):
        while len(self.bin) % 4: self.bin.append(0)
        v = {'buffer': 0, 'byteOffset': len(self.bin), 'byteLength': len(raw)}
        if target: v['target'] = target
        self.bin += raw; self.views.append(v); return len(self.views) - 1
    def acc(self, values, ctype, typ, target=None, minmax=False):
        fmt, _ = COMP[ctype]; n = NCOMP[typ]
        flat = [x for v in values for x in (v if n > 1 else (v,))]
        raw = struct.pack('<' + fmt * len(flat), *flat)
        a = {'bufferView': self._view(raw, target), 'componentType': ctype, 'count': len(values), 'type': typ}
        if minmax:
            cols = list(zip(*values)) if n > 1 else [values]
            a['min'] = [min(c) for c in cols]; a['max'] = [max(c) for c in cols]
        self.accs.append(a); return len(self.accs) - 1
    def image(self, png):
        return self._view(png)
    def save(self, path, gltf):
        gltf['bufferViews'] = self.views; gltf['accessors'] = self.accs
        while len(self.bin) % 4: self.bin.append(0)
        gltf['buffers'] = [{'byteLength': len(self.bin)}]
        js = json.dumps(gltf, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        while len(js) % 4: js += b' '
        total = 12 + 8 + len(js) + 8 + len(self.bin)
        with open(path, 'wb') as f:
            f.write(struct.pack('<4sII', b'glTF', 2, total))
            f.write(struct.pack('<I4s', len(js), b'JSON')); f.write(js)
            f.write(struct.pack('<I4s', len(self.bin), b'BIN\x00')); f.write(self.bin)
