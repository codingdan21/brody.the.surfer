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
    y = snd(name, rate); y = y[int(a * sr):int(b * sr) if b else None].copy(); n, m = min(int(fi * sr), len(y) // 2), min(int(fo * sr), len(y) // 2); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m); put(at, y, vol, pan)
def bed_(name, a, b, vol, pan=0., rate=1., off=0., f=.35):   # as long as it takes
    y = snd(name, rate); n = int((b - a) * sr); y = np.tile(y[int(off * sr):], int(np.ceil(n / (len(y) - off * sr))) + 1)[:n].copy(); m = min(int(f * sr), n // 2); y[:m] *= np.linspace(0, 1, m); y[-m:] *= np.linspace(1, 0, m); put(a, y, vol, pan)
def air(at, d, vol, pan=0., lo=260, hi=2600, p=1.5): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** p, vol, pan)
def teeth(a, b, vol, pan=0., rate=1., off=0.):   # starts and stops hard: that is the joke
    bed_("teeth", a, b, vol, pan, rate, off, .012)
E = float(F[-1] / 30); I = lambda k, n=0: S[k] + L[k][n]["start"]; O = lambda k, n=0: S[k] + L[k][n]["end"]
bed_("wind", 0, E, .055, -.2); bed_("lap", 0, E, .070, .15, 1., 3.)
# the frame: one rule. Waves behind them, snow under the feet, teeth
bed_("rocks", 0, S[2], .17, .1, .85, 1., .3); bed_("sand", 0, S[2], .05, -.2, .8, 3., .3); teeth(0, I(0, 0) - .05, .16, .4, 1.12, .3); teeth(0, I(0, 1) - .1, .12, .5, .82, 1.1); step(.02, .16, -.2, .8); step(.24, .12, .1, .7); play("gull", .10, .07, .6, .8, 0, .8, fo=.3); teeth(O(0, 1) + .02, S[1] + .05, .10, .5, .82, .4); teeth(O(1, 1) + .10, S[2], .18, .3, .82, 1.6)
S_ALL, S, L = S, S[2:], L[2:]; Z0 = S[0]
# 0 surfing in the cold: a real wave, and teeth
G0, C1_, C2_ = Z0 + .36, Z0 + .70, Z0 + 1.28; bed_("rocks", Z0, S[1], .32, .1, 1., 2., .06); bed_("rocks", Z0, S[1], .24, -.3, .72, 7., .06); teeth(Z0, S[1], .17, -.1, .92, .3)
air(Z0, .36, .14, .1, 500, 3600, .8); play("thump", G0, .44, .25, .8); play("ice", G0 + .01, .34, .25, 1.15); play("cubes", G0 + .05, .18, .25, 1.2, 0, .5); play("thump2", G0 + .20, .14, .25, 1.2)
play("bigsplash", C2_ - .02, .34, .35, 1.05, 0, 1.0, fo=.3); play("pant", C2_ + .22, .20, .3, .95, 0, .8, fo=.2); teeth(C2_ + .15, S[1], .20, .35, .82, 1.2); play("hand", C2_ + .62, .16, .1, .85); play("hand", C2_ + .98, .14, .2, .92)
# 1 and then nothing. They wait
teeth(S[1], S[2], .15, -.5, .92, .3); teeth(S[1], S[2], .12, .0, 1.12, 1.1); teeth(S[1], S[2], .13, .5, .82, 1.9); play("lap", S[1] + .2, .10, -.2, 1.1, 6, 7.2, fo=.4)
# 2 three faces, and then one of them is quiet
A1, A2, W0 = S[2] + .45, S[2] + .90, S[2] + 1.65; teeth(S[2], A1, .30, .15, .82, .4); teeth(A1, A2, .30, -.15, .92, 1.0); teeth(A2, W0, .32, 0, 1.12, .2)
play("bubble", W0 + .50, .10, .0, .8); play("sizzle", W0 + .62, .075, .0, .9, fo=.5); play("sigh", W0 + .95, .26, .0, 1.0, 0, 1.5, fo=.4); bed_("boil", W0 + 1.1, S[3], .030, 0, .8)
# 3 "...Are you?" "No."
teeth(S[3], S[3] + .52, .20, -.3, .92, .7); teeth(O(3, 1) + 1.0, S[4], .12, -.1, .92, 2.1); bed_("boil", S[3], S[4], .026, .25, .8, .4)
# 4 one hand, very quietly
for z in range(3): play("hand", S[4] + .30 + z * .75, .15 - .015 * z, -.35 - .1 * z, .82 + .05 * z)
bed_("boil", S[4], S[5], .016, .5, .8, 1.); teeth(S[4] + .1, S[5], .035, .7, .82, .5)
# 5 Gary drifts into it
WG = S[5] + 1.35; teeth(S[5], WG, .28, .35, .82, .9); play("bubble", WG + .30, .08, .1, .75); bed_("boil", S[5], S[6], .028, -.2, .8, .2)
for z, (d, p_) in enumerate(((0, -.15), (.16, .2), (.32, -.05), (.48, .1))): play("plink", WG + .74 + d, .10, p_, 1.5 + .15 * z); play("plop", WG + 1.06 + d, .11, p_, 1.2)
# 6 "Gary. Don't."
teeth(S[6], I(6) - .06, .20, -.2, .92, 1.3); teeth(O(6) + .08, S[7], .20, -.2, .92, .2)
# 7 he stays
bed_("boil", S[7], S[8], .030, .1, .8, .6); play("sigh", S[7] + 1.10, .30, .15, .72, 0, 1.6, fo=.4)
# 8 20 minutes later
teeth(S[8], S[9], .22, -.65, .92, .1); bed_("boil", S[8], S[9], .060, .45, .8, .3); play("bubble", S[8] + .4, .09, .4, .8); play("bubble", S[8] + 1.3, .08, .55, .65)
# 9 he looks to the right, he looks to the left. Then nothing chatters any more
S0 = S[9] + 2.55; teeth(S[9], S[9] + .72, .34, 0, .92, .5); teeth(S[9] + .72, S[9] + 1.42, .12, -.5, .92, 1.2); bed_("boil", S[9] + .72, S[9] + 1.42, .070, .2, .8, .3, .02); play("sigh", S[9] + .78, .16, .4, .72, 0, .6, fo=.15); teeth(S[9] + 1.42, S0, .34, 0, .92, .2); play("bubble", S0 + .62, .08, 0, .7); play("sizzle", S0 + .75, .070, 0, .85, fo=.5); bed_("boil", S0 + 1.1, S[10], .026, 0, .8)
# 10
bed_("boil", S[10], S[11], .034, .1, .8, .5)
# 11 the gull thaws
U0, U1 = S[11] + .75, S[11] + 1.25; bed_("boil", S[11], E, .024, 0, .8); play("ice", S[11] + .30, .12, -.05, 1.5); play("ice", U0, .40, 0, 1.0); play("cubes", U0 + .05, .26, .1, 1.0, 0, .9); play("gull", U0 + .22, .30, 0, 1.12, 0, 1.0, fo=.2); play("wings", U1 - .16, .55, 0, 1.25, .25, 1.1); air(U1 + .05, .5, .10, 0, 300, 2400)
# 12 he sees that we have seen it. Nothing but the small sea. And then again (2 Jan 2027)
if len(S) > 13: Q = O(12, 2); play("bubble", Q + 1.0, .12, 0, .7); play("sizzle", Q + 1.12, .080, 0, .85, fo=.5); play("sigh", Q + 1.05, .16, 0, .80, 0, 1.0, fo=.3)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = S_ALL
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
