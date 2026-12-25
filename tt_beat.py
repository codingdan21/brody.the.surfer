"""Exact tempo and beat grid of one TikTok library song (numbers only): python3 tt_beat.py ID GENRE ; GitHub: words starting with ttb:  e.g. ttb:6872206814969071617 LATIN"""
import subprocess, sys, tempfile, warnings
import numpy as np, requests
warnings.filterwarnings("ignore")
from post import API, KEY, find_profile
import librosa
from scipy.signal import butter, sosfilt
i, g = sys.argv[1].split(); user, _ = find_profile()
L = requests.get(f"{API}/uploadposts/tiktok/music/trending", headers=KEY, params={"profile": user, "country_code": "US", "date_range": "7DAY", "genre": g}, timeout=90).json().get("tracks") or []
a = next(x for x in L if str(x["id"]) == i)
with tempfile.TemporaryDirectory() as d:
    open(d + "/a", "wb").write(requests.get(a["preview_url"], timeout=60).content); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", d + "/a", "-ac", "1", "-ar", "22050", d + "/a.wav"], check=True); y, sr = librosa.load(d + "/a.wav", sr=22050)
o = librosa.onset.onset_strength(y=y, sr=sr, hop_length=128); T = librosa.times_like(o, sr=sr, hop_length=128); print(a["title"], a["artist"], "preview", round(len(y) / sr, 2), "s of", a["duration"])
lo = sosfilt(butter(4, [35, 130], "bandpass", fs=sr, output="sos"), y); ob = librosa.onset.onset_strength(y=lo, sr=sr, hop_length=128)
def fit(e, a0=10, a1=100):
    best = (0, 0, 0)
    for bpm in np.arange(84, 96, .05):
        B = 60 / bpm; n = np.arange(int((a1 - a0) / B))
        for p in np.arange(0, B, .02):
            s = e[np.clip(np.searchsorted(T, a0 + p + n * B), 0, len(e) - 1)].mean()
            if s > best[0]: best = (s, bpm, a0 + p)
    return best
for name, e in (("all", o), ("bass", ob)): s, bpm, p = fit(e); print(name, "bpm", round(float(bpm), 2), "phase", round(float(p), 3))
s, bpm, p = fit(ob); B = 60 / bpm; db = lambda x: round(float(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9))); p -= B * int(p / B)
print("beat time full bass"); print(" ".join(f"{k}:{p + k * B:.2f}:{db(y[int((p + k * B) * sr):int((p + (k + 1) * B) * sr)])}:{db(lo[int((p + k * B) * sr):int((p + (k + 1) * B) * sr)])}" for k in range(0, 76)))
