"""Posts the next finished episode to every connected platform.

python post.py          on the days in config.json: schedules the next film for that day's posting time
python post.py --now    posts immediately
python post.py --dry    only shows what would happen
python post.py --status what became of the last post
"""
import datetime as dt, json, os, re, subprocess, sys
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
        link = x.get("post_url") or x.get("url")
        if x.get("success") and link:
            print(f"{x['platform']}: online {link}")
        elif x.get("retryable") or x.get("status") in ("retryable", "pending", "processing", "in_progress", "queued"):
            print(f"{x['platform']}: waiting ({x.get('status')}), {x.get('error') or x.get('error_message') or ''} retry at {x.get('retry_at') or x.get('retry_after') or '?'}"[:400])
        else:
            print(f"{x['platform']}: {x.get('status')}, {x.get('error') or x.get('error_message') or ''}"[:400], json.dumps({k: v for k, v in x.items() if k not in ('prevalidation_metadata', 'changes')})[:300])


def hashtags(ep):
    """Channel tag, two niche tags, and the film's own two. At most 5 (Instagram's limit)."""
    out = []
    for t in CFG["hashtags"].split()[:1] + ep.get("tags", [])[:2] + CFG["hashtags"].split()[1:]:
        if t.lower() not in [o.lower() for o in out]:
            out.append(t)
    return out[:5]


def yt_tags(ep):
    return list(dict.fromkeys([t.lstrip("#") for t in hashtags(ep)] + ["brody the surfer", "surf meme", "surf comedy", "surf cartoon", ep["title"].lower()]))


def build(ep, user, platforms):
    """Everything the platforms want to know about a film."""
    tags = hashtags(ep)
    text = f"{ep['caption']}\n\n{' '.join(tags)}"
    data = [("user", user), ("title", text), ("youtube_title", f"{ep['title']} 🏄 {ep['caption']}"[:88] + " #shorts"), ("youtube_description", f"{ep['caption']}\n\nBrody and Gary: a surfer and a bodyboarder, best friends, worst rivals. New episodes every week.\n\n{' '.join(tags)}"),
            ("media_type", "REELS"), ("thumb_offset", "1100"), ("cover_timestamp", "1100"), ("is_ai_generated", "true"),
            ("categoryId", "23"), ("defaultLanguage", "en"), ("defaultAudioLanguage", "en"), ("async_upload", "true")]
    data += [("tags[]", t) for t in yt_tags(ep)] + [("platform[]", p) for p in platforms]
    return data + ([("first_comment", ep["comment"])] if ep.get("comment") else [])


def send(ep, data):
    with (ROOT / "fertig" / f"{ep['name']}.mp4").open("rb") as f:
        r = requests.post(f"{API}/upload", headers=KEY, data=data, files={"video": (f"{ep['name']}.mp4", f, "video/mp4")}, timeout=900)
    print("Upload-Post answered:", r.status_code, r.text[:800])
    if r.status_code == 429:
        print("The uploads for this month are used up. Trying again tomorrow.")
    elif not r.ok:
        sys.exit("Not posted.")
    return r


def catch_up(done, today, dry):
    """A day without a new film: TikTok, if it was connected later, gets the oldest film it has not seen."""
    old = next((d for d in done if "tiktok" not in d.get("platforms", []) and not d.get("tiktok") and d["name"] not in CFG.get("seasonal", [])), None)
    first = next((d["date"] for d in done if "tiktok" in d.get("platforms", [])), None)
    calm = not first or (today.date() - dt.date.fromisoformat(first)).days < CFG.get("tiktok_calm_days", 14)
    if any(d.get("tiktok") == today.date().isoformat() for d in done):
        return print("TikTok already caught up today.")
    if dry or not old or calm:  # a young TikTok account only gets the new films at first
        return print("No film planned for today.")
    user, platforms = find_profile()
    if "tiktok" not in platforms:
        return print("No film planned for today.")
    ep = json.loads((ROOT / "fertig" / f"{old['name']}.json").read_text("utf-8"))
    when = max(today.replace(hour=19, minute=0, second=0, microsecond=0), today + dt.timedelta(minutes=15))
    if send(ep, build(ep, user, ["tiktok"]) + [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]).ok:
        old["tiktok"] = today.date().isoformat()
        DONE.write_text(json.dumps(done, indent=1), "utf-8")
        print(f"TikTok catches up: {ep['title']}")


def blocked(name):
    """The independent reviewer (REVIEWER.md) said FIX FIRST or DROP, and nobody has answered with 'Fixed:' or 'Post anyway:' in the review."""
    r = ROOT / "review" / f"{name}.md"
    if not r.exists(): return False
    t = r.read_text("utf-8")
    return bool(re.search(r"Verdict:\s*\**\s*(FIX FIRST|DROP)", t)) and not re.search(r"^(Fixed|Post anyway):", t, re.M)


