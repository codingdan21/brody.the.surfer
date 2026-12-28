"""Sound of "He shaped his own board", third version (28 Dec 2026): python3 tools/mix_ironing.py OUT.wav
The voices of the 23 December, unchanged. No song, no meme sounds: a saw, a door, the legs of an ironing board, steam, water."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-ironing-board"; rng = np.random.default_rng(23)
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

hs = lambda n: (lambda s: s - np.floor(s))(np.sin(n * 127.1 + 11.7) * 43758.5453)
def metal(at, vol, pan=0., f=1.):   # thin steel tube against steel tube
    n = int(.42 * sr); t = np.arange(n) / sr; put(at, sum(a * np.sin(2 * np.pi * q * f * t + a) * np.exp(-t * k) for q, k, a in ((640, 17, .6), (1130, 21, .8), (1790, 26, .7), (2870, 34, .5), (4210, 48, .3))) * .4 + .5 * one(bp(nz(n), 1500, 7000)) * np.exp(-t * 160), vol, pan)
def klack(at, vol, pan=0.): metal(at, vol, pan); thud(at, vol * .35, pan, 150.); metal(at + .115, vol * .85, -pan, 1.18); slap(at + .12, vol * .30, -pan); metal(at + .24, vol * .16, pan, 1.5)   # the legs snap open: the first one, the second one
def wood(at, vol, pan=0., f=1.): n = int(.40 * sr); t = np.arange(n) / sr; put(at, sum(np.sin(2 * np.pi * q * f * t) * np.exp(-t * k) for q, k in ((142, 13), (263, 17), (431, 23), (720, 31))) * .4 + .5 * one(bp(nz(n), 300, 3200)) * np.exp(-t * 55), vol, pan)
def air(at, d, vol, pan=0., lo=260, hi=2600, p=1.5): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** p, vol, pan)
def hiss(at, d, vol, pan=0., a=.02): n = int(d * sr); t = np.arange(n) / sr; put(at, nrm(bp(nz(n), 2600, 11000)) * np.minimum(1, t / a) * np.minimum(1, (d - t) / (d * .7)), vol, pan)
def bed(a, b, lo, hi, vol, br=.25, f=.23): n = int((b - a) * sr); t = np.arange(n) / sr; [put(a, nrm(bp(nz(n), lo, hi)) * (1 - br + br * np.sin(2 * np.pi * f * t + c)) * edge(n), vol, p) for c, p in ((0, -.7), (1, .7))]
def beach(a, b): bed(a, b, 120, 900, .017); bed(a, b, 900, 5200, .008)
def swim(a, b, vol, pan=0., lp_=None):   # a cat in a bathtub: six slaps a second
    k = 0
    while a + k * .165 < b: splash(a + k * .165 + .03 * rng.random(), vol * (.7 + .5 * rng.random()), pan + (.35 if k % 2 else -.35), .30, 260 if lp_ else 380, lp_ or 5200); slap(a + k * .165 + .02, vol * .35, pan) if not lp_ else None; k += 1
def room(a, J):   # his shaping room at work: saw, sparks, rattling planks. At J the door gives up
    n = int(J * sr); t = np.arange(n) / sr; stroke = np.abs(np.sin(2 * np.pi * 3.1 * t)) ** .6; put(a, one(bp(nz(n), 900, 4200)) * stroke * (.55 + .45 * np.sign(np.sin(2 * np.pi * 118 * t))) * edge(n, .01), .17); put(a, np.sin(2 * np.pi * (96 + 14 * stroke) * t) * stroke * edge(n, .01), .05)
    for k in range(int(J * 15)):
        if hs(k) > .45: m = int(.060 * sr); u = np.arange(m) / sr; put(a + k / 15, one(bp(nz(m), 2200, 9000)) * (np.sin(2 * np.pi * 100 * u) > 0) * np.exp(-u * 18), .10, .3 if k % 2 else -.3)
    for k in range(int(J * 11)): wood(a + k / 11 + .02 * rng.random(), .07 + .05 * rng.random(), rng.random() - .5, 1.3 + .6 * rng.random())
    thud(a + J, .50, 0, 74.); wood(a + J, .28, 0, .8); hiss(a + J, .5, .09); air(a + J + .02, .34, .14, 0, 120, 1400); wood(a + J + .30, .48, 0, .62); thud(a + J + .30, .46, 0, 92.); slap(a + J + .30, .24); wood(a + J + .52, .20, .1, .8); hiss(a + J + .34, 1.1, .045)
    for k in range(9): tick(a + J + .55 + k * .09 + .05 * rng.random(), .045 * .85 ** k, 1100 + 900 * rng.random(), rng.random() - .5)
for k in (4, 9): i, j = int((S[k] + L[k][0]['start'] - .02) * sr), int((S[k] + L[k][0]['end'] + .1) * sr); x[:, i:j] *= .74   # he shouts, but not twice as loud as everybody else
# the places
E = float(F[-1] / 30); c8 = S[8] + L[8][0]["start"] + 1.56; c9 = S[9] + L[9][0]["start"] + 1.76
beach(0, S[7]); beach(S[8], c8); beach(c9, S[11]); beach(S[12], E)
for a, b in ((S[7], S[8]), (c8, S[9]), (S[9], c9)): bed(a, b, 90, 1100, .022, .3, .7); bed(a, b, 1100, 4200, .009, .3, .9)
# 0 the shaping room. Nobody says a word
room(0., .92); air(.92 + .50, .3, .05, 0, 500, 3000); cloth(.92 + .62, .06, 0, .2)
# 1 the dust comes down, one more plank
wood(S[1] + L[1][0]["end"] + .12, .10, .4, 1.5); step(S[1] + L[1][2]["start"] - .20, .06, -.4)
# 2 he fetches it. The legs open by themselves
a = L[2][0]; metal(S[2] + .06, .07, .2, .8); metal(S[2] + .19, .06, -.1, 1.2); wood(S[2] + .12, .10, .1, 1.2); air(S[2] + a["start"] - .32, .34, .16, 0, 300, 2400); klack(S[2] + a["start"] + .52, .50); [tick(S[2] + a["end"] + .10 + z * .30, .022, 2600, .4 - .8 * (z % 2)) for z in range(3)]
# 3 pfff
C = S[3] + L[3][0]["end"] + .16; hiss(C + .02, .62, .10, .3); tick(C + .60, .05, 1900, .3)
# 4 he taps on the price
for z in range(3): paper(S[4] + L[4][0]["start"] + .05 + z * .16, .035, .3)
# 6 a piece of his hair falls off. You hear it
tick(S[6] + .36, .05, 2700, -.1); air(S[6] + .38, .34, .035, -.1, 900, 4200); step(S[6] + .78, .05, -.1, .7)
# 7 he paddles
swim(S[7], S[8], .32); hiss(S[7], S[8] - S[7], .02)
# 8 the same from far away, then between their heads
swim(S[8], c8, .035, .2, 1500); swim(c8, S[9], .16)
# 9 the iron runs empty
n = int((c9 - S[9]) * sr); t = np.arange(n) / sr; put(S[9], nrm(bp(nz(n), 700, 3600)) * (.7 + .3 * np.sin(2 * np.pi * 9 * t)) * edge(n), .014, -.4)
for z in range(5): splash(S[9] + .1 + z * .36, .06, -.3 + .15 * z)
# 10 the jellyfish
n = int(.26 * sr); t = np.arange(n) / sr; put(S[10] + .84, np.sin(2 * np.pi * (210 * t + 420 * t * t)) * np.exp(-t * 15) + .25 * one(bp(nz(n), 300, 1700)) * np.exp(-t * 28), .20, .2); cloth(S[10] + .10, .02, -.3, .2)
# 11 the set. It breaks, it carries him, the legs open, he irons
A0, OP = S[11] + .95, S[11] + .95 + 1.05; n = int((S[12] - S[11]) * sr); t = np.arange(n) / sr; g = np.interp(t, [0, .9, 1.0, 1.9, 2.1, 2.9, 3.2, n / sr], [.25, 1.15, .75, .85, .6, .55, .30, .34])
for c, p in ((0, -.6), (1, .6)): put(S[11], (nrm(bp(nz(n), 45, 320)) + .55 * nrm(bp(nz(n), 320, 1800)) + .16 * nrm(bp(nz(n), 1800, 6000))) * g * (.88 + .12 * np.sin(2 * np.pi * 1.1 * t + c)) * edge(n, .015), .105, p)
swim(S[11], A0, .16); air(A0 - .05, .5, .16, 0, 160, 1500); klack(OP, .62)
q = S[11] + .95 + 1.05 + .80; hiss(q, S[12] - q, .075, .3, .25); [splash(q + .2 + z * .42, .03, .3, .3, 200, 1500) for z in range(4)]
# 12 the board he pushes over. He does not look
b = L[12][1]; PU = S[12] + b["start"] + .62; bed(S[12], S[12] + 1.3, 60, 700, .030, .2, .5); cloth(PU - .16, .03, -.4, .16); tick(PU, .05, 900, -.4); air(PU + .16, .46, .07, -.6, 160, 1500); thud(PU + .60, .42, -.7, 84.); wood(PU + .60, .16, -.7, 1.1); grit(PU + .61, .4, .07, -.7)
# 13 one day later
room(S[13], 1.30); klack(S[13] + 1.30 + .95, .62, .3)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
