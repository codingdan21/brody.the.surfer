"""Posts the next finished episode to every connected platform.

python post.py          every other day: schedules it for tonight at the posting time
python post.py --now    posts immediately
python post.py --dry    only shows what would happen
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


def connected():
    """Every platform connected in Upload-Post, without the ones that need a paid plan or extra details."""
    r = requests.get(f"{API}/uploadposts/users/{CFG['upload_post_user']}", headers=KEY, timeout=60)
    if r.status_code == 404:
        sys.exit(f"Upload-Post has no profile named '{CFG['upload_post_user']}'. Create it or change config.json.")
    if r.status_code in (401, 403):
        sys.exit("Upload-Post does not accept the key. Check the secret UPLOAD_POST_KEY.")
    r.raise_for_status()
    on = [p for p, v in r.json()["profile"]["social_accounts"].items() if v]
    print("Connected:", ", ".join(on) or "nothing")
    use = [p for p in on if p in CFG["platforms"]]
    return use or sys.exit("No platform is connected in Upload-Post yet.")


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
    data = [("user", CFG["upload_post_user"]), ("title", text), ("youtube_title", f"{ep['title']} | Yesterday Was Better #shorts"), ("youtube_description", text),
            ("media_type", "REELS"), ("is_ai_generated", "true"), ("async_upload", "true")] + [("platform[]", p) for p in connected()]
    if not (now or late):
        data += [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]
    with (ROOT / "fertig" / f"{ep['name']}.mp4").open("rb") as f:
        r = requests.post(f"{API}/upload", headers=KEY, data=data, files={"video": (f"{ep['name']}.mp4", f, "video/mp4")}, timeout=900)
    print("Upload-Post answered:", r.status_code, r.text[:800])  # shows how many free uploads are used
    if r.status_code == 429:
        return print("The free uploads for this month are used up. Trying again tomorrow.")
    if not r.ok:
        sys.exit("Not posted.")
    DONE.write_text(json.dumps(done + [{"name": ep["name"], "date": today.date().isoformat()}], indent=1), "utf-8")
    if len(ready) == 3 and os.environ.get("GITHUB_REPOSITORY"):
        subprocess.run(["gh", "issue", "create", "--repo", os.environ["GITHUB_REPOSITORY"], "--title", "Only 2 episodes left", "--body", "Ask Claude for new episodes."])


if __name__ == "__main__":
    main("--now" in sys.argv, "--dry" in sys.argv)