def main(now, dry, ahead=0, film=None):
    """ahead: hand over the film of a later day (0 = today)."""
    done, zone = json.loads(DONE.read_text("utf-8")), ZoneInfo(CFG["timezone"])
    names, today = [d["name"] for d in done], dt.datetime.now(zone)
    if ahead:
        today = (today + dt.timedelta(days=ahead)).replace(hour=0, minute=0, second=0, microsecond=0)
    ready = sorted((i for i in (json.loads(p.read_text("utf-8")) for p in (ROOT / "fertig").glob("*.json")) if i["name"] not in names and i["name"] not in CFG.get("parked", []) and not blocked(i["name"])), key=lambda i: i["nr"])
    if not ready:
        return print("No finished episode waiting.")
    slot = CFG["calendar"].get(today.strftime("%a"))
    if not slot and today.date().isoformat() in CFG.get("dates", {}).values():
        slot = ("story", "20:00")  # a film with its own date (Part 2 of a series) goes out even on a free day
    if not film and today.date().isoformat() in CFG.get("pause", []):
        return print(f"{today:%d.%m.} is paused: the films go out by hand that day.")  # Daniel picks the films himself
    if not now and not slot:
        return catch_up(done, today, dry)
    if not now and any(d["date"] == today.date().isoformat() for d in done):
        return print(f"The film for {today:%d.%m.} is already handed over.")  # never two on one day
    kind, clock = slot or ("story", "20:00")
    if film:  # one particular film, for example to replace a weak one
        ready = [i for i in ready if i["name"] == film]
        if not ready:
            return print(f"{film} is not on the shelf or already posted.")
    fixed = CFG.get("dates", {})  # films that belong to one day (Christmas, New Year)
    ready = [i for i in ready if i["name"] not in fixed or fixed[i["name"]] >= today.date().isoformat()]
    due = [i for i in ready if fixed.get(i["name"]) == today.date().isoformat()]
    ready = due + [i for i in ready if i["name"] not in fixed]
    if not ready:
        return print("No finished episode waiting.")
    first = CFG.get("next", [])  # films that jump the queue, for example length tests
    ready.sort(key=lambda i: (first.index(i["name"]) if i["name"] in first else len(first), i["nr"]))
    ep = ready[0] if film else due[0] if due else next((i for i in ready if i.get("kind", "story") == kind), ready[0])
    slots = CFG.get("slots") or []
    if due:
        slots = []  # a holiday film goes out that evening and stays out of the time test
    if slots and not now:  # time test: rotate through the slots, so every time gets every kind of film
        clock = slots[sum(1 for d in done if d.get("slot")) % len(slots)]
    hour, minute = map(int, clock.split(":"))
    when = today.replace(hour=0, minute=0, second=0, microsecond=0) + dt.timedelta(hours=hour, minutes=minute)  # 25:30 = 01:30 the next night
    late = when < today + dt.timedelta(minutes=10)
    print(f"{ep['title']}:", "now" if now or late else f"{when:%d.%m.%Y %H:%M}" + (f" (time test {clock})" if slots and not now else ""))
    if dry:
        return
    user, platforms = find_profile()
    data = build(ep, user, platforms)
    if not (now or late):
        data += [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]
    r = send(ep, data)
    if not r.ok:
        return
    request_id = r.json().get("request_id")
    DONE.write_text(json.dumps(done + [{"name": ep["name"], "date": today.date().isoformat(), "request_id": request_id, "platforms": platforms, **({"slot": clock} if slots and not now else {})}], indent=1), "utf-8")
    if request_id and (now or late):
        status(request_id)
    if len(ready) == 4 and os.environ.get("GITHUB_REPOSITORY"):
        subprocess.run(["gh", "issue", "create", "--repo", os.environ["GITHUB_REPOSITORY"], "--title", "Only 3 films left", "--body", "Ask Claude for new episodes."])


if __name__ == "__main__":
    if "--status" in sys.argv:
        for d in json.loads(DONE.read_text("utf-8"))[-3:]:  # the last three films, with their reposts
            for rid in [d["request_id"]] + [r["request_id"] for r in d.get("reposts", [])]:
                print(f"== {d['name']} {d['date']} ({rid[:8]})")
                status(rid, wait=30)
    elif "--days" in sys.argv:  # reserve for the timers: today and the next days in one go
        for n in range(min(7, int(sys.argv[sys.argv.index("--days") + 1]))):
            main(False, "--dry" in sys.argv, n)
    else:
        main("--now" in sys.argv, "--dry" in sys.argv, film=sys.argv[sys.argv.index("--film") + 1] if "--film" in sys.argv else None)
