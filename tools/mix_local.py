"""Sound of "The local" (29 Dec 2026): python3 tools/mix_local.py OUT.wav
Sounds from earshot (sounds/ears/). A T-Rex breathes slowly, his arms make almost no noise, and the wave he misses sounds perfect."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-local"; rng = np.random.default_rng(23)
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


import soundfile as sf_, librosa as lr_
from pathlib import Path as P_
EAR, C_ = P_(__file__).parent.parent / "sounds" / "ears", {}
def snd(name, rate=1.):
    k = (name, round(rate, 3))
    if k not in C_: y, r = sf_.read(EAR / f"{name}.wav", dtype="float32"); y = y.mean(1) if y.ndim > 1 else y; y = lr_.resample(y, orig_sr=int(r * rate), target_sr=sr); C_[k] = y / (np.abs(y).max() + 1e-9)
    return C_[k]
def play(name, at, vol, pan=0., rate=1., a=0., b=None, fi=.004, fo=.03):   # a..b: which part of the recording
    y = snd(name, rate); y = y[int(a * sr):int(b * sr) if b else None].copy(); n, m = min(int(fi * sr), len(y) // 2), min(int(fo * sr), len(y) // 2); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m); put(at, y, vol, pan)
def bed_(name, a, b, vol, pan=0., rate=1., off=0., f=.35):   # as long as it takes
    y = snd(name, rate); n = int((b - a) * sr); y = np.tile(y[int(off * sr):], int(np.ceil(n / (len(y) - off * sr))) + 1)[:n].copy(); m = min(int(f * sr), n // 2); y[:m] *= np.linspace(0, 1, m); y[-m:] *= np.linspace(1, 0, m); put(a, y, vol, pan)
def air(at, d, vol, pan=0., lo=260, hi=2600, p=1.5): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** p, vol, pan)
def teeth(a, b, vol, pan=0., rate=1., off=0.):   # starts and stops hard: that is the joke
    bed_("teeth", a, b, vol, pan, rate, off, .012)
E = float(F[-1] / 30); I = lambda k, n=0: S[k] + L[k][n]["start"]; O = lambda k, n=0: S[k] + L[k][n]["end"]
bed_("lap", 0, E, .085, .15, 1., 3.); bed_("sand", 0, E, .050, -.2, .9, 2.)
def breathe(a, b, vol, pan=0.):   # a very big animal, and it is bored
    t = a
    while t < b - .3: play("growl", t, vol, pan, .55, .3, .3 + min(1.5, b - t), .25, .5); t += 2.3
def drips(a, b, n, vol): 
    for z in range(n): play("plop" if z % 2 else "plink", a + (b - a) * (z + rng.random() * .8) / n, vol * (1 - .6 * z / n), rng.uniform(-.5, .5), rng.uniform(.9, 1.5))
# 0 from above: a whole empty sea, and he parks here
bed_("rocks", 0, S[0] + 1.62, .20, .2, .9, 3., .05)
for z in range(4): play("hand", .10 + z * .30, .20 + .02 * z, .55 - .12 * z, .95 + .06 * z)
play("plunge", 1.10, .10, .1, 1.3, 0, .6, fo=.3); play("thump2", 1.30, .30, .05, .9)      # board against board
play("breath", 1.72, .26, .15, .8, 0, .7, fo=.25)
# 1-3
play("breath", O(1) + .20, .16, .2, .85, 0, .5, fo=.2)
# 4 the sea gets up
R = S[4] + 1.05; play("quake", S[4] + .25, .66, 0, .8, fo=.6); bed_("deep", S[4] + .3, R + .3, .30, 0, .7, 1., .3)
play("bigsplash", R - .06, .92, 0, .72, fo=.5); play("bigsplash", R + .16, .60, -.3, .9, fo=.5); play("plunge", R + .30, .30, .4, .8, fo=.4); bed_("pouring", R + .25, S[5] + .8, .20, 0, .85, .3, .5); drips(R + 1.2, S[5] + 1.6, 9, .16); play("growl", R + 1.25, .55, 0, .50, .2, 1.6, .15, .5)
# 5 "Sixty-six million."
breathe(S[5] + .02, I(5) - .10, .20); drips(O(5) + .05, S[6] + .8, 5, .13)
# 6 four tiny people
breathe(S[6] + .1, S[7], .16); drips(S[6] + .2, S[7], 7, .12)
for z in range(3): play("hand", O(6) + .12 + z * .22, .16, (-.5, .5, -.3)[z], 1. + .1 * z)
# 7 the arms do not reach the water. The wave is perfect
W = S[7]; bed_("rocks", W, S[8], .16, -.3, .8, 1., .3)
for z in range(int(3.6 * 6.7)): play("whsoft", W + .02 + z / 6.7, .085 * (1 - .25 * (z % 2)), .2 if z % 2 else -.2, 2.0, 0, .16, fo=.05)
bed_("deep", W + .6, W + 3.6, .26, 0, .8, 3., 1.2); bed_("rocks", W + 1.6, S[8] + 1.1, .26, .3, .72, 6., .9); play("lap", W + 2.9, .20, 0, .8, 4, 6, .3, .8); play("growl", W + 3.55, .30, 0, .62, .3, 1.2, .1, .3)
# 8 the wave runs to the beach, perfect. He looks after it
bed_("rocks", S[8], I(8) - .34, .30, .3, 1., 4., .05); play("growl", S[8] + .30, .24, -.2, .58, .3, 1.2, .15, .4); breathe(O(8) + .15, S[9], .16)
# 9 they nod
for z in range(3): play("plop", O(9) - .1 + z * .22, .07, (-.4, 0, .4)[z], 1.2)
# 10 he comes too close
bed_("lap", S[10], S[10] + 1.3, .16, .4, .8, 9., .2); play("thump2", S[10] + 1.36, .30, .1, .7); play("growl", S[10] + 1.42, .34, .25, .55, .2, 1.0, .1, .2)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
