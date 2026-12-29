"""Real, free recordings from Openverse (Daniel, 29 Dec 2026: "Add the following: Openverse, earshot and real sfx").
    python3 tools/openverse.py "teeth chattering"              what is there (CC0 and public domain only)
    python3 tools/openverse.py "teeth chattering" --get 1 teeth  takes number 1 -> sounds/real/teeth.wav, and writes down where it comes from (sounds/real/credits.json)
    --by   also recordings with CC BY: they need the maker's name in the caption, so only when nothing else fits. Never NC, ND or SA.
Needs the network to let api.openverse.org and the servers with the files through (cdn.freesound.org, upload.wikimedia.org)."""
import json, subprocess, sys, tempfile, urllib.parse, urllib.request
from pathlib import Path
OUT = Path(__file__).parent.parent / "sounds" / "real"; UA = {"User-Agent": "brody.the.surfer studio (sound effects for cartoons)"}
FREE = {"cc0", "pdm"}
def get(url, n=30): return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=n).read()
def find(q, by=False):
    u = "https://api.openverse.org/v1/audio/?" + urllib.parse.urlencode({"q": q, "license": "cc0,pdm" + (",by" if by else ""), "page_size": 20, "mature": "false"})
    return [r for r in json.loads(get(u))["results"] if r["license"] in FREE | ({"by"} if by else set())]
if __name__ == "__main__":
    a = sys.argv[1:]; by = "--by" in a; a = [x for x in a if x != "--by"]
    try: R = find(a[0], by)
    except urllib.error.URLError as e: sys.exit(f"Openverse is not reachable from here ({e}). The network settings have to allow api.openverse.org.")
    if "--get" not in a:
        for i, r in enumerate(R, 1): print(i, f"{(r.get('duration') or 0) / 1000:.1f} s", r["license"], "|", r["title"], "|", r.get("creator"), "|", r["source"], "|", r["foreign_landing_url"])
        sys.exit()
    k = a.index("--get"); r, name = R[int(a[k + 1]) - 1], a[k + 2]; OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".audio") as f:
        f.write(get(r["url"], 120)); f.flush(); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-ar", "48000", "-ac", "1", str(OUT / f"{name}.wav")], check=True)
    c = OUT / "credits.json"; d = json.loads(c.read_text()) if c.exists() else {}; d[name] = {q: r.get(q) for q in ("title", "creator", "license", "license_version", "license_url", "source", "foreign_landing_url", "attribution")}; c.write_text(json.dumps(d, indent=1, ensure_ascii=False)); print(name, "<-", r["title"], r["license"], r["foreign_landing_url"])
