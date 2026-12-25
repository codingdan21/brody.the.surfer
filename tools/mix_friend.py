"""How the two "That one friend" films got their NCS songs (24/25 Dec): python3 tools/mix_friend.py sleeps OUT.wav | confident OUT.wav SONG START BPM
sleeps: harinezumi (94.0), calm for 8 beats, the bass comes in at 20.4255 s = beat 9 (loudspeaker). When he wakes up the music is gone, his cheek on the sand switches it on again.
confident: starts inside the drop. Eclipse (125) was too 2013 for the owner (25 Dec); Feel Good Funk 17.419 s 124, Montagem Toma 14.769 s 130, Mortals Funk Remix 35.478 s 115. Song files only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md)."""
import sys, numpy as np, librosa
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
sys.path.insert(0, str(Path(__file__).resolve().parent.parent)); import make
sr = 48000; which, out = sys.argv[1:3]; rng = np.random.default_rng(3)
def fx(n): x = make.fx(n); return librosa.resample(np.asarray(x, float), orig_sr=make.SR, target_sr=sr)
def rms(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
def load(slug, a, sec): return librosa.load(f"sounds/songs/{slug}.mp3", sr=sr, mono=False, offset=a, duration=sec + .2)[0][:, :int(sec * sr)]
def put(x, t, s, v): i = int(t * sr); s = s[:x.shape[1] - i]; x[:, i:i + len(s)] += s * v
def horn(sec): t = np.arange(int(sec * sr)) / sr; e = np.minimum(1, t / .006) * np.minimum(1, (sec - t) / .02); return np.tanh(1.6 * sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1180, .6), (1490, .5), (2360, .2)))) * e
def clink(): t = np.arange(int(1.1 * sr)) / sr; return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((2637, .5, 5), (4210, .35, 8), (6090, .22, 12), (7900, .12, 18)))
if which == "sleeps":
    B = 60 / 94; N = int(460 / 30 * sr); m = load("harinezumi", 20.4255 - 8 * B, 460 / 30); g = np.ones(N); g[int(11.489 * sr):int(13.404 * sr)] = 0
    k = np.hanning(int(.008 * sr)); g = np.convolve(g, k / k.sum(), "same"); m[:, :int(8 * B * sr) - 200] *= 10 ** (1.5 / 20)   # the calm part a little closer to the loud one
    x = m * g * 10 ** (-6 / 20); sea = sosfilt(butter(2, [200, 1400], "bandpass", fs=sr, output="sos"), rng.normal(size=(2, N))); sea *= 10 ** ((-40 - rms(sea)) / 20) * (.6 + .4 * np.sin(np.arange(N) / sr * 2.1)); x += sea
    put(x, 11.489, fx("plop"), 1.5); put(x, 13.404, fx("thud"), .55)
else:   # confident SONG START BPM: sounds hang on the beats of the film (beat 1 = first frame): beep-beep 10 and 10.42, clink 16, crack 30
    slug, start, bpm = sys.argv[3], float(sys.argv[4]), float(sys.argv[5]); at = lambda n: (n - 1) * 60 / bpm; sec = 32 * 60 / bpm; N = int(sec * sr); x = load(slug, start, sec); x = x * 10 ** ((-13 - rms(x[:, :int(6 * sr)])) / 20)
    put(x, at(10), horn(.12), .28); put(x, at(10.42), horn(.16), .28); put(x, at(16), clink(), .75)
    t = np.arange(int(.35 * sr)) / sr; cr = sum(np.r_[np.zeros(int(d * sr)), sosfilt(butter(2, [lo, hi], 'bandpass', fs=sr, output='sos'), rng.normal(size=t.size)) * np.exp(-t * k)][:t.size] * v for d, lo, hi, k, v in ((0, 300, 1400, 45, 1.6), (.018, 900, 4200, 70, 1.1), (.05, 1500, 6000, 90, .8), (.09, 700, 3000, 60, .6))); put(x, at(30), cr / np.abs(cr).max(), 1.9)   # the board breaks round his neck
f = int(.004 * sr); x[:, :f] *= np.linspace(0, 1, f); x[:, -f:] *= np.linspace(1, 0, f)
wavfile.write(out, sr, (np.clip(x * .8, -1, 1).T * 32767).astype(np.int16)); print("levels per second", [round(rms(x[:, i * sr:(i + 1) * sr]), 1) for i in range(int(N / sr))])
