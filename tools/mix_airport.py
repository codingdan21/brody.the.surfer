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
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]; S_, S, L = S, S[1:], L[1:]   # shot 0 is the new opening (28 Dec, 18:23); all numbers below count from the old first shot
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
def whoosh(at, d, vol, pan=0., lo=300, hi=3200): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** 1.6, vol, pan)
def mumble(at, src, vol):   # the loudspeaker: nobody has ever understood it
    y = librosa.load(str(ROOT / f"cbx/{src}.wav"), sr=sr)[0][::-1]; y = one(bp(y, 500, 2300, 3)); d = int(.11 * sr); y = np.pad(y, (0, 3 * d)); z = y.copy()
    for k in (1, 2, 3): z[k * d:] += .5 ** k * y[:-k * d]
    put(at, z, vol, .3)
def paper(at, vol, pan=0.): cloth(at, vol, pan, .13); slap(at + .10, vol * 1.6, pan)
def wheels(at, d, vol, p0=-.6, p1=.6):   # somebody rolls a suitcase past
    n = int(d * sr); t = np.linspace(0, 1, n); y = one(bp(nz(n), 180, 1500)) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 11 * d * t))) * np.sin(np.pi * t) ** 1.2; i = int(at * sr); m = min(n, N - i); q = p0 + (p1 - p0) * t; x[0, i:i + m] += (y * vol * np.minimum(1, 1 - q))[:m]; x[1, i:i + m] += (y * vol * np.minimum(1, 1 + q))[:m]
MUM = make.cbx_key(ep["shots"][2]["lines"][2])
# --- 00 the revolving door: it hums, it stops. The golfer whistles past with his clubs
JAM, C0 = .52, 1.05; n = int(S[0] * sr); t = np.arange(n) / sr; put(0., nrm(bp(nz(n), 220, 1400)) * edge(n, .02), .012); put(0., nrm(lp(nz(n), 160)) * edge(n, .02), .010)
n = int(JAM * sr); t = np.arange(n) / sr; put(0., (.7 * nrm(bp(nz(n), 90, 480)) + .5 * np.sin(2 * np.pi * 74 * t)) * np.minimum(1, t / .02) * (1 - .3 * t / JAM), .10, -.2); whoosh(.05, .42, .09, -.3, 200, 1500)
thud(JAM, .85, -.15, 104.); slap(JAM, .30, -.15); n = int(.55 * sr); t = np.arange(n) / sr; put(JAM + .005, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((236, 10), (412, 13), (655, 17), (1130, 24))) * .3, .42, -.1)   # board, glass, metal
for z in range(6): tick(JAM + .05 + z * .045, .10 * .72 ** z, 2100. - 120 * z, -.1); thud(JAM + .06 + z * .09, .10 * .6 ** z, 0, 170.)
for z in range(5): step(C0 + .10 + z * .30, .12 - .012 * z, .45, .8); [tick(C0 + .16 + z * .30 + y_ * .035, .055 - .012 * y_, 3000. + 350 * y_, .5) for y_ in range(3)]
# --- 0 the sign: gong, zoom, zoom, paper
hallnoise(0, 4, .013); gong(S[0] + .02, .040); a, b, c = L[0]; whoosh(S[0] + a["start"] - .22, .30, .11); whoosh(S[0] + b["start"] - .22, .28, .11, 0, 500, 4200)
SL = S[0] + c["start"] - .34; cloth(SL - .30, .05, -.1, .25); slap(SL, .34, -.2); thud(SL, .16, -.2, 160.); wheels(S[0] + b["end"] + .1, 2.2, .020)
# --- 1 the counter: her computer, under every question
for q in (0, 2, 4, 6):
    e = L[1][q]["end"]
    for z in range(3): tick(S[1] + e + .06 + z * .085 + .02 * rng.random(), .022, 1500. + 500 * rng.random(), .35)
