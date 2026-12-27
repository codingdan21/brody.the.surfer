"""Sound of "Brody visits: Nazaré" (27 Dec 2026): python3 tools/mix_nazare.py OUT.wav
Wind, a pencil, a gull, and a wave that gets louder while nobody talks about it. One burst of music, only next to Dale on the wave: Mortals Funk Remix (LXNGVX, Warriyo, NCS, 115 bpm), drop at 35.295 s; dead when we are back on the cliff.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-nazare"; rng = np.random.default_rng(53)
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

SNAP, END = .98, 1.55
def tick(at, vol, f=2600., pan=0.): n = int(.05 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * f * t) * np.exp(-t * 160) + .6 * one(bp(nz(n), 1800, 7000)) * np.exp(-t * 260), vol, pan)

RAIN = .35
def roar(k0, k1, v0, v1):   # far below: the big one
    n = int((S[k1] - S[k0]) * sr); t = np.linspace(0, 1, n); put(S[k0], (nrm(bp(nz(n), 32, 220)) + .55 * nrm(bp(nz(n), 220, 1500))) * (v0 + (v1 - v0) * t ** 1.6) * edge(n, .015), 1.)
def wind(k0, k1, vol): n = int((S[k1] - S[k0]) * sr); t = np.arange(n) / sr; put(S[k0], nrm(bp(nz(n), 380, 1100)) * (.55 + .45 * np.sin(2 * np.pi * .31 * t + k0) * np.sin(2 * np.pi * .17 * t + 2)) * edge(n), vol)
def pencil(at, d, vol):
    for z in range(int(d / .085)): n = int(.055 * sr); put(at + z * .085 + .02 * rng.random(), one(bp(nz(n), 2400, 8200)) * np.sin(np.linspace(0, np.pi, n)), vol * (.6 + .5 * rng.random()), -.15)
def gull(at, vol, d=.34, f0=1250., pan=-.1): n = int(d * sr); t = np.linspace(0, 1, n); f = f0 * (1 + .35 * np.sin(np.pi * t ** .6) - .25 * t); ph = 2 * np.pi * np.cumsum(f) / sr; y = np.sin(ph + 2.2 * np.sin(ph * .5)) + .5 * np.sin(2 * ph) + .25 * one(bp(nz(n), 1500, 5000)); put(at, one(y) * np.sin(np.pi * t) ** .6, vol, pan)
roar(0, 1, .010, .018); roar(1, 2, .018, .024); roar(2, 3, .020, .026); roar(4, 5, .036, .085); roar(6, 7, .046, .034); wind(0, 3, .008); wind(4, 5, .008); wind(6, 7, .006)
a, b = L[0]; pencil(S[0] + a["end"] + .08, .5, .030)
for z in range(6): step(S[0] + .05 + z * .24, .06, .7 - .08 * z)
def rubber(at, d, f0, f1, vol, pan=0.): n = int(d * sr); t = np.arange(n) / sr; f = np.linspace(f0, f1, n) * (1 + .06 * np.sin(2 * np.pi * 23 * t)); w = 2 * np.pi * np.cumsum(f) / sr; put(at, (np.sin(w) + .5 * np.sin(2 * w) + .5 * one(bp(nz(n), 900, 3200))) * np.sin(np.linspace(0, np.pi, n)) ** 1.4, vol, pan)
for z in range(5): rubber(S[0] + .12 + z * .24, .10, 420 + 70 * (z % 2), 620, .020, .6)
gull(S[0] + .15, .018, .4, 1100., .6); gull(S[0] + b["end"] + .4, .022, .4, 1180., -.6)
a, b = L[1]; L0 = a["end"] + .12
for z in range(7): cloth(S[1] + L0 - .25 + z * .085, .050, .5 - .1 * z, .08)
pencil(S[1] + a["end"], .22, .028); step(S[1] + L0 + .38, .08, -.1, 1.4)
for z in range(3): tick(S[1] + L0 + .80 + z * .17, .050, 1250., -.1)
gull(S[1] + b["end"] + .10, .11, .36)
# the stairs: bare feet, and a ring that rubs on the rail
for z in range(int((S[3] - S[2]) / .29)): v0 = .13 * np.exp(-max(0, z * .29 - .8) * 1.1) + .012; step(S[2] + .05 + z * .29, v0, .1); rubber(S[2] + .15 + z * .29, .09, 430 + 80 * (z % 2), 640, v0 * .30, .1)
# out at sea: nearly nothing; small water on the board; then it comes from below
n = int((S[4] - S[3]) * sr); t = np.arange(n) / sr; u = np.clip((t - .9) / (n / sr - .9), 0, 1); put(S[3], nrm(bp(nz(n), 30, 160)) * edge(n, .02) * (.004 + .085 * u ** 2.6), 1.); put(S[3], nrm(bp(nz(n), 200, 1800)) * edge(n, .02) * (.003 + .030 * u ** 3), 1.)
for z in range(6): splash(S[3] + .2 + z * .62, .020, .2 * (-1) ** z, .22, 500, 2600)
gull(S[3] + .35, .012, .4, 1150., .7)
# next to Dale: the drop on the cut, and the whole wave
n = int((S[6] - S[5]) * sr); song = librosa.load(str(ROOT / "sounds/songs/mortalsfunk.mp3"), sr=sr, mono=False, offset=35.285, duration=n / sr)[0]; m = min(song.shape[1], n); e = np.ones(m); e[-90:] = np.linspace(1, 0, 90); i = int(S[5] * sr); x[:, i:i + m] += song[:, :m] * e * .34; put(S[5], (nrm(bp(nz(n), 60, 500)) + .5 * nrm(bp(nz(n), 500, 5200))) * edge(n, .006), .050)
# he rides past; they hear something
for z in range(2): gull(S[6] + L[6][2]["end"] + .15 + z * .42, .020, .36, 1200., .7)
pencil(S[6] + .1, .7, .028); pencil(S[6] + L[6][2]["end"] + .12, .5, .030)
# the spray arrives like rain, with a fish in it
roar(7, 8, .046, .018); roar(8, 9, .016, .012); wind(7, 9, .007)
n = int((S[8] - S[7] - RAIN) * sr); t = np.arange(n) / sr; en = np.minimum(1, t / .35) * np.interp(t, [0, 1.7, 2.6, 9], [1, 1, .18, .08]); put(S[7] + RAIN, nrm(bp(nz(n), 1400, 9000)) * en, .034)
for z in range(70): put(S[7] + RAIN + 2.0 * rng.random(), (lambda k: one(bp(nz(k), 900, 5200)) * np.exp(-np.arange(k) / sr * 180))(int(.03 * sr)), .03 + .04 * rng.random(), rng.random() * 1.4 - .7)
h = S[7] + L[7][0]["end"] + .42; slap(h, .42, -.2); splash(h, .10, -.2, .12, 500, 3000)
for z in range(7): slap(h + .42 * (z + 1) * .98, .15 * .80 ** z, -.2)
for z in range(5): splash(S[8] + .02 + z * .21, .060, .6 - .09 * z, .16, 300, 2600)
n = int(1.5 * sr); t = np.linspace(0, 1, n); put(S[8] + 1.0, one(bp(nz(n), 2600, 9000)) * (1 - t) ** .8 * np.minimum(1, t / .05), .012, .4)   # the ring loses its air
for z in range(9): tick(S[8] + .3 + z * .33 + .1 * rng.random(), .020, 900. + 500 * rng.random(), .4)
pencil(S[8] + L[8][0]["end"] + .42, .30, .034)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
