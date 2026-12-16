"""CMU Acclaim ASF/AMC parser and exact Forward Kinematics (in meters)."""
from dataclasses import dataclass, field
import numpy as np


@dataclass
class Bone:
    name: str
    direction: np.ndarray  # unit vector (3,) in ASF world bind coords
    length: float          # in meters
    axis: np.ndarray       # (3,) degrees or radians converted to radians
    axis_order: str        # e.g. 'XYZ'
    dof: list = field(default_factory=list)  # e.g. ['rx', 'ry', 'rz']
    parent: str = ""
    children: list = field(default_factory=list)
    C: np.ndarray = field(default_factory=lambda: np.eye(3))
    C_inv: np.ndarray = field(default_factory=lambda: np.eye(3))


def euler_mat(angles_rad, order: str) -> np.ndarray:
    """Build 3x3 rotation matrix from intrinsic/extrinsic ASF convention.

    In Acclaim ASF/AMC, order 'XYZ' with (rx, ry, rz) means:
      M = Rz(rz) @ Ry(ry) @ Rx(rx)
    applied to column vectors.
    """
    M = np.eye(3, dtype=np.float64)
    for ang, ax in zip(angles_rad, order.lower()):
        c, s = np.cos(ang), np.sin(ang)
        if ax == "x":
            R = np.array([[1.0, 0.0, 0.0], [0.0, c, -s], [0.0, s, c]])
        elif ax == "y":
            R = np.array([[c, 0.0, s], [0.0, 1.0, 0.0], [-s, 0.0, c]])
        elif ax == "z":
            R = np.array([[c, -s, 0.0], [s, c, 0.0], [0.0, 0.0, 1.0]])
        else:
            raise ValueError(f"Unknown axis {ax}")
        M = R @ M
    return M


def parse_asf(path: str):
    """Parse an Acclaim .asf skeleton file."""
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        lines = [line.strip() for line in f]

    length_scale = 0.45
    angle_unit = "deg"
    root_order = ["TX", "TY", "TZ", "RX", "RY", "RZ"]
    root_axis = "XYZ"

    bones = {}
    section = None
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        i += 1
        if not line or line.startswith("#"):
            continue
        if line.startswith(":"):
            section = line.split()[0].lower()
            continue

        if section == ":units":
            parts = line.split()
            if parts[0].lower() == "length":
                length_scale = float(parts[1])
            elif parts[0].lower() == "angle":
                angle_unit = parts[1].lower()
        elif section == ":root":
            parts = line.split()
            if parts[0].lower() == "order":
                root_order = [p.upper() for p in parts[1:]]
            elif parts[0].lower() == "axis":
                root_axis = parts[1].upper()
        elif section == ":bonedata":
            if line == "begin":
                bname = ""
                direction = np.zeros(3)
                blen = 0.0
                axis = np.zeros(3)
                axis_order = "XYZ"
                dof = []
                while i < n:
                    bl = lines[i]
                    i += 1
                    if bl == "end":
                        break
                    p = bl.split()
                    if not p:
                        continue
                    k = p[0].lower()
                    if k == "name":
                        bname = p[1]
                    elif k == "direction":
                        direction = np.array([float(p[1]), float(p[2]), float(p[3])], dtype=np.float64)
                        norm = np.linalg.norm(direction)
                        if norm > 1e-12:
                            direction /= norm
                    elif k == "length":
                        blen = float(p[1])
                    elif k == "axis":
                        axis = np.array([float(p[1]), float(p[2]), float(p[3])], dtype=np.float64)
                        axis_order = p[4].upper() if len(p) > 4 else "XYZ"
                    elif k == "dof":
                        dof = [d.lower() for d in p[1:]]
                # Meter conversion per CMU FAQ: (1.0 / length_scale) * 0.0254
                meter_scale = (1.0 / length_scale) * 0.0254
                ax_rad = np.deg2rad(axis) if angle_unit == "deg" else axis.copy()
                C = euler_mat(ax_rad, axis_order)
                bones[bname] = Bone(
                    name=bname,
                    direction=direction,
                    length=blen * meter_scale,
                    axis=ax_rad,
                    axis_order=axis_order,
                    dof=dof,
                    C=C,
                    C_inv=C.T,
                )
        elif section == ":hierarchy":
            if line in ("begin", "end"):
                continue
            parts = line.split()
            parent_name = parts[0]
            for child_name in parts[1:]:
                if child_name in bones:
                    bones[child_name].parent = parent_name
                if parent_name in bones:
                    bones[parent_name].children.append(child_name)

    meter_scale = (1.0 / length_scale) * 0.0254
    # Build topological order
    root_children = [b.name for b in bones.values() if b.parent == "root"]
    order = []
    stack = list(reversed(root_children))
    while stack:
        bn = stack.pop()
        order.append(bn)
        for ch in reversed(bones[bn].children):
            stack.append(ch)

    return {
        "meter_scale": meter_scale,
        "angle_unit": angle_unit,
        "root_order": root_order,
        "root_axis": root_axis,
        "bones": bones,
        "order": order,
    }


