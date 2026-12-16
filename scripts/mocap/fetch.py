#!/usr/bin/env python3
"""Download only the specific CMU Graphics Lab Motion Capture Database files used by build.py.

Respects CMU's FAQ ("Please don't crawl this database for all motions"):
downloads only the 6 subject .asf files and 8 trial .amc files actually converted,
one at a time, with local caching in scripts/mocap/raw/cmu/ (gitignored).
"""
import os
import sys
import time
import urllib.request

BASE_URL = "http://mocap.cs.cmu.edu/subjects"
RAW_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "raw", "cmu")

# Exact CMU trials used by scripts/mocap/build.py (6 subjects, 8 trials)
TRIALS = [
    (10, [2]),          # pass_r / pass_l (soccer - kick ball)
    (11, [1]),          # shot_r / shot_l (soccer - kick ball)
    (16, [3]),          # header (high jump)
    (35, [17]),         # run_jog (run/jog)
    (142, [9]),         # celebrate (Joy)
    (143, [1, 2, 42]),  # run_sprint (Run), stop (Run to Stop), cut_180 (Run 180 turnaround)
]


def download(url: str, dst: str, force: bool = False) -> bool:
    if os.path.exists(dst) and os.path.getsize(dst) > 100 and not force:
        return False
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "legend-road-mocap-fetch/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    with open(dst, "wb") as f:
        f.write(data)
    return True


def fetch_all(trials=None, force: bool = False):
    if trials is None:
        trials = TRIALS
    fetched = 0
    for subj, tlist in trials:
        s = f"{subj:02d}"
        asf_url = f"{BASE_URL}/{s}/{s}.asf"
        asf_dst = os.path.join(RAW_DIR, s, f"{s}.asf")
        if download(asf_url, asf_dst, force=force):
            print(f"Downloaded {s}/{s}.asf")
            fetched += 1
            time.sleep(0.2)
        for t in tlist:
            ts = f"{t:02d}"
            amc_url = f"{BASE_URL}/{s}/{s}_{ts}.amc"
            amc_dst = os.path.join(RAW_DIR, s, f"{s}_{ts}.amc")
            if download(amc_url, amc_dst, force=force):
                print(f"Downloaded {s}/{s}_{ts}.amc")
                fetched += 1
                time.sleep(0.2)
    print(f"Done. Newly downloaded {fetched} files into {RAW_DIR}")


if __name__ == "__main__":
    force = "--force" in sys.argv
    fetch_all(force=force)
