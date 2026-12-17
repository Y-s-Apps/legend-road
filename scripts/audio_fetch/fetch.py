#!/usr/bin/env python3
"""Download the exact Freesound recordings used by scripts/audio_fetch/process.py and process_away.py.

All sources are license-verified on Freesound.org before download:
- 5 unified stadium crowd recordings from FC St. Pauli's Millerntor Stadium (itmightgetloud, CC0 1.0)
  -> used for home crowd AND Plan B away crowd (away_*_b.mp3)
- 3 broadcast stadium/arena crowd recordings from Yle Archive (YleArkisto, CC BY 4.0)
  -> used for Plan A away crowd (away_*.mp3)
- 5 match SFX recordings (kick, kick_soft, post, whistle_short, whistle_long; CC0 1.0)
Raw downloads are cached in scripts/audio_fetch/raw/ (gitignored).
"""
import os
import re
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW_DIR = os.path.join(HERE, "raw")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; legend-road-audio-fetch/3.0)"}

LICENSE_MARKERS = {
    "CC0 1.0": "creativecommons.org/publicdomain/zero/1.0",
    "CC BY 4.0": "creativecommons.org/licenses/by/4.0",
}

# Exact Freesound recordings used for LEGEND ROAD (slow.mp3 is synthesized; cheer_j.mp3 is author's recording)
SOURCES = [
    # Millerntor Stadium crowd set (itmightgetloud — "Sound Of Sankt Pauli", ~29,546 crowd, CC0 1.0)
    # Also used for Away Plan B (unused takes/windows)
    {"id": 829454, "role": "bed_hot",              "author": "itmightgetloud",   "license": "CC0 1.0",   "verified": "2026-12-17", "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction General Ambience 01"},
    {"id": 829456, "role": "bed/away_bed_b",       "author": "itmightgetloud",   "license": "CC0 1.0",   "verified": "2026-12-17", "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Mood Waves 01"},
    {"id": 829453, "role": "swell/cheer_b/away_b", "author": "itmightgetloud",   "license": "CC0 1.0",   "verified": "2026-12-17", "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Excited 01"},
    {"id": 829455, "role": "roar/away_roar_b",     "author": "itmightgetloud",   "license": "CC0 1.0",   "verified": "2026-12-17", "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Goal 01"},
    {"id": 829452, "role": "ooh/groan/away_ooh_b", "author": "itmightgetloud",   "license": "CC0 1.0",   "verified": "2026-12-17", "title": "CRWDReac-SOCCER_Millerntor Stadium Crowd Reaction Chance Missed 01"},
    # Away Plan A: Smaller sports crowd broadcast recordings (YleArkisto, CC BY 4.0)
    {"id": 316719, "role": "away_bed/away_cheer",  "author": "YleArkisto",       "license": "CC BY 4.0", "verified": "2026-12-17", "title": "Urheilukilpailut, yleisurheilu, kannustava yleiso / Large, supportive, cheering crowd, sports competition, athletics"},
    {"id": 316717, "role": "away_roar",            "author": "YleArkisto",       "license": "CC BY 4.0", "verified": "2026-12-17", "title": "Urheilukilpailut, yleisurheilu, yleiso huutaa / Large, supportive, cheering crowd, sports competition, athletics, winning performance"},
    {"id": 361690, "role": "away_ooh",             "author": "YleArkisto",       "license": "CC BY 4.0", "verified": "2026-12-17", "title": "Jaakiekko, ottelu, maali / Ice hockey, match in the 1970s in the ice-stadium, audience reacting"},
    # Match SFX (unchanged from round 1, CC0 1.0)
    {"id": 813402, "role": "kick",                 "author": "Luisa_Sanchez",    "license": "CC0 1.0",   "verified": "2026-12-16", "title": "Soccer ball kick"},
    {"id": 555042, "role": "kick_soft",            "author": "bittermelonheart", "license": "CC0 1.0",   "verified": "2026-12-16", "title": "Soccer Ball Kick"},
    {"id": 406490, "role": "post",                 "author": "Anthousai",        "license": "CC0 1.0",   "verified": "2026-12-16", "title": "hit - metallic - basketball hoop pipe 01.wav"},
    {"id": 538422, "role": "whistle_short",        "author": "Rosa-Orenes256",   "license": "CC0 1.0",   "verified": "2026-12-16", "title": "Referee whistle sound.wav"},
    {"id": 817398, "role": "whistle_long",         "author": "Chaos-Kid",        "license": "CC0 1.0",   "verified": "2026-12-16", "title": "Coach whistle"},
]


def verify_license(body: str, expected_license: str, sid: int, page_url: str):
    # Strictly forbid NC, ND, Sampling+
    for bad in ("creativecommons.org/licenses/by-nc", "creativecommons.org/licenses/by-nd", "creativecommons.org/licenses/sampling+"):
        if bad in body:
            raise RuntimeError(f"Sound {sid} has forbidden license marker ({bad}) on {page_url}")
    marker = LICENSE_MARKERS.get(expected_license)
    if not marker or marker not in body:
        raise RuntimeError(f"Sound {sid} did not verify as {expected_license} on {page_url}")


def fetch_one(sid: int, author: str = None, expected_license: str = "CC0 1.0", force: bool = False) -> str:
    os.makedirs(RAW_DIR, exist_ok=True)
    dst = os.path.join(RAW_DIR, f"fs_{sid}.mp3")
    if os.path.exists(dst) and os.path.getsize(dst) > 1000 and not force:
        return dst

    page_url = (
        f"https://freesound.org/people/{author}/sounds/{sid}/"
        if author else f"https://freesound.org/s/{sid}/"
    )
    req = urllib.request.Request(page_url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=25) as resp:
        body = resp.read().decode("utf-8", "ignore")

    verify_license(body, expected_license, sid, page_url)

    urls = sorted(set(re.findall(r'https://cdn\.freesound\.org/previews/\d+/[^"\'\s<>]+', body)))
    hq_mp3 = [u for u in urls if u.endswith("-hq.mp3")]
    dl_url = hq_mp3[0] if hq_mp3 else (urls[0] if urls else "")
    if not dl_url:
        raise RuntimeError(f"No preview audio URL found for sound {sid}")

    req2 = urllib.request.Request(dl_url, headers=HEADERS)
    with urllib.request.urlopen(req2, timeout=90) as resp2:
        data = resp2.read()
    with open(dst, "wb") as f:
        f.write(data)
    print(f"Downloaded fs_{sid}.mp3 ({len(data)/1024:.1f} KB) [{expected_license} verified]")
    time.sleep(0.25)
    return dst


def fetch_all(force: bool = False, verify_only: bool = False):
    for s in SOURCES:
        if verify_only:
            page_url = f"https://freesound.org/people/{s['author']}/sounds/{s['id']}/"
            req = urllib.request.Request(page_url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=25) as resp:
                body = resp.read().decode("utf-8", "ignore")
            verify_license(body, s["license"], s["id"], page_url)
            print(f"Verified fs_{s['id']} ({s['author']}) -> {s['license']} (checked {s['verified']})")
        else:
            fetch_one(s["id"], author=s["author"], expected_license=s["license"], force=force)
    print(f"All {len(SOURCES)} license-verified source recordings ready in {RAW_DIR}")


if __name__ == "__main__":
    fetch_all(force="--force" in sys.argv, verify_only="--verify" in sys.argv)
