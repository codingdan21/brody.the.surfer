"""Sound of Never take the first wave (28 Dec 2026): python3 tools/mix_first.py OUT.wav
Two places, two worlds. OUT (the two with the sandwich): small water, a gull, the beach far away, the big ones only as a thud behind their backs. IN (Brody): loud, close, everything at once.
Under water: nearly nothing. Voices from ten metres away sound like ten metres away.
No song (Daniel, 28 Dec, 12:22: "Please leave out the songs, they are annoying")."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; out = sys.argv[1]; film = "m-first-wave"; rng = np.random.default_rng(28)
with sync_playwright() as p: ep = make.browser(p).evaluate("n=>load(n)", film)
plan, v0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); L = [q["lines"] for q in plan]; S_, S, L = S, S[1:], L[1:]   # shot 0 is the new opening (28 Dec, 15:07); all numbers below count from the old first shot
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
def lap(k0, k1, vol):   # small water round his belly
    d = S[k1] - S[k0]; n = int(d * sr); t = np.arange(n) / sr
    for c, pan in ((0, -.6), (1, .6)): put(S[k0], nrm(bp(nz(n), 160, 1100) + .4 * bp(nz(n), 1100, 4800)) * (.62 + .38 * np.sin(2 * np.pi * .31 * t + 2 * c)) * edge(n, .015), vol, pan)
    for z in range(int(d / .9)): splash(S[k0] + .2 + z * .9 + .3 * rng.random(), .016 + .012 * rng.random(), rng.random() - .5, .26, 380, 2600)
def bell(at, vol):   # one more friend
    for q, f in enumerate((1318.5, 1760.)): n = int(1.1 * sr); t = np.arange(n) / sr; put(at + .10 * q, (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2.01 * f * t) * np.exp(-t * 6)) * np.exp(-t * 4.2) * np.minimum(1, t / .003), vol, -.1 + .2 * q)
def whoosh(at, d, vol, p0=-.6, p1=.6, lo=260, hi=2600): n = int(d * sr); t = np.linspace(0, 1, n); y = one(bp(nz(n), lo, hi)) * np.sin(np.pi * t) ** 1.5; q = p0 + (p1 - p0) * t; i = int(at * sr); m = min(n, N - i); x[0, i:i + m] += (y * vol * np.minimum(1, 1 - q))[:m]; x[1, i:i + m] += (y * vol * np.minimum(1, 1 + q))[:m]
def hall(k0, k1, vol): n = int((S[k1] - S[k0]) * sr); [put(S[k0], nrm(bp(nz(n), 130, 820) + .28 * bp(nz(n), 820, 2600)) * edge(n, .02), vol, pan) for pan in (-.6, .6)]
def echo(k, q, g=1.):   # every word comes back from the tiles
    i0, i1 = int((S[k] + q["start"]) * sr), int((S[k] + q["end"]) * sr); y = lp(v[i0:i1], 2400)
    for d, a in ((.07, .15), (.15, .10), (.27, .06), (.43, .035)): put(S[k] + q["start"] + d, y, a * g, .5 * (-1) ** int(d * 100))
def ding(at, vol, f=2093.): n = int(1.2 * sr); t = np.arange(n) / sr; put(at, (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 9)) * np.exp(-t * 4.5) * np.minimum(1, t / .002), vol, .3)

IN, OUT = (1, 3, 4, 7, 9, 10, 11), (0, 2, 5, 8, 12)
# ---- how far away is the voice? Gary calls from ten metres (shot 3, 11), in shot 7 we stand next to him
def far(k, j, g=.62, hi=2600):
    q = L[k][j]; i0, i1 = int((S[k] + q["start"] - .02) * sr), int((S[k] + q["end"] + .12) * sr); y = v[i0:i1].copy(); x[:, i0:i1] -= y; z = lp(y, hi) * g; put(S[k] + q["start"] - .02, z, 1., .25)
    for d, a in ((.11, .16), (.23, .09), (.41, .05)): put(S[k] + q["start"] - .02 + d, lp(y, 1500), a, .4 * (-1) ** int(d * 10))
far(3, 0); far(11, 1)
if len(L[10]) > 0: q = L[10][0]; i0, i1 = int((S[10] + q["start"]) * sr), int((S[10] + q["end"]) * sr); y = v[i0:i1].copy(); x[:, i0:i1] -= y; pn = np.linspace(-.55, .45, len(y)); x[0, i0:i1] += y * np.minimum(1, 1 - pn); x[1, i0:i1] += y * np.minimum(1, 1 + pn)   # Dale rides past from left to right
def roar(t0, t1, a, b, lo=60, hi=900, p=1.5):   # a wave that comes closer
    n = int((t1 - t0) * sr); u = np.linspace(0, 1, n); r1 = nz(n)
    for pan in (-.5, .5): put(t0, (nrm(bp(r1, lo, hi)) + .35 * nrm(bp(nz(n), hi, 5200)) * u) * (a + (b - a) * u ** p) * edge(n, .015), 1., pan)
def boom(at, vol=1.):   # it lands on him and on the camera
    n = int(1.5 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (74 * t - 22 * t * t)) * np.exp(-t * 4.2), .62 * vol)
    for pan in (-.6, .6): put(at, one(bp(nz(n), 90, 7000)) * np.minimum(1, t / .006) * (.75 * np.exp(-t * 3.4) + .45 * np.exp(-t * 14)), .78 * vol, pan)
def boomfar(at, vol): n = int(1.6 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (58 * t - 10 * t * t)) * np.exp(-t * 4.5) + .55 * one(lp(nz(n), 700)) * np.minimum(1, t / .03) * np.exp(-t * 3.0), vol); [splash(at + .35 + z * .12, vol * .12 * (1 - z / 9), rng.random() - .5, .3, 500, 3200) for z in range(8)]
def up(at): splash(at, .62, 0, .5, 220, 6000); [splash(at + .06 + z * .07, .20 * (1 - z / 8), rng.random() * 1.4 - .7, .22, 600, 5200) for z in range(7)]
def bub(at, vol, f=420.): n = int(.10 * sr); t = np.arange(n) / sr; put(at, np.sin(2 * np.pi * (f * t + 2600 * t * t)) * np.sin(np.linspace(0, np.pi, n)) ** 1.2, vol, rng.random() - .5)
def inside(k, vol, t0=0., t1=None):
    d = (t1 or S[k + 1] - S[k]) - t0; n = int(d * sr); t = np.arange(n) / sr
    for c, pan in ((0, -.7), (1, .7)): put(S[k] + t0, (nrm(bp(nz(n), 110, 1100)) + .55 * nrm(bp(nz(n), 1100, 7000))) * (.8 + .2 * np.sin(2 * np.pi * .5 * t + 2 * c)) * edge(n, .012), vol, pan)
# OUT without a song: you hear the place. The beach far behind them, small water under three boards, a gull that has nothing to do
def hollow(at, vol, pan=0., f=150.): n = int(.22 * sr); t = np.arange(n) / sr; put(at, (np.sin(2 * np.pi * (f * t - 90 * t * t)) + .5 * one(bp(nz(n), 250, 900))) * np.minimum(1, t / .006) * np.exp(-t * 19), vol, pan)
def calm(k, vol=1., seed=1):
    r = np.random.default_rng(seed); d = S[k + 1] - S[k]; surf(k, k + 1, .010 * vol, .8); n = int(d * sr); t = np.arange(n) / sr; put(S[k], nrm(bp(nz(n), 300, 1400)) * (.6 + .4 * np.sin(2 * np.pi * .17 * t + seed)) * edge(n, .03), .0045 * vol)
    for z in range(int(d / .62)): hollow(S[k] + .15 + z * .62 + .35 * r.random(), (.030 + .030 * r.random()) * vol, r.random() * 1.4 - .7, 120 + 70 * r.random())
for k in OUT: calm(k, .8 if k == 2 else 1., k + 1)
gull(S[0] + .05, .028, .30, 1050., .6); gull(S[5] + 1.15, .030, .36, 980., -.6); gull(S[8] + 1.9, .026, .30, 1120., .7); gull(S[8] + 6.55, .024, .34, 1000., -.7); gull(S[12] + 2.75, .032, .38, 960., .6)
# 0 three men, small water
boom(0., .80)   # 00 the wave takes the man before him. His board breaks
for z in range(2): tick(.05 + z * .09, .30, 900. - 200 * z); thud(.05 + z * .09, .34, .1, 170.)
splash(.30, .30, .3, .5, 260, 5200); splash(.62, .22, -.3, .4, 300, 4600); [splash(S[0] + .02 + z * .16, .07 * (1 - z / 5), rng.random() - .5, .28, 500, 3600) for z in range(5)]
hollow(S[0] + .55, .10, -.1, 170.); hollow(S[0] + .72, .06, -.2, 150.); splash(S[0] + 1.10, .035, .4, .25, 400, 2400); splash(S[0] + 1.75, .030, -.2, .25, 400, 2400)   # half a board knocks on Kevin, then the trunks
lap(0, 1, .016); 
a, b = L[0]; splash(S[0] + b["end"] + .10, .16, 0, .35, 240, 3200)
# 1 he goes for it
roar(S[1], S[2], .03, .20)
for z in range(int((S[2] - S[1]) / .37)): splash(S[1] + .05 + z * .37, .16 + .02 * z, -.4 if z % 2 else .4, .26, 300, 4200)
# 2 perfect. And then it has left
T0 = S[2]; n = int(2.1 * sr); u = np.linspace(0, 1, n); [put(T0, (nrm(bp(nz(n), 90, 900)) + .6 * nrm(bp(nz(n), 900, 5200)) * (1 - u)) * (1 - u) ** 2.0 * edge(n, .01), .17, pan) for pan in (-.5, .5)]; lap(2, 3, .014)
for z in range(9): bub(T0 + 1.45 + z * .17 + .05 * rng.random(), .035, 300 + 60 * z)
# 3 the second one
lap(3, 4, .022); a, b = L[3]; H = S[4]; roar(S[3] + a["end"], H, .015, .30, p=2.2)
# 4 slow motion: low, long, heavy
d = S[5] - S[4]; n = int(d * sr); t = np.arange(n) / sr; u = t / d
for pan in (-.6, .6): put(S[4], nrm(lp(nz(n), 420)) * (.55 + .45 * np.sin(np.pi * u) ** 2) * edge(n, .01), .17, pan); put(S[4], nrm(bp(nz(n), 420, 3600)) * (.35 + .65 * u) * edge(n, .01), .050, pan)
put(S[4], np.sin(2 * np.pi * np.cumsum(np.linspace(92, 31, n)) / sr) * np.minimum(1, t / .02) * (1 - .4 * u), .34); boom(S[4] + .0, .42); whoosh(S[4] + .55, 1.1, .20, -.7, .7, 120, 900)
# 5 nothing has happened. Where did he go?
boomfar(S[5] - .10, .30); lap(5, 6, .016); splash(S[5] + .55, .10, 0, .3, 260, 1800)
# 6 under water
n = int((S[7] - S[6]) * sr); t = np.arange(n) / sr; [put(S[6], nrm(lp(nz(n), 170)) * (.8 + .2 * np.sin(2 * np.pi * .7 * t + c)) * edge(n, .012), .085, pan) for c, pan in ((0, -.6), (2, .6))]; put(S[6], np.sin(2 * np.pi * 47 * t) * edge(n, .05), .05)
for z in range(22): bub(S[6] + .1 + z * .098 + .06 * rng.random(), .030 + .03 * rng.random(), 240 + 420 * rng.random())
# 7 up. How many are there?
up(S[7] + .02); a, b, c, d = L[7]; P = .12; G1a, G1b, G2a, G2b = b["start"] - P, c["start"] - P, d["start"] - P, d["end"] + .22
for t0, t1, vv in ((0, G1a, .055), (G1a, G1b, .014), (G1b, G2a, .055), (G2a, G2b, .020), (G2b, S[8] - S[7], .055)): inside(7, vv, t0, t1)
HIT = S[7] + d["end"] + .98; roar(S[7] + G2a, HIT, .02, .30, p=2.0); boom(HIT, .95)
# 8 the sandwich
lap(8, 9, .016); a, b, c, d, e = L[8]; B1, B2 = S[8] + b["end"] + .30, S[8] + d["end"] + .78; boomfar(B1, .42); boomfar(B2, .46); cloth(S[8] + .12, .05, -.4); cloth(S[8] + .55, .05, -.3); cloth(S[8] + b["start"] + .10, .05, .1); whoosh(B1 + .1, 1.1, .035, -.6, .6, 500, 2600)
for z in range(3): grit(B1 + .95 + z * .24, .06, .06, .35)
grit(S[8] + e["end"] + .42, .10, .09, .35); splash(S[8] + d["start"] - .42, .10, 0, .35, 300, 2200)
# 9 one second
up(S[9] + .02); a = L[9][0]; HIT = S[9] + a["end"] + .34; inside(9, .055, 0, a["end"] + .34); roar(S[9] + .1, HIT, .03, .30, p=1.8); boom(HIT, 1.0)
# 10 the seventh is Dale's
d = S[11] - S[10]; g0, g1 = L[10][0]["start"], L[10][1]["end"]; roar(S[10], S[10] + g0 + .15, .05, .13); roar(S[10] + g0 + .15, S[10] + g1, .075, .055); roar(S[10] + g1, S[11], .06, .03); inside(10, .016); up(S[10] - .02)
# 11 nothing. And then he stands up
lap(11, 12, .010); b = L[11][1]; U = S[11] + b["end"] + .55
for z in range(16): splash(U + .05 + z * .055, .13 * np.sin(np.pi * (z + .5) / 16), rng.random() - .5, .24, 300, 4600)
for z in range(9): n = int(.06 * sr); t = np.arange(n) / sr; f0 = 900 + 800 * rng.random(); put(U + 1.0 + z * .15 + .06 * rng.random(), np.sin(2 * np.pi * (f0 * t + 6000 * t * t)) * np.exp(-t * 60), .035, rng.random() - .5)
# 12 twenty minutes later
lap(12, 13, .016); b = L[12][1]; splash(S[12] + b["end"] + .85, .12, 0, .35, 240, 3200)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
S = S_
for i in range(len(plan)): y = x[:, int(S[i] * sr):int(S[i + 1] * sr)]; print(i, f"{S[i]:.2f}", plan[i]["frames"], "dB", round(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9), 1), "peak", round(float(np.abs(y).max()), 2))