wheels(S[1] + 1.2, 2.6, .014, .7, -.7); mumble(S[1] + L[1][5]["end"] - .9, MUM, .010)
# --- 2 the stamp
ST = S[2] + L[2][1]["end"] + .06; thud(ST + .10, .62, .2, 150.); slap(ST + .10, .26, .2); tick(S[2] + L[2][0]["end"] + .42, .02, 900.); whoosh(S[2] + L[2][2]["start"] + .05, .5, .040, -.4, 300, 1800)
for z in range(4): tick(S[2] + L[2][0]["end"] + .55 + z * .09, .024, 1500. + 300 * (z % 2), .35)
# --- 3 Dale and his clubs
for z in range(4): step(S[3] + .02 + z * .16, .09, -.4 + .1 * z); tick(S[3] + .08 + z * .16, .030, 3100., -.4)
gong(S[3] + L[3][1]["end"] + .02, .022)
for z in range(3): tick(S[3] + L[3][2]["start"] - .22 + z * .075, .020, 1600., .35)
# --- 4 the gate: behind the glass; the throw
b, c = L[4][1], L[4][2]; T0 = b["end"] + .40; T1 = T0 + .34
n = int((S[5] - S[4]) * sr); t = np.arange(n) / sr; put(S[4], nrm(bp(nz(n), 260, 900) + .25 * np.sin(2 * np.pi * 410 * t)) * edge(n, .03), .016); hallnoise(4, 5, .008)
cloth(S[4] + T0 - .15, .05, 0, .3); whoosh(S[4] + T0 + .10, .6, .16, .1, 400, 2600)
q = S[4] + T1 + 1.05; thud(q, .60, .3, 110.); slap(q, .30, .3); step(q + .16, .18, .3, .6); step(q + .30, .10, .4, .8); n = int(.22 * sr); t = np.arange(n) / sr; put(q + .02, one(bp(nz(n), 900, 6000)) * np.exp(-t * 22), .22, .3)
# --- 5 the plane: engines, a ding, the belt
n = int((S[6] - S[5]) * sr); t = np.arange(n) / sr; put(S[5], (nrm(bp(nz(n), 60, 420)) + .32 * nrm(bp(nz(n), 420, 2600)) + .25 * np.sin(2 * np.pi * 118 * t)) * edge(n, .02), .030)
n = int(1.0 * sr); t = np.arange(n) / sr; put(S[5] + .16, (np.sin(2 * np.pi * 988 * t) + .3 * np.sin(2 * np.pi * 1976 * t)) * np.exp(-t * 4.5) * np.minimum(1, t / .004), .045, -.2)
q = S[5] + L[5][1]["end"]; tick(q + .55, .05, 1200., .3); cloth(q + .35, .025, .3, .3)
# --- 6 the belt
n = int((S[7] - S[6]) * sr); t = np.arange(n) / sr; put(S[6], (.6 * nrm(bp(nz(n), 90, 420)) + .15 * np.sin(2 * np.pi * 98 * t)) * edge(n, .02), .020)
for z in range(int((S[7] - S[6]) / .44)): step(S[6] + .1 + z * .44, .030, .3 * (-1) ** z, .5)
hallnoise(6, 7, .011); wheels(S[6] + 2.0, 2.4, .014)
# --- 7 the way home: the same gong, the same computer
hallnoise(7, 8, .013); gong(S[7] + .02, .040)
for k in (0, 1): thud(S[7] + .10 + .16 * k, .20, -.5, 170.); paper(S[7] + .16 + .16 * k, .03, -.5)
for q in (0, 2):
    e = L[7][q]["end"]
    for z in range(3): tick(S[7] + e + .06 + z * .085 + .02 * rng.random(), .022, 1500. + 500 * rng.random(), .35)
for z in range(5): tick(S[7] + L[7][3]["end"] + .14 + z * .09, .024, 1500. + 300 * (z % 2), .35)
q = S[7] + L[7][4]["end"]; wheels(q - 1.6, 2.4, .012, .7, -.7)
# --- 8 the plane again. Two of them are asleep; one falls over
n = int((S[9] - S[8]) * sr); t = np.arange(n) / sr; put(S[8], (nrm(bp(nz(n), 60, 420)) + .32 * nrm(bp(nz(n), 420, 2600)) + .25 * np.sin(2 * np.pi * 118 * t)) * edge(n, .02), .030)
n = int(1.0 * sr); t = np.arange(n) / sr; put(S[8] + .10, (np.sin(2 * np.pi * 988 * t) + .3 * np.sin(2 * np.pi * 1976 * t)) * np.exp(-t * 4.5) * np.minimum(1, t / .004), .045, -.2)
cloth(S[8] + .32, .035, -.2, .3); cloth(S[8] + L[8][1]["end"] + .34, .030, -.2, .35)
F1 = S[8] + L[8][1]["end"] + 1.04
n = int(.55 * sr); t = np.linspace(0, 1, n); put(F1 - .58, one(np.sin(2 * np.pi * np.cumsum(np.linspace(150, 95, n)) / sr) * (np.sin(2 * np.pi * 31 * np.arange(n) / sr) > .2) + .4 * one(bp(nz(n), 200, 900))) * np.sin(np.pi * t), .030, -.4)   # the belt creaks
thud(F1, .30, -.25, 140.); slap(F1, .16, -.2); cloth(F1 + .02, .06, -.2, .18); thud(F1 + .28, .07, -.25, 160.)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = S_
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
