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
    found = [p["post_id"] for p in live if p.get("request_id") in ids]
    if not found:  # too new for the cached list: take the id from the upload status
        for rid in filter(None, ids):
            st = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": rid}, timeout=60)
            for x in (st.json().get("results") or []) if st.ok else []:
                link = x.get("post_url") or x.get("url") or ""
                if x.get("platform") == "youtube" and x.get("success") and "v=" in link:
                    found.append(link.split("v=")[1].split("&")[0])
    for pid in found:
            q = requests.post(f"{API}/uploadposts/posts/edit", headers=KEY, json={"platform": "youtube", "user": user, "post_id": pid, "title": b["youtube_title"], "description": b["youtube_description"], "tags": tags}, timeout=120)
            print(d["name"], pid, q.status_code, q.text[:200])
