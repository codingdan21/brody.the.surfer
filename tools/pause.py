"""python3 tools/pause.py KEY SECONDS [KEY SECONDS ...] : shortens every silence inside a voice take (cbx/KEY.wav) that is longer than SECONDS down to SECONDS. The original stays in git."""
import sys, numpy as np, soundfile as sf
from pathlib import Path
R = Path(__file__).resolve().parent.parent / "cbx"
for key, m in zip(sys.argv[1::2], map(float, sys.argv[2::2])):
    x, sr = sf.read(R / f"{key}.wav"); w = int(.01 * sr); e = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, "same")); on = e > .02 * max(.5, e.max() * 5) ; i = np.flatnonzero(on); keep = np.ones(len(x), bool); f = int(.012 * sr); y = x.copy(); n = 0
    for a, b in zip(i[:-1], i[1:]):
        if b - a > m * sr:
            c0, c1 = a + int(m * sr * .6), b - int(m * sr * .4); keep[c0:c1] = False; y[c0 - f:c0] *= np.linspace(1, 0, f); y[c1:c1 + f] *= np.linspace(0, 1, f); n += 1
    sf.write(R / f"{key}.wav", y[keep], sr, subtype="PCM_16"); print(key, f"{len(x) / sr:.2f} -> {keep.sum() / sr:.2f} s", n, "pauses")
