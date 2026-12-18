"""python remove.py NAME : takes a posted film down where Upload-Post can (YouTube yes, Instagram and TikTok no: those by hand in the app)."""
import json, sys
from pathlib import Path

import requests
from post import API, KEY, find_profile

ROOT = Path(__file__).parent
name = sys.argv[1]
done = json.loads((ROOT / "posted.json").read_text("utf-8"))
entry = next(d for d in reversed(done) if d["name"] == name)
user, platforms = find_profile()
gone = []
for p in ("youtube", "facebook", "x", "bluesky", "linkedin"):
    if p not in platforms:
        continue
    r = requests.get(f"{API}/uploadposts/post-analytics/cached", headers=KEY, params={"user": user, "platform": p, "limit": 50}, timeout=120)
    ids = [x["post_id"] for x in (r.json().get("posts") or []) if x.get("request_id") == entry["request_id"]] if r.ok else []
    for i in ids:
        q = requests.post(f"{API}/uploadposts/posts/unpublish", headers=KEY, json={"platform": p, "user": user, "post_id": i}, timeout=120)
        print(p, i, q.status_code, q.text[:300])
        if q.ok:
            gone.append(p)
entry["removed"] = sorted(set(entry.get("removed", []) + gone))
(ROOT / "posted.json").write_text(json.dumps(done, indent=1), "utf-8")
left = [p for p in entry.get("platforms", []) if p not in gone]
print("Removed from:", gone or "nothing", "| still there (remove by hand):", left)
