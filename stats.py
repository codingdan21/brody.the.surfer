"""Asks how every film is doing and writes STATS.md. Claude reads it to decide what to make more of."""
import datetime as dt, json, os
from pathlib import Path

import requests
from post import API, CFG, KEY, find_profile

ROOT = Path(__file__).parent
user, _ = find_profile()
ask = lambda path, **q: (lambda r: r.json() if r.ok else {})(requests.get(f"{API}/{path}", headers=KEY, params=q, timeout=120))
kinds = {i["name"]: i.get("kind", "story") for i in (json.loads(p.read_text("utf-8")) for p in (ROOT / "fertig").glob("*.json"))}
L = [f"# How the films are doing ({dt.date.today():%d %b %Y})", ""]
acc = ask(f"analytics/{user}", platforms="instagram,youtube")
for p in ("instagram", "youtube"):
    a = acc.get(p) or {}
    L.append(f"**{p}**: " + ", ".join(f"{k} {a[k]}" for k in ("followers", "views", "reach", "shares", "saves", "average_view_duration_seconds") if a.get(k) is not None))
L += ["", "| Film | Kind | Posted | Platform | Views | Likes | Comments | Shares | Saves | Shares per 1000 views | Skipped |", "|---|---|---|---|---|---|---|---|---|---|---|"]
for d in json.loads((ROOT / "posted.json").read_text("utf-8")):
    r = ask(f"uploadposts/post-analytics/{d['request_id']}") if d.get("request_id") else {}
    for p, x in (r.get("platforms") or {}).items():
        m = x.get("post_metrics") or {}; v = m.get("views") or 0; g = lambda k: m.get(k) if m.get(k) is not None else ""
        rate = f"{1000 * (m.get('shares') or 0) / v:.1f}" if v else ""
        L.append(f"| {d['name']} | {kinds.get(d['name'], '')} | {d['date']} | {p} | {v} | {g('likes')} | {g('comments')} | {g('shares')} | {g('saves')} | {rate} | {g('reels_skip_rate')} |")
(ROOT / "STATS.md").write_text("\n".join(L) + "\n", "utf-8")
print("\n".join(L))
