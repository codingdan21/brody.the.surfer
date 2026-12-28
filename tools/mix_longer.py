"""Sound of Can you make it longer? (28 Dec 2026): python3 tools/mix_longer.py OUT.wav
Like on a building site: no music, no effects that you do not see. A car park above the beach, two men, one customer. What you hear: the far sea, a gull, the zinc stick, the board on the asphalt, tape, a saw, water."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-longer"; rng = np.random.default_rng(29)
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
def hall(k0, k1, vol): n = int((S[k1] - S[k0]) * sr); [put(S[k0], nrm(bp(nz(n), 130, 820) + .28 * bp(nz(n), 820, 2600)) * edge(n, .02), vol, pan) for pan in (-.6, .6)]
def echo(k, q, g=1.):   # every word comes back from the tiles
    i0, i1 = int((S[k] + q["start"]) * sr), int((S[k] + q["end"]) * sr); y = lp(v[i0:i1], 2400)
    for d, a in ((.07, .15), (.15, .10), (.27, .06), (.43, .035)): put(S[k] + q["start"] + d, y, a * g, .5 * (-1) ** int(d * 100))
def ding(at, vol, f=2093.): n = int(1.2 * sr); t = np.arange(n) / sr; put(at, (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 9)) * np.exp(-t * 4.5) * np.minimum(1, t / .002), vol, .3)

def air(k, vol=1.): surf(k, k + 1, .011 * vol, .7); n = int((S[k + 1] - S[k]) * sr); t = np.arange(n) / sr; put(S[k], nrm(bp(nz(n), 180, 900)) * (.7 + .3 * np.sin(2 * np.pi * .13 * t + k)) * edge(n, .02), .0045 * vol)
def zinc(at, vol=.11):   # cap off, then greasy strokes
    tick(at - .16, .10, 1700.); 
    for z in range(4): n = int(.12 * sr); t = np.linspace(0, 1, n); f = np.cumsum(np.linspace(900 + 90 * z, 620, n)) / sr; put(at + .02 + z * .145, (one(bp(nz(n), 900, 4200)) * .8 + .35 * np.sin(2 * np.pi * f)) * np.sin(np.pi * t) ** 1.2, vol, -.1 + .2 * (z % 2))
def tape(at, d, vol, pan=0.): n = int(d * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 1100, 7800)) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 47 * t))) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .015), vol, pan)
def saw(at, vol, pan=0.): [(lambda n: put(at + z * .19, one(bp(nz(n), 600 if z % 2 else 900, 5200)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 92 * np.arange(n) / sr))) * np.sin(np.linspace(0, np.pi, n)) ** .8, vol, pan))(int(.17 * sr)) for z in range(3)]
def hammer(at, vol, pan=0.): tick(at, vol, 1250., pan); thud(at, vol * .8, pan, 190.)
def clack(at, vol, pan=0.): tick(at, vol, 760., pan); thud(at, vol * .7, pan, 150.)   # fibreglass on asphalt
def bub(at, vol, f=360.): n = int(.11 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (f * t + 2300 * t * t)) * np.sin(np.linspace(0, np.pi, n)) ** 1.2, vol, rng.random() - .5)
def scrape(at, d, vol, p0=0., p1=0., step_=.115):   # a new board on asphalt. Every surfer looks round
    n = int(d * sr); t = np.arange(n) / sr; g = nrm(bp(nz(n), 700, 2300) + .8 * bp(nz(n), 2300, 6500) + .5 * bp(nz(n), 240, 520)); r = .55 + .45 * np.abs(np.sin(2 * np.pi * 2.2 * t + .4)) ** .7; c = .75 + .25 * lp(rng.normal(size=n), 60) / .05; y = g * r * np.clip(c, .3, 1.5) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05); q = p0 + (p1 - p0) * t / d
    i = int(at * sr); m = min(n, N - i); x[0, i:i + m] += (y * vol * np.minimum(1, 1 - q))[:m]; x[1, i:i + m] += (y * vol * np.minimum(1, 1 + q))[:m]
for k in (0, 1, 2, 3, 5, 7, 8): air(k)
gull(S[1] + 1.55, .030, .32, 1040., .6); gull(S[3] + 9.6, .026, .30, 1100., -.6); gull(S[7] + 9.2, .026, .34, 990., .6)
# 0 bare feet, and behind them the board. Close, then from farther away. Two tugs
C0 = L[0][0]["start"]; scrape(S[0], .92, .070, .3, -.1); scrape(S[0] + .92, C0 - .22 - .92, .040, .25, .15); clack(S[0] + .30, .10, .2); clack(S[0] + C0 - .20, .07, .2)
for z in range(5): step(S[0] + .16 + z * .35, .07 if z < 2 else .035, -.2, .7)
scrape(S[0] + C0 + .12, .22, .030, .2, .1); scrape(S[0] + C0 + .56, .18, .030, .2, .1)
for z in range(4): cloth(S[0] + C0 + .05 + z * .34, .030, -.3, .10)   # he pats his leg
# 1 the plane goes on, he does not look. Then he holds the board up, the hand above the board
L0 = L[1]; [cloth(S[1] + .10 + z * .39, .030, .1, .26) for z in range(4)]; clack(S[1] + L0[5]["start"] - .10, .14, .15); cloth(S[1] + L0[9]["start"] + .15, .045, .2, .3)
# 2, 3 the zinc. Then he takes the board for a walk
L1, L2 = L[2], L[3]; zinc(S[2] + L1[1]["end"] + .34); zinc(S[2] + L1[11]["end"] + .28, .13); zinc(S[3] + L2[1]["end"] + .24, .13); cloth(S[3] + .10, .03)
GO = S[3] + L2[-1]["end"] + .10; clack(GO, .10); scrape(GO, S[4] - GO, .055, 0., 0.); [step(GO + .2 + z * .41, .035, 0, .7) for z in range(4)]
# 4, 6 the sea
for k in (4, 6):
    lap(k, k + 1, .030)
splash(S[4] + .02, .20, 0, .4, 240, 4200)
for z in range(15): bub(S[6] + .38 + z * .075, .055 * (1 - z / 22), 260 + 22 * z)
# 7 water runs out of him. He wipes it off
for z in range(8): n = int(.05 * sr); t = np.arange(n) / sr; f0 = 900 + 700 * rng.random(); put(S[7] + .05 + z * .16 + .06 * rng.random(), np.sin(2 * np.pi * (f0 * t + 6000 * t * t)) * np.exp(-t * 60), .040, rng.random() - .5)
WI = S[7] + L[7][4]["start"] - 1.05
for z in range(3): cloth(WI + .12 + z * .20, .13, -.2 + .2 * z, .19); shuffle(WI + .14 + z * .20, .04, 0)
# 8 one hour of work in one second
T7 = S[8]; saw(T7 + .02, .13, -.3); hammer(T7 + .56, .20, .2); hammer(T7 + .72, .22, .25); tape(T7 + .84, .34, .12, 0); clack(T7 + 1.22, .16)
x[:, -120:] *= np.linspace(1, 0, 120)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
