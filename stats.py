"""Asks every day how every film is doing. STATS.md is for reading, stats.json keeps everything (also the numbers after 7 days, so films of different age can be compared)."""
import datetime as dt, json, statistics
from pathlib import Path

import requests
from post import API, KEY, day_of, find_profile

ROOT = Path(__file__).parent
GROUPS = {"story": [("up to 32 s", 0, 32), ("33 to 54 s", 33, 54), ("55 to 78 s", 55, 78), ("over 78 s", 79, 9999)],
          "meme": [("up to 10 s", 0, 10), ("11 to 18 s", 11, 18), ("over 18 s", 19, 9999)]}


def ask(path, **q):
    r = requests.get(f"{API}/{path}", headers=KEY, params=q, timeout=120)
    return r.json() if r.ok else {}


def main(today=None):
    today = today or dt.date.today()
    user, _ = find_profile()
    card = {i["name"]: i for i in (json.loads(p.read_text("utf-8")) for p in (ROOT / "fertig").glob("*.json"))}
    store = ROOT / "stats.json"
    S = json.loads(store.read_text("utf-8")) if store.exists() else {}
    acc = ask(f"analytics/{user}", platforms="instagram,youtube,tiktok")
    L = [f"# How the films are doing ({today:%d %b %Y})", ""]
    for p in ("instagram", "youtube", "tiktok"):
        a = acc.get(p) or {}
        got = [f"{k} {a[k]}" for k in ("followers", "views", "reach", "shares", "saves", "average_view_duration_seconds") if a.get(k) is not None]
        if got:
            L.append(f"**{p}**: " + ", ".join(got) + "  ")
    L += ["", "| Film | Kind | Length | Posted | Platform | Views | Views after 7 days | Likes | Comments | Shares | Saves | Shares per 1000 views | Skipped | Watched | Plays per person |", "|" + "---|" * 15]
    week, other = {}, {}
    for d in json.loads((ROOT / "posted.json").read_text("utf-8")):
        c = {**card.get(d["name"], {}), **({"seconds": d["seconds"]} if d.get("seconds") else {})}; age = (today - dt.date.fromisoformat(d["date"])).days
        found = {}  # a film can have several uploads: one cut per platform, later platforms, TikTok
        for rid in filter(None, [d.get("request_id")] + [m.get("request_id") for m in d.get("reposts", [])] + [d.get("tiktok_request")]):
            for p, x in ((ask(f"uploadposts/post-analytics/{rid}") or {}).get("platforms") or {}).items():
                if p not in found or (x.get("post_metrics") and not found[p].get("post_metrics")):
                    found[p] = x
        base = c
        by_vidiq = {p for m in d.get("reposts", []) if m.get("vidiq") for p in m.get("platforms", [])} | ({"tiktok"} if d.get("tiktok_vidiq") else set())
        for q in S.get(d["name"], {}):
            if q not in found and (q in by_vidiq or d.get("vidiq")):
                found[q] = {}
        for p, x in found.items():  # went out through vidIQ: the numbers agent writes them into stats.json
            c = {**base, **({"seconds": d["seconds_by"][p]} if (d.get("seconds_by") or {}).get(p) else {})}
            on = day_of(d, p) or d["date"]; age = (today - dt.date.fromisoformat(on)).days  # the platforms may get a film on different days
            m = x.get("post_metrics") or {}
            e = S.setdefault(d["name"], {}).setdefault(p, {})
            if m:
                e["now"] = m
                if 7 <= age <= 13 and "day7" not in e:
                    e["day7"] = m
            m = e.get("now") or {}; v = m.get("views") or 0; g = lambda k: m.get(k) if m.get(k) is not None else ""
            rate = f"{1000 * (m.get('shares') or 0) / v:.1f}" if v else ""
            w = m.get("avg_watch_seconds"); w = f"{w:.0f} s ({100 * w / c['seconds']:.0f} %)" if w and c.get("seconds") else ""
            d7 = (e.get("day7") or {}).get("views")
            L.append(f"| {d['name']} | {c.get('kind', '')} | {c.get('seconds', '')} s | {on} | {p} | {f'{v:g}' if m else ''} | {'' if d7 is None else f'{d7:g}'} | {g('likes')} | {g('comments')} | {g('shares')} | {g('saves')} | {rate} | {g('reels_skip_rate')} | {w} | {f"{v / m['reach']:.2f}" if m.get("reach") else ""} |")
            if e.get("day7") and c.get("seconds"):
                name = next(n for n, a, b in GROUPS[c.get("kind", "story")] if a <= c["seconds"] <= b)
                week.setdefault((p, c.get("kind", "story"), name), []).append(e["day7"])
                for label, key in (("angle", c.get("angle") or "before angles"), ("time", d.get("slot") or "fixed time"), ("opening", "hook" if c.get("hook") else "title card"), ("format", "short clip (up to 25 s)" if c["seconds"] <= 25 else "story (over 25 s)"), ("cta", d.get("cta") or "not noted"), ("series", "two-part story" if "(Part" in c.get("title", "") else "single film")):
                    other.setdefault((label, p, c.get("kind", "story"), key), []).append(e["day7"])
    L += ["", "Plays per person above 1 = people watch it again or let it loop.", "", "## Which length works?", "Numbers after 7 days, always the middle film of the group (so one lucky hit does not decide). Compare only inside one platform and one kind. Fewer than 4 films: too early to say.", "",
          "| Platform | Kind | Length | Films | Views (middle) | Shares per 1000 views (middle) | Seconds watched (middle) | Enough? |", "|" + "---|" * 8]
    for p in ("instagram", "youtube", "tiktok"):
        for k in ("story", "meme"):
            for n, _, _ in GROUPS[k]:
                M = week.get((p, k, n))
                if M:
                    sh = [1000 * (m.get("shares") or 0) / m["views"] for m in M if m.get("views")]
                    L.append(f"| {p} | {k} | {n} | {len(M)} | {statistics.median(m.get('views') or 0 for m in M):g} | {statistics.median(sh) if sh else 0:.1f} | {statistics.median(m.get('avg_watch_seconds') or 0 for m in M):.0f} | {'yes' if len(M) >= 4 else 'too early'} |")
    for label, title in (("format", "Short clips or stories?"), ("cta", "Which call to action works? (none = the comparison)"), ("opening", "Which opening works? (skipped = swiped away in the first seconds, lower is better)"), ("angle", "Relatable or absurd?"), ("time", "Which posting time works? (German time; 25:30 = 01:30 next night)"), ("series", "Do two-part stories work? (Part 1 + Part 2 against single films)")):
        rows = [(k, M) for k, M in other.items() if k[0] == label]
        if rows:
            L += ["", f"## {title}", "", "| Platform | Kind | Group | Films | Views (middle) | Shares per 1000 views (middle) | Likes per 1000 views (middle) | Comments (middle) | Skipped % (middle) | Enough? |", "|" + "---|" * 10]
            for (_, p, k, key), M in sorted(rows):
                sh = [1000 * (m.get("shares") or 0) / m["views"] for m in M if m.get("views")]; sk = [m["reels_skip_rate"] for m in M if m.get("reels_skip_rate") is not None]
                L.append(f"| {p} | {k} | {key} | {len(M)} | {statistics.median(m.get('views') or 0 for m in M):g} | {statistics.median(sh) if sh else 0:.1f} | {statistics.median(1000 * (m.get('likes') or 0) / m['views'] for m in M if m.get('views')) if sh else 0:.1f} | {statistics.median(m.get('comments') or 0 for m in M):g} | {f'{statistics.median(sk):.1f}' if sk else ''} | {'yes' if len(M) >= 4 else 'too early'} |")
    store.write_text(json.dumps(S, indent=1), "utf-8")
    (ROOT / "STATS.md").write_text("\n".join(L) + "\n", "utf-8")
    print("\n".join(L))


if __name__ == "__main__":
    main()
