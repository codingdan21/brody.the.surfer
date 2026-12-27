"""Sound of the Shark Vlog, second version (27 Dec 2026): python3 tools/mix_shark.py OUT.wav
Voices, water, small honest noises. No song: the joke is how quiet and polite he is. A small bell every time the number of friends goes up."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "shark-vlog"; rng = np.random.default_rng(23)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]
v = librosa.resample(np.asarray(v0, float), orig_sr=make.SR, target_sr=sr)[:N]; x = np.zeros((2, N)); x[:, :len(v)] += v
bp = lambda y, lo, hi, o=2: sosfilt(butter(o, [lo, hi], "bandpass", fs=sr, output="sos"), y); lp = lambda y, hi, o=2: sosfilt(butter(o, hi, "lowpass", fs=sr, output="sos"), y); nz = lambda n: rng.normal(size=int(n)); nrm = lambda y: y / np.sqrt((y ** 2).mean()); one = lambda y: y / (np.abs(y).max() + 1e-9)
def put(t, y, vol=1., pan=0.):
    i = int(t * sr); y = y[:max(0, N - i)]
    if i < 0 or not len(y): return
    x[0, i:i + len(y)] += y * vol * min(1, 1 - pan); x[1, i:i + len(y)] += y * vol * min(1, 1 + pan)
edge = lambda n, a=.02: np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (a * sr))
def surf(k0, k1, vol, breath=1.):   # far surf: a long roar that swells with every wave
    n = int((S[k1] - S[k0]) * sr); t = np.arange(n) / sr
    for c, pan in ((0, -.7), (1, .7)): put(S[k0], nrm(bp(nz(n), 120, 900) + .45 * bp(nz(n), 900, 5200)) * (1 - breath * .45 + breath * .45 * np.sin(2 * np.pi * .23 * t + c * .6)) * edge(n), vol, pan)
def step(at, vol, pan=0., f=1.): n = int(.13 * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 220 * f, 1900 * f)) * np.minimum(1, t / .004) * np.exp(-t * 34), vol, pan)
def splash(at, vol, pan=0., d=.22, lo=420, hi=3800): n = int(d * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), lo, hi)) * np.minimum(1, t / .008) * np.exp(-t * 16), vol, pan)
def cloth(at, vol, pan=0., d=.22): n = int(d * sr); put(at, one(bp(nz(n), 700, 3000)) * np.sin(np.linspace(0, np.pi, n)) ** 2, vol, pan)
def slap(at, vol, pan=.05): n = int(.12 * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 500, 6000)) * np.exp(-t * 70) + .5 * np.sin(2 * np.pi * (190 * t - 250 * t * t)) * np.exp(-t * 40), vol, pan)
def thud(at, vol, pan=0., f0=88.): n = int(.34 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (f0 * t - 70 * t * t)) * np.exp(-t * 13) + .30 * one(bp(nz(n), 120, 900)) * np.exp(-t * 30), vol, pan)
def grit(at, d, vol, pan=0.): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), 1500, 7000)) * (1 - t) ** 1.6 * np.minimum(1, t / .03), vol, pan)
def paper(at, vol, pan=.2): cloth(at, vol, pan, .13); slap(at + .10, vol * 1.1, pan)
def shuffle(at, vol, pan=0.): n = int(.19 * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 260, 1500)) * np.sin(np.linspace(0, np.pi, n)) ** 1.5, vol, pan); step(at + .10, vol * .7, pan, .6)   # slippers on sand
def gull(at, vol, d=.34, f=1180., pan=.5): n = int(d * sr); t = np.arange(n) / sr; w = 2 * np.pi * np.cumsum(f * (1 + .35 * np.sin(np.pi * t / d) - .25 * t / d)) / sr; put(at, (np.sin(w) + .5 * np.sin(2 * w) + .3 * np.sin(3 * w)) * np.sin(np.pi * t / d) ** .7 * (1 + .25 * np.sin(2 * np.pi * 37 * t)) * .5, vol, pan)
def tick(at, vol, f=2300., pan=0.): n = int(.03 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * f * t) * np.exp(-t * 170) + .4 * one(bp(nz(n), 1800, 8000)) * np.exp(-t * 260), vol, pan)
def lap(k0, k1, vol):   # small water round his belly
    d = S[k1] - S[k0]; n = int(d * sr); t = np.arange(n) / sr
    for c, pan in ((0, -.6), (1, .6)): put(S[k0], nrm(bp(nz(n), 160, 1100) + .4 * bp(nz(n), 1100, 4800)) * (.62 + .38 * np.sin(2 * np.pi * .31 * t + 2 * c)) * edge(n, .015), vol, pan)
    for z in range(int(d / .9)): splash(S[k0] + .2 + z * .9 + .3 * rng.random(), .016 + .012 * rng.random(), rng.random() - .5, .26, 380, 2600)
def bell(at, vol):   # one more friend
    for q, f in enumerate((1318.5, 1760.)): n = int(1.1 * sr); t = np.arange(n) / sr; put(at + .10 * q, (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2.01 * f * t) * np.exp(-t * 6)) * np.exp(-t * 4.2) * np.minimum(1, t / .003), vol, -.1 + .2 * q)
def whoosh(at, d, vol, p0=-.6, p1=.6, lo=260, hi=2600): n = int(d * sr); t = np.linspace(0, 1, n); y = one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** 1.5; q = p0 + (p1 - p0) * t; i = int(at * sr); m = min(n, N - i); x[0, i:i + m] += (y * vol * np.minimum(1, 1 - q))[:m]; x[1, i:i + m] += (y * vol * np.minimum(1, 1 + q))[:m]
surf(0, 7, .012); lap(0, 8, .013); surf(7, 8, .010)
# --- 0 he waves
for z in range(5): splash(S[0] + .30 + z * .39, .030, .5, .16, 700, 3600)
tick(S[0] + .06, .05, 1900., .2); gull(S[0] + L[0][0]["end"] + .10, .014)
# --- 1 they think about it. Then the sea is empty
a, b = L[1]; GO = S[1] + a["end"] + .62
for z in range(4): tick(S[1] + a["end"] + .10 + z * .02, .0, 900.)
for k, p in enumerate((-.6, -.3, .3, .6)): whoosh(GO + .05 * k, .75, .16, p, p * 1.6, 300, 4200); splash(GO + .05 * k, .30, p, .45, 260, 5200)
for z in range(16): splash(GO + .10 + z * .055, .10 * (1 - z / 18), (-1) ** z * .7, .12, 500, 5200)
gull(GO + 1.10, .020, .42, 1040., -.5); cloth(S[1] + b["start"] - .30, .02, 0, .2)
# --- 2 the costume squeaks a little: it is foam
for z in range(3): splash(S[2] + .10 + z * .32, .055, -.6 + .1 * z, .3, 260, 2200); cloth(S[2] + .16 + z * .32, .030, -.6, .2)
cloth(S[2] + L[2][2]["start"] - .16, .035, -.4, .3)
# --- 3, 4 "I have a thing."
c = L[3][2]; n = int(1.5 * sr); t = np.arange(n) / sr; put(S[3] + c["end"] - .05, np.sin(2 * np.pi * 52 * t) * np.exp(-t * 2.6) * np.minimum(1, t / .02), .16); tick(S[3] + c["end"] + .02, .05, 2600.)
R = S[4] + .72
for z in range(3): splash(S[4] + .10 + z * .24, .07, -.4, .26, 240, 2000)
whoosh(R, 1.1, .20, -.4, -.05, 300, 4600)
for z in range(22): splash(R + z * .062, .20 * np.exp(-z * .11), -.35 + .015 * z, .10, 500 - 8 * z, 5200)
gull(S[4] + L[4][0]["start"] - .34, .014, .34, 1120., .5)
# --- 5 Brody, from right to left; then his board
B0 = S[5] + L[5][1]["end"] + .10; whoosh(B0, 1.15, .22, .9, -.9, 220, 2400); splash(B0 - .02, .22, .9, .4, 200, 4200); splash(B0 + 1.10, .62, -.7, .6, 160, 4800); thud(B0 + 1.10, .30, -.7, 80.); whoosh(B0 + .42, .66, .24, .8, -.8, 500, 5200); splash(B0 + 1.12, .26, -.9, .3, 400, 5200)
# --- 6 FRIENDS: 1
u = S[6] + L[6][1]["end"] + .55; bell(u, .055); cloth(u + .25, .045, -.1, .4); slap(u + .72, .07, -.3); gull(S[6] + .25, .012)
# --- 7 night
tick(S[7] + .04, .05, 1900., .2)
for z in range(9): n = int(.5 * sr); t = np.arange(n) / sr; put(S[7] + .1 + z * .42, np.sin(2 * np.pi * 4100 * t) * (np.sin(2 * np.pi * 23 * t) > .2) * np.sin(np.pi * t / .5) ** 2, .0035, .6)
# --- 8 the pool: a big room with an echo; quick wet feet
n = int((S[9] - S[8]) * sr); t = np.arange(n) / sr; put(S[8], nrm(bp(nz(n), 140, 900) + .3 * bp(nz(n), 900, 3000)) * edge(n, .015), .012); lap(8, 9, .012)
for z in range(26): step(S[8] + .03 + z * .085, .075 * max(.0, 1 - z / 34), -.6 + .045 * z, 1.5); splash(S[8] + .05 + z * .085, .02 * max(.0, 1 - z / 34), -.6 + .045 * z, .08, 1200, 5200)
for q in L[8]:
    i0, i1 = int((S[8] + q["start"]) * sr), int((S[8] + q["end"]) * sr); y = lp(v[i0:i1], 2600)
    for k, g in ((.075, .20), (.16, .13), (.29, .08), (.46, .045)): put(S[8] + q["start"] + k, y, g, .5 * (-1) ** int(k * 100))
n = int(.5 * sr); t = np.arange(n) / sr; put(S[8] + .42, (np.sign(np.sin(2 * np.pi * 2900 * t)) * .5 + np.sin(2 * np.pi * 2960 * t)) * (.6 + .4 * np.sin(2 * np.pi * 34 * t)) * np.sin(np.pi * t / .5) ** .3, .022, -.5)   # a whistle, far away: no running
bell(S[8] + L[8][1]["end"] + .30, .055)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
