"""Sound of "Surfing in my dreams / in real life", second version (26 Dec 2026): python3 tools/mix_dreams.py - OUT.wav [FILM]
A dream = a soft chord that opens slowly and is cut off dead on the hard cut; real life = almost nothing.
The perfect wave: Down For Anything (Daniel Levi, NCS, 103) breathes under the dream and drops exactly on the cut to real life, when Gary gets the wave. It stops dead when Brody turns round.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md). Credit: @nocopyrightsounds #ncs."""
import sys, threading, http.server, functools, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
sr = 48000; src, out = sys.argv[1:3]; film = sys.argv[3] if len(sys.argv) > 3 else "m-in-my-dreams"; rng = np.random.default_rng(5)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(ROOT))); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto(f"http://127.0.0.1:{srv.server_port}/web/index.html"); g.wait_for_function("!!window.frame"); ep = g.evaluate("n=>load(n)", film); b.close()
plan, voice0 = make.plan_audio(ep); F = np.cumsum([0] + [q["frames"] for q in plan]); S = F / 30; N = int(F[-1] * sr / 30); at = [int(f * sr / 30) for f in F]
print("shots", [round(float(s), 3) for s in S])
if src == "-": v = librosa.resample(np.asarray(voice0, float)[:int(F[-1] / 30 * make.SR)], orig_sr=make.SR, target_sr=sr); v = np.stack([v, v])
else: v = librosa.load(src, sr=sr, mono=False)[0]; v = v if v.ndim == 2 else np.stack([v, v])
x = np.zeros((2, N)); v = v[:, :N]; x[:, :v.shape[1]] += v
bp = lambda y, lo, hi: sosfilt(butter(2, [lo, hi], "bandpass", fs=sr, output="sos"), y)
lp = lambda y, hi, o=2: sosfilt(butter(o, hi, "lowpass", fs=sr, output="sos"), y)
rms = lambda y: 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
def put(t, y, vol=1., pan=0.):
    i = int(t * sr); y = np.atleast_2d(y); y = np.vstack([y[0] * (1 - max(0, pan)), y[-1] * (1 + min(0, pan))]); y = y[:, :max(0, N - i)]; x[:, i:i + y.shape[1]] += y * vol
note = lambda n: 440 * 2 ** ((n - 69) / 12)
ir = rng.normal(size=(2, int(1.8 * sr))) * np.exp(-np.arange(int(1.8 * sr)) / sr * 3.4); ir = np.stack([bp(q, 300, 6000) for q in ir]); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
def dream(sec, chord, root, bright=1.):
    n = int(sec * sr); t = np.arange(n) / sr; y = np.zeros((2, n))
    for k, c in enumerate(chord):
        for d, pan in ((-.06, .8), (.0, .5), (.07, .2)):
            f = note(c + d); s = 2 * ((t * f + rng.random()) % 1) - 1; y[0] += s * pan; y[1] += s * (1 - pan)
    dark, open_ = np.stack([lp(q, 520, 2) for q in y]), np.stack([lp(q, 1900 * bright, 2) for q in y]); k = np.minimum(1, t / max(.5, sec)) ** 1.3; y = dark * (1 - k) + open_ * k
    y *= .55 + .45 * np.minimum(1, t / .5); y += np.sin(2 * np.pi * note(root) * t) * 1.1 * np.minimum(1, t / .02)
    boom = np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-t * 14)) / sr) * np.exp(-t * 2.6) * 3.2; y += boom
    for i in range(9):   # a few glittering notes, like light on water
        a = rng.random() * max(.05, sec - .3); m = int(a * sr); c = note(chord[i % len(chord)] + 24); q = np.arange(n - m) / sr; s = np.sin(2 * np.pi * c * q) * np.exp(-q * 5) * .35; w = rng.random(); y[0, m:] += s * w; y[1, m:] += s * (1 - w)
    wet = np.stack([fftconvolve(y[i], ir[i])[:n] for i in (0, 1)]); y = y * .75 + wet * .55; e = np.ones(n); e[:240] = np.linspace(0, 1, 240); e[-180:] = np.linspace(1, 0, 180)
    return y * e / np.sqrt((y ** 2).mean())
def water(sec, vol):
    n = int(sec * sr); t = np.arange(n) / sr; y = np.stack([bp(rng.normal(size=n), 250, 1500) for _ in (0, 1)]); y *= .55 + .45 * np.sin(2 * np.pi * .55 * t + 1) * np.sin(2 * np.pi * .23 * t); e = np.minimum(1, np.minimum(t, sec - t) / .01); return y / np.sqrt((y ** 2).mean()) * e * vol
sec = lambda i: (F[i + 1] - F[i]) / 30
PAD = .070
# the first picture: the song from the wave, loud and warm; then the hard cut to an engine
o = librosa.load(str(ROOT / "sounds/songs/downforanything.mp3"), sr=sr, mono=False, offset=37.440, duration=sec(0))[0]; o[:, -150:] *= np.linspace(1, 0, 150); put(0, o, .30); put(0, water(sec(0), .02))
for i, ch, root in ((5, (54, 57, 61, 68), 42), (9, (52, 56, 59, 66), 40)): put(S[i], dream(sec(i), ch, root) * PAD)
L = [q["lines"] for q in plan]
def hum(n0, y): return y / (np.abs(y).max() + 1e-9)
def step(at, vol, pan=0., f=1.):   # a bare foot on sand
    n = int(.16 * sr); t = np.arange(n) / sr; put(at, hum(0, bp(rng.normal(size=n), 260 * f, 2400 * f)) * np.sin(np.pi * np.minimum(1, t / .16)) ** 2, vol, pan)
