"""LEGEND ROAD 17-bone skeleton definition, FK, quaternion math, and mirroring."""
import json
import os
import struct
import numpy as np
from scipy.spatial.transform import Rotation

BONES_17 = [
    "hips", "spine", "chest", "neck", "head",
    "armL", "foreL", "handL",
    "armR", "foreR", "handR",
    "legL", "shinL", "footL",
    "legR", "shinR", "footR",
]

PARENTS = {
    "hips": None,
    "spine": "hips",
    "chest": "spine",
    "neck": "chest",
    "head": "neck",
    "armL": "chest",
    "foreL": "armL",
    "handL": "foreL",
    "armR": "chest",
    "foreR": "armR",
    "handR": "foreR",
    "legL": "hips",
    "shinL": "legL",
    "footL": "shinL",
    "legR": "hips",
    "shinR": "legR",
    "footR": "shinR",
}

MIRROR_SWAP = {
    "armL": "armR", "armR": "armL",
    "foreL": "foreR", "foreR": "foreL",
    "handL": "handR", "handR": "handL",
    "legL": "legR", "legR": "legL",
    "shinL": "shinR", "shinR": "shinL",
    "footL": "footR", "footR": "footL",
}

# Sole points relative to footL / footR bone (matches src/three/anim.js SOLE)
# [heel, ball, toe]
SOLE_LOCAL = np.array([
    [0.0, -0.080,  0.066],
    [0.0, -0.080, -0.110],
    [0.0, -0.058, -0.196],
], dtype=np.float64)

INSTEP_LOCAL = np.array([0.0, -0.045, -0.100], dtype=np.float64)


def load_glb_skeleton(glb_path: str = None):
    """Read local bone offsets and rest world positions from public/models/player.glb."""
    if glb_path is None:
        root_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        glb_path = os.path.join(root_dir, "public", "models", "player.glb")

    with open(glb_path, "rb") as f:
        data = f.read()
    magic, ver, _ = struct.unpack_from("<4sII", data, 0)
    assert magic == b"glTF" and ver == 2
    off = 12
    gltf = None
    while off < len(data):
        clen, ctype = struct.unpack_from("<I4s", data, off)
        off += 8
        chunk = data[off:off + clen]
        off += clen
        if ctype == b"JSON":
            gltf = json.loads(chunk.decode("utf-8"))
            break

    nodes = gltf["nodes"]
    skin = gltf["skins"][0]
    by_name = {nodes[j]["name"]: nodes[j] for j in skin["joints"]}

    offsets = {}
    for bn in BONES_17:
        t = by_name[bn].get("translation", [0.0, 0.0, 0.0])
        offsets[bn] = np.array(t, dtype=np.float64)

    rest_world = {}
    for bn in BONES_17:
        p = PARENTS[bn]
        rest_world[bn] = offsets[bn].copy() if p is None else rest_world[p] + offsets[bn]

    return offsets, rest_world


def mat_to_quat_xyzw(R: np.ndarray) -> np.ndarray:
    """Convert (3,3) or (N,3,3) rotation matrix to xyzw quaternion(s)."""
    q = Rotation.from_matrix(R).as_quat()  # scipy returns [x, y, z, w]
    return q


def quat_xyzw_to_mat(q: np.ndarray) -> np.ndarray:
    """Convert xyzw quaternion(s) to (3,3) or (N,3,3) rotation matrix."""
    return Rotation.from_quat(q).as_matrix()


def ensure_quat_continuity(quats: np.ndarray) -> np.ndarray:
    """Ensure consecutive quaternions stay in the same hemisphere (dot >= 0)."""
    out = quats.copy()
    if len(out) == 0:
        return out
    if out[0, 3] < 0:
        out[0] = -out[0]
    for i in range(1, len(out)):
        if np.dot(out[i - 1], out[i]) < 0:
            out[i] = -out[i]
    return out


def fk_17(root_pos: np.ndarray, local_quats: dict, offsets: dict):
    """Forward kinematics for LEGEND ROAD's 17-bone skeleton.

    Args:
      root_pos: (F, 3) hips world positions
      local_quats: dict[bone_name -> (F, 4)] xyzw quaternions
      offsets: dict[bone_name -> (3,)] from load_glb_skeleton()

    Returns:
      world_pos: dict[bone_name -> (F, 3)]
      world_rot: dict[bone_name -> (F, 3, 3)]
    """
    F = len(root_pos)
    world_pos = {}
    world_rot = {}
    for bn in BONES_17:
        R_loc = quat_xyzw_to_mat(local_quats[bn])
        p = PARENTS[bn]
        if p is None:
            world_pos[bn] = root_pos.copy()
            world_rot[bn] = R_loc
        else:
            # (F, 3, 3) @ (3,) -> (F, 3)
            world_pos[bn] = world_pos[p] + np.einsum("fij,j->fi", world_rot[p], offsets[bn])
            world_rot[bn] = world_rot[p] @ R_loc
    return world_pos, world_rot


def sole_positions(world_pos: dict, world_rot: dict, side: str) -> np.ndarray:
    """Return (F, 3, 3) world positions of [heel, ball, toe] for side 'L' or 'R'."""
    fn = "foot" + side
    fp = world_pos[fn]   # (F, 3)
    fr = world_rot[fn]   # (F, 3, 3)
    # (F, 3, 3) @ (3, 3).T -> (F, 3_pts, 3_xyz)
    return fp[:, None, :] + np.einsum("fij,kj->fki", fr, SOLE_LOCAL)


def mirror_quat_xyzw(q: np.ndarray) -> np.ndarray:
    """Mirror xyzw quaternion(s) across the YZ plane (X -> -X): (x, -y, -z, w)."""
    out = q.copy()
    out[..., 1] = -out[..., 1]
    out[..., 2] = -out[..., 2]
    return out


def mirror_motion_dict(motion: dict, new_id: str) -> dict:
    """Create a left/right mirrored motion dict from an existing motion dict."""
    out = {
        "id": new_id,
        "fps": motion["fps"],
        "frames": motion["frames"],
        "loop": motion["loop"],
        "root": [[round(-p[0], 4), p[1], p[2]] for p in motion["root"]],
        "rot": {},
        "contact": {
            "L": list(motion["contact"]["R"]),
            "R": list(motion["contact"]["L"]),
        },
        "events": dict(motion["events"]),
        "source": dict(motion["source"]),
    }
    out["source"]["note"] = (out["source"].get("note", "") + " (mirrored X)").strip()
    for bn in BONES_17:
        src_bn = MIRROR_SWAP.get(bn, bn)
        arr = np.array(motion["rot"][src_bn], dtype=np.float64)
        m = ensure_quat_continuity(mirror_quat_xyzw(arr))
        out["rot"][bn] = [[round(float(x), 4) for x in row] for row in m]
    return out
