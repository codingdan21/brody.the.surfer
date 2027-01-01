"""python unplan.py FILM : a film that waits for tonight on Instagram and TikTok does not go out tonight. The waiting posts are cancelled and it goes back on the shelf,
so that post.py can hand over the film that stands in the plan now. What is online already stays untouched. (Daniel, 26 Dec 2026, 16:31: another film first)"""
import json, sys
import requests
from post import API, DONE, KEY

only = sys.argv[2] if len(sys.argv) > 2 else ""   # "youtube": only the waiting YouTube post, for example to move it to an earlier hour (31 Dec 2026)
name = sys.argv[1]; done = json.loads(DONE.read_text("utf-8")); e = next((d for d in reversed(done) if d["name"] == name), None)
if e is None:
    sys.exit(f"{name} is not handed over, nothing to cancel.")


def cancel(rid):
    """True = it was waiting and is cancelled now. False = online, on its way or unclear."""
    s = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": rid}, timeout=60); d = s.json() if s.ok else {}
    print("status:", s.status_code, s.text[:300])
    if d.get("status") == "completed" or not d.get("job_id"):
        return False
    c = requests.delete(f"{API}/uploadposts/schedule/{d['job_id']}", headers=KEY, timeout=60); print("cancel:", c.status_code, c.text[:200])
    return c.ok


ok = True
if only == "all" and e.get("request_id") and e.get("platforms"):   # the film was cut again: every waiting post goes, then post.py hands over the new file (1 Jan 2027)
    if cancel(e["request_id"]): e["request_id"], e["platforms"] = None, []
    else: ok = False
for m in list(e.get("reposts", [])):
    if only == "all" or m["platforms"] == [only or "instagram"]:
        if cancel(m["request_id"]): e["reposts"].remove(m)
        else: ok = False
if e.get("tiktok_request") and only in ("", "all"):
    if cancel(e["tiktok_request"]): e.pop("tiktok_request"); e.pop("tiktok", None)
    else: ok = False
if only in ("", "all") and not e.get("reposts") and not e.get("platforms") and not e.get("tiktok"):
    done.remove(e)
DONE.write_text(json.dumps(done, indent=1), "utf-8")
if not ok:
    sys.exit("Not everything could be cancelled: nothing new is handed over. Look at the lines above.")
