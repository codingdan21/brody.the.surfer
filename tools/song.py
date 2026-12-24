"""Real songs from NCS (rules: MUSIC-NCS.md).
  python3 tools/song.py index                      read the public playlist pages of ncs.io once into tools/ncs.json (names, tempo, mood, voice; no music)
  python3 tools/song.py find --bpm 84-90 [--mood happy] [--genre house] [--vocals none] [--n 15]     half and double tempo are found too
  python3 tools/song.py get SLUG                   download through the official button (at most 3 a day without an account) to sounds/songs/ (never in the repository)
  python3 tools/song.py look SLUG                  tempo, loudness per bar, drops, and what the speech model hears
Songs marked explicit are left out. Never fetch the mp3 address in the page directly: that would get round the daily limit."""
import json, os, re, subprocess, sys, time
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); DB = "tools/ncs.json"; DIR = "sounds/songs"; JAR = "/tmp/ncs-cookies.txt"
def web(url, out=None):
    r = subprocess.run(["curl", "-sS", "-m", "90", "-L", "-c", JAR, "-b", JAR, "-w", "%{http_code} %{content_type}", "-o", out or "/tmp/ncs.html", url], capture_output=True, text=True); return r.stdout + r.stderr
def index():
    web("https://ncs.io/free-music"); h = open("/tmp/ncs.html", errors="ignore").read(); lists = sorted(set(re.findall(r'href="/playlist/([a-z0-9-]+)"', h))); db = {}; print(len(lists), "playlists")
    for p in lists:
        web("https://ncs.io/playlist/" + p); h = open("/tmp/ncs.html", errors="ignore").read().replace('\\"', '"'); k = 0
        for m in re.finditer(r'"title":"((?:[^"\\]|\\.)*)","artist":"((?:[^"\\]|\\.)*)"', h):
            s = h[m.start():m.start() + 3000]; nxt = s.find('"title":"', 10); s = s[:nxt] if nxt > 0 else s; before = h[max(0, m.start() - 1500):m.start()]
            g = lambda key, d=None: (lambda x: x.group(1) if x else d)(re.search(r'"%s":"?([^",}\]]*)' % key, s)); mp3 = g("mp3", "") or ""; slug = mp3.split("/")[3] if mp3.count("/") > 3 else None
            if not slug or not g("bpm") or g("bpm") == "null": continue
            moods = re.search(r'"moods":\[([^\]]*)\]', s); k += 1
            db[slug.lower()] = {"slug": slug, "title": m.group(1), "artist": m.group(2), "genre": (g("genre") or "").replace("\\u0026", "&"), "moods": [m for m in dict.fromkeys((re.findall(r'"([^"]+)"', moods.group(1)) if moods else []) + re.findall(r'"([^"]+)"', (re.search(r'"smoods":\[([^\]]*)\]', s) or [0, ""])[1]) + [g("mood") or ""]) if m and m != "null"], "bpm": float(g("bpm")), "energy": g("energy"), "vocals": g("vocals"), "explicit": g("explicit") == "true", "key": g("key"), "len": g("len"), "lang": g("lang"), "downloads": int(re.sub(r"\D", "", str(g("downloads", 0))) or 0)}
        print(p, k); time.sleep(1)
    json.dump(db, open(DB, "w"), indent=0, ensure_ascii=False); print(len(db), "songs")
def arg(k, d=None): return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
def find():
    lo, hi = map(float, (arg("--bpm", "0-999") + "-" + arg("--bpm", "0-999")).split("-")[:2]) if "-" in arg("--bpm", "0-999") else (float(arg("--bpm")) - 2, float(arg("--bpm")) + 2); out = []
    for s in json.load(open(DB)).values():
        b = next((s["bpm"] * f for f in (1, .5, 2) if lo <= s["bpm"] * f <= hi), None)
        if b is None or s["explicit"]: continue
        if arg("--mood") and not any(arg("--mood").lower() in m.lower() for m in s["moods"]): continue
        if arg("--genre") and arg("--genre").lower() not in (s["genre"] or "").lower(): continue
        if arg("--vocals") and arg("--vocals") != (s["vocals"] or "none"): continue
        out.append((s["downloads"], b, s))
    for d, b, s in sorted(out, key=lambda x: -x[0])[:int(arg("--n", "15"))]: print(f'{b:6.1f}  {s["slug"]:24} {s["title"]} - {s["artist"]} | {s["genre"]} | {", ".join(s["moods"])} | voice {s["vocals"]} | {s["energy"]} | {s["len"]} s | {d} downloads')
    print(len(out), "songs")
def get():
    os.makedirs(DIR, exist_ok=True); p = f"{DIR}/{sys.argv[2].lower()}.mp3"
    if os.path.exists(p) and os.path.getsize(p) > 500000: print("already there", p); return
    print(web("https://ncs.io/api/download/" + sys.argv[2], p)); k = open(p, "rb").read(3)
    if k[:3] != b"ID3" and k[:1] != b"\xff": print("no music file:", open(p, errors="ignore").read(200)); os.remove(p)
    else: print(p, os.path.getsize(p))
def look():
    import numpy as np, librosa
    from scipy.signal import butter, sosfiltfilt
    p = f"{DIR}/{sys.argv[2].lower()}.mp3"; y, sr = librosa.load(p, sr=22050); on = librosa.onset.onset_strength(y=y, sr=sr, hop_length=128); ac = librosa.autocorrelate(on, max_size=sr * 14 // 128); known = json.load(open(DB)).get(sys.argv[2].lower(), {}).get("bpm")
    rng = np.arange(known - 2, known + 2.01, .05) if known else np.arange(70, 180, .05); bpm = max(rng, key=lambda b: sum(np.interp(60 / b * sr / 128 * k, np.arange(len(ac)), ac) for k in (4, 8, 16, 20))); B = 60 / bpm
    lo = sosfiltfilt(butter(4, [35, 130], "bandpass", fs=sr, output="sos"), y); db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); f = np.array([(y[int(i * B / 8 * sr):] ** 2)[:1].size and on[int(i * B / 8 * sr / 128):: max(1, int(B * sr / 128))][:200].mean() for i in range(8)]); off = int(f.argmax()) * B / 8
    print(f"{len(y)/sr:.1f} s, tempo {bpm:.2f}, one beat {B:.4f} s, first beat about {off:.3f} s\nbar  start  full  bass (dB)")
    prev = None
    for k in range(int((len(y) / sr - off) / (4 * B))):
        a, b = int((off + 4 * k * B) * sr), int((off + 4 * (k + 1) * B) * sr); x, z = db(y[a:b]), db(lo[a:b]); mark = "  <-- DROP" if prev is not None and z - prev > 10 else ""; prev = z; print(f"{k:3d} {off + 4*k*B:7.2f} {x:6.1f} {z:6.1f}{mark}")
if __name__ == "__main__": {"index": index, "find": find, "get": get, "look": look}[sys.argv[1]]()
