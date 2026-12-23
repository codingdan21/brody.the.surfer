"""Runs on GitHub (music.yml): which songs and sounds may we put under a film right now? Writes MUSIC.md and music.json.
Instagram: licensed songs and original sounds that Instagram allows for posting tools. TikTok: its Commercial Music Library.
python tools/music.py ["search words" ...]"""
import json, sys
from pathlib import Path
import requests
sys.path.insert(0, str(Path(__file__).parent.parent))
from post import API, KEY, find_profile
R = Path(__file__).parent.parent; user, on = find_profile(); out, md = {}, ["# Songs and sounds we may use today", ""]
def ask(path, **q):
    r = requests.get(f"{API}/uploadposts/{path}", headers=KEY, params=q, timeout=120)
    if not r.ok: print(path, q, r.status_code, r.text[:500]); return {"error": f"{r.status_code} {r.text[:300]}"}
    return r.json()
def table(title, rows): md.extend([f"## {title}", ""] + (rows or ["nothing found"]) + [""])
who = next((p for p in requests.get(f"{API}/uploadposts/users", headers=KEY, timeout=60).json().get("profiles", []) if p["username"] == user), {})
for k, v in (who.get("social_accounts") or {}).items(): print(k, "can:", v.get("capabilities") if isinstance(v, dict) else v)
for kind in ("music", "original_sound"):
    for q in [""] + sys.argv[1:]:
        d = ask("instagram/audio", profile=user, audio_type=kind, **({"q": q} if q else {})); out[f"instagram {kind} {q}".strip()] = d
        table(f"Instagram, {kind}, {q or 'trending'}", [f"- `{a['audio_id']}` {a.get('title')} · {a.get('display_artist') or a.get('ig_username') or ''} · {round((a.get('duration_in_ms') or 0) / 1000)} s · {a.get('on_platform_audio_preview_link') or ''}" for a in d.get("audio", [])[:25]] or [str(d.get("error", ""))])
for c in ("US", "GB", "AU"):
    d = ask("tiktok/music/trending", user=user, country_code=c, date_range="7DAY"); out[f"tiktok {c}"] = d; L = next((x for x in d.values() if isinstance(x, list)), []) if isinstance(d, dict) else []
    table(f"TikTok, trending this week, {c}", [f"- `{a.get('id')}` {a.get('title')} · {a.get('artist')} · rank {a.get('rank')} · {a.get('preview_url') or ''}" for a in L[:25]] or [str(d.get("error", ""))])
(R / "music.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), "utf-8"); (R / "MUSIC.md").write_text("\n".join(md), "utf-8")
