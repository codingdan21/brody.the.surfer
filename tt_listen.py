"""Helps to choose a TikTok library song without ears: takes the preview clips that TikTok offers for listening before choosing, measures tempo, groove and loudness per bar, prints numbers only (no audio is kept).
python3 tt_listen.py "REGGAE,LATIN" [country] ; or "find:sunset lover" uses the search endpoint. Runs on GitHub (igaudio.yml, words starting with ttl:)."""
import json, subprocess, sys, tempfile, warnings
import numpy as np, requests
warnings.filterwarnings("ignore")
from post import API, KEY, find_profile
import librosa
from scipy.signal import butter, sosfilt
user, _ = find_profile(); seen = set()
db = lambda x: round(float(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)))
for g in [x.strip() for x in sys.argv[1].split(",")]:
    if g.startswith("find:"): r = requests.get(f"{API}/uploadposts/tiktok/music/search", headers=KEY, params={"profile": user, "q": g[5:], "query": g[5:], "limit": 8}, timeout=90)
    else: r = requests.get(f"{API}/uploadposts/tiktok/music/trending", headers=KEY, params={"profile": user, "country_code": "US", "date_range": "7DAY", "genre": g}, timeout=90)
    d = r.json(); L = next((v for v in d.values() if isinstance(v, list)), []); print(f"\n== {g} [{r.status_code}] {len(L)}", "" if L else json.dumps(d)[:300])
    for a in L[:22]:
        if a["id"] in seen or not a.get("preview_url"): continue
        seen.add(a["id"]); head = f"{a.get('rank')} | {a['id']} | {a.get('title')} | {a.get('artist')} | {a.get('duration')} s"
        try:
            with tempfile.NamedTemporaryFile(suffix=".audio") as f:
                f.write(requests.get(a["preview_url"], timeout=60).content); f.flush(); w = f.name + ".wav"
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-t", "150", "-ac", "1", "-ar", "22050", w], check=True); y, sr = librosa.load(w, sr=22050); subprocess.run(["rm", "-f", w])
        except Exception as e:
            print(head, "| no preview", str(e)[:60]); continue
        o = librosa.onset.onset_strength(y=y, sr=sr); t, b = librosa.beat.beat_track(onset_envelope=o, sr=sr, start_bpm=90, units="time"); t = float(np.atleast_1d(t)[0]); B = float(np.median(np.diff(b))) if len(b) > 4 else 60 / max(t, 1)
        lo = sosfilt(butter(4, [35, 130], "bandpass", fs=sr, output="sos"), y); T = librosa.times_like(o, sr=sr); at = lambda q: float(np.mean([o[np.searchsorted(T, x + q * B) - 1:np.searchsorted(T, x + q * B) + 2].max() for x in b[:-2]])) if len(b) > 6 else 0
        bars = [db(y[int((b[0] + i * 4 * B) * sr):int((b[0] + (i + 1) * 4 * B) * sr)]) for i in range(int((len(y) / sr - b[0]) / (4 * B)))] if len(b) > 6 else []
        bass = [db(lo[int((b[0] + i * 4 * B) * sr):int((b[0] + (i + 1) * 4 * B) * sr)]) for i in range(len(bars))]
        print(f"{head} | tempo {60 / B:.2f} | first beat {b[0] if len(b) else 0:.2f} | off-beat {at(.5) / (at(0) + 1e-6):.2f} | length of clip {len(y) / sr:.0f} s\n    bars {' '.join(map(str, bars[:40]))}\n    bass {' '.join(map(str, bass[:40]))}")
