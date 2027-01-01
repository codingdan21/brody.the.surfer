"""Sound of "I also surf", second version (27 Dec 2026): python3 tools/mix_also.py OUT.wav
Voices, the sea, bare feet. Music belongs to his house: three beats of Down For Anything (NCS, 103 bpm, bass at 37.440 s) while we see it, dead on the cut to the van; later soft from inside, next to the hot tub.
The songs are out since 28 Dec 2026, 12:22 (Daniel: "Please leave out the songs, they are annoying")."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-i-also-surf"; rng = np.random.default_rng(23)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]; S_, S, L = S, S[1:], L[1:]   # shot 0 is the new opening (28 Dec, 17:06); all numbers below count from the old first shot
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
surf(0, 3, .021); surf(3, 4, .012); surf(4, 5, .021)
# --- 00 he comes, he turns round, the hat flies
for c, pan in ((0, -.7), (1, .7)): n = int(S[0] * sr); t = np.arange(n) / sr; put(0., nrm(bp(nz(n), 120, 900) + .45 * bp(nz(n), 900, 5200)) * (.8 + .2 * np.sin(2 * np.pi * .23 * t + c)) * edge(n), .021, pan)
OF = .70; HIT = 1.26 - OF
for z in range(3): step(.04 + z * .17 - OF, .13 - .02 * z, .7 - .15 * z, .8)
def air(at, d, vol, p0, p1, lo=260, hi=2600): n = int(d * sr); t = np.linspace(0, 1, n); y = one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** 1.5; q = p0 + (p1 - p0) * t; i = int(at * sr); x[0, i:i + n] += y * vol * np.minimum(1, 1 - q); x[1, i:i + n] += y * vol * np.minimum(1, 1 + q)
air(max(0, .82 - OF), .44, .30, .6, -.2); n = int(.30 * sr); t = np.arange(n) / sr; put(HIT, (np.sin(2 * np.pi * (330 * t - 260 * t * t)) + .6 * np.sin(2 * np.pi * 612 * t)) * np.exp(-t * 26) * .5 + .5 * one(bp(nz(n), 300, 2600)) * np.exp(-t * 60), .62, -.1); thud(HIT, .30, -.1, 130.)   # foam board against head: tok
for z in range(5): cloth(HIT + .05 + z * .062, .07, -.15 - .06 * z, .06)
slap(HIT + .37, .11, -.45); cloth(HIT + .37, .05, -.45, .12)
gull(S[0] + .05, .016)
for z in range(5): tick(S[0] + L[0][0]["end"] + .10 + z * .13, .010, 900. + 160 * z, .3)   # the look goes up
# --- 1, 2 the questions: he looks at his board; Brody has the next one ready
q = L[1][4]; cloth(S[1] + L[1][3]["end"] + .12, .030, .4, .2); thud(S[1] + q["start"] - .14, .07, .4, 170.); gull(S[1] + L[1][8]["end"] + .12, .014)
cloth(S[2] + L[2][2]["start"] - .30, .045, .4, .25)
# --- 3 the house has music. The van has a door
CUT = S[3] + L[3][0]["start"] - .16
n = int((S[4] - CUT) * sr); put(CUT, nrm(bp(nz(n), 240, 700)) * edge(n, .02), .008); gull(CUT + .12, .020, .42, 1050., -.6)
b = L[3][1]; BO = S[3] + b["end"] + .22; n = int(.42 * sr); t = np.linspace(0, 1, n); put(BO - .06, one(np.sin(2 * np.pi * np.cumsum(np.linspace(520, 860, n)) / sr) * (np.sin(2 * np.pi * 41 * np.arange(n) / sr) > .1) + .3 * one(bp(nz(n), 900, 3500))) * np.sin(np.pi * t) ** .8, .050, 0)   # the hinge
n = int(.5 * sr); t = np.arange(n) / sr; put(BO + .46, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((183, 9), (311, 12), (467, 15), (742, 20), (1190, 26))) * .3, .34); thud(BO + .46, .55, 0, 96.); grit(BO + .47, .4, .10); slap(BO + .46, .25); thud(BO + .72, .14, 0, 130.); tick(BO + .92, .05, 1600., .3)
# --- 4 the same questions
cloth(S[4] + L[4][0]["start"] - .40, .030, -.4, .2); gull(S[4] + L[4][5]["end"] + .30, .016)
step(S[4] + L[4][7]["end"] + .10, .05, .5); step(S[4] + L[4][7]["end"] + .36, .05, .6)
# --- 5 the hot tub: bubbles, the music from inside the house
n = int((S[6] - S[5]) * sr); t = np.arange(n) / sr; put(S[5], nrm(bp(nz(n), 90, 520) + .5 * bp(nz(n), 520, 2400)) * (.8 + .2 * np.sin(2 * np.pi * 3.1 * t)) * edge(n, .02), .022); surf(5, 6, .010)
for z in range(int((S[6] - S[5]) * 26)):
    k = int(.05 * sr); u = np.arange(k) / sr; f0 = 420 + 900 * rng.random(); put(S[5] + z / 26 + .03 * rng.random(), np.sin(2 * np.pi * (f0 * u + 5200 * u * u)) * np.exp(-u * 75), .012 + .020 * rng.random(), rng.random() * 1.2 - .6)
b5 = L[5][1]; q0, q1 = int((S[5] + b5['start']) * sr), int((S[5] + b5['end']) * sr); x[:, q0:q1] += v[q0:q1] * .35
splash(S[5] + L[5][0]["end"] + .35, .05, 0, .3, 300, 2200)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = S_
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
