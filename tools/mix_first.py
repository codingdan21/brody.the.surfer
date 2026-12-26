"""Sound of "First time surfing" (26 Dec 2026): python3 tools/mix_first.py OUT.wav
Voices, the sea, small honest noises. Music only while Dale looks where he wants to go: Paper Walls (NCS, 152). It sneaks in on the kiosk, the drop is the cut to the wave, and it stops dead when his board touches the counter: ding.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-first-time"; rng = np.random.default_rng(17)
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
STOP = 1.58
def roar(at, d, vol, shape, lo=90, hi=2600, pan=0.): n = int(d * sr); q = np.arange(n) / n; put(at, nrm(bp(nz(n), lo, hi)) * shape(q), vol, pan)
def thud(at, vol, pan=0.): n = int(.16 * sr); t = np.arange(n) / sr; put(at, .8 * np.sin(2 * np.pi * (95 * t - 160 * t * t)) * np.exp(-t * 26) + .5 * one(bp(nz(n), 250, 1700)) * np.exp(-t * 30), vol, pan)
def slap(at, vol, pan=0.): n = int(.12 * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 500, 5200)) * np.exp(-t * 60) + .6 * np.sin(2 * np.pi * (190 * t - 260 * t * t)) * np.exp(-t * 34), vol, pan)
def ding(at, vol): n = int(1.5 * sr); t = np.arange(n) / sr; put(at, sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in ((2093, 1, 3.6), (4190, .5, 6), (5650, .35, 9), (8200, .2, 14))) * np.minimum(1, t / .001), vol, .15)
def lick(at, vol, pan=0.): n = int(.20 * sr); t = np.arange(n) / sr; f = np.interp(t, [0, .2], [900, 2100]); put(at, (one(bp(nz(n), 700, 3600)) * .6 + .25 * np.sin(2 * np.pi * np.cumsum(f) / sr)) * np.sin(np.pi * t / .2) ** 2, vol, pan)
# ---- the opening: the wetsuit (three shots before the lesson) ----
RIP = 1.50
def rubber(at, d, f0, f1, vol, pan=0.): n = int(d * sr); t = np.arange(n) / sr; f = np.linspace(f0, f1, n) * (1 + .06 * np.sin(2 * np.pi * 23 * t)); w = 2 * np.pi * np.cumsum(f) / sr; put(at, (np.sin(w) + .5 * np.sin(2 * w) + .25 * np.sin(3 * w) + .5 * one(bp(nz(n), 900, 3200))) * np.sin(np.linspace(0, np.pi, n)) ** 1.4, vol, pan)
def teeth(at, d, r0, r1, vol, pan=0.):   # a zip: tooth after tooth
    k = np.linspace(0, 1, 400); ph = np.cumsum(r0 + (r1 - r0) * k) * d / 400
    for z in range(1, int(ph[-1]) + 1): u = float(np.interp(z, ph, k)) * d; n = int(.011 * sr); q = np.arange(n) / sr; put(at + u, one(bp(nz(n), 1800, 7500)) * np.exp(-q * 420), vol * (.7 + .3 * rng.random()), pan)
def rip(at, vol, pan=0.):
    n = int(.42 * sr); t = np.arange(n) / sr; g = np.repeat(rng.random(int(n / 260) + 1) ** 2.2, 260)[:n]; y = bp(nz(n), 700, 6500) * (.35 + 1.3 * g) + .5 * bp(nz(n), 160, 700); put(at, one(y) * np.minimum(1, t / .004) * np.exp(-np.maximum(0, t - .20) * 16), vol, pan)
surf(0, 3, .015); A0 = L[0][0]
for z in range(9):   # he wiggles into it
    a = .10 + z * np.pi / 8.6
    if a < A0["end"] - .45: rubber(S[0] + a, .17, 210 + 40 * (z % 2), 330 + 60 * (z % 3), .020, .15 * (-1) ** z); cloth(S[0] + a + .04, .035, .1, .16)
D0 = S[0] + A0["end"] + .22; cloth(D0, .10, 0, .20); thud(D0 + .19, .46); cloth(D0 + .20, .12, 0, .26); slap(D0 + .20, .10)
teeth(S[1] + .20, .26, 60, 90, .10); teeth(S[1] + .62, .26, 70, 110, .12); rubber(S[1] + 1.0, RIP - 1.02, 190, 520, .055); teeth(S[1] + 1.02, RIP - 1.06, 26, 60, .13)
rip(S[1] + RIP, .42, -.1); slap(S[1] + RIP, .16); cloth(S[1] + RIP + .34, .05, -.4)
dp = S[2] + L[2][2]["start"] + .10; cloth(dp, .03, .2, .2); cloth(dp + .66, .10, .1, .16); thud(dp + .66, .14, .1)
S0, L0 = S, L; S, L = S[3:], L[3:]   # from here on shot 0 is the first sentence of the lesson
surf(0, 1, .013); surf(1, 5, .020); surf(5, 6, .016); surf(7, 9, .018); surf(9, 10, .010); surf(12, 14, .013); surf(14, 15, .012)
# 1: the leash in his hand, his toes
cloth(S[1] + .10, .04, -.2); cloth(S[1] + .40, .05, .2); cloth(S[1] + .90, .04, 0)
for a, f in ((.42, 520.), (.86, 610.)):   # one foot, the other foot
    n = int(.09 * sr); t = np.arange(n) / sr; put(S[1] + a, np.sin(2 * np.pi * np.cumsum(f * (1 + 1.6 * t / .09)) / sr) * np.sin(np.pi * t / .09) ** 2, .035)
# 3: he hops, both feet tied, the board on his head; Brody walks
for z in range(8):
    a = (z + .86) / 1.75
    if a < S[4] - S[3]: thud(S[3] + a, .30, .15); cloth(S[3] + a + .02, .05, .15, .16); n = int(.10 * sr); t = np.arange(n) / sr; put(S[3] + a + .015, np.sin(2 * np.pi * 330 * t) * np.exp(-t * 55), .05, .15)
for z in range(6):
    a = .12 + z * 1.15 / 1.06 / 1.0 * .5
    if a < S[4] - S[3]: step(S[3] + a, .06, -.35)
# 5: water, and behind them the wave grows
for z in range(6): splash(S[5] + .2 + z * .62 + .1 * rng.random(), .035, .5 * (-1) ** z, .24, 300, 2400)
roar(S[5], S[6] - S[5], .034, lambda q: q ** 1.7, 70, 1500)
splash(S[5] + L[5][0]["start"] + .1, .06, -.6); splash(S[5] + L[5][0]["start"] + .55, .05, -.6)
# 6: white water
roar(S[6], S[7] - S[6] + .12, .115, lambda q: np.minimum(1, q / .05) * (1 - .25 * q) * np.minimum(1, (1 - q) / .06), 90, 5200)
# 7: it runs out, he stands there
roar(S[7], 1.9, .060, lambda q: (1 - q) ** 2.2, 700, 9000);
for z in range(9): splash(S[7] + .3 + .41 * z, .020, .3 * (-1) ** z, .07, 1500, 6000)
# 8: hand on the shoulder, wet
slap(S[8] + .22, .10, .1); cloth(S[8] + .24, .05, .1)
# 9 to 12: he looks at it
g0, g1 = S[9], S[12] + STOP; song = librosa.load(str(ROOT / "sounds/songs/paperwalls.mp3"), sr=sr, mono=False, offset=51.270 - float(S[10] - S[9]), duration=float(g1 - g0))[0]; m = song.shape[1]; e = np.ones(m) * .43; a = int((S[10] - S[9]) * sr); e[:a] = np.linspace(.0, 1, a) ** .5 * .38; e[-120:] *= np.linspace(1, 0, 120); i = int(g0 * sr); m = min(m, N - i); x[:, i:i + m] += song[:, :m] * e[:m]
roar(S[10], S[11] - S[10], .030, lambda q: np.ones_like(q), 160, 3000)
i1 = (24 - 17) / 13.8; roar(S[11] + i1, S[12] + STOP - S[11] - i1, .040, lambda q: np.minimum(1, q / .04), 1800, 9000)   # the board on the sand
slap(S[12] + STOP - .01, .34); ding(S[12] + STOP, .15)
# 13: the teacher runs up
for z in range(4): step(S[13] + .03 + z * .17, .11, .7 - .15 * z)
for z in range(4):   # out of breath
    n = int(.24 * sr); q = np.arange(n) / n
    a = S[13] + .60 + z * .36
    if a + .24 < S[13] + L[13][0]["start"] - .02 or a > S[13] + L[13][0]["end"] + .05 and a + .24 < S[13] + L[13][1]["start"]: put(a, one(bp(nz(n), 500, 2600) if z % 2 else bp(nz(n), 900, 4200)) * np.sin(np.pi * q) ** 1.5, .060, .35)
lick(S[13] + .20, .05, -.3); lick(S[13] + L[13][1]["end"] + .38, .07, -.3)
# 14: far behind them somebody else looks where he wants to go
lick(S[14] + .27, .06, .3); roar(S[14] + .10, 1.0, .020, lambda q: q ** 2, 80, 1100); roar(S[14] + .98, 1.7, .070, lambda q: (1 - q) ** 1.8 * np.minimum(1, q / .02), 70, 1800, -.3); thud(S[14] + 1.02, .20, -.4)
for z in range(5): splash(S[14] + 1.25 + .16 * z, .030, -.4, .12, 700, 4000)
x[:, -240:] *= np.linspace(1, 0, 240)
S, L = S0, L0
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
