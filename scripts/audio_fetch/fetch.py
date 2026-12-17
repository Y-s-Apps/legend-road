#!/usr/bin/env python3
"""Download the exact Freesound CC0 recordings used by scripts/audio_fetch/process.py.

All sources are verified Creative Commons 0 (CC0 1.0 Public Domain) on Freesound.org:
- 5 unified stadium crowd recordings from FC St. Pauli's Millerntor Stadium (by itmightgetloud)
- 5 match SFX recordings (kick, kick_soft, post, whistle_short, whistle_long)
Raw downloads are cached in scripts/audio_fetch/raw/ (gitignored).
"""
import os
import re
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW_DIR = os.path.join(HERE, "raw")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; legend-road-audio-fetch/2.0)"}

# Exact Freesound CC0 recordings used for LEGEND ROAD (10 recordings; slow.mp3 is synthesized)
SOURCES = [
    # Millerntor Stadium crowd set (itmightgetloud — "Sound Of Sankt Pauli", ~29,546 crowd)
    {"id": 829454, "role": "bed_hot",        "author": "itmightgetloud",   "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction General Ambience 01"},
    {"id": 829456, "role": "bed",            "author": "itmightgetloud",   "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Mood Waves 01"},
    {"id": 829453, "role": "swell/cheer_b",  "author": "itmightgetloud",   "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01"},
    {"id": 829455, "role": "roar",           "author": "itmightgetloud",   "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Goal 01"},
    {"id": 829452, "role": "ooh/groan",      "author": "itmightgetloud",   "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Chance Missed 01"},
    # Match SFX (unchanged from round 1)
    {"id": 813402, "role": "kick",           "author": "Luisa_Sanchez",    "title": "Soccer ball kick"},
    {"id": 555042, "role": "kick_soft",      "author": "bittermelonheart", "title": "Soccer Ball Kick"},
    {"id": 406490, "role": "post",           "author": "Anthousai",        "title": "hit - metallic - basketball hoop pipe 01.wav"},
    {"id": 538422, "role": "whistle_short",  "author": "Rosa-Orenes256",   "title": "Referee whistle sound.wav"},
    {"id": 817398, "role": "whistle_long",   "author": "Chaos-Kid",        "title": "Coach whistle"},
]


def fetch_one(sid: int, author: str = None, force: bool = False) -> str:
    os.makedirs(RAW_DIR, exist_ok=True)
    dst = os.path.join(RAW_DIR, f"fs_{sid}.mp3")
    if os.path.exists(dst) and os.path.getsize(dst) > 1000 and not force:
        return dst

    page_url = (
        f"https://freesound.org/people/{author}/sounds/{sid}/"
        if author else f"https://freesound.org/s/{sid}/"
    )
    req = urllib.request.Request(page_url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        body = resp.read().decode("utf-8", "ignore")

    if "creativecommons.org/publicdomain/zero/1.0" not in body:
        raise RuntimeError(f"Sound {sid} did not verify as CC0 1.0 on {page_url}")

    urls = sorted(set(re.findall(r'https://cdn\.freesound\.org/previews/\d+/[^"\'\s<>]+', body)))
    hq_mp3 = [u for u in urls if u.endswith("-hq.mp3")]
    dl_url = hq_mp3[0] if hq_mp3 else (urls[0] if urls else "")
    if not dl_url:
        raise RuntimeError(f"No preview audio URL found for sound {sid}")

    req2 = urllib.request.Request(dl_url, headers=HEADERS)
    with urllib.request.urlopen(req2, timeout=45) as resp2:
        data = resp2.read()
    with open(dst, "wb") as f:
        f.write(data)
    print(f"Downloaded fs_{sid}.mp3 ({len(data)/1024:.1f} KB) [CC0 verified]")
    time.sleep(0.25)
    return dst


def fetch_all(force: bool = False):
    for s in SOURCES:
        fetch_one(s["id"], author=s["author"], force=force)
    print(f"All {len(SOURCES)} CC0 source recordings ready in {RAW_DIR}")


if __name__ == "__main__":
    fetch_all(force="--force" in sys.argv)
