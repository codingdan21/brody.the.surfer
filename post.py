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


def route(p):
    """Which way a platform takes: "upload-post" (this program), "vidiq" (Claude, see INDEPENDENT.md) or "off". config.json, route. Exactly one way per platform, so nothing goes out twice."""
    return CFG.get("route", {}).get(p, "upload-post")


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
            print(f"{x['platform']}: {x.get('status')}, {x.get('error') or x.get('error_message') or ''}"[:400], json.dumps({k: v for k, v in x.items() if k not in ('prevalidation_metadata', 'changes', 'user_email', 'profile_username')})[:300])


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
            ("media_type", "REELS"), ("thumb_offset", cover(ep, "instagram")), ("cover_timestamp", cover(ep, "tiktok")), ("is_ai_generated", "true"),
            ("categoryId", "23"), ("defaultLanguage", "en"), ("defaultAudioLanguage", "en"), ("async_upload", "true")]
    data += [("tags[]", t) for t in yt_tags(ep)] + [("platform[]", p) for p in platforms]
    data += [("first_comment", ep["comment"])] if ep.get("comment") else []
    pic = f"studio/covers/{ep['name']}.jpg"   # our own cover with title and quote (tools/cover.py, 28 Dec 2026). TikTok keeps the moment from the film ("cover"): a picture of our own needs a permission there that we do not have
    if (ROOT / pic).exists():
        url = f"https://raw.githubusercontent.com/codingdan21/brody.the.surfer/main/{pic}"
        data += [("cover_url", url)] if "instagram" in platforms else []
        data += [("thumbnail_url", url)] if "youtube" in platforms and CFG.get("youtube_covers") else []   # only for a channel with a confirmed phone number, otherwise YouTube refuses: off until that is known
    own = posts().get(ep["name"], {})  # studio/posts.json: own texts per platform
    for p in ("instagram", "youtube", "tiktok"):
        o = own.get(p, {})
        if o.get("text"):
            t = f"{o['text']}\n\n{' '.join(tags)}"
            data = [x for x in data if x[0] != "youtube_description"] if p == "youtube" else data
            data.append(({"instagram": "instagram_description", "youtube": "youtube_description", "tiktok": "tiktok_title"}[p], t))
        if o.get("title") and p == "youtube":
            data = [x for x in data if x[0] != "youtube_title"] + [("youtube_title", f"{o['title']} 🏄 #shorts"[:100])]
        if o.get("comment"):
            data.append((f"{p}_first_comment", o["comment"]))
        if p == "tiktok" and platforms == ["tiktok"] and o.get("music"):   # song from TikTok's Commercial Music Library (tt_audio.py, tt_beat.py), only there; the file has no music of its own then
            m = o["music"]; data += [("tiktok_music_id", m["id"]), ("tiktok_music_start", str(m["start"])), ("tiktok_music_end", str(m["end"])), ("tiktok_music_volume", str(m.get("volume", 100))), ("tiktok_original_sound_volume", str(m.get("original", 50)))]
        if p == "instagram" and platforms == ["instagram"] and o.get("music"):   # song from Instagram's own library (ig_audio.py); it always plays from its beginning, no start point possible
            m = o["music"]; data += [("instagram_audio_id", str(m["id"])), ("instagram_audio_volume", str(m.get("volume", 100))), ("instagram_video_volume", str(m.get("original", 50)))]
        if p == "instagram" and o.get("trial"):   # trial reel: strangers only (from 200 followers, see STUDIO.md). "auto" = shared with everyone if it does well within 72 h, anything else = we decide in the app
            data.append(("share_mode", "TRIAL_REELS_SHARE_TO_FOLLOWERS_IF_LIKED" if o["trial"] == "auto" else "TRIAL_REELS_DONT_SHARE_TO_FOLLOWERS"))
    return data


