"""Sound of "Nobody pees in his wetsuit" (29 Dec 2026): python3 tools/mix_warm.py OUT.wav
First film with sounds from earshot (sounds/ears/, made with `earshot make`, learned from recordings in the public domain; Daniel, 29 Dec: "Add the following: Openverse, earshot and real sfx").
The joke is in the sound too: teeth chatter. Then they do not."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-warm"; rng = np.random.default_rng(23)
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
    y = snd(name, rate); y = y[int(a * sr):int(b * sr) if b else None].copy(); n, m = int(fi * sr), int(fo * sr); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m); put(at, y, vol, pan)
def bed_(name, a, b, vol, pan=0., rate=1., off=0., f=.35):   # as long as it takes
    y = snd(name, rate); n = int((b - a) * sr); y = np.tile(y[int(off * sr):], int(np.ceil(n / (len(y) - off * sr))) + 1)[:n].copy(); m = min(int(f * sr), n // 2); y[:m] *= np.linspace(0, 1, m); y[-m:] *= np.linspace(1, 0, m); put(a, y, vol, pan)
def air(at, d, vol, pan=0., lo=260, hi=2600, p=1.5): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** p, vol, pan)
def teeth(a, b, vol, pan=0., rate=1., off=0.):   # starts and stops hard: that is the joke
    bed_("teeth", a, b, vol, pan, rate, off, .012)
E = float(F[-1] / 30); I = lambda k, n=0: S[k] + L[k][n]["start"]; O = lambda k, n=0: S[k] + L[k][n]["end"]
bed_("wind", 0, E, .055, -.2); bed_("lap", 0, E, .070, .15, 1., 3.)
# 0 the gull
F0 = .40; air(.0, F0, .16, -.5, 500, 3600, .8); play("thump", F0, .42, -.4, .8); play("ice", F0 + .01, .34, -.35, 1.15); play("plop2", F0 + .03, .20, -.35); play("cubes", F0 + .06, .20, -.4, 1.2, 0, .5); play("thump2", F0 + .285, .14, -.4, 1.2)
teeth(0, S[1], .15, -.55, .92, .3); teeth(0, S[1], .12, .0, 1.12, 1.1); teeth(0, S[1], .13, .55, .82, 1.9)
# 1 three faces, and then one of them is quiet
A1, A2, W0 = S[1] + .62, S[1] + 1.24, S[1] + 2.05; teeth(S[1], A1, .30, .15, .82, .4); teeth(A1, A2, .30, -.15, .92, 1.0); teeth(A2, W0, .32, 0, 1.12, .2)
play("bubble", W0 + .50, .10, .0, .8); play("sizzle", W0 + .62, .075, .0, .9, fo=.5); play("sigh", W0 + .95, .26, .0, 1.0, 0, 1.5, fo=.4); bed_("boil", W0 + 1.1, S[2], .030, 0, .8)
# 2 "...Are you?" "No."
teeth(S[2], S[2] + .52, .20, -.3, .92, .7); teeth(O(2, 1) + 1.0, S[3], .12, -.1, .92, 2.1); bed_("boil", S[2], S[3], .026, .25, .8, .4)
# 3 one hand, very quietly
for z in range(3): play("hand", S[3] + .30 + z * .75, .12 - .015 * z, -.35 - .1 * z, .82 + .05 * z)
bed_("boil", S[3], S[4], .016, .5, .8, 1.); teeth(S[3] + .1, S[4], .035, .7, .82, .5)
# 4 Gary drifts into it
WG = S[4] + 1.35; teeth(S[4], WG, .28, .35, .82, .9); play("bubble", WG + .30, .08, .1, .75); bed_("boil", S[4], S[5], .028, -.2, .8, .2)
for z, (d, p_) in enumerate(((0, -.15), (.16, .2), (.32, -.05), (.48, .1))): play("plink", WG + .74 + d, .10, p_, 1.5 + .15 * z); play("plop", WG + 1.06 + d, .11, p_, 1.2)
# 5 "Gary. Don't."
teeth(S[5], I(5) - .06, .20, -.2, .92, 1.3); teeth(O(5) + .08, S[6], .20, -.2, .92, .2)
# 6 he stays
bed_("boil", S[6], S[7], .030, .1, .8, .6); play("sigh", S[6] + 1.10, .30, .15, .72, 0, 1.6, fo=.4)
# 7 20 minutes later
teeth(S[7], S[8], .22, -.65, .92, .1); bed_("boil", S[7], S[8], .060, .45, .8, .3); play("bubble", S[7] + .5, .09, .4, .8); play("bubble", S[7] + 1.7, .08, .55, .65)
# 8 he looks to the right, he looks to the left. Then nothing chatters any more
S0 = S[8] + 2.55; teeth(S[8], S0, .34, 0, .92, .5); play("bubble", S0 + .62, .08, 0, .7); play("sizzle", S0 + .75, .070, 0, .85, fo=.5); bed_("boil", S0 + 1.1, S[9], .026, 0, .8)
# 9
bed_("boil", S[9], S[10], .034, .1, .8, .5)
# 10 the gull thaws
U0, U1 = S[10] + .75, S[10] + 1.25; bed_("boil", S[10], E, .024, 0, .8); play("ice", S[10] + .30, .12, -.05, 1.5); play("ice", U0, .40, 0, 1.0); play("cubes", U0 + .05, .26, .1, 1.0, 0, .9); play("gull", U0 + .22, .30, 0, 1.12, 0, 1.0, fo=.2); play("wings", U1 - .16, .55, 0, 1.25, .25, 1.1); air(U1 + .05, .5, .10, 0, 300, 2400)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
