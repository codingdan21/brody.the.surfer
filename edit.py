"""python edit.py : gives every film already on YouTube the current title, description and tags (Instagram has no edit API)."""
import json
from pathlib import Path

import requests
from post import API, KEY, ROOT, DONE, build, find_profile

user, _ = find_profile()
r = requests.get(f"{API}/uploadposts/post-analytics/cached", headers=KEY, params={"user": user, "platform": "youtube", "limit": 100}, timeout=120)
live = (r.json().get("posts") or []) if r.ok else []
for d in json.loads(DONE.read_text("utf-8")):
    ids = {d.get("request_id")} | {x.get("request_id") for x in d.get("reposts", [])}
    ep = json.loads((ROOT / "fertig" / f"{d['name']}.json").read_text("utf-8"))
    b = dict(build(ep, user, ["youtube"]))
    tags = [v for k, v in build(ep, user, ["youtube"]) if k == "tags[]"]
    for p in live:
        if p.get("request_id") in ids:
            q = requests.post(f"{API}/uploadposts/posts/edit", headers=KEY, json={"platform": "youtube", "user": user, "post_id": p["post_id"], "title": b["youtube_title"], "description": b["youtube_description"], "tags": tags}, timeout=120)
            print(d["name"], p["post_id"], q.status_code, q.text[:200])
