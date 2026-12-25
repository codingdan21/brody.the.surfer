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
v = librosa.resample(np.asarray(v0, float), orig_sr=make.SR, target_sr=sr)[:N]; x = np.zeros((2, N)); g = np.ones(len(v)); k4 = L[10][4]; i0, i1 = int((S[10] + k4["start"] - .15) * sr), min(len(v), int((S[10] + k4["end"] + .4) * sr)); far = sosfilt(butter(1, 2600, "lowpass", fs=sr, output="sos"), v); v = v.copy(); v[i0:i1] = .62 * (.45 * v[i0:i1] + .55 * far[i0:i1])   # the last line comes from far below
x[:, :len(v)] += v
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
# shots: 0 the question, 1 from above, 2 Dale close, 3 waiting, 4 the wave, 5 paddling away, 6 fifty yards further, 7 why they come, 8 from above, 9 the end
def wind(at, d, vol):   # high above the beach: only wind, comes up with the camera and is gone with the cut
    n = int(d * sr); q = np.arange(n) / n; e = np.clip((q - .15) / .5, 0, 1) ** 1.5 * np.minimum(1, (1 - q) * n / (.02 * sr))
    for c, pan in ((0, -.5), (1, .5)): put(at, nrm(bp(nz(n), 140, 620) * (.7 + .3 * np.sin(2 * np.pi * .7 * q * d + c))) * e, vol, pan)
def arrive(at, pan, vol=.62, f=1., k0=5):
    for k in range(k0): splash(at - .9 + k * .18, .05 + .025 * k, pan * (1.6 - .15 * k) if abs(pan) < .6 else pan)
    bonk(at, vol, pan, f)
arrive(S[0] + .45, .2); wind(S[1], S[2] - S[1], .030); bonk(S[3] + .25, .40, .1, .97)
# the wave: it lifts them without a sound, then it opens and runs away towards the beach
n = int(5.2 * sr); q = np.arange(n) / sr; U = 1.45; e = np.exp(-((q - U) / .42) ** 2) * .5; put(S[4], nrm(lp(nz(n), 170)) * e, .16)
r = np.clip((q - U - .15) / .5, 0, 1) ** 1.4 * np.exp(-np.clip(q - U - .75, 0, 9) * 1.25)
for c, pan in ((0, -.35), (1, .35)): y = nz(n); put(S[4], nrm(bp(y, 90, 900)) * r, .085, pan); put(S[4], nrm(bp(y, 1200, 6500)) * r ** 1.5, .040, pan)
for k in range(3): splash(S[4] + .46 + k * .30, .05, .45, .10, 700, 2600)   # he pats the water: is it this one?
# he paddles, Dale paddles. He stops, Dale stops. He paddles faster, Dale paddles faster
for a, b, z, vol, pan, f in ((0, 1.05, .315, .115, -.1, 1.), (.12, 1.24, .315, .085, -.45, .8), (2.02, 3.35, .235, .15, .3, 1.), (2.18, 3.35, .235, .12, -.2, .8)):
    for k in range(int((b - a) / z)): splash(S[5] + a + k * z, vol, pan, .24, 380 * f, 3400 * f)
bonk(S[6] + .34, .62, .3, 1.02)
# one after the other
b, c = L[7][1]["start"] - .30, L[7][2]["start"] - .28
for k in range(7): splash(S[7] + .02 + k * .06, .10, -.7 + .04 * k, .16, 350, 3000)
bonk(S[7] + .42, .60, -.4, .88); arrive(S[7] + b, .55, .60, 1.08, 4); arrive(S[7] + c, -.45, .60, .94, 4)
# from above: the pile. The knocks come faster and faster, then only wind
for k, u in enumerate((.06, .24, .36, .46, .55, .63, .70, .77, .84, .92, 1.02, 1.14)): put(S[8] + u, knock(.34 * (1 - .06 * k), 0, .86 + .045 * (k * 5 % 9))[0], 1, .5 * np.sin(k * 2.4))
wind(S[8], S[9] - S[8], .034)
arrive(S[9] + .55, .45, .62, 1.04)
# until the end: he paddles, all of them paddle. He stops: one knock after the other. The camera rises, his voice gets smaller
q = L[10]; a1, b1, a2, b2, end = q[1]["start"] - .12, q[1]["end"] + .22, q[2]["end"] + .02, q[2]["end"] + .42, float(S[11] - S[10])
for a, b in ((0, a1), (b1, a2), (b2, end - .1)):
    for k in range(int((b - a) / .24)): splash(S[10] + a + k * .24, .085, 0, .22, 420, 3600)
    for k in range(int((b - a - .2) / .055)): splash(S[10] + a + .2 + k * .055 + .03 * rng.random(), .030 * (1 if a < b2 else max(.35, 1 - k * .02)), float(rng.uniform(-.8, .8)), .16, 380, 3000)
for s0 in (a1, a2):
    for k in range(9): put(S[10] + s0 + .10 + .085 * k, knock(.40 * .86 ** k, 0, .84 + .05 * (k * 5 % 7))[0], 1, .5 * np.sin(k * 2.1))
wind(S[10] + q[3]["end"] - .35, end - q[3]["end"] + .35, .034)
x[:, -240:] *= np.linspace(1, 0, 240); wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
db = lambda y: round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1)
for i in range(len(plan)): print(i, f"{S[i]:.2f}", plan[i]["frames"], db(x[:, int(S[i] * sr):int(S[i + 1] * sr)]), [(l["text"][:22], round(l["start"], 2), round(l["end"], 2)) for l in L[i]])
print("total", round(float(S[-1]), 2))
