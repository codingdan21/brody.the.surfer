"""Last step for the sound: python3 tools/master.py FILM.mp4 SOUND.wav [LUFS]   puts the sound under the film again, loud enough for a phone (-14.5) and never clipping (true peak under -2).
ffmpeg's limiter let single knocks through on 29 Dec (+0.9 dB on the barrel's steps), so the limiter is here: it looks 4 ms ahead."""
import sys, subprocess, re, os, numpy as np
from scipy.ndimage import maximum_filter1d, uniform_filter1d
film, wav, want = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else -14.5; sr = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", wav, "-af", "acompressor=threshold=-24dB:ratio=3:attack=5:release=140:makeup=1", "-f", "f32le", "-ac", "2", "-ar", str(sr), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def limit(y, top):
    p = maximum_filter1d(np.abs(y).max(1), int(.008 * sr)); g = np.minimum(1, top / np.maximum(p, 1e-9)); return y * uniform_filter1d(g, int(.004 * sr))[:, None]
def loud(path): r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
gain, top, tmp = 5., .66, film + ".tmp.mp4"
for k in range(7):
    y = limit(x * gain, top); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "2", "-i", "-", "-c:a", "aac", "-aac_coder", "fast", "-aac_pns", "0", "-b:a", "224k", "/tmp/master.m4a"], input=y.astype(np.float32).tobytes(), check=True); I, P = loud("/tmp/master.m4a"); print(f"gain {gain:.2f} top {top:.2f}: {I} LUFS, peak {P}")
    if abs(I - want) < .35 and P <= -2: break
    if P > -2: top *= 10 ** ((-2.4 - P) / 20)
    gain *= 10 ** ((want - I) / 20 * (1.25 if k else 1))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", film, "-i", "/tmp/master.m4a", "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart", tmp], check=True); os.replace(tmp, film)
