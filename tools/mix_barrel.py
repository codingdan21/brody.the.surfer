"""Sound of "The longest barrel in the world" (29 Dec 2026): python3 tools/mix_barrel.py OUT.wav
Sounds from earshot (sounds/ears/). Roar outside, heart and deep water inside, a stopwatch through everything, and then a laundromat: almost nothing."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-barrel"; rng = np.random.default_rng(23)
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
def tickw(a, b, v): 
    t = a
    while t < b: play("watch", t, v, .1, 1., 0, .16, .002, .04); t += 1 / 1.6 / 2
def rise(a, b, vol, lo=180, hi=2400): n = int((b - a) * sr); t = np.linspace(0, 1, n); put(a, one(bp(nz(n), lo, hi)) * t ** 2.2, vol)
CK = S[4] + .40                                                     # the thumb on the watch
# the frame: two men talk about the record. Behind them Dale brings the board down the stairs, on the leash. Every surfer knows that noise
RT = 2.35; bed_("rocks", 0, S[4], .15, .1, .85, 1., .2); bed_("sand", 0, S[4], .05, -.2, .8, 3., .3)
def bonk(at, v, f, pan=0.): n = int(.30 * sr); t = np.arange(n) / sr; put(at, (np.sin(2 * np.pi * f * t) + .55 * np.sin(2 * np.pi * f * 2.43 * t + .4) + .25 * np.sin(2 * np.pi * f * 4.1 * t)) * np.exp(-t * 17) * np.minimum(1, t / .002), v, pan)
def step_down(a, k, g, pan, room):   # his two feet, then the board: scrape, BONK, crumbs
    T = a + (k + .70) / RT; F_ = a + (k + .52) / RT; thud(F_, .22 * g, pan * .5, 96); step(F_, .16 * g, pan * .5)
    grit(T - .26, .26, .20 * g, pan); bonk(T, .40 * g, 158 + 16 * (k % 3), pan); play("woodk", T, .60 * g, pan, .80 + .07 * (k % 3)); play("card", T + .015, .30 * g, pan, .75); play("ice", T + .02, .13 * g, pan, 1.3, 0, .35, fo=.15)
for k in range(-1, 4):
    if (k + .70) / RT < S[1] - .02 and (k + .70) > 0: step_down(0, k, 1.0, -.15, 0)
for k in range(0, 6):
    if S[1] + (k + .70) / RT < S[2] - .03: step_down(S[1], k, .46 + .05 * k, .05, 1)
play("creak", .55, .12, .1); play("creak", S[1] + .9, .08, .1, 1.2)
# the fin: ping, thunk in the sand, and it trembles
air(S[2] - .02, .24, .20, -.3, 500, 4200, .8); thud(S[2] + .26, .42, .1, 104); grit(S[2] + .26, .22, .16, .1)
n_ = int(.55 * sr); t_ = np.arange(n_) / sr; put(S[2] + .27, np.sin(2 * np.pi * 172 * t_ + 1.6 * np.sin(2 * np.pi * 7.3 * t_)) * np.exp(-t_ * 6.5) * np.minimum(1, t_ / .003), .30, .1)
bed_("sand", S[3], S[5], .085, .1, .9, 1., .04); bed_("lap", S[3], S[5], .04, -.2, 1., 1., .04); play("gull", S[3] + .1, .07, .5, .9, 0, .8, fo=.3); play("push", CK - .02, .75, .05, 1.15); play("beep", CK + .02, .10, .05, 1.6)
OLD, S, L, S0_ = S, S[5:], L[5:], S[5]
Q = S[9]; D0 = Q + 1.35
# outside: the wave
bed_("rocks", S0_, S[1], .34, .1, .9, 1., .05); bed_("rocks", S0_ + .8, S[1], .30, -.3, .62, 6., .5); play("whdeep", S0_ + 1.0, .40, 0, .8); play("bigsplash", S0_ + 1.45, .60, -.1, .62, fo=.5); play("quake", S0_ + 1.30, .34, 0, 1.0, fo=.6)
# the beach holds its breath
for k in (1, 3, 5, 7): bed_("sand", S[k], S[k + 1], .085, .1, .9, k, .04); bed_("lap", S[k], S[k + 1], .04, -.2, 1., k, .04)
play("breath", S[1] + .05, .22, -.3, 1., 0, .5, fo=.2); play("breath", S[5] + .02, .16, .3, 1.2, 0, .4, fo=.2); play("gull", S[3] + .1, .07, .6, .9, 0, .8, fo=.3)
# inside: deep, close, a heart
for n, k in enumerate((2, 4, 6, 8)):
    bed_("deep", S[k], S[k + 1], .34 + .05 * n, 0, .75 + .06 * n, 2. * n, .05); bed_("rocks", S[k], S[k + 1], .13 + .04 * n, .2, .55 + .05 * n, 3. * n, .05); play("heart", S[k] + .04, .60, 0, 1. + .10 * n, 0, S[k + 1] - S[k] - .06, fo=.08); play("whdeep", S[k] - .10, .22, 0, 1.1)
rise(S[6] + .2, S[7], .20, 120, 1600); play("bigsplash", S[6] + .55, .40, 0, .6, 0, 1.1, fo=.4); rise(S[8], S[9], .34); play("whdeep", S[8] + .55, .45, 0, .65)
tickw(CK + .1, D0 + .5, .20)
play("thump2", I(7) + .12, .12, -.4, .9); play("thump2", I(7) + .60, .12, -.4, .9)
# the laundromat
for a, b, v in ((Q, E, .055),): bed_("room", a, b, v, 0, 1., 0, .02)
bed_("drum", Q, D0 + .1, .20, -.2, 1., 1., .02); play("page", Q + .55, .16, .4) if (EAR / "page.wav").exists() else cloth(Q + .55, .06, .4, .18)
play("dooropen", D0 - .06, .62, -.2, 1.1); play("bigsplash", D0 + .02, .78, -.2, 1.0, fo=.6); play("whsoft", D0 + .02, .40, -.1, .8); play("thump", D0 + .42, .52, -.1, .7); grit(D0 + .44, .34, .10, -.1); play("plunge", D0 + .30, .26, 0, 1.1, fo=.4); play("beep", D0 + .50, .30, .1, 1.); play("beep", D0 + .64, .28, .1, 1.26); play("beep", D0 + .78, .30, .1, 1.5)
bed_("pouring", D0 + .3, S[10] + .4, .10, -.2, 1., .5, .5)
def drops_(a, b, n, v): 
    for z in range(n): play("plop" if z % 2 else "plink", a + (b - a) * (z + rng.random() * .8) / n, v * (1 - .4 * z / n), rng.uniform(-.5, .3), rng.uniform(1., 1.6))
drops_(D0 + 1.0, E, 26, .085); bed_("bubble", D0 + 1.0, S[11], .020, 0, 1.2, 0, .3)
cloth(S[10] + .28, .10, .3, .32); paper(S[10] + .55, .07, .3)
# 11 the sock
play("plop2", S[11] + .60, .34, -.3, 1.3); cloth(S[11] + 1.05, .07, 0, .25); cloth(S[11] + 1.48, .12, .3, .14)
# 12 "There were two." Nothing. A drop
play("plop", O(12) + .85, .22, -.1, .85)
# 13 door, button, and round and round
T = S[13]; play("doorshut", T + .16, .46, -.2, 1.15, 0, .9, fo=.3); play("push", T + .72, .60, 0, 1.); play("beep", T + .76, .26, 0, 1.); bed_("drum", T + .86, E, .42, -.1, .9, 4., .35); bed_("deep", T + 1.0, E, .26, 0, .8, 1., .7); rise(T + 1.2, E, .26, 160, 2600); play("bigsplash", T + 1.55, .26, 0, .8, 0, .7, .3, .2)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = OLD
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