def splash(at, vol, pan=0., d=.22, lo=420, hi=3800):
    n = int(d * sr); t = np.arange(n) / sr; put(at, hum(0, bp(rng.normal(size=n), lo, hi)) * np.minimum(1, t / .008) * np.exp(-t * 16), vol, pan)
def cloth(at, vol, pan=0., d=.22):
    n = int(d * sr); put(at, hum(0, bp(rng.normal(size=n), 700, 3000)) * np.sin(np.linspace(0, np.pi, n)) ** 2, vol, pan)
# the perfect wave: chord and song together, the song like from far away; on the cut it is there. DROP = the bass comes in
DROP, a, b = 37.440, sec(16), float(S[21] - S[17]); song = librosa.load(str(ROOT / "sounds/songs/downforanything.mp3"), sr=sr, mono=False, offset=DROP - a, duration=a + b + .1)[0]; k = int(a * sr); n = int((a + b) * sr); song = song[:, :n].copy()
far = np.stack([lp(q, 700, 2) for q in song]); w = np.ones(n); w[:k] = np.linspace(0, 1, k) ** 3 * .55; song = far * (1 - w) * .8 + song * w; song[:, :k] *= np.linspace(.15, .8, k); song[:, -150:] *= np.linspace(1, 0, 150)
d = dream(sec(16), (49, 56, 59, 64), 37, 1.5) * PAD; d *= 1 - .5 * np.linspace(0, 1, d.shape[1]); put(S[16], d); put(S[16], song, .50)
roar = np.stack([bp(rng.normal(size=int((S[20] - S[17]) * sr)), 180, 2600) for _ in (0, 1)]); roar /= np.sqrt((roar ** 2).mean()); q = np.ones(roar.shape[1]) * .5; q[int((S[18] - S[17]) * sr):] = 1.; put(S[17], roar * q, .022)   # the wave itself
# real life
def idle(s, e0=1.): t = np.arange(int(s * sr)) / sr; y = bp(np.sign(np.sin(2 * np.pi * np.cumsum(np.interp(t, [0, 1.0, 1.1], [34 * e0, 27, 27])) / sr + .8 * np.sin(2 * np.pi * 6.7 * t))) + .25 * rng.normal(size=t.size), 45, 420); return y / np.abs(y).max() * np.minimum(1, np.minimum(t, s - t) / .01)
put(S[1], idle(float(S[5] - S[1]), 1.5), .070, -.3)                         # his engine is running
n = int(.30 * sr); t = np.arange(n) / sr; f = 2450 + 130 * np.sin(2 * np.pi * 21 * t) - 700 * t; put(S[1] + .74, (np.sin(2 * np.pi * np.cumsum(f) / sr) + .4 * np.sin(4 * np.pi * np.cumsum(f) / sr)) * np.sin(np.pi * t / .30) ** 1.5, .032, -.1)   # old brakes
cloth(S[4] + L[4][0]["start"] - .10, .05, .1)
put(S[6], water(float(S[9] - S[6]), .016))
for z in range(30): cloth(S[7] + .16 + .06 + .34 * rng.random(), .055, rng.random() * 1.4 - .7, .20)   # thirty wet sleeves
splash(S[7] + .30, .06, -.4); splash(S[7] + .42, .05, .5)
def room(s): n = int(s * sr); y = lp(rng.normal(size=n), 420); y = y / np.sqrt((y ** 2).mean()); t = np.arange(n) / sr; return y * np.minimum(1, np.minimum(t, s - t) / .01)
put(S[10], room(float(S[13] - S[10])), .0065)
def clink(f): t = np.arange(int(.7 * sr)) / sr; return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * d) for h, a, d in ((1, .5, 9), (1.61, .3, 13), (2.4, .2, 18)))
put(S[10] + .12, clink(2350), .035, .5); put(S[12] + .62, clink(2890), .055, -.4)
put(S[13], water(float(S[16] - S[13]), .013)); splash(S[13] + .20, .05, .2, .3, 300, 2200)
for z in range(4): splash(S[14] + L[14][0]["start"] + .50 + z * .19, .055, .45, .16, 600, 3400)   # he pats the water: here
splash(S[15] + L[15][0]["end"] + .15, .045, -.2)
for z in range(5): step(S[20] + .02 + z * .23, .05 * (.9 ** z), 0)
# the end: only small waves and wet feet
sh = lambda s: water(s, .015); put(S[21], sh(float(S[24] - S[21])))
for z in range(3): splash(S[21] + .10 + z * .36, .06, .4, .18, 300, 2600)
cloth(S[22] + .30, .03, 0); cloth(S[22] + 1.04, .03, 0)
for z in range(4): step(S[23] + L[23][0]["end"] + .15 + z * .27, .055 * (.8 ** z), -.3 - .15 * z)
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): print(i, f"{S[i]:.2f}", "dB", round(rms(x[:, at[i]:at[i + 1]]), 1))
