"""Who watches, from where, and when they are online. Writes audience.json (raw) and the part of STATS.md about time zones. Runs with the numbers every morning."""
import json
from pathlib import Path

import requests
from post import API, KEY, find_profile

ROOT = Path(__file__).parent


def get(path, **q):
    try:
        r = requests.get(f"{API}/{path}", headers=KEY, params=q, timeout=120)
        return r.json() if r.ok else {"error": r.status_code, "text": r.text[:300]}
    except Exception as e:
        return {"error": str(e)}


user, platforms = find_profile()
A = {"profile": get(f"analytics/{user}", platforms=",".join(p for p in platforms if p in ("instagram", "youtube", "tiktok")))}
for p in platforms:
    A[f"audience_{p}"] = get("uploadposts/audience", platform=p, user=user)
A["cached_posts"] = {p: get("uploadposts/post-analytics/cached", user=user, platform=p, limit=50) for p in platforms if p in ("instagram", "youtube", "tiktok")}
(ROOT / "audience.json").write_text(json.dumps(A, indent=1, ensure_ascii=False), "utf-8")
print(json.dumps(A, indent=1)[:6000])
