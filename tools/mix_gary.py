"""Gary's edit with harinezumi (waera, NCS, 94 beats a minute), 25 Dec 2026: python3 tools/mix_gary.py SCENE.wav OUT.wav
The groove starts on frame 1 (song 20.4255 s = the bass comes in). Beats 28 to 31.5: silence, only the ship. After that one bar of the song is skipped, so its own quiet break lies on the last shot (empty cup), and the loop falls back into the full groove.
Song file only in sounds/songs of the workspace, never in the public repository (MUSIC-NCS.md)."""
import sys, numpy as np, librosa
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
sr = 48000; B = 60 / 94; D = 32 * B; N = int(round(766 / 30 * sr)); db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
y = librosa.load("sounds/songs/harinezumi.mp3", sr=sr, mono=False)[0]; s = librosa.load(sys.argv[1], sr=sr, mono=False)[0]
s = np.vstack([s, s]) if s.ndim == 1 else s; s = np.pad(s, ((0, 0), (0, max(0, N - s.shape[1]))))[:, :N]
cut = int(30 * B * sr); a, b = int(D * sr), int((D - 4 * B) * sr); m = np.concatenate([y[:, a:a + cut], y[:, b + cut:b + N]], 1)
g = np.ones(N); f = lambda p, q: g.__setitem__(slice(int(p * B * sr), int(q * B * sr)), 0); f(28, 31.5); f(35.5, 36)
k = np.hanning(int(.012 * sr)); g = np.convolve(g, k / k.sum(), "same"); duck = 1 - g
x = m * g * 10 ** ((-13 - db(m)) / 20) + s * 10 ** ((-21 - db(s)) / 20) * (1 + duck)   # the scene is louder while the music is silent
rng = np.random.default_rng(3); air = sosfilt(butter(2, [150, 900], "bandpass", fs=sr, output="sos"), rng.normal(size=(2, N))); x += air * 10 ** ((-38 - db(air)) / 20) * duck
q = int(.004 * sr); x[:, :q] *= np.linspace(0, 1, q); x[:, -q:] *= np.linspace(1, 0, q)
wavfile.write(sys.argv[2], sr, (np.clip(x * .7, -1, 1).T * 32767).astype(np.int16)); print("dB per second", [round(db(x[:, i * sr:(i + 1) * sr]), 1) for i in range(N // sr)])
