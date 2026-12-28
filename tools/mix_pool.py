"""Sound of Perfect Waves, second version (27 Dec 2026): python3 tools/mix_pool.py OUT.wav
A hall with an echo, one perfect wave that always sounds the same. The same bar of Glowing (Netrum & Halvorsen, NCS, 107 bpm) starts again on every wave and gets duller each time: that is how it feels to him. In the premium package there is only weather.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
# No songs any more (Daniel, 28 Dec 2026, 12:22: "Please leave out the songs, they are annoying"): the song line below is multiplied by 0
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "wave-pool"; rng = np.random.default_rng(23)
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
hall(0, 6, .010); hall(8, 9, .010)
for k in range(9):
    for q in L[k]: echo(k, q, .5 if k in (6, 7) else 1.)
# --- 0..3 the same wave, the same bar
SONG = 47.670
for k, (cut, vol) in enumerate(((16000, .40), (5200, .34), (1500, .32), (420, .34))):
    d = S[k + 1] - S[k]; n = int(d * sr); r = np.random.default_rng(5); w0 = r.normal(size=n); put(S[k], nrm(bp(w0, 80, 900) + .5 * bp(w0, 900, 6500)) * edge(n, .010), .060)
    for z in range(6): splash(S[k] + .1 + z * .55, .06, -.4, .3, 500, 5200)
    song = librosa.load(str(ROOT / "sounds/songs/glowing.mp3"), sr=sr, mono=False, offset=SONG, duration=float(d))[0] * 0; m = min(song.shape[1], n); y = np.stack([lp(song[c, :m], cut) if cut < 15000 else song[c, :m] for c in (0, 1)]); e = np.ones(m); e[-120:] = np.linspace(1, 0, 120); vo = np.abs(v[int(S[k] * sr):int(S[k] * sr) + m]); kk = int(.12 * sr); lv = np.convolve(vo, np.ones(kk) / kk, "same"); e = e * (1 - .55 * np.clip(lv / .03, 0, 1)); i = int(S[k] * sr); x[:, i:i + m] += y * e * vol
# --- 4 at the edge: drops. A hand on a wet forehead
for z in range(int((S[5] - S[4]) / .42)): n = int(.06 * sr); t = np.arange(n) / sr; f0 = 900 + 700 * rng.random(); put(S[4] + .1 + z * .42 + .2 * rng.random(), np.sin(2 * np.pi * (f0 * t + 6000 * t * t)) * np.exp(-t * 60), .030, rng.random() - .5)
F0 = S[4] + L[4][2]["start"] - .10; slap(F0, .10, -.1); splash(F0, .05, -.1, .12, 700, 3600)
# --- 5 the desk
ding(S[5] + .22, .045); q = L[5][7]["end"] + .12
for z in range(5): splash(S[5] + q + .20 + z * .30, .045, .2, .2, 500, 3000)
tick(S[5] + L[5][8]["end"] + .10, .05, 1300., .4)
# --- 6, 7 the premium package
for k in (6, 7):
    n = int((S[k + 1] - S[k]) * sr); t = np.arange(n) / sr
    for c, pan in ((0, -.7), (1, .7)): put(S[k], nrm(bp(nz(n), 1400, 9000)) * edge(n, .02), .016, pan); put(S[k], nrm(bp(nz(n), 90, 620)) * (.6 + .4 * np.sin(2 * np.pi * .43 * t + 2 * c)) * edge(n, .02), .034, pan)
    put(S[k], one(bp(nz(n), 150, 700)) * (.55 + .45 * np.sin(2 * np.pi * 13.4 * t)) * edge(n, .02), .035, -.7)   # the fan
    for z in range(int((S[k + 1] - S[k]) / .5)): splash(S[k] + .2 + z * .5 + .2 * rng.random(), .05, rng.random() - .5, .3, 260, 2600)
n = int(.12 * sr); thud(S[6] + .02, .30, 0, 62.)   # somebody switches the weather on
for z in range(26): splash(S[6] + .65 + z * .05, .10 + .06 * rng.random(), rng.random() * 1.6 - .8, .10, 700, 5200); tick(S[6] + .66 + z * .05, .018, 2600. + 1400 * rng.random(), rng.random() - .5)
U = S[6] + L[6][1]["start"] - .75; splash(U, .40, -.5, .6, 160, 3600); H0 = S[6] + L[6][2]["end"] + .20; splash(H0, .95, 0, .8, 120, 6000); thud(H0, .60, 0, 66.); splash(H0 + .06, .5, -.5, .5); splash(H0 + .10, .5, .5, .5)
for z in range(7): splash(S[7] + .08 + z * .17, .10 * (1 - z / 9), rng.random() - .5, .2)
rubber = lambda at, vol: (lambda n: put(at, np.sin(2 * np.pi * np.cumsum(np.linspace(420, 640, n) * (1 + .06 * np.sin(2 * np.pi * 23 * np.arange(n) / sr))) / sr) * np.sin(np.linspace(0, np.pi, n)) ** 1.4, vol, 0))(int(.18 * sr))
rubber(S[7] + .45, .05); rubber(S[7] + L[7][0]["end"] + .30, .04)
# --- 8 the desk again: he drips, an ice cube falls out of his hair
rubber(S[8] + .20, .035); ding(S[8] + .10, .025)
C = S[8] + L[8][2]["end"] + .55; tick(C, .14, 3100., -.2); tick(C + .13, .08, 3300., -.2); tick(C + .21, .05, 3500., -.2)
ding(S[8] + L[8][3]["end"] + .20, .05, 1760.); ding(S[8] + L[8][3]["end"] + .30, .05, 2349.)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
