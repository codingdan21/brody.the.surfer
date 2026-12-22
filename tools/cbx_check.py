"""Scores a take: does it say the right words, is it a voice in the character's pitch range, is the length plausible? 1 = perfect."""
import difflib, re
import librosa, numpy as np
from faster_whisper import WhisperModel
NUM = {"600": "six hundred", "40": "forty", "20": "twenty", "10": "ten", "1": "one", "2": "two", "3": "three", "€": " euros "}
asr = WhisperModel("small.en", device="cpu", compute_type="int8")


def norm(s):
    s = s.lower()
    for k, v in NUM.items(): s = re.sub(rf"\b{k}\b" if k != "€" else k, v, s)
    return re.sub(r"[^a-z]", "", s)


def score(x, sr, text, f0):
    a = librosa.resample(np.asarray(x, dtype=np.float32), orig_sr=sr, target_sr=16000)
    if np.abs(a).max() < .01: return 0, "", 0, 0
    b, _ = librosa.effects.trim(a, top_db=32)
    heard = " ".join(s.text for s in asr.transcribe(a, language="en", beam_size=3, condition_on_previous_text=False)[0]).strip()
    words = difflib.SequenceMatcher(None, norm(text), norm(heard)).ratio()
    p, voiced, _ = librosa.pyin(b, fmin=55, fmax=480, sr=16000)
    p = p[voiced] if voiced is not None else p[:0]
    hz = float(np.median(p)) if len(p) else 0
    move = float(np.percentile(p, 90) / np.percentile(p, 10)) if len(p) else 0  # 1.00 = a hum, not a voice
    sec, n = len(b) / 16000, len(text.split())
    s = words
    if not hz or move < 1.03: s -= .5
    elif hz < f0[0]: s -= min(.4, (f0[0] / hz - 1))
    elif hz > f0[1]: s -= min(.4, (hz / f0[1] - 1) * .6)
    if sec > 1.4 + n * .62: s -= .25  # dragging, or extra noises at the end
    return round(s, 3), heard, round(hz), round(sec, 2)
