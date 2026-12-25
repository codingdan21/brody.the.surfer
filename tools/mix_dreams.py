"""Sound of "Surfing in my dreams / in real life" (25 Dec 2026): python3 tools/mix_dreams.py VOICES.wav OUT.wav [FILM]
VOICES = the sound of the filmed episode (only voices). A dream = a soft chord that opens slowly and is cut off dead on the hard cut; real life = almost nothing.
The perfect wave: Montagem Toma (NCS, 130) builds up for one bar inside the dream and drops exactly on the cut to Gary. The only cut on which the music does not stop, because this time it is real.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md)."""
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
for i, ch, root in ((0, (57, 61, 64, 68), 45), (2, (54, 57, 61, 68), 42), (4, (52, 56, 59, 66), 40)): put(S[i], dream(sec(i), ch, root) * PAD)
# the perfect wave: chord, then the song builds up for one bar and drops on the cut
bar = 4 * 60 / 130; song = librosa.load(str(ROOT / "sounds/songs/montagemtoma.mp3"), sr=sr, mono=False, offset=14.769 - bar, duration=bar + sec(8) + .1)[0]; m = int((bar + sec(8)) * sr); song = song[:, :m].copy()
song[:, :int(bar * sr)] *= 10 ** (2 / 20); song[:, :2400] *= np.linspace(0, 1, 2400); song[:, -180:] *= np.linspace(1, 0, 180)
d = dream(sec(7), (49, 56, 59, 64), 37, 1.5) * PAD; k = np.linspace(0, 1, d.shape[1]); d *= 1 - .55 * k; put(S[7], d); put(S[8] - bar, song, .52)
# real life
def idle(s): t = np.arange(int(s * sr)) / sr; y = bp(np.sign(np.sin(2 * np.pi * 27 * t + .8 * np.sin(2 * np.pi * 6.7 * t))) + .25 * rng.normal(size=t.size), 45, 420); return y / np.abs(y).max() * np.minimum(1, np.minimum(t, s - t) / .01)
put(S[1], idle(sec(1)), .085, -.35)                                        # his engine is running
put(S[3], water(sec(3), .016)); T0 = S[3] + plan[3]["lines"][0]["end"] + .22
for q in range(30):                                                        # thirty wet sleeves
    n = int(.20 * sr); e = np.sin(np.linspace(0, np.pi, n)) ** 2; put(T0 + .06 + .28 * rng.random(), bp(rng.normal(size=n), 500 + 500 * rng.random(), 2600 + 1500 * rng.random()) * e, .040, rng.random() * 1.4 - .7)
def room(s): n = int(s * sr); y = lp(rng.normal(size=n), 420); y = y / np.sqrt((y ** 2).mean()); t = np.arange(n) / sr; return y * np.minimum(1, np.minimum(t, s - t) / .01)
put(S[5], room(sec(5)), .0065)
def clink(f): t = np.arange(int(.7 * sr)) / sr; return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * d) for h, a, d in ((1, .5, 9), (1.61, .3, 13), (2.4, .2, 18)))
put(S[5] + .12, clink(2350), .035, .5); put(S[5] + plan[5]["lines"][0]["end"] + .35, clink(2890), .028, -.6)
put(S[6], water(sec(6), .012)); put(S[6] + .45, librosa.resample(np.asarray(make.fx("plop"), float), orig_sr=make.SR, target_sr=sr), .16, .4)
put(S[9], water(sec(9), .012))
x[:, -240:] *= np.linspace(1, 0, 240)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16))
for i in range(len(plan)): print(i, f"{S[i]:.2f}", "dB", round(rms(x[:, at[i]:at[i + 1]]), 1))
