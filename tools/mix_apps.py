"""Sound of "What does the forecast say?" (27 Dec 2026): python3 tools/mix_apps.py OUT.wav
The best waves of the year behind the window; the curtain cuts them off. Then a quiet kitchen with a clock, honest small noises, no music."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-six-apps"; rng = np.random.default_rng(31)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]; S_, S, L = S, S[1:], L[1:]   # shot 0 is the new opening (28 Dec, 15:46); all numbers below count from the old first shot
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

SNAP, END = .98, 1.55
def tick(at, vol, f=2600., pan=0.): n = int(.05 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * f * t) * np.exp(-t * 160) + .6 * one(bp(nz(n), 1800, 7000)) * np.exp(-t * 260), vol, pan)
def inside(k0, k1, sea):   # the room: fridge, clock, the sea through glass
    n = int((S[k1] - S[k0]) * sr); t = np.arange(n) / sr; put(S[k0], (np.sin(2 * np.pi * 50 * t) + .5 * np.sin(2 * np.pi * 100 * t + 1)) * edge(n), .0045)
    put(S[k0], nrm(bp(nz(n), 90, 700)) * (.6 + .4 * np.sin(2 * np.pi * .21 * t + k0)) * edge(n, .01), sea)
    for z in range(int((S[k1] - S[k0]) + .4)): tick(S[k0] + .15 + z, .018, 2400. - 300 * (z % 2), -.5)
def rings(at, d, vol):
    n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), 900, 5200)) * np.sin(np.pi * t) ** .7, vol, .2)
    for z in range(9): tick(at + d * (z + .5) / 9, vol * .5, 3300 + 160 * (z % 4), .3)
# 00 the sea is right there. Then somebody closes the curtain
C = 1.42; n = int((C + .22) * sr); t = np.arange(n) / sr
for c, pan in ((0, -.6), (2, .6)): put(0., (nrm(bp(nz(n), 70, 700)) + .55 * nrm(bp(nz(n), 700, 6000))) * (.7 + .3 * np.sin(2 * np.pi * .6 * t + c)) * np.minimum(1, (C + .22 - t) / .10) * np.minimum(1, t / .01), .085, pan)
n = int(1.3 * sr); t = np.arange(n) / sr; put(0., (np.sin(2 * np.pi * (62 * t - 9 * t * t)) * np.exp(-t * 3.2) + .5 * one(lp(nz(n), 900)) * np.exp(-t * 2.6)) * np.minimum(1, t / .02), .30)
rings(C, .24, .24); thud(C + .22, .12, .2, 120.); m = int((S[0] - C - .22) * sr); put(C + .22, nrm(bp(nz(m), 90, 500)) * edge(m, .01), .008); tick(C + .40, .03, 2400., -.5)
inside(0, 1, .007); inside(1, 2, .007); inside(2, 3, .020); inside(3, 4, .020); inside(6, 7, .020); inside(7, 8, .014)
a, b = L[1]; D = a["end"] - a["start"]
for q in [a["start"] + D * z for z in (.02, .31, .57, .87)] + [b["start"] + .10]: tick(S[1] + q + .03, .14, 1500.); thud(S[1] + q + .03, .05, 0, 170.)
rings(S[2] + .16, .34, .15); n = int(1.6 * sr); t = np.arange(n) / sr; put(S[2] + .35, nrm(bp(nz(n), 120, 2600)) * np.minimum(1, t / .3) * np.exp(-np.maximum(0, t - .5) * 2.4), .035)
# the coast road
n = int((S[5] - S[4]) * sr); t = np.arange(n) / sr   # no song any more (Daniel, 28 Dec): the old engine, and behind it the best waves of the year
[put(S[4], (nrm(bp(nz(n), 60, 700)) + .5 * nrm(bp(nz(n), 700, 5200))) * (.75 + .25 * np.sin(2 * np.pi * .5 * t + c)) * edge(n, .01), .060, pan) for c, pan in ((0, -.6), (2, .6))]
put(S[4], (np.sin(2 * np.pi * 46 * t) + .6 * np.sin(2 * np.pi * 92 * t + .4) + .3 * bp(nz(n), 60, 260) / .1) * edge(n, .01), .075); put(S[4], nrm(bp(nz(n), 160, 3200)) * edge(n, .01), .030)
# the lake: nothing at all. And a duck
n = int((S[6] - S[5]) * sr); t = np.arange(n) / sr; put(S[5], nrm(bp(nz(n), 300, 1200)) * (.4 + .35 * np.sin(2 * np.pi * .19 * t)) * edge(n), .006)
def quack(at, vol, f0=300.):
    n = int(.17 * sr); t = np.arange(n) / sr; f = f0 * (1.12 - 1.1 * t); ph = 2 * np.pi * np.cumsum(f) / sr; s = sum(np.sin(h * ph) / h ** .35 for h in range(1, 24)); y = bp(s, 900, 1500, 1) + .7 * bp(s, 2200, 3100, 1); put(at, one(y) * np.sin(np.pi * np.minimum(1, t / .17)) ** .5, vol, .15)
e5 = S[5] + L[5][1]["end"]; quack(S[5] + .45, .15); quack(e5 + .74, .19); quack(e5 + .93, .14, 285.)
# evening: the photo, the message, the feet
q = S[6] + L[6][0]["end"] + SNAP; tick(q, .30, 1900.); tick(q + .07, .26, 1300.); cloth(q - .75, .04, -.2, .3)
for f, a0 in ((1318.5, 0.), (1975.5, .11)): n = int(.5 * sr); t = np.arange(n) / sr; put(S[7] + .30 + a0, (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * np.minimum(1, t / .003), .13, -.3)
g0 = S[7] + L[7][1]["end"] + .12
for z in range(4): step(g0 + z * .20, .09, .2 + .15 * z)
n = int((S[9] - S[8]) * sr); t = np.arange(n) / sr; put(S[8], nrm(bp(nz(n), 90, 900)) * edge(n), .018)
for z in range(9): step(S[8] + .05 + z * .15, .035 * .93 ** z, -.5 + .1 * z, .5)
# 9 the beach at night: small water, crickets, nothing else. A star falls: you hardly hear it
n = int((S[10] - S[9]) * sr); t = np.arange(n) / sr
for c, pan in ((0, -.7), (1, .7)): put(S[9], (nrm(bp(nz(n), 120, 800)) + .4 * nrm(bp(nz(n), 800, 4200))) * (.55 + .45 * np.sin(2 * np.pi * .27 * t + c * .7)) ** 1.4 * edge(n, .03), .020, pan)
put(S[9], np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 27 * t) > 0) * (np.sin(2 * np.pi * 1.9 * t) > .1) * edge(n, .05), .011, .4)
K = S[9] + L[9][2]["end"] + .95; m = int(.55 * sr); t = np.linspace(0, 1, m); put(K, nrm(bp(nz(m), 3000, 9000)) * np.sin(np.pi * t) ** 2, .010, .3)
n = int((S[9] - S[8] - .9) * sr); t = np.arange(n) / sr; put(S[8] + .9, np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 27 * t) > 0) * (np.sin(2 * np.pi * 1.9 * t) > .1) * np.minimum(1, t / .8), .012, .4)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = S_
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