def parse_amc(path: str, skel: dict):
    """Parse an Acclaim .amc motion file into per-frame channel dict arrays."""
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        lines = [line.strip() for line in f]

    frames = []
    cur = None
    for line in lines:
        if not line or line.startswith("#") or line.startswith(":"):
            continue
        parts = line.split()
        if len(parts) == 1 and parts[0].isdigit():
            if cur is not None:
                frames.append(cur)
            cur = {}
        elif cur is not None:
            cur[parts[0]] = [float(x) for x in parts[1:]]
    if cur is not None:
        frames.append(cur)

    return frames


def compute_fk(skel: dict, frames: list):
    """Compute world joint positions and world rotation matrices for all frames.

    Returns:
      start_pos: dict[bone_name -> (F, 3)] in meters ('root' included)
      end_pos:   dict[bone_name -> (F, 3)] in meters ('root' == start_pos['root'])
      world_rot: dict[bone_name -> (F, 3, 3)] ('root' included)
    """
    F = len(frames)
    bones = skel["bones"]
    order = skel["order"]
    scale = skel["meter_scale"]
    to_rad = np.pi / 180.0 if skel["angle_unit"] == "deg" else 1.0
    root_order = skel["root_order"]

    start_pos = {"root": np.zeros((F, 3), dtype=np.float64)}
    end_pos = {"root": np.zeros((F, 3), dtype=np.float64)}
    world_rot = {"root": np.zeros((F, 3, 3), dtype=np.float64)}
    for bn in order:
        start_pos[bn] = np.zeros((F, 3), dtype=np.float64)
        end_pos[bn] = np.zeros((F, 3), dtype=np.float64)
        world_rot[bn] = np.zeros((F, 3, 3), dtype=np.float64)

    # Pre-index root order
    tx_i = root_order.index("TX")
    ty_i = root_order.index("TY")
    tz_i = root_order.index("TZ")
    rot_indices = [(idx, ch[1].lower()) for idx, ch in enumerate(root_order) if ch.startswith("R")]
    rot_axes = "".join(ax for _, ax in rot_indices)

    for fi, fr in enumerate(frames):
        rv = fr["root"]
        rp = np.array([rv[tx_i], rv[ty_i], rv[tz_i]], dtype=np.float64) * scale
        ra = [rv[idx] * to_rad for idx, _ in rot_indices]
        Rr = euler_mat(ra, rot_axes)
        start_pos["root"][fi] = rp
        end_pos["root"][fi] = rp
        world_rot["root"][fi] = Rr

        for bn in order:
            b = bones[bn]
            p_end = end_pos[b.parent][fi]
            p_rot = world_rot[b.parent][fi]
            vals = fr.get(bn)
            if vals and b.dof:
                dof_axes = "".join(d[1] for d in b.dof if d.startswith("r"))
                angs = [v * to_rad for v, d in zip(vals, b.dof) if d.startswith("r")]
                M_dof = euler_mat(angs, dof_axes)
                R_local = b.C @ M_dof @ b.C_inv
            else:
                R_local = np.eye(3)
            R_w = p_rot @ R_local
            start_pos[bn][fi] = p_end
            end_pos[bn][fi] = p_end + R_w @ (b.direction * b.length)
            world_rot[bn][fi] = R_w

    return start_pos, end_pos, world_rot


def compute_rest_pose(skel: dict):
    """Compute bind-pose FK (zero AMC angles, root at origin)."""
    zero_frame = {"root": [0.0] * len(skel["root_order"])}
    sp, ep, wr = compute_fk(skel, [zero_frame])
    return (
        {k: v[0] for k, v in sp.items()},
        {k: v[0] for k, v in ep.items()},
        {k: v[0] for k, v in wr.items()},
    )
