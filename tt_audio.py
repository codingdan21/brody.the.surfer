"""Songs we may attach on TikTok (Commercial Music Library, through Upload-Post). Only reads, posts nothing. Runs on GitHub (igaudio.yml, words starting with tt:).
Docs: https://docs.upload-post.com/api/get-tiktok-music . Attach with tiktok_music_id, tiktok_music_start / _end (ms), tiktok_music_volume on /upload."""
import json, sys, requests
from post import API, KEY, find_profile
user, _ = find_profile()
for g in [x.strip() for x in (sys.argv[1] if len(sys.argv) > 1 else "").split(",")]:
    r = requests.get(f"{API}/uploadposts/tiktok/music/trending", headers=KEY, params={"profile": user, "country_code": "US", "date_range": "7DAY", **({"genre": g} if g else {})}, timeout=90)
    try: d = r.json()
    except ValueError: d = {"message": r.text[:300]}
    L = next((v for v in d.values() if isinstance(v, list)), [])
    print(f"\n== TikTok {g or 'all genres'} [{r.status_code}] {len(L)}")
    if not L: print(json.dumps({k: v for k, v in d.items() if "url" not in k})[:600])
    for a in L[:40]: print(f"{a.get('rank')} | {a.get('id')} | {a.get('title')} | {a.get('artist')} | {a.get('duration')} s | {','.join(a.get('genres') or [])}")
