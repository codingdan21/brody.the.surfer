"""python remove.py NAME : takes a posted film down where Upload-Post can (YouTube yes, Instagram and TikTok no: those by hand in the app)."""
import json, re, sys
from pathlib import Path

import requests
from post import API, KEY, find_profile

ROOT = Path(__file__).parent
name = sys.argv[1]
done = json.loads((ROOT / "posted.json").read_text("utf-8"))
entry = next(d for d in reversed(done) if d["name"] == name)
if not entry.get("request_id"):
    sys.exit("This one went out through vidIQ: Claude cancels or hides it there.")
user, platforms = find_profile()
gone = []
for p in ("youtube", "facebook", "x", "bluesky", "linkedin"):
    if p not in platforms:
        continue
    r = requests.get(f"{API}/uploadposts/post-analytics/cached", headers=KEY, params={"user": user, "platform": p, "limit": 50}, timeout=120)
    ids = [x["post_id"] for x in (r.json().get("posts") or []) if x.get("request_id") == entry["request_id"]] if r.ok else []
    if not ids:  # too new for the cache: read the id from the upload status
        st = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": entry["request_id"]}, timeout=60)
        print("status:", st.status_code, st.text[:1500])
        for m in re.finditer(r'"' + p + r'".{0,600}?(?:post_id|platform_post_id|video_id)"\s*:\s*"([^"]+)"', st.text, re.S):
            ids.append(m.group(1))
        if p == "youtube":
            ids += re.findall(r"(?:youtu\.be/|watch\?v=|shorts/)([A-Za-z0-9_-]{11})", st.text)
        ids = list(dict.fromkeys(ids))
    for i in ids:
        q = requests.post(f"{API}/uploadposts/posts/unpublish", headers=KEY, json={"platform": p, "user": user, "post_id": i}, timeout=120)
        print(p, i, q.status_code, q.text[:300])
        if q.ok:
            gone.append(p)
st = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": entry["request_id"]}, timeout=60).json()
if st.get("job_id") and st.get("status") not in ("completed", "failed"):  # parts still waiting (scheduled or retrying): cancel them
    c = requests.delete(f"{API}/uploadposts/schedule/{st['job_id']}", headers=KEY, timeout=60)
    print("cancel waiting parts:", c.status_code, c.text[:300])
    if c.ok:
        gone += [x["platform"] for x in st.get("results", []) if x.get("status") != "completed"]
        st2 = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": entry["request_id"]}, timeout=60)
        print("after:", st2.text[:600])
for m in list(entry.get("reposts", [])):  # the other cut of the same film (13 s clip for Instagram): cancel it too while it waits
    if m.get("at") != "same time, other cut":
        continue
    s2 = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": m["request_id"]}, timeout=60).json()
    if s2.get("job_id") and s2.get("status") not in ("completed", "failed"):
        c = requests.delete(f"{API}/uploadposts/schedule/{s2['job_id']}", headers=KEY, timeout=60)
        print("cancel the other cut:", m["platforms"], c.status_code, c.text[:200])
        if c.ok:
            entry["reposts"].remove(m)
            continue
    st = {"results": [{"status": "completed"}]}  # it is online: the film does not go back on the shelf
entry["removed"] = sorted(set(entry.get("removed", []) + gone))
never = st.get("results") is not None and not any(x.get("status") == "completed" for x in st.get("results") or []) and set(entry.get("platforms", [])) <= set(gone)
if never:  # it was only waiting and never online: back on the shelf, and the day is free for another film
    done.remove(entry); print("Never online: back on the shelf.")
(ROOT / "posted.json").write_text(json.dumps(done, indent=1), "utf-8")
left = [p for p in entry.get("platforms", []) if p not in gone]
print("Removed from:", gone or "nothing", "| still there (remove by hand):", left)
