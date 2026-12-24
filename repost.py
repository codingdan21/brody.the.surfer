"""python repost.py NAME PLATFORMS [YYYY-MM-DDTHH:MM] : puts an already posted film on more platforms (for example YouTube only), at a German time or now."""
import json, sys
from pathlib import Path

from post import CFG, ROOT, DONE, build, find_profile, send, videos

name, want = sys.argv[1], sys.argv[2].split(",")
at = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] else None
ep = json.loads((ROOT / "fertig" / f"{name}.json").read_text("utf-8"))
user, have = find_profile()
targets = [p for p in want if p in have]
if not targets:
    sys.exit(f"None of {want} is connected.")
data = build(ep, user, targets) + ([("scheduled_date", at + ":00"), ("timezone", CFG["timezone"])] if at else [])
cuts = videos(ep, targets)
if len(cuts) > 1:
    sys.exit(f"{name} has different cuts per platform: one platform at a time, please.")
r = send(ep, data, next(iter(cuts)))
if r.ok:
    done = json.loads(DONE.read_text("utf-8"))
    e = next(d for d in reversed(done) if d["name"] == name)
    e.setdefault("reposts", []).append({"request_id": r.json().get("request_id"), "platforms": targets, "at": at or "now"})
    if "tiktok" in targets: import datetime as dt; e["tiktok"] = (at or dt.date.today().isoformat())[:10]; e["tiktok_request"] = r.json().get("request_id")  # that was today's TikTok film
    e["removed"] = [p for p in e.get("removed", []) if p not in targets]
    DONE.write_text(json.dumps(done, indent=1), "utf-8")
    print(f"{ep['title']} -> {targets} at {at or 'now'}")
