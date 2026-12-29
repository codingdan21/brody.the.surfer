"""Sound of "Please wait your turn" (29 Dec 2026), made like tools/mix_beach.py: python3 tools/mix_line.py OUT.wav
Voices, quiet water, and one joke instrument: the hollow knock of board against board. No music: the dry talk carries it."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = sys.argv[2] if len(sys.argv) > 2 else "m-line"; rng = np.random.default_rng(7)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]
v = librosa.resample(np.asarray(v0, float), orig_sr=make.SR, target_sr=sr)[:N]; x = np.zeros((2, N)); v = v.copy()
I = lambda k, n=0: float(S[k] + L[k][n]['start']); O = lambda k, n=0: float(S[k] + L[k][n]['end'])
far = sosfilt(butter(1, 2600, 'lowpass', fs=sr, output='sos'), v)
for n in range(3): i0, i1 = int((I(9, n) - .1) * sr), int((O(9, n) + .4) * sr); v[i0:i1] = .80 * (.6 * v[i0:i1] + .4 * far[i0:i1])   # from above: he calls from below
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
# shots: 0 the question, 1 from above, 2 Dale close, 3 in line, 4 the wave, 5 once round, 6 who is last, 7 from above, 8 the next one, 9 the day, 10 his turn, 11 what they see, 12 when do you open, 13 the morning
def wind(at, d, vol):   # high above the beach: only wind, comes up with the camera and is gone with the cut
    n = int(d * sr); q = np.arange(n) / n; e = np.clip((q - .15) / .5, 0, 1) ** 1.5 * np.minimum(1, (1 - q) * n / (.02 * sr))
    for c, pan in ((0, -.5), (1, .5)): put(at, nrm(bp(nz(n), 140, 620) * (.7 + .3 * np.sin(2 * np.pi * .7 * q * d + c))) * e, vol, pan)
def arrive(at, pan, vol=.62, f=1., k0=5):
    for k in range(k0): splash(at - .9 + k * .18, .05 + .025 * k, pan * (1.6 - .15 * k) if abs(pan) < .6 else pan)
    bonk(at, vol, pan, f)
def dom(at, n, vol=.40, dt=.09, f0=.84, step=.05):   # one board after the other: the line moves
    for k in range(n): put(at + dt * k, knock(vol * .90 ** k, 0, f0 + step * (k * 5 % 7))[0], 1, -.5 + min(1, k / max(1, n - 1)) * 1.0)
arrive(S[0] + .45, .2); wind(S[1], S[2] - S[1], .030)
# 3 he gets into line: knock. Then he waves at the horizon
arrive(S[3] + .55, .35, .62, 1.0, 5); splash(I(3, 2) - .15, .05, .4, .16, 900, 4000)
# 4 Brody paddles with his hands, Dale taps him on the shoulder, the wave goes
for k in range(3): splash(S[4] + .26 + k * .17, .085, -.2, .18, 420, 3000)
for k in range(2): n_ = int(.06 * sr); tt = np.arange(n_) / sr; put(I(4, 0) + .10 + .42 * k, (np.sin(2 * np.pi * 210 * tt) + .5 * bp(nz(n_), 300, 1500)) * np.exp(-tt * 75), .20, 0)
U = I(4, 1) + .10 - float(S[4]); n = int(5.6 * sr); q = np.arange(n) / sr; e = np.exp(-((q - U) / .42) ** 2) * .5; put(S[4], nrm(lp(nz(n), 170)) * e, .16)
r = np.clip((q - U - .25) / .5, 0, 1) ** 1.4 * np.exp(-np.clip(q - U - .95, 0, 9) * 1.15)
for c, pan in ((0, -.35), (1, .35)): y = nz(n); put(S[4], nrm(bp(y, 90, 900)) * r, .098, pan); put(S[4], nrm(bp(y, 1200, 6500)) * r ** 1.5, .046, pan)
# 5 once round
for k in range(7): splash(S[5] + .04 + k * .21, .12, .5 * np.sin(k * .9), .22, 400, 3500)
for k in range(3): splash(S[5] + .78 + k * .17, .07, -.2, .18, 350, 2600)
# 6 one after the other
bonk(S[6] + .30, .55, -.1, .95); g0 = I(6, 0) - .15
for k in range(6): splash(g0 - .42 + k * .07, .10, .5 - .04 * k, .16, 350, 3000)
bonk(g0, .55, .25, .88); h1 = I(6, 2) - .20
for k in range(5): splash(h1 - .85 + k * .17, .06 + .015 * k, .7 - .06 * k, .20, 450, 3400)
m1 = O(6, 3) + .02; m2 = I(6, 4) + .05; dom(m1 + .16, 4, .46)
for k in range(4): splash(m1 + .02 + .11 * k, .08, .3 - .1 * k, .18, 450, 3200); splash(m2 - .65 + .17 * k, .08, .8 - .1 * k, .2, 450, 3200)
dom(m2 + .28, 4, .46, .09, .90)
# 7 from above: more and more knocks, then only wind
for k, u in enumerate((.06, .20, .33, .45, .56, .66, .75, .83, .90, .97, 1.04, 1.11, 1.18, 1.26, 1.35)): put(S[7] + u, knock(.32 * (1 - .05 * k), 0, .86 + .045 * (k * 5 % 9))[0], 1, .5 * np.sin(k * 2.4))
wind(S[7], S[8] - S[7], .036)
# 8 the next one. All of them point backwards at the same time
arrive(S[8] + .55, .45, .60, 1.04); n_ = int(.20 * sr); put(I(8, 1) - .04, bp(nz(n_), 500, 2600) * np.sin(np.linspace(0, np.pi, n_)) ** 2, .07, 0)
# 9 next, next, next: he goes, and the whole line moves up
for n_ in range(3):
    a = I(9, n_) + .30; dom(a + .16, 12, .42, .06, .84); splash(a + .02, .16, .1, .3, 350, 3200)
    for k in range(6): splash(a + .12 + .13 * k, .10 * (1 - .13 * k), .1, .22, 420, 3600)
# 10 to 12 evening. 11: nothing at all. One drop
def drop(at, vol, pan=0., f=880.): n = int(.22 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (f * t + 900 * t * t)) * np.exp(-t * 26) * np.minimum(1, t / .003), vol, pan)
drop(S[11] + .95, .16, .4); drop(S[11] + 1.10, .07, .4, 990.)
for k in range(6): splash(O(12, 1) + .50 + .16 * k, .10 * (1 - .10 * k), .3 + .1 * k, .22, 400, 3200)
def cricket(a, b, vol, pan):   # night, very quiet
    t0 = a
    while t0 < b:
        for k in range(3): n = int(.035 * sr); t = np.arange(n) / sr; put(t0 + .055 * k, np.sin(2 * np.pi * 4300 * t) * np.sin(np.pi * t * sr / n) ** 2, vol * min(1, (t0 - a) / .5 + .2) * min(1, (b - t0) / .4), pan)
        t0 += .42
cricket(O(12, 1) + 1.0, S[13] + .55, .030, -.4)
def gull(at, vol, d=.30, f=1180., pan=.5): n = int(d * sr); t = np.arange(n) / sr; w = 2 * np.pi * np.cumsum(f * (1 + .35 * np.sin(np.pi * t / d) - .25 * t / d)) / sr; put(at, (np.sin(w) + .5 * np.sin(2 * w) + .3 * np.sin(3 * w)) * np.sin(np.pi * t / d) ** .7, vol, pan)
gull(S[13] + .50, .035); gull(S[13] + .84, .028, .26, 1120.)
for k in range(2): splash(S[13] + .80 + .18 * k, .06 + .02 * k, .8, .2)
x[:, -240:] *= np.linspace(1, 0, 240); wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
db = lambda y: round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1)
for i in range(len(plan)): print(i, f"{S[i]:.2f}", plan[i]["frames"], db(x[:, int(S[i] * sr):int(S[i + 1] * sr)]), [(l["text"][:22], round(l["start"], 2), round(l["end"], 2)) for l in L[i]])
print("total", round(float(S[-1]), 2))
