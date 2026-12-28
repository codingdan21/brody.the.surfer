"""python postnow.py FILM [instagram,tiktok] [HH:MM] : (with a time: handed over for today at that time, Berlin; with the word cancel: only take back what is still waiting)
 a film that waits for tonight goes out right now, on Instagram and TikTok (always the same film).
For each platform: is it online already? Then nothing. Does it wait? Then the waiting post is cancelled first, and only if that worked the film is sent without a date. Never twice."""
import datetime as dt, json, sys
from zoneinfo import ZoneInfo
import requests
from post import API, CFG, DONE, KEY, ROOT, build, find_profile, posts, route, seconds, send, status, videos

name = sys.argv[1]; only = [x for x in (sys.argv[2] if len(sys.argv) > 2 else "").split(",") if x] or ["instagram", "tiktok"]; at = sys.argv[3] if len(sys.argv) > 3 else ""; back = at == "cancel"; at = "" if back else at; done = json.loads(DONE.read_text("utf-8")); now = dt.datetime.now(ZoneInfo(CFG["timezone"]))
when = now.replace(hour=int(at[:2]), minute=int(at[3:5]), second=0, microsecond=0) if at else None
if when and when <= now + dt.timedelta(minutes=5):
    sys.exit(f"{at} is over or too close, nothing sent.")
ep = json.loads((ROOT / "fertig" / f"{name}.json").read_text("utf-8"))
e = next((d for d in reversed(done) if d["name"] == name), None)
if e is None:
    e = {"name": name, "date": now.date().isoformat(), "request_id": None, "platforms": [], "cta": posts().get(name, {}).get("cta", "none")}; done.append(e)
save = lambda: DONE.write_text(json.dumps(done, indent=1), "utf-8")


def cancel(rid):
    """True = it was waiting and is cancelled now. False = online, on its way or unclear: do not send again."""
    s = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": rid}, timeout=60); d = s.json() if s.ok else {}
    print("status:", s.status_code, s.text[:300])
    if d.get("status") == "completed" or not d.get("job_id"):
        return False
    c = requests.delete(f"{API}/uploadposts/schedule/{d['job_id']}", headers=KEY, timeout=60); print("cancel:", c.status_code, c.text[:200])
    return c.ok


user, have = find_profile(); sent = []
for p in only:
    if p not in have or route(p) != "upload-post":
        print(f"{p}: not connected here, nothing sent."); continue
    waits = [m for m in e.get("reposts", []) if p in m["platforms"]] if p in ("instagram", "youtube") else [{"request_id": e["tiktok_request"]}] if e.get("tiktok_request") else []
    main = p in e.get("platforms", []) and p not in e.get("removed", [])
    if main and not (e["platforms"] == [p] and cancel(e["request_id"])):   # handed over for tonight (27 Dec 2026): cancel that one first; online or shared with another platform: hands off
        print(f"{p}: is there already, nothing sent."); continue
    if main:
        e["cancelled"] = [*e.get("cancelled", []), e["request_id"]]
    if not all(cancel(m["request_id"]) for m in waits):
        print(f"{p}: online already or not cancelled, nothing sent."); continue
    if p in ("instagram", "youtube"):
        e["reposts"] = [m for m in e.get("reposts", []) if m not in waits]
    elif waits:
        e["tiktok_cancelled"] = e.pop("tiktok_request"); e.pop("tiktok", None)
    if main and back:
        e["platforms"] = []; e["request_id"] = None
    if back:
        print(f"{p}: taken back."); continue
    save(); file = next(iter(videos(ep, [p])))
    r = send(ep, build(ep, user, [p]) + ([("scheduled_date", when.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", CFG["timezone"])] if when else []), file)
    if not r.ok:
        continue
    rid = r.json().get("request_id"); sent.append(rid)
    if main:
        e["request_id"] = rid
    elif p == "instagram":
        e.setdefault("reposts", []).append({"request_id": rid, "platforms": [p], "at": (when or now).strftime("%Y-%m-%dT%H:%M")}); e["removed"] = [q for q in e.get("removed", []) if q != p]; e.setdefault("seconds_by", {})[p] = seconds(file) or ep.get("seconds")
    else:
        e["tiktok"], e["tiktok_request"] = now.date().isoformat(), rid
    save()
for rid in sent:
    status(rid, wait=20 if when else 240)
if back:
    if not e.get("platforms") and not e.get("reposts") and not e.get("tiktok_request"):   # never online anywhere: back on the shelf
        done.remove(e); print("Never online: back on the shelf.")
    save()