def cover(ep, p):
    """The picture on the profile (Daniel, 25 Dec: a thumbnail that is a reason to click), in milliseconds. studio/posts.json: "cover" = second in the film.
    A platform with its own cut ("video") needs its own "cover" inside that platform, or it gets 1.1 s: a moment outside the film could stop the whole post."""
    own = posts().get(ep["name"], {}); o = own.get(p, {}); s = o.get("cover", 1.1 if o.get("video") else own.get("cover", 1.1))
    return str(int(1000 * (s if o.get("video") or 0 <= s < ep.get("seconds", 1e9) - .2 else 1.1)))


def posts():
    f = ROOT / "studio" / "posts.json"
    return json.loads(f.read_text("utf-8")) if f.exists() else {}


def videos(ep, platforms):
    """Which file goes to which platform. studio/posts.json may name another cut per platform, for example the 13 s clip for Instagram:
    "instagram": {"video": "studio/clips/m-school-day-clip.mp4"}. Returns {file: [platforms]}, the film itself first."""
    own, out = posts().get(ep["name"], {}), {}
    main_file = f"fertig/{ep['name']}.mp4"
    for p in sorted(platforms, key=lambda p: bool(own.get(p, {}).get("video"))):
        f = own.get(p, {}).get("video") or main_file
        if not (ROOT / f).exists():
            sys.exit(f"{f} is missing: nothing posted.")  # never quietly the wrong cut
        out.setdefault(f, []).append(p)
    return out


def seconds(file):
    try:
        return round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / file)], capture_output=True, text=True).stdout))
    except Exception:  # GitHub's posting machine has no ffprobe: the film's own card knows its length
        card = ROOT / "fertig" / (Path(file).stem + ".json")
        return json.loads(card.read_text("utf-8")).get("seconds") if card.exists() else None


def send(ep, data, file=None):
    other = [p for k, p in data if k == "platform[]" and route(p) != "upload-post"]
    if other:
        sys.exit(f"{', '.join(other)} does not go through Upload-Post any more (config.json, route): nothing posted.")
    with (ROOT / (file or f"fertig/{ep['name']}.mp4")).open("rb") as f:
        r = requests.post(f"{API}/upload", headers=KEY, data=data, files={"video": (f"{ep['name']}.mp4", f, "video/mp4")}, timeout=900)
    print("Upload-Post answered:", r.status_code, r.text[:800])
    if r.status_code == 429:
        print("The uploads for this month are used up. Trying again tomorrow.")
    elif not r.ok:
        sys.exit("Not posted.")
    return r


def catch_up(done, today, dry):
    """A day without a new film on Instagram/YouTube: nothing else to do (TikTok has its own daily queue)."""
    return print("No film planned for today.")


def tiktok_views(name):
    """How well a film did on Instagram: views, then shares + saves as a tie-break."""
    try:
        ig = json.loads((ROOT / "stats.json").read_text("utf-8")).get(name, {}).get("instagram", {}).get("now", {})
        return (ig.get("views") or 0, (ig.get("shares") or 0) + (ig.get("saves") or 0))
    except Exception:
        return (0, 0)


