"""Sound of "Two miles of empty beach" (25 Dec 2026): python3 tools/mix_beach.py OUT.wav [FILM]
Voices, quiet water, and one joke instrument: the hollow knock of board against board. No music: the dry talk carries it."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = sys.argv[2] if len(sys.argv) > 2 else "m-empty-beach"; rng = np.random.default_rng(7)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]
v = librosa.resample(np.asarray(v0, float), orig_sr=make.SR, target_sr=sr)[:N]; x = np.zeros((2, N)); x[:, :len(v)] += v
bp = lambda y, lo, hi, o=2: sosfilt(butter(o, [lo, hi], "bandpass", fs=sr, output="sos"), y); lp = lambda y, hi: sosfilt(butter(2, hi, "lowpass", fs=sr, output="sos"), y); nz = lambda n: rng.normal(size=int(n)); nrm = lambda y: y / np.sqrt((y ** 2).mean())
def put(t, y, vol=1., pan=0.):
    i = int(t * sr); y = y[:max(0, N - i)]
    if i < 0 or not len(y): return
    x[0, i:i + len(y)] += y * vol * min(1, 1 - pan); x[1, i:i + len(y)] += y * vol * min(1, 1 + pan)
# the bay: soft lapping, all the time
t = np.arange(N) / sr
for c in (0, 1): x[c] += nrm(bp(nz(N), 260, 1500) * (.5 + .5 * np.sin(2 * np.pi * .31 * t + c) * np.sin(2 * np.pi * .17 * t + 1)) + .5 * lp(nz(N), 260)) * .010
def knock(vol, pan=0., f=1.):
    t = np.arange(int(.35 * sr)) / sr; y = sum(a * np.sin(2 * np.pi * q * f * t * (1 + .05 * np.exp(-t * 60))) * np.exp(-t * d) for q, a, d in ((172, 1., 26), (286, .7, 34), (498, .45, 48), (910, .2, 80))) + bp(nz(len(t)), 900, 4000) * np.exp(-t * 220) * .5
    return y / np.abs(y).max() * vol, pan
def bonk(at, vol=.62, pan=.2, f=1.):
    y, q = knock(vol, pan, f); put(at, y, 1, q); y, q = knock(vol * .32, pan, f * 1.07); put(at + .19, y, 1, q)
def splash(at, vol, pan, d=.22, lo=500, hi=4200):
    n = int(d * sr); e = np.minimum(1, np.arange(n) / (.02 * sr)) * np.exp(-np.arange(n) / sr * 14); put(at, bp(nz(n), lo, hi) * e, vol, pan)
for k in range(5): splash(S[0] + .06 + k * .18, .05 + .025 * k, .8 - .13 * k)
bonk(S[0] + .95); bonk(S[2] + .25, .40, .1, .97)
for k in range(5): splash(S[4] + .22 + k * .2, .05 + .025 * k, .8 - .12 * k)
bonk(S[4] + 1.25, .62, .3, 1.02)
for k in range(9): splash(S[5] + .02 + k * .062, .10, -.7 + .04 * k, .16, 350, 3000)
bonk(S[5] + .5, .60, -.4, .88)
# the wave: it lifts them without a sound, then it opens and runs away towards the beach
n = int(5.2 * sr); q = np.arange(n) / sr; U = 1.45; e = np.exp(-((q - U) / .42) ** 2) * .5; put(S[3], nrm(lp(nz(n), 170)) * e, .16)
r = np.clip((q - U - .15) / .5, 0, 1) ** 1.4 * np.exp(-np.clip(q - U - .75, 0, 9) * 1.25)
for c, pan in ((0, -.35), (1, .35)): y = nz(n); put(S[3], nrm(bp(y, 90, 900)) * r, .085, pan); put(S[3], nrm(bp(y, 1200, 6500)) * r ** 1.5, .040, pan)
for k in range(3): splash(S[3] + .46 + k * .30, .05, .45, .10, 700, 2600)   # he pats the water: is it this one?
# from above: the last one paddles in, and a small knock when he arrives
a = L[6][0]["start"]
for k in range(int((a - .1) / .3)): splash(S[6] + .1 + k * .3, .035, .5, .25)
bonk(S[6] + a - .32, .34, .15, 1.1)
x[:, -240:] *= np.linspace(1, 0, 240); wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
db = lambda y: round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1)
for i in range(len(plan)): print(i, f"{S[i]:.2f}", plan[i]["frames"], db(x[:, int(S[i] * sr):int(S[i + 1] * sr)]), [(l["text"][:22], round(l["start"], 2), round(l["end"], 2)) for l in L[i]])
print("total", round(float(S[-1]), 2))
