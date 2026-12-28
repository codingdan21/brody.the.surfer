"""Sound of "Let's give it ten minutes" (26 Dec 2026): python3 tools/mix_ten.py OUT.wav
Voices, the sea, small honest noises. One burst of music, only next to Jo on her wave: Glowing (Netrum & Halvorsen, NCS, 107), "Now look at you just killing it". It is cut off dead when we are back at the railing.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
# No songs any more (Daniel, 28 Dec 2026, 12:22: "Please leave out the songs, they are annoying"): the song line below is multiplied by 0
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-ten-minutes"; rng = np.random.default_rng(11)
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
surf(0, 5, .020); surf(5, 6, .017); surf(6, 8, .020); surf(8, 9, .012, .4); surf(9, 10, .026); surf(11, 12, .026); surf(18, 19, .020)
for z in range(3): step(S[0] + .02 + z * .22, .10, .5)                                # flip-flops
cloth(S[1] + L[1][0]["start"] - .10, .035, .4); cloth(S[2] + .02, .035, .3)
# the ticket: paper out of the pad, a slap on the glass, a pat; then the pen again
def slap(at, vol): n = int(.12 * sr); t = np.arange(n) / sr; put(at, one(bp(nz(n), 500, 6000)) * np.exp(-t * 70) + .7 * np.sin(2 * np.pi * (170 * t - 250 * t * t)) * np.exp(-t * 34), vol, .05)
cloth(S[5] + .02, .06, .3, .24); slap(S[5] + .31, .55); slap(S[5] + .50, .24)
for z in range(7): n = int(.055 * sr); put(S[5] + 1.12 + z * .125 + .03 * rng.random(), one(bp(nz(n), 2200, 8000)) * np.sin(np.linspace(0, np.pi, n)), .030, .15)   # he writes the next one
step(S[5] + 1.45, .035, .5); step(S[5] + 1.66, .035, .5); step(S[5] + 1.78, .030, .7); step(S[6] + .04, .05, -.3)   # both turn round
g0 = S[7] + L[7][0]["end"]
for z in range(6): step(g0 + .02 + z * .25, .10 * .88 ** z, .3 + .1 * z)
# from the sea: her paddling is close, the two are far away
for z in range(int((S[9] - S[8]) / .45)): splash(S[8] + .08 + z * .449, .12, .35 * (-1) ** z, .24, 380, 3400)
k = [L[8][0], L[8][1]]; i0, i1 = int((S[8] + k[0]["start"] - .05) * sr), int((S[8] + k[1]["end"] + .15) * sr); y = v[i0:i1]; x[:, i0:i1] += -y + .92 * (.72 * y + .28 * bp(y, 300, 3200))   # a little further away, still clear
# Jo on her wave, and later old Walt on his longboard: for one bar each it is a surf film. The same bar both times, that is the joke
def film_bar(k, frm):
    song = librosa.load(str(ROOT / "sounds/songs/glowing.mp3"), sr=sr, mono=False, offset=frm, duration=float(S[k + 1] - S[k]))[0] * 0; m = song.shape[1]; e = np.ones(m); e[:240] = np.linspace(0, 1, 240); e[-200:] = np.linspace(1, 0, 200); i = int(S[k] * sr); m = min(m, N - i); x[:, i:i + m] += song[:, :m] * e[:m] * .50
    n = int((S[k + 1] - S[k]) * sr); put(S[k], nrm(bp(nz(n), 160, 3000)) * edge(n, .004), .028)
film_bar(10, 47.670); film_bar(12, 47.670)   # the same line for both: "Now look at you, just killing it"
for a, d in ((S[9] + .1, 2.0), (S[11] + .55, 2.2)):                                   # far behind them a wave breaks, nobody hears it
    n = int(d * sr); q = np.arange(n) / n; put(a, nrm(bp(nz(n), 90, 1200)) * np.sin(np.pi * q) ** 2, .024)
# evening: the sea has stopped
n = int((S[18] - S[13]) * sr); t = np.arange(n) / sr; put(S[13], nrm(bp(nz(n), 260, 1300)) * (.4 + .35 * np.sin(2 * np.pi * .21 * t)) * edge(n), .008)
n = int(.36 * sr); t = np.arange(n) / sr; f = np.interp(t, [0, .36], [700, 2300]); zp = np.sign(np.sin(2 * np.pi * np.cumsum(np.interp(t, [0, .36], [70, 190])) / sr)); put(S[13] + .06, one(bp(zp * .5 + .5 * nz(n) * (zp > 0), 900, 7000)) * np.sin(np.pi * t / .36) ** .6, .085, -.2)   # his zip
cloth(S[13] + L[13][0]["end"] + .05, .05, -.2, .35); cloth(S[13] + L[13][0]["end"] + .18, .045, .3, .35)
def quack(at, vol, f0=300.):
    n = int(.17 * sr); t = np.arange(n) / sr; f = f0 * (1.12 - 1.1 * t); ph = 2 * np.pi * np.cumsum(f) / sr; s = sum(np.sin(h * ph) / h ** .35 for h in range(1, 24)); y = bp(s, 900, 1500, 1) + .7 * bp(s, 2200, 3100, 1); put(at, one(y) * np.sin(np.pi * np.minimum(1, t / .17)) ** .5, vol, .05)
def snore(at, vol, up=True):   # Moss, asleep on his board
    n = int((.85 if up else .7) * sr); t = np.arange(n) / sr; T0 = n / sr; f = 27 + 7 * t / T0; pl = np.maximum(0, np.sin(2 * np.pi * np.cumsum(f) / sr)) ** 6; y = bp(nz(n), 260, 1500) * (pl if up else .25 + .12 * pl) + (.5 * lp(nz(n), 420) * pl if up else 0); put(at, one(y) * np.sin(np.pi * t / T0) ** .9, vol, .12)
snore(S[14] + .10, .07); snore(S[15] + .06, .36); snore(S[15] + 1.02, .13, False)
quack(S[14] + .62, .13); quack(S[15] + 1.22, .34); quack(S[15] + 1.44, .26, 285.)
for z in range(3): step(S[16] + .02 + z * .20, .10, .5, .8)
for z in range(6): splash(S[16] + .5 + .37 * z + .1 * rng.random(), .018, .5, .06, 1500, 6000)   # she drips
for k in (5, 10, 12, 15, 18): surf(k, k + 1, .040)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
