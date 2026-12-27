"""Sound of "Flying with a surfboard" (27 Dec 2026): python3 tools/mix_airport.py OUT.wav
No music: a hall, a gong, a stamp, a man who throws, a belt."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-airport"; rng = np.random.default_rng(47)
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

def hallnoise(k0, k1, vol):   # many people far away, and the air conditioning
    n = int((S[k1] - S[k0]) * sr); t = np.arange(n) / sr; put(S[k0], nrm(bp(nz(n), 220, 1400)) * (.7 + .3 * np.sin(2 * np.pi * .4 * t) * np.sin(2 * np.pi * .13 * t + 1)) * edge(n, .02), vol); put(S[k0], nrm(lp(nz(n), 160)) * edge(n, .02), vol * .8)
def gong(at, vol):
    for f, a in ((784., 0.), (659.3, .28), (523.3, .56)): n = int(1.1 * sr); t = np.arange(n) / sr; put(at + a, (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 4.2) * np.minimum(1, t / .004), vol, .2)
hallnoise(0, 5, .008); gong(S[0] + .02, .035)
tick(S[2] + L[2][2]["end"] + .42, .02, 900.)
s3 = S[3] + L[3][0]["end"] + .12; thud(s3, .55, .2, 150.); slap(s3, .20, .2)
n = int(.55 * sr); t = np.linspace(0, 1, n); put(S[3] + L[3][1]["start"] + .05, one(bp(nz(n), 300, 1800)) * np.sin(np.pi * t), .035, -.4)   # the bag slides away
for z in range(4): step(S[4] + .02 + z * .16, .09, -.4 + .1 * z); tick(S[4] + .08 + z * .16, .030, 3100., -.4)   # his clubs
# the gate: behind the glass; the throw
b = L[5][1]; T0 = b["end"] + .48; T1 = T0 + .34
n = int((S[6] - S[5]) * sr); t = np.arange(n) / sr; put(S[5], nrm(bp(nz(n), 260, 900) + .25 * np.sin(2 * np.pi * 410 * t)) * edge(n, .03), .012)
cloth(S[5] + T0 - .15, .05, 0, .3); n = int(.6 * sr); t = np.linspace(0, 1, n); put(S[5] + T0 + .10, one(bp(nz(n), 400, 2600)) * np.sin(np.pi * t) ** 1.3, .16)
c = S[5] + T1 + 1.22; thud(c, .60, .3, 110.); slap(c, .30, .3); step(c + .16, .18, .3, .6); step(c + .30, .10, .4, .8)
n = int(.22 * sr); t = np.arange(n) / sr; put(c + .02, one(bp(nz(n), 900, 6000)) * np.exp(-t * 22), .22, .3)
# the belt
n = int((S[8] - S[6]) * sr); t = np.arange(n) / sr; put(S[6], (.6 * nrm(bp(nz(n), 90, 420)) + .15 * np.sin(2 * np.pi * 98 * t)) * edge(n, .02), .014)
for z in range(int((S[8] - S[6]) / .44)): step(S[6] + .1 + z * .44, .022, .3 * (-1) ** z, .5)
hallnoise(6, 8, .006); tick(S[7] + L[7][0]["end"] + .30, .03, 2200., .4)
for z in range(5): n = int(.05 * sr); put(S[7] + L[7][0]["end"] + .22 + z * .10, one(bp(nz(n), 2200, 8000)) * np.sin(np.linspace(0, np.pi, n)), .028, .4)   # he writes it down
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
