"""Posts the next finished episode to every connected platform.

python post.py          every other day: schedules it for tonight at the posting time
python post.py --now    posts immediately
python post.py --dry    only shows what would happen
python post.py --status what became of the last post
"""
import datetime as dt, json, os, subprocess, sys
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

ROOT = Path(__file__).parent
API = "https://api.upload-post.com/api"
CFG = json.loads((ROOT / "config.json").read_text("utf-8"))
DONE = ROOT / "posted.json"
KEY = {"Authorization": f"Apikey {os.environ.get('UPLOAD_POST_KEY', '')}"}


def find_profile():
    """The Upload-Post profile that holds our Instagram account, whatever it is called."""
    r = requests.get(f"{API}/uploadposts/users", headers=KEY, timeout=60)
    if r.status_code in (401, 403):
        sys.exit("Upload-Post does not accept the key. Check the secret UPLOAD_POST_KEY.")
    r.raise_for_status()
    want = CFG["instagram"].lower()
    for p in r.json().get("profiles", []):
        accounts = {k: v for k, v in (p.get("social_accounts") or {}).items() if v}
        shown = {k: (v.get("handle") or v.get("username") or v.get("display_name")) if isinstance(v, dict) else v for k, v in accounts.items()}
        print(f"Profile '{p['username']}':", ", ".join(f"{k} ({n})" for k, n in shown.items()) or "nothing connected")
        insta = accounts.get("instagram")
        if isinstance(insta, dict) and want in [str(insta.get(k, "")).lower().lstrip("@") for k in ("handle", "username", "display_name")]:
            return p["username"], [k for k in accounts if k in CFG["platforms"]]
    sys.exit(f"The Instagram account {CFG['instagram']} is not connected in Upload-Post yet (Manage Users).")


def status(request_id, wait=420):
    """Waits until every platform has answered and prints the links."""
    import time
    end = time.time() + wait
    while True:
        r = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": request_id}, timeout=60)
        d = r.json() if r.ok else {}
        if not r.ok or d.get("status") in ("completed", "failed") or time.time() > end:
            break
        time.sleep(15)
    if not d.get("results"):
        print("Status:", r.status_code, d.get("status"), d.get("message", ""))
    for x in d.get("results", []):
        print(f"{x['platform']}:", x.get("post_url") if x.get("success") else f"failed, {x.get('error_message')}")


def main(now, dry):
    done, zone = json.loads(DONE.read_text("utf-8")), ZoneInfo(CFG["timezone"])
    names, today = [d["name"] for d in done], dt.datetime.now(zone)
    ready = sorted((i for i in (json.loads(p.read_text("utf-8")) for p in (ROOT / "fertig").glob("*.json")) if i["name"] not in names), key=lambda i: i["nr"])
    if not ready:
        return print("No finished episode waiting.")
    if not now and done and (today.date() - dt.date.fromisoformat(done[-1]["date"])).days < CFG["every_days"]:
        return print(f"Last episode went out on {done[-1]['date']}, so nothing today.")
    ep = ready[0]
    hour, minute = map(int, CFG["post_time"].split(":"))
    when = today.replace(hour=hour, minute=minute, second=0, microsecond=0)
    late = when < today + dt.timedelta(minutes=10)
    text = f"{ep['caption']}\n\n{CFG['hashtags']}"
    print(f"{ep['title']}:", "now" if now or late else f"{when:%d.%m.%Y %H:%M}")
    if dry:
        return
    user, platforms = find_profile()
    data = [("user", user), ("title", text), ("youtube_title", f"{ep['title']} | Yesterday Was Better #shorts"), ("youtube_description", text),
            ("media_type", "REELS"), ("is_ai_generated", "true"), ("async_upload", "true")] + [("platform[]", p) for p in platforms]
    if not (now or late):
        data += [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]
    with (ROOT / "fertig" / f"{ep['name']}.mp4").open("rb") as f:
        r = requests.post(f"{API}/upload", headers=KEY, data=data, files={"video": (f"{ep['name']}.mp4", f, "video/mp4")}, timeout=900)
    print("Upload-Post answered:", r.status_code, r.text[:800])  # shows how many free uploads are used
    if r.status_code == 429:
        return print("The free uploads for this month are used up. Trying again tomorrow.")
    if not r.ok:
        sys.exit("Not posted.")
    request_id = r.json().get("request_id")
    DONE.write_text(json.dumps(done + [{"name": ep["name"], "date": today.date().isoformat(), "request_id": request_id}], indent=1), "utf-8")
    if request_id and (now or late):
        status(request_id)
    if len(ready) == 3 and os.environ.get("GITHUB_REPOSITORY"):
        subprocess.run(["gh", "issue", "create", "--repo", os.environ["GITHUB_REPOSITORY"], "--title", "Only 2 episodes left", "--body", "Ask Claude for new episodes."])


if __name__ == "__main__":
    if "--status" in sys.argv:
        status(json.loads(DONE.read_text("utf-8"))[-1]["request_id"])
    else:
        main("--now" in sys.argv, "--dry" in sys.argv)