def tiktok_day(done, today, dry):
    """Daniel, 21 Dec: TikTok gets one film a day, the best Instagram performers first.
    Only films that have been on Instagram for a few days (so their numbers mean something), never twice."""
    tk = CFG.get("tiktok", {})
    if tk.get("mode") != "best_first":
        return
    if route("tiktok") != "upload-post":
        return print(f"TikTok: goes out through {route('tiktok')}, not from here.")
    if tk.get("hold"):
        return print("TikTok: on hold (config.json).")
    if any(d.get("tiktok") == today.date().isoformat() for d in done):   # after a swap (unplan.py) this mark is gone and the new film can go
        return print("TikTok: today's film is already handed over.")
    seen, pool = set(), []
    for d in done:
        n = d["name"]
        if n in seen or d.get("removed") or n in tk.get("plan", {}).values() and tk["plan"].get(today.date().isoformat()) != n or CFG.get("seasonal", []).count(n) and today.date().isoformat() > tk.get("season_end", "2026-12-26"):
            continue
        seen.add(n)
        if any(e["name"] == n and (e.get("tiktok") or "tiktok" in e.get("platforms", [])) for e in done):
            continue
        if tk.get("ready") and n not in tk["ready"]:  # Daniel, 23 Dec: only films in the new style
            continue
        if not day_of(d, "instagram"):  # on YouTube first: wait for the Instagram numbers
            continue
        if (today.date() - dt.date.fromisoformat(day_of(d, "instagram"))).days < tk.get("min_age_days", 2) or not (ROOT / "fertig" / f"{n}.json").exists():
            continue
        pool.append(d)
    day = today.date().isoformat(); same = tk.get("same_as_instagram") and day in CFG.get("plan", {}).get("instagram", {})
    if tk.get("same_as_instagram") and not same and day not in tk.get("plan", {}):   # nothing planned on Instagram yet: TikTok waits too, it never picks another film by itself
        return print("TikTok: no Instagram film planned today, so nothing goes out.")
    want = tk.get("plan", {}).get(day) or (CFG["plan"]["instagram"][day] if same else None)   # Daniel, 25 Dec: TikTok and Instagram get the same film on the same day
    if want and (any(d["name"] == want and (d.get("tiktok") or day_of(d, "tiktok")) for d in done) or not (ROOT / "fertig" / f"{want}.json").exists()):
        want = None
        if same:
            return print("TikTok: today's Instagram film is there already.")
    if want and (blocked(want) or want in CFG.get("parked", []) or "tiktok" in CFG.get("not_on", {}).get(want, [])):   # 28 Dec 2026: the same gate as plan_day; before, a film without Daniel's yes would have gone to TikTok
        return print(f"TikTok {today:%d.%m.}: {want} is not ready, nothing posted.")
    if not pool and not want:
        return print("TikTok: no proven film waiting.")
    pool.sort(key=lambda d: tiktok_views(d["name"]), reverse=True)
    best = pool[0] if pool else None
    if want:  # a day Daniel decided himself (config.json, tiktok.plan)
        best = next((d for d in done if d["name"] == want), None) or {"name": want, "date": today.date().isoformat(), "request_id": None, "platforms": [], "cta": posts().get(want, {}).get("cta", "none")}
    h, m = map(int, (clock("instagram", today) if same and day not in tk.get("plan", {}) else tk.get("time", "19:00")).split(":"))
    when = max(today.replace(hour=h, minute=m, second=0, microsecond=0), today + dt.timedelta(minutes=15))
    print(f"TikTok {when:%d.%m. %H:%M}: {best['name']} ({tiktok_views(best['name'])[0]} Instagram views)")
    if dry:
        return
    user, platforms = find_profile()
    if "tiktok" not in platforms:
        return print("TikTok is not connected at Upload-Post yet.")
    ep = json.loads((ROOT / "fertig" / f"{best['name']}.json").read_text("utf-8"))
    r = send(ep, build(ep, user, ["tiktok"]) + [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])], next(iter(videos(ep, ["tiktok"]))))
    if r.ok:
        if best not in done:
            done.append(best)
        best["tiktok"] = today.date().isoformat(); best["tiktok_request"] = r.json().get("request_id")
        DONE.write_text(json.dumps(done, indent=1), "utf-8")


def blocked(name):
    """The independent reviewer (REVIEWER.md) said FIX FIRST or DROP, and nobody has answered with 'Fixed:' or 'Post anyway:' in the review."""
    r = ROOT / "review" / f"{name}.md"
    if not r.exists(): return False
    t = r.read_text("utf-8")
    return bool(re.search(r"Verdict:\s*\**\s*(FIX FIRST|DROP)", t)) and not re.search(r"^(Fixed|Post anyway):", t, re.M)


def day_of(d, p):
    """The day a posted film went to platform p (None = it is not there). Instagram and YouTube may get the same film on different days."""
    if p in d.get("platforms", []) and p not in d.get("removed", []):
        return d["date"]
    for m in d.get("reposts", []):
        if p in m.get("platforms", []):
            return m["at"][:10] if str(m.get("at", ""))[:2] == "20" else d["date"]


def clock(p, today):
    """Posting time of one platform on one day: config.json, times = {"instagram": {"2026-12-26": "23:00"}}, otherwise the calendar."""
    return CFG.get("times", {}).get(p, {}).get(today.date().isoformat()) or CFG["calendar"].get(today.strftime("%a"), ["", "20:00"])[1]


