"""The second way out, without Upload-Post: prepares everything Claude needs to post through vidIQ. This program posts nothing itself.

python3 vidiq.py [DAYS]          the next days (7), only platforms whose route in config.json is "vidiq"
python3 vidiq.py [DAYS] --all    rehearsal: as if all three went through vidIQ
python3 vidiq.py --done FILM PLATFORM YYYY-MM-DDTHH:MM POSTID     after publishing: writes it into posted.json, so nothing goes out twice

One draft per film and time. "import" is for vidiq_video_upload, "draft" for vidiq_social_post_draft_create (put the uploadId where it says UPLOAD_ID)."""
import datetime as dt, json, sys
from zoneinfo import ZoneInfo

from post import CFG, DONE, ROOT, blocked, build, day_of, posts, route, videos, yt_tags

ACCOUNT = {"instagram": "29670840002550968", "tiktok": "_000cWqv4aUbEXgstvBWn79jTKDiIVlc5vFU", "youtube": "UCUZEdLJQHK8KgY_8Jn9mSxw"}
RAW = "https://raw.githubusercontent.com/codingdan21/brody.the.surfer/main/"


def planned(p, day):
    ig = CFG["plan"].get("instagram", {}).get(day)
    return CFG["plan"].get(p, {}).get(day) if p != "tiktok" else CFG["tiktok"].get("plan", {}).get(day) or (ig if CFG["tiktok"].get("same_as_instagram") else None)


def there(done, n, p):
    return any(d["name"] == n and (day_of(d, p) or p == "tiktok" and d.get("tiktok")) for d in done)


def taken(done, p, day):
    return any(day_of(d, p) == day or p == "tiktok" and d.get("tiktok") == day for d in done)


def target(ep, p, when):
    """One destination, with the same words Upload-Post gets."""
    x = dict(build(ep, "", [p]))
    e = {"platform": p.upper(), "platformAccountId": ACCOUNT[p], "publishAt": when.isoformat(), "text": x.get(f"{p}_description") or x.get(f"{p}_title") if p != "youtube" else x["youtube_description"]}
    e["text"] = e["text"] or x["title"]
    if p == "youtube":
        e |= {"title": x["youtube_title"][:100], "privacyStatus": "public", "categoryId": 23, "containsSyntheticMedia": True, "tags": yt_tags(ep)}
    elif p == "instagram":
        e["isAiGenerated"] = True
        trial = posts().get(ep["name"], {}).get(p, {}).get("trial")
        if trial:
            e["trialParams"] = {"graduationStrategy": "SS_PERFORMANCE" if trial == "auto" else "MANUAL"}
    else:  # Daniel, 23 Dec 2026: everyone may watch and comment, music usage accepted
        e |= {"isAiGenerated": True, "privacyLevel": "PUBLIC_TO_EVERYONE", "allowComment": True, "musicUsageConfirmed": True}
    return e, x.get(f"{p}_first_comment") or x.get("first_comment")


def plan(days, everything=False, today=None):
    zone = ZoneInfo(CFG["timezone"]); now = today or dt.datetime.now(zone); done = json.loads(DONE.read_text("utf-8")); jobs, notes = {}, []
    for k in range(days):
        d = now.date() + dt.timedelta(days=k); day = d.isoformat()
        if day in CFG.get("pause", []):
            continue
        for p in ACCOUNT:
            n = planned(p, day)
            if not n or not (everything or route(p) == "vidiq"):
                continue
            if there(done, n, p) or taken(done, p, day):
                notes.append(f"{day} {p}: {n} or another film is handed over already."); continue
            if not (ROOT / "fertig" / f"{n}.json").exists() or blocked(n) or n in CFG.get("parked", []):
                notes.append(f"{day} {p}: {n} is not ready."); continue
            own = posts().get(n, {}).get(p, {})
            if own.get("music"):
                notes.append(f"{day} {p}: {n} uses a song from the library of {p}. vidIQ cannot attach it: give the film its own music first."); continue
            h, m = map(int, CFG["calendar"].get(d.strftime("%a"), ["", "20:00"])[1].split(":"))
            when = dt.datetime(d.year, d.month, d.day, h, m, tzinfo=zone)
            if when < now + dt.timedelta(minutes=10):
                notes.append(f"{day} {p}: {n}, the time has passed."); continue
            ep = json.loads((ROOT / "fertig" / f"{n}.json").read_text("utf-8")); file = next(iter(videos(ep, [p])))
            t, c = target(ep, p, when)
            j = jobs.setdefault((day, n, file), {"day": day, "film": n, "import": RAW + file, "draft": {"media": [{"type": "video", "id": "UPLOAD_ID"}], "destinations": []}, "first comments, by hand": {}})
            j["draft"]["destinations"].append(t)
            if c:
                j["first comments, by hand"][p] = c
    return list(jobs.values()), notes


def mark(n, p, at, post):
    done = json.loads(DONE.read_text("utf-8"))
    if there(done, n, p):
        sys.exit(f"{n} is noted for {p} already.")
    e = next((d for d in done if d["name"] == n), None)
    if e is None:
        e = {"name": n, "date": at[:10], "request_id": None, "platforms": [], "cta": posts().get(n, {}).get("cta", "none")}; done.append(e)
    if p == "tiktok":
        e["tiktok"], e["tiktok_vidiq"] = at[:10], post
    else:
        e.setdefault("reposts", []).append({"request_id": None, "platforms": [p], "at": at, "vidiq": post}); e["removed"] = [q for q in e.get("removed", []) if q != p]
    DONE.write_text(json.dumps(done, indent=1), "utf-8")
    print(f"Noted: {n}, {p}, {at}")


if __name__ == "__main__":
    if "--done" in sys.argv:
        mark(*sys.argv[sys.argv.index("--done") + 1:][:4])
    else:
        jobs, notes = plan(next((int(a) for a in sys.argv[1:] if a.isdigit()), 7), "--all" in sys.argv)
        print(json.dumps(jobs, indent=1, ensure_ascii=False)); print("\n".join(notes))
        print(f"{len(jobs)} drafts. Nothing has been posted.")
