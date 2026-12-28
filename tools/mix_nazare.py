"""Sound of "Brody visits: Nazaré" (27 Dec 2026): python3 tools/mix_nazare.py OUT.wav
Wind, a pencil, a gull, and a wave that gets louder while nobody talks about it. 13 scenes since the long version (27 Dec, 16:40: "more than a minute long"): 0 car park 1 toilets 2 stairs 3 the heavy board 4 the vest 5 the jet ski 6 the breath 7 out at sea 8 "And the wave?" 9 the ride 10 "Hello!" 11 rain and fish 12 the score. One burst of music, only next to Dale on the wave: Mortals Funk Remix (LXNGVX, Warriyo, NCS, 115 bpm), drop at 35.295 s; dead when we are back on the cliff.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
# No songs any more (Daniel, 28 Dec 2026, 12:22: "Please leave out the songs, they are annoying"): the song line below is multiplied by 0
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-nazare"; rng = np.random.default_rng(53)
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

RAIN = .35
def roar(k0, k1, v0, v1):   # far below: the big one
    n = int((S[k1] - S[k0]) * sr); t = np.linspace(0, 1, n); put(S[k0], (nrm(bp(nz(n), 32, 220)) + .55 * nrm(bp(nz(n), 220, 1500))) * (v0 + (v1 - v0) * t ** 1.6) * edge(n, .015), 1.)
def wind(k0, k1, vol): n = int((S[k1] - S[k0]) * sr); t = np.arange(n) / sr; put(S[k0], nrm(bp(nz(n), 380, 1100)) * (.55 + .45 * np.sin(2 * np.pi * .31 * t + k0) * np.sin(2 * np.pi * .17 * t + 2)) * edge(n), vol)
def pencil(at, d, vol):
    for z in range(int(d / .085)): n = int(.055 * sr); put(at + z * .085 + .02 * rng.random(), one(bp(nz(n), 2400, 8200)) * np.sin(np.linspace(0, np.pi, n)), vol * (.6 + .5 * rng.random()), -.15)
def gull(at, vol, d=.34, f0=1250., pan=-.1): n = int(d * sr); t = np.linspace(0, 1, n); f = f0 * (1 + .35 * np.sin(np.pi * t ** .6) - .25 * t); ph = 2 * np.pi * np.cumsum(f) / sr; y = np.sin(ph + 2.2 * np.sin(ph * .5)) + .5 * np.sin(2 * ph) + .25 * one(bp(nz(n), 1500, 5000)); put(at, one(y) * np.sin(np.pi * t) ** .6, vol, pan)
roar(0, 1, .010, .018); roar(1, 2, .018, .024); roar(2, 3, .020, .026); roar(3, 5, .012, .015); roar(5, 7, .022, .040); roar(8, 9, .036, .085); roar(10, 11, .046, .034); wind(0, 3, .008); wind(3, 5, .004); wind(8, 9, .008); wind(10, 11, .006)
def rubber(at, d, f0, f1, vol, pan=0.): n = int(d * sr); t = np.arange(n) / sr; f = np.linspace(f0, f1, n) * (1 + .06 * np.sin(2 * np.pi * 23 * t)); w = 2 * np.pi * np.cumsum(f) / sr; put(at, (np.sin(w) + .5 * np.sin(2 * w) + .5 * one(bp(nz(n), 900, 3200))) * np.sin(np.linspace(0, np.pi, n)) ** 1.4, vol, pan)
def air(at, d, lo, hi, vol, pan=0., up=True): n = int(d * sr); t = np.linspace(0, 1, n); put(at, one(bp(nz(n), lo, hi)) * (t ** 1.2 * np.minimum(1, (1 - t) / .08) if up else (1 - t) ** 1.1 * np.minimum(1, t / .06)), vol, pan)
def motor(at, d, vol, f0=38., f1=38., pan=.2):   # a jet ski: a wet burble
    n = int(d * sr); t = np.arange(n) / sr; ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / sr; y = np.sign(np.sin(ph)) * .5 + np.sin(2 * ph + .7) + .6 * np.sin(3.02 * ph); put(at, (one(lp(y, 900)) + .35 * one(bp(nz(n), 300, 3000)) * (.5 + .5 * np.sin(ph))) * edge(n, .05), vol, pan)
# --- 0 the car park
a, b = L[0]; pencil(S[0] + a["end"] + .08, .5, .030)
for z in range(6): step(S[0] + .05 + z * .24, .06, .7 - .08 * z)
for z in range(5): rubber(S[0] + .12 + z * .24, .10, 420 + 70 * (z % 2), 620, .020, .6)
gull(S[0] + .15, .018, .4, 1100., .6); gull(S[0] + b["end"] + .4, .022, .4, 1180., -.6)
# --- 1 the toilets, the gull
a, b = L[1]; L0 = a["end"] + .12
for z in range(7): cloth(S[1] + L0 - .25 + z * .085, .050, .5 - .1 * z, .08)
pencil(S[1] + a["end"], .22, .028); step(S[1] + L0 + .38, .08, -.1, 1.4)
for z in range(3): tick(S[1] + L0 + .80 + z * .17, .050, 1250., -.1)
gull(S[1] + b["end"] + .10, .11, .36)
# --- 2 the stairs: bare feet, and a ring that rubs on the rail
for z in range(int((S[3] - S[2]) / .29)): v0 = .13 * np.exp(-max(0, z * .29 - .8) * 1.1) + .012; step(S[2] + .05 + z * .29, v0, .1); rubber(S[2] + .15 + z * .29, .09, 430 + 80 * (z % 2), 640, v0 * .30, .1)
# --- 3 the board: she lets go, he goes down with it
a, b, c, d = L[3]; D = S[3] + a["end"] + .44; tick(D - .24, .05, 700., .3); air(D - .02, .22, 200, 1500, .10, .1)
thud(D + .19, .75, -.05, 74.); slap(D + .20, .30, -.1); splash(D + .20, .22, -.1, .34, 160, 1500); rubber(D + .24, .24, 900, 430, .060, -.1); rubber(D + .60, .16, 520, 380, .022, -.2)
gull(D + 1.05, .014, .34, 1180., .7); rubber(S[3] + d["end"] + .16, .20, 480, 400, .022, -.2)
# --- 4 the vest: straps, a pat, and a slap for the hand on the red tab
a, b, c = L[4]
for z, q in enumerate((.02, .20)): cloth(S[4] + q, .070, -.2, .12); tick(S[4] + q + .10, .055, 1700. + 300 * z, -.2)
cloth(S[4] + c["end"] + .16, .035, -.2, .18); slap(S[4] + c["end"] + .52, .42, -.05)
# --- 5 the jet ski: small waves, and at the end she starts it
a, b, c, d = L[5]
for z in range(9): splash(S[5] + .15 + z * .83, .018, .5 * (-1) ** z, .5, 260, 1700)
for z in range(3): tick(S[5] + d["end"] + .10 + z * .055, .030, 420., .3)
g = S[6] - S[5] - d["end"] - .24; motor(S[5] + d["end"] + .24, g, .085, 30., 46.)
# --- 6 the breath: he takes all the air there is
a, b = L[6]; motor(S[6], S[7] - S[6], .012, 36., 36.); I0 = S[6] + a["end"] + .30; air(I0, .74, 700, 4200, .120, -.15); rubber(I0 + .74, .14, 300, 420, .030, -.15); rubber(I0 + 1.25, .12, 380, 330, .014, -.15)
# --- 7 out at sea: he lets it out; nearly nothing; then it comes from below; then the rope
a, = L[7]; TUG = S[7] + a["end"] + 1.50; n = int((S[8] - S[7]) * sr); t = np.arange(n) / sr; u = np.clip((t - .9) / (n / sr - .9), 0, 1); put(S[7], nrm(bp(nz(n), 30, 160)) * edge(n, .02) * (.004 + .085 * u ** 2.6), 1.); put(S[7], nrm(bp(nz(n), 200, 1800)) * edge(n, .02) * (.003 + .030 * u ** 3), 1.)
air(S[7] + .55, .62, 500, 3400, .110, 0., False)
for z in range(6): splash(S[7] + .2 + z * .62, .020, .2 * (-1) ** z, .22, 500, 2600)
gull(S[7] + 1.35, .012, .4, 1150., .7)
n = int(.30 * sr); t = np.arange(n) / sr; put(TUG - .02, np.sin(2 * np.pi * (150 * t + 260 * t * t)) * np.exp(-t * 11), .30, .3); slap(TUG, .26, .2); splash(TUG + .02, .20, .3, .40, 400, 5200); motor(TUG - .30, S[8] - TUG + .28, .030, 50., 95., .6)
# --- 8 "And the wave?" is only talk. 9 next to Dale: the drop on the cut, and the whole wave (eight beats, the second angle comes on the fifth)
n = int((S[10] - S[9]) * sr); song = librosa.load(str(ROOT / "sounds/songs/mortalsfunk.mp3"), sr=sr, mono=False, offset=35.285, duration=n / sr)[0] * 0; m = min(song.shape[1], n); e = np.ones(m); e[-90:] = np.linspace(1, 0, 90); i = int(S[9] * sr); x[:, i:i + m] += song[:, :m] * e * .34; put(S[9], (nrm(bp(nz(n), 60, 500)) + .5 * nrm(bp(nz(n), 500, 5200))) * edge(n, .006), .050)
# --- 10 he rides past; they hear something; the radio asks too
for z in range(2): gull(S[10] + L[10][2]["end"] + .08 + z * .30, .018, .26, 1200., .7)
pencil(S[10] + .1, .7, .028); q = L[10][3]; i0, i1 = int((S[10] + q["start"] - .02) * sr), int((S[10] + q["end"] + .06) * sr); y = one(bp(x[0, i0:i1] * 0 + v[i0:i1], 480, 2700, 3)); y = np.tanh(y * 2.4) * .8; keep = v[i0:i1]; x[:, i0:i1] += (y * np.abs(keep).max() * .62 - keep) * edge(i1 - i0, .012)
for z in (q["start"] - .13, q["end"] + .05): n = int(.09 * sr); put(S[10] + z, one(bp(nz(n), 900, 3600)) * edge(n, .004), .055, .25)
n = i1 - i0; put(S[10] + q["start"] - .04, one(bp(nz(n), 900, 3200)) * edge(n, .01), .016, .25)
# --- 11 the spray arrives like rain, with a fish in it
roar(11, 12, .046, .018); roar(12, 13, .016, .012); wind(11, 13, .007)
n = int((S[12] - S[11] - RAIN) * sr); t = np.arange(n) / sr; en = np.minimum(1, t / .35) * np.interp(t, [0, 1.7, 2.6, 9], [1, 1, .18, .08]); put(S[11] + RAIN, nrm(bp(nz(n), 1400, 9000)) * en, .034)
for z in range(70): put(S[11] + RAIN + 2.0 * rng.random(), (lambda k: one(bp(nz(k), 900, 5200)) * np.exp(-np.arange(k) / sr * 180))(int(.03 * sr)), .03 + .04 * rng.random(), rng.random() * 1.4 - .7)
h = S[11] + L[11][0]["end"] + .42; slap(h, .42, -.2); splash(h, .10, -.2, .12, 500, 3000)
for z in range(7): slap(h + .42 * (z + 1) * .98, .15 * .80 ** z, -.2)
# --- 12 the score, and the red tab
c = L[12][2]; PULL = S[12] + c["end"] + .62
for z in range(5): splash(S[12] + .02 + z * .21, .060, .6 - .09 * z, .16, 300, 2600)
for z in range(9): tick(S[12] + .3 + z * .33 + .1 * rng.random(), .020, 900. + 500 * rng.random(), .4)
pencil(S[12] + L[12][0]["end"] + .42, .30, .034); cloth(PULL - .34, .040, .4, .2); tick(PULL - .03, .12, 1500., .4)
n = int(.55 * sr); t = np.arange(n) / sr; put(PULL, one(bp(nz(n), 500, 8200)) * np.minimum(1, t / .003) * np.exp(-t * 7), .46, .3); thud(PULL + .01, .34, .3, 120.); rubber(PULL + .05, .22, 260, 520, .11, .3)
for z in range(3): rubber(PULL + .62 + z * .33, .15, 340 + 40 * z, 300 + 40 * z, .026, .35)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