def plan_day(done, today, dry):
    """Daniel, 25 Dec 2026: Instagram and YouTube reward different films, so each has its own order: config.json, plan = {"instagram": {"2026-12-25": "film"}, "youtube": {...}}.
    One film per platform and day, never the same film twice on a platform."""
    day, now, jobs = today.date().isoformat(), dt.datetime.now(today.tzinfo), {}
    for p, q in CFG["plan"].items():
        n = q.get(day)
        if not n:
            continue
        if p in CFG.get("not_on", {}).get(n, []):   # Daniel, 27 Dec 2026: "Don't upload parents evening on Instagram"
            print(f"{p} {today:%d.%m.}: {n} is not for {p}, nothing posted."); continue
        if route(p) != "upload-post":
            print(f"{p} {today:%d.%m.}: {n} goes out through {route(p)}, not from here.")
        elif any(d["name"] == n and day_of(d, p) for d in done) or any(day_of(d, p) == day for d in done):
            print(f"{p} {today:%d.%m.}: already handed over.")
        elif not (ROOT / "fertig" / f"{n}.json").exists() or blocked(n) or n in CFG.get("parked", []):
            print(f"{p} {today:%d.%m.}: {n} is not ready, nothing posted.")
        else:
            jobs.setdefault((n, clock(p, today)), []).append(p)
    user, have = (None, None) if dry or not jobs else find_profile()
    for (n, at), ps in jobs.items():
        h, m = map(int, at.split(":")); when = today.replace(hour=0, minute=0, second=0, microsecond=0) + dt.timedelta(hours=h, minutes=m); late = when < now + dt.timedelta(minutes=10)
        ep = json.loads((ROOT / "fertig" / f"{n}.json").read_text("utf-8")); ps = [p for p in ps if have is None or p in have]
        for file, group in (videos(ep, ps) if ps else {}).items():
            print(f"{'+'.join(group)}: {n} [{seconds(file)} s]:", "now" if late else f"{when:%a %d.%m.%Y %H:%M}")
            if dry:
                continue
            r = send(ep, build(ep, user, group) + ([] if late else [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]), file)
            if not r.ok:
                continue
            rid, e = r.json().get("request_id"), next((d for d in done if d["name"] == n), None)
            if e is None:
                e = {"name": n, "date": day, "request_id": rid, "platforms": group, "seconds": seconds(file), "cta": posts().get(n, {}).get("cta", "none")}; done.append(e)
            else:
                e.setdefault("reposts", []).append({"request_id": rid, "platforms": group, "at": when.strftime("%Y-%m-%dT%H:%M")}); e["removed"] = [p for p in e.get("removed", []) if p not in group]
            e.setdefault("seconds_by", {}).update({p: seconds(file) for p in group})
            DONE.write_text(json.dumps(done, indent=1), "utf-8")   # after every upload, so nothing can go out twice


