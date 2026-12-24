"""Songs from Instagram's own library that we may put under a Reel (Meta Audio API, since June 2026, through Upload-Post). Only reads, posts nothing.
Runs on GitHub (.github/workflows/igaudio.yml) because the key lives there: python3 ig_audio.py "word, word, ..." writes ig_audio.txt. An empty word = what is trending now.
Docs: https://docs.upload-post.com/api/instagram-audio . Attach with instagram_audio_id on /upload (not built into post.py yet)."""
import json, sys, requests
from post import API, KEY, find_profile
user, _ = find_profile()
for q in [x.strip() for x in (sys.argv[1] if len(sys.argv) > 1 else "").split(",")]:
    r = requests.get(f"{API}/uploadposts/instagram/audio", headers=KEY, params={"profile": user, "audio_type": "music", **({"q": q} if q else {})}, timeout=90)
    try: d = r.json()
    except ValueError: d = {"message": r.text[:300]}
    print(f"\n== {q or 'TRENDING'} [{r.status_code}]")
    if not d.get("audio"): print(json.dumps({k: v for k, v in d.items() if "url" not in k})[:500])
    for a in d.get("audio", []): print(f"{a.get('audio_id')} | {a.get('title')} | {a.get('display_artist')} | {round((a.get('duration_in_ms') or 0) / 1000)} s | ads ok: {a.get('is_ads_eligible')}")
