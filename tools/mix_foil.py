"""Sound of "Morning!" (29 Dec 2026): python3 tools/mix_foil.py OUT.wav [m-foil | m-foil-drawn]
Sounds from earshot (sounds/ears/). He makes no noise at all: a soft whoosh, and that word. The drawn version has the same people and the same words, plus a pencil and paper."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = sys.argv[2] if len(sys.argv) > 2 else "m-foil"; DR = "drawn" in film; rng = np.random.default_rng(23)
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
bed_("lap", 0, S[5], .085, .15, 1., 3., .1); bed_("sand", 0, S[5], .050, -.2, .9, 2., .1)
def paddle(a, b, f, vol, pan=0., rate=1.):
    t, z = a, 0
    while t < b: play("hand", t, vol * (1 - .25 * (z % 2)), pan + (.15 if z % 2 else -.15), rate * (1 + .12 * (z % 2)), 0, .30, .002, .10); play("plop2", t + .02, vol * .35, pan, 1.5 * rate, 0, .12, .002, .06); t += 1 / f; z += 1
def glide(a, b, p0, p1, v=.34):   # he goes by: nothing but air and a thin hum, from one side to the other
    n = int((b - a) * sr); t = np.linspace(0, 1, n); w = np.sin(np.pi * t) ** 1.6; y = one(bp(nz(n), 700, 5200)) * w * .55 + one(bp(nz(n), 180, 420)) * w * .5 + np.sin(2 * np.pi * np.cumsum(330 - 70 * t) / sr) * w * .16; pan = mix_(p0, p1, t); i = int(a * sr); m = min(n, N - i); x[0, i:i + m] += (y * v * np.minimum(1, 1 - pan))[:m]; x[1, i:i + m] += (y * v * np.minimum(1, 1 + pan))[:m]
mix_ = lambda a, b, k: a + (b - a) * k
# 0 nothing happens
play("gull", .04, .10, .6, .85, 0, .8, fo=.3); play("sigh", .10, .20, .3, .80, 0, 1.0, fo=.4); play("plop", .62, .12, -.2, 1.)
# 1 a line on the horizon
bed_("rocks", S[1], S[2], .10, 0, .6, 3., .5); play("whdeep", S[1] + .05, .22, 0, .9)
# 2 everybody paddles
bed_("rocks", S[2], S[3], .32, .1, .8, 1., .08); play("bigsplash", S[2] + .02, .40, -.2, 1.4, 0, .7, fo=.3); paddle(S[2], S[2] + 1.45, 4.6, .28, -.4, 1.05); paddle(S[2] + .1, S[2] + 1.3, 3.8, .26, .4, .95); glide(S[2] + .45, S[2] + 2.3, .9, -.9, .42)
# 3 he, close
bed_("rocks", S[3], S[4], .16, 0, .7, 5., .06); glide(S[3] - .1, S[4] + .25, .5, -.5, .50); tick(S[3] + .50, .20, 4200, -.1); tick(S[3] + .56, .14, 5400, -.1)
# 4
play("lap", S[4] + .1, .16, .2, 1., 6, 8, .2, .4)
# 5 further out
paddle(S[5], S[6] - .2, 3.7, .30, 0, 1.); play("whdeep", S[5] + .1, .30, 0, .7); bed_("windopen", S[5] + .4, S[7], .13, .1, 1., 2., .8)
# 6 nobody. And then somebody
bed_("lap", S[6], S[7], .060, .1, .9, 5., .1); b = I(6, 1); glide(b - .55, b + 1.15, .9, -.9, .40)
# 7 the ice
bed_("wind", S[7], S[8], .26, -.1, 1., 2., .1); bed_("teeth", S[7], I(7) + .5, .20, -.3, .92, .4, .02); play("ice", S[7] + .35, .10, .5, .7); a = I(7); glide(a - .55, a + 1.15, -.9, .9, .38); play("quack", a + 1.15, .10, .6, .62)
# 8 the bathtub
bed_("room", S[8], E, .045, 0, 1., 0, .05); bed_("bubble", S[8], S[9], .018, 0, 1.2, 0, .3); play("plink", S[8] + .30, .14, .4, 1.); play("plink", S[8] + .95, .10, .4, 1.1); play("lap", S[8] + .75, .20, .3, 1.7, 2, 4.2, .4, .8); glide(S[8] + 1.0, S[8] + 3.1, .6, -.1, .16); play("quack", S[8] + 1.72, .16, .2, 1.25)
# 9 the plug
A = I(9); play("plop2", S[9] + .40, .40, -.1, .8); play("pop", S[9] + .46, .34, -.1, .7); play("drain", S[9] + .55, .52, 0, 1.15, .2, max(.6, (A - .1 - S[9] - .55) * 1.15 + .2), .1, .15); bed_("pouring", S[9] + .5, A - .1, .10, 0, 1.2, .5, .3); play("bubble", A - .30, .20, 0, .6); play("plink", O(9) + .22, .16, .3, 1.)
if DR:   # paper: the page turns, things are laid down, a pencil
    for k in range(1, len(S) - 1): play("page" if k % 2 else "card", S[k] - .10, .30, 0, 1.1)
    for k, z in ((0, .02), (0, .10), (5, .02), (7, .02)): play("card", S[k] + z, .22, .2, 1.)
    bed_("pencil", S[5] + .1, S[5] + 1.6, .24, 0, 1., .2, .05); play("pencil", .0, .12, -.3, 1., 0, .8, fo=.2)
    for ln in ((1, 0), (2, 0), (4, 0), (4, 1), (6, 0), (6, 1), (7, 0), (8, 0), (9, 0)): play("pop", I(*ln) - .03, .10, 0, 1.2)
# 10 he opens his eyes, and we are there: a drop, then only the room (2 Jan 2027)
if len(S) > 11: play("plink", S[10] + .22, .16, .3, 1.); play("plink", O(10, 0) + .16, .09, .3, 1.12); play("plink", O(10, 2) + .34, .15, .3, .94)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