def main(now, dry, ahead=0, film=None):
    """ahead: hand over the film of a later day (0 = today)."""
    done, zone = json.loads(DONE.read_text("utf-8")), ZoneInfo(CFG["timezone"])
    names, today = [d["name"] for d in done], dt.datetime.now(zone)
    if ahead:
        today = (today + dt.timedelta(days=ahead)).replace(hour=0, minute=0, second=0, microsecond=0)
    ready = sorted((i for i in (json.loads(p.read_text("utf-8")) for p in (ROOT / "fertig").glob("*.json")) if i["name"] not in names and i["name"] not in CFG.get("parked", []) and not blocked(i["name"]) and (film or not any(i["name"] in q.values() for q in CFG.get("plan", {}).values())) and (film or not CFG.get("lineup") or i["name"] in CFG["lineup"])), key=lambda i: i["nr"])
    if not ready and not CFG.get("plan"):
        return print("No finished episode waiting.")
    slot = CFG["calendar"].get(today.strftime("%a"))
    if not slot and today.date().isoformat() in CFG.get("dates", {}).values():
        slot = ("story", "20:00")  # a film with its own date (Part 2 of a series) goes out even on a free day
    if not now and not film and not ahead:
        tiktok_day(done, today, dry)  # its own queue, one a day, independent of the new films
    if not film and today.date().isoformat() in CFG.get("pause", []):
        return print(f"{today:%d.%m.} is paused: the films go out by hand that day.")  # Daniel picks the films himself
    if not now and not film and any(today.date().isoformat() in q for q in CFG.get("plan", {}).values()):
        return plan_day(done, today, dry)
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
    clock = posts().get(ep["name"], {}).get("time", clock)
    hour, minute = map(int, clock.split(":"))
    when = today.replace(hour=0, minute=0, second=0, microsecond=0) + dt.timedelta(hours=hour, minutes=minute)  # 25:30 = 01:30 the next night
    late = when < today + dt.timedelta(minutes=10)
    print(f"{ep['title']}" + "".join(f" [{p}: {seconds(f)} s]" for f, g in videos(ep, ["instagram", "youtube"]).items() for p in g) + ":", "now" if now or late else f"{when:%d.%m.%Y %H:%M}" + (f" (time test {clock})" if slots and not now else ""))
    if dry:
        return
    user, platforms = find_profile()
    platforms = [p for p in platforms if route(p) == "upload-post"]
    if CFG.get("tiktok", {}).get("mode") == "best_first":
        platforms = [p for p in platforms if p != "tiktok"]  # TikTok only gets films that already proved themselves
    cuts, request_id, sent, more, by = videos(ep, platforms), None, [], [], {}
    for file, group in cuts.items():
        data = build(ep, user, group)
        if not (now or late):
            data += [("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])]
        r = send(ep, data, file)
        if not r.ok:
            print(f"{file} for {group} did not go out.")
            continue
        rid = r.json().get("request_id")
        if len(cuts) > 1:
            by.update({p: seconds(file) for p in group})
        if request_id is None:
            request_id, sent = rid, group
        else:
            more.append({"request_id": rid, "platforms": group, "at": "same time, other cut"})
    if request_id is None:
        return
    platforms = sent
    DONE.write_text(json.dumps(done + [{"name": ep["name"], "date": today.date().isoformat(), "request_id": request_id, "platforms": platforms, "seconds": ep.get("seconds"), "cta": posts().get(ep["name"], {}).get("cta", "none"), **({"slot": clock} if slots and not now else {}), **({"reposts": more, "seconds_by": by} if by else {})}], indent=1), "utf-8")
    if now or late:
        for rid in filter(None, [request_id] + [m["request_id"] for m in more]):
            status(rid)
    if len(ready) == 4 and os.environ.get("GITHUB_REPOSITORY"):
        subprocess.run(["gh", "issue", "create", "--repo", os.environ["GITHUB_REPOSITORY"], "--title", "Only 3 films left", "--body", "Ask Claude for new episodes."])


if __name__ == "__main__":
    if "--status" in sys.argv:
        for d in json.loads(DONE.read_text("utf-8")):
            if d.get("tiktok_request") and d.get("tiktok", "") >= str(dt.date.today() - dt.timedelta(days=3)):
                print(f"== TikTok: {d['name']} {d['tiktok']} ({d['tiktok_request'][:8]})")
                status(d["tiktok_request"], wait=60)
        for d in json.loads(DONE.read_text("utf-8"))[-4:]:  # the last films, with their reposts
            if d.get("vidiq"): print(f"== {d['name']} {d['date']} went out through vidIQ")
            for rid in filter(None, [d.get("request_id")] + [r["request_id"] for r in d.get("reposts", [])]):
                print(f"== {d['name']} {d['date']} ({rid[:8]})")
                status(rid, wait=30)
    elif "--days" in sys.argv:  # reserve for the timers: today and the next days in one go
        for n in range(min(7, int(sys.argv[sys.argv.index("--days") + 1]))):
            main(False, "--dry" in sys.argv, n)
    else:
        main("--now" in sys.argv, "--dry" in sys.argv, film=sys.argv[sys.argv.index("--film") + 1] if "--film" in sys.argv else None)
