"""python research.py : public numbers of other channels (YouTube Data API), so we learn from what works instead of guessing.
Needs the secret YOUTUBE_API_KEY. Writes research.json: per channel all recent videos with date, views, likes, comments, and how
often each beats the channel's own middle video. Only reads; copies nothing."""
import json, os, statistics as st, sys
from pathlib import Path
import requests
HERE = Path(__file__).parent; KEY = os.environ.get("YOUTUBE_API_KEY")
API = "https://www.googleapis.com/youtube/v3/"
CHANNELS = json.loads((HERE / "config.json").read_text("utf-8")).get("watch", ["@bau_ronny"])


def get(what, **p):
    r = requests.get(API + what, params={**p, "key": KEY}, timeout=60)
    if not r.ok: sys.exit(f"YouTube says {r.status_code}: {r.json().get('error', {}).get('message', '')[:200]}")
    return r.json()


if not KEY: sys.exit("No YOUTUBE_API_KEY yet: nothing to do.")
old = json.loads((HERE / "research.json").read_text("utf-8")) if (HERE / "research.json").exists() else {}
out = {}
for h in CHANNELS:
    c = get("channels", part="snippet,statistics,contentDetails", forHandle=h).get("items")
    if not c: print("not found:", h); continue
    c = c[0]; ids = [x["contentDetails"]["videoId"] for x in get("playlistItems", part="contentDetails", maxResults=50, playlistId=c["contentDetails"]["relatedPlaylists"]["uploads"])["items"]]
    v = get("videos", part="snippet,statistics,contentDetails", id=",".join(ids))["items"]
    rows = [{"id": x["id"], "title": x["snippet"]["title"], "date": x["snippet"]["publishedAt"], "length": x["contentDetails"]["duration"], **{k: int(x["statistics"].get(k + "Count", 0)) for k in ("view", "like", "comment")}} for x in v]
    mid = st.median([r["view"] for r in rows]) or 1
    for r in rows: r["times_middle"] = round(r["view"] / mid, 2)
    before = {r["id"]: r["title"] for r in old.get(h, {}).get("videos", [])}
    gone = [t for i, t in before.items() if i not in {r["id"] for r in rows}] if len(rows) < 50 else []
    out[h] = {"subscribers": c["statistics"].get("subscriberCount"), "created": c["snippet"]["publishedAt"], "middle_views": mid, "deleted_since_last_time": gone, "videos": sorted(rows, key=lambda r: -r["view"])}
    print(h, out[h]["subscribers"], "middle", mid, "gone:", gone)
(HERE / "research.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), "utf-8")
