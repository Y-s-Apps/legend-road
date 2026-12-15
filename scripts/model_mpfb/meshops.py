# メッシュの道具：等値線で切る、法線、ならす、軽くする（pymeshlab）、陰（embree）
import numpy as np

sm = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))

def slice_mesh(P, T, f, attrs, lab, mask=None, refine=None):
    """f=0 の線で三角形を切る。mask（三角形ごと）のどれかに属する辺だけを切る。attrs は頂点ごとの配列の辞書（線形に補間）。
    refine（位置 → f）を渡すと、辺の上で f=0 になる点を二分法で探す（f が位置について直線的でないとき、線がギザギザにならない）。
    戻り値：P, T, f, attrs, lab（子は親のラベルを受けつぐ）"""
    f = np.where(np.abs(f) < 1e-7, 1e-7, f).astype(np.float64)
    sgn = f > 0
    m = np.ones(len(T), bool) if mask is None else mask
    cross = sgn[T] != sgn[T[:, [1, 2, 0]]]                    # 辺 (0,1),(1,2),(2,0)
    ek = lambda a, b: (min(a, b), max(a, b))
    want = set()
    for t in np.nonzero(m & cross.any(1))[0]:
        for k in range(3):
            if cross[t, k]: want.add(ek(int(T[t, k]), int(T[t, (k + 1) % 3])))
    if not want: return P, T, f, attrs, lab
    edges = sorted(want); new = {}
    a = np.array([e[0] for e in edges]); b = np.array([e[1] for e in edges])
    s = (f[a] / (f[a] - f[b]))[:, None]
    if refine is not None:
        lo, hi, pa = np.zeros(len(a)), np.ones(len(a)), f[a] > 0
        for _ in range(12):
            mid = (lo + hi) / 2; same = (refine(P[a] + (P[b] - P[a]) * mid[:, None]) > 0) == pa
            lo = np.where(same, mid, lo); hi = np.where(same, hi, mid)
        s = np.clip((lo + hi) / 2, 0.02, 0.98)[:, None]
    P2 = np.vstack([P, P[a] + (P[b] - P[a]) * s]); f2 = np.concatenate([f, np.zeros(len(edges))])
    attrs2 = {k: np.vstack([v, v[a] + (v[b] - v[a]) * s]) if v.ndim == 2 else np.concatenate([v, v[a] + (v[b] - v[a]) * s[:, 0]]) for k, v in attrs.items()}
    for i, e in enumerate(edges): new[e] = len(P) + i
    outT, outL = [], []
    for t in range(len(T)):
        v = [int(x) for x in T[t]]; sp = [new.get(ek(v[k], v[(k + 1) % 3])) for k in range(3)]
        n = sum(x is not None for x in sp)
        if n == 0: outT.append(v); outL.append(lab[t]); continue
        if n == 1:
            k = next(i for i in range(3) if sp[i] is not None); A, B_, C = v[k], v[(k + 1) % 3], v[(k + 2) % 3]; M = sp[k]
            outT += [[A, M, C], [M, B_, C]]; outL += [lab[t]] * 2
        else:
            k = next(i for i in range(3) if sp[i] is None)       # 切られない辺 (k, k+1) の向かいの頂点が単独
            A, B_, C = v[k], v[(k + 1) % 3], v[(k + 2) % 3]; MB, MA = sp[(k + 1) % 3], sp[(k + 2) % 3]   # MB：辺 B-C 上、MA：辺 C-A 上
            outT += [[C, MA, MB], [A, B_, MB], [A, MB, MA]]; outL += [lab[t]] * 3
    return P2, np.array(outT), f2, attrs2, np.array(outL)

def vnormals(P, T):
    n = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); N = np.zeros_like(P)
    for k in range(3): np.add.at(N, T[:, k], n)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)

def adjacency(n, T):
    import scipy.sparse as sp
    i = np.concatenate([T[:, 0], T[:, 1], T[:, 2], T[:, 1], T[:, 2], T[:, 0]]); j = np.concatenate([T[:, 1], T[:, 2], T[:, 0], T[:, 0], T[:, 1], T[:, 2]])
    A = sp.coo_matrix((np.ones(len(i)), (i, j)), shape=(n, n)).tocsr(); A.data[:] = 1
    return A

def smooth(X, A, it=1, lam=0.5):
    deg = np.maximum(np.asarray(A.sum(1)).ravel(), 1)[:, None] if X.ndim == 2 else np.maximum(np.asarray(A.sum(1)).ravel(), 1)
    for _ in range(it): X = X + lam * ((A @ X) / deg - X)
    return X

def decimate(P, T, target, quality=None, keep_faces=None):
    """pymeshlab の QEM。頂点はもとの位置から動かさない（optimalplacement=False）。境界は保つ。keep_faces：減らさない三角形。
    戻り値：P, T, src（新しい頂点 → もとの頂点の番号）"""
    import pymeshlab
    from scipy.spatial import cKDTree
    ms = pymeshlab.MeshSet()
    q = (quality if quality is not None else np.ones(len(P))).astype(np.float64)
    sel = keep_faces is not None
    fs = np.zeros(len(T)) if not sel else (~keep_faces).astype(np.float64)
    ms.add_mesh(pymeshlab.Mesh(vertex_matrix=P.astype(np.float64), face_matrix=T.astype(np.int32), v_scalar_array=q, f_scalar_array=fs))
    if sel:
        ms.compute_selection_by_condition_per_face(condselect='fq > 0.5')
        target = max(100, target - int(keep_faces.sum()))
    ms.meshing_decimation_quadric_edge_collapse(targetfacenum=int(target), qualitythr=0.4, preserveboundary=True, boundaryweight=2.0, preservenormal=True, preservetopology=True,
                                                optimalplacement=False, planarquadric=True, planarweight=0.002, qualityweight=quality is not None, autoclean=True, selected=sel)
    m = ms.current_mesh(); P2 = m.vertex_matrix(); T2 = m.face_matrix()
    d, src = cKDTree(P).query(P2)
    assert d.max() < 1e-6, d.max()
    return P2, T2.astype(np.int64), src

def ao(P, T, N, occ_P=None, occ_T=None, rays=64, maxd=None, seed=1):
    """頂点ごとの陰（1＝開けている）。cos で重みをつけた半球に光線を飛ばす"""
    import trimesh
    Pa, Ta = (P, T) if occ_P is None else (np.vstack([P, occ_P]), np.vstack([T, occ_T + len(P)]))
    mesh = trimesh.Trimesh(Pa, Ta, process=False); rt = trimesh.ray.ray_pyembree.RayMeshIntersector(mesh)
    rng = np.random.default_rng(seed); n = len(P); hit = np.zeros(n)
    t1 = np.cross(N, [0.0, 1.0, 0.0]); bad = np.linalg.norm(t1, axis=1) < 1e-3; t1[bad] = np.cross(N[bad], [1.0, 0, 0]); t1 /= np.linalg.norm(t1, axis=1, keepdims=True); t2 = np.cross(N, t1)
    for _ in range(rays):
        u, v = rng.random(n), rng.random(n); r = np.sqrt(u); th = 2 * np.pi * v
        d = t1 * (r * np.cos(th))[:, None] + t2 * (r * np.sin(th))[:, None] + N * np.sqrt(1 - u)[:, None]
        o = P + N * 1e-4
        if maxd is None: hit += rt.intersects_any(o, d)
        else:
            loc, ir, _ = rt.intersects_location(o, d, multiple_hits=False)
            h = np.zeros(n, bool); h[ir[np.linalg.norm(loc - o[ir], axis=1) < maxd]] = True; hit += h
    return 1 - hit / rays
