"""Sound of "Everyone's a judge" (27 Dec 2026): python3 tools/mix_judge.py OUT.wav
Voices, the sea, cardboard. One burst of music: la playa (NCS, 130 bpm). It rises while Brody hands over the cards, drops when he walks to the sea, and is dead the moment his own leash stops him.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-judge"; rng = np.random.default_rng(23)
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
FALL, FLY1, TRIP, LAND = 1.22, 1.78, .92, 1.26
# the waves are close, the beach is far from them
for k in (0, 2): n = int((S[k + 1] - S[k]) * sr); put(S[k], nrm(bp(nz(n), 90, 1100) + .5 * bp(nz(n), 1100, 6500)) * edge(n, .012), .085)
splash(S[0] + FALL + .30, .85, .1, .75, 180, 5200); splash(S[0] + FALL + .42, .35, -.3, .5)
surf(1, 2, .019); surf(3, 6, .019); surf(6, 7, .026); surf(7, 11, .015)
a, b, c = L[1]; paper(S[1] + a["start"] - .36, .10); paper(S[1] + c["start"] - .46, .11); slap(S[1] + c["start"] - .14, .10, .2)
paper(S[3] + L[3][1]["start"] - .34, .10)
# Dale flies past: the canvas flaps, from the left to the right; then the sand
n = int((FLY1 - .05) * sr); t = np.linspace(0, 1, n); fl = one(bp(nz(n), 180, 2400)) * (.45 + .55 * np.abs(np.sin(2 * np.pi * 9.5 * t * (FLY1 - .05)))) * np.sin(np.pi * np.clip(t * .96 + .02, 0, 1)) ** .8
i = int((S[4] + .03) * sr); x[0, i:i + n] += fl * .15 * (1 - t); x[1, i:i + n] += fl * .15 * (.25 + .75 * t)
thud(S[4] + FLY1, .62, .3); grit(S[4] + FLY1 + .02, .55, .16, .35); cloth(S[4] + FLY1 + 1.45, .06, .5, .4); paper(S[4] + L[4][1]["start"] - .34, .10)
for z in range(3): cloth(S[4] + L[4][2]["start"] + .05 + .19 * z, .016, .5, .10)
grit(S[5] + .10, .30, .05); d5 = L[5][3]; cloth(S[5] + d5["start"] - .05, .06, .1, .2); slap(S[5] + d5["start"] + .16, .10, .0)
# la playa: the riser under the end of "Hold these.", the drop on the cut, dead at the leash
DROP = 14.775; RISE = min(.80, S[6] - (S[5] + d5["end"]) + .12); m0, m1 = S[6] - RISE, S[7] + TRIP
song = librosa.load(str(ROOT / "sounds/songs/laplaya.mp3"), sr=sr, mono=False, offset=DROP - RISE, duration=float(m1 - m0))[0]; m = song.shape[1]; e = np.ones(m); r = int(RISE * sr); e[:r] = np.linspace(.15, .9, r); e[-90:] = np.linspace(1, 0, 90)
duck = np.ones(m); vo = np.abs(v[int(m0 * sr):int(m0 * sr) + m]); vo = np.pad(vo, (0, m - len(vo))); k = int(.12 * sr); lv = np.convolve(vo, np.ones(k) / k, "same"); duck = 1 - .52 * np.clip(lv / .03, 0, 1)
i = int(m0 * sr); m = min(m, N - i); x[:, i:i + m] += song[:, :m] * (e * duck)[:m] * .40
for z in range(6): step(S[7] + .02 + z * .152, .06, 0, .7)
n = int(.10 * sr); t = np.arange(n) / sr; put(S[7] + TRIP - .015, np.sin(2 * np.pi * (520 * t - 1500 * t * t)) * np.exp(-t * 42), .20, -.1)   # the leash is tight
thud(S[7] + LAND, .80, 0, 96.); grit(S[7] + LAND + .02, .62, .24); thud(S[7] + TRIP + .52, .30, -.35, 150.); grit(S[7] + TRIP + .54, .3, .07, -.4)
q = S[8] + L[8][0]["start"]; paper(q - .44, .10, .1); slap(q - .16, .12, .25)
grit(S[9] + .12, .4, .05); g0 = S[10] + L[10][0]["end"] + .10; cloth(g0 + .10, .035, -.1, .4); cloth(g0 + .50, .07, .1, .16); slap(g0 + 1.05, .06, -.3)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1))
