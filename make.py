"""Makes a finished vertical video from an episode file.

    python make.py ransom            -> out/ransom.mp4
    python make.py ransom --voices   -> only the sound, for a quick listen
    python make.py --new                -> films everything in episodes/ that is not in fertig/ yet
"""
import base64, functools, http.server, json, re, subprocess, sys, threading, time, urllib.request
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, lfilter, resample_poly, sosfilt

ROOT = Path(__file__).parent
OUT, VOICES = ROOT / "out", ROOT / "voices"
FPS, SR = 30, 44100
KOKORO = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"  # Apache 2.0, free for commercial use
CAST = {"TM": ("af_bella", 1.05), "T": ("am_puck", 1.0), "G": ("bm_george", 1.0), "M": ("am_onyx", .95), "K": ("bm_fable", 1.05), "S": ("bm_fable", 1.0), "L": ("bf_emma", 1.0), "C": ("bf_lily", 1.05), "D": ("af_bella", 1.02), "B": ("am_fenrir", .95), "O": ("bf_isabella", .92), "P": ("am_michael", 1.0), "H": ("am_adam", .95), "N": ("bm_lewis", 1.0), "Q": ("af_sarah", .94), "U": ("af_heart", 1.06), "I": ("bm_daniel", 1.0), "A": ("bm_daniel", 1.08), "F": ("bm_lewis", .9), "R": ("bm_fable", .88), "E": ("am_fenrir", 1.02), "J": ("am_adam", 1.08), "W": ("am_fenrir", .92), "V": ("bm_lewis", .85), "Y": ("af_heart", 1.0), "Z": ("am_adam", .93), "JO": ("bf_isabella", .98)}  # Brody, Gary, gull, crab, shark, Linda, the kid; A = lifeguard (voice T2), F = farmer (voice G1), both from Not You; R = French longboarder in the coffee (What it's like to surf... with coffee); E = the ski teacher, J = the comedian (voice H1), both from Nobody Here Today; W = Santa the ticket inspector (own voice, deep, German), The Naughty List
rng = np.random.default_rng(4)
CBX, TODO = ROOT / "cbx", None  # Chatterbox takes, and the list of lines still waiting for one
CBX_FEEL = {"TM": .35, "T": .6, "G": .3, "M": .45, "K": .5, "S": .35, "L": .6, "C": .75, "D": .55, "B": .5, "O": .5, "P": .45, "H": .8, "N": .35, "Q": .5, "U": .6, "I": .35, "A": .6, "F": .35, "R": .35, "E": .6, "J": .65, "W": .3, "V": .4, "Y": .5, "Z": .35, "JO": .4}  # how much acting per character: Gary stays deadpan


def cbx_key(line):
    import hashlib
    name, speed = CAST[line["who"]]
    k = [line["who"], line.get("voice", name), line.get("say", line["text"]), round(speed * line.get("speed", 1), 3)]
    if line.get("act"): k = ["v3", line["who"], line.get("say", line["text"]), line["act"]]  # designed voice, acted from a stage direction
    elif line.get("feel") is not None: k.append(line["feel"])  # a line with its own emotion gets its own take
    return hashlib.sha1(json.dumps(k).encode()).hexdigest()[:16]


# ---------- voices ----------
@functools.cache
def kokoro():
    from kokoro_onnx import Kokoro
    VOICES.mkdir(exist_ok=True)
    for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
        if not (VOICES / f).exists(): urllib.request.urlretrieve(KOKORO + f, VOICES / f)
    return Kokoro(str(VOICES / "kokoro-v1.0.onnx"), str(VOICES / "voices-v1.0.bin"))


def speak(line):
    if line["who"] == "X":  # a whole crowd
        parts = [speak({**line, "who": w, "voice": v, "speed": sp}) for w, v, sp in (("G", "bm_lewis", 1), ("L", "bf_emma", .95), ("G", "am_michael", 1.05), ("L", "af_bella", 1), ("G", "am_echo", .92), ("L", "bf_isabella", 1.08))]
        out = np.zeros(max(map(len, parts)) + 9000)
        for i, p in enumerate(parts): out[i * 1300:i * 1300 + len(p)] += p * .42
        return room(out, .6, .3)
    name, speed = CAST[line["who"]]
    key = cbx_key(line)
    if (CBX / f"{key}.wav").exists():  # the human-sounding take, rendered by Chatterbox on GitHub from the same voice (cbx.yml)
        from scipy.io import wavfile
        sr, x = wavfile.read(CBX / f"{key}.wav"); x = x.astype(np.float32) / (32768 if x.dtype == np.int16 else 1)
        x = resample_poly(x, SR, sr)
        loud = np.flatnonzero(np.abs(x) > .012); x = x[max(0, loud[0] - 600):loud[-1] + 3000]
        x = sosfilt(butter(2, 85, "highpass", fs=SR, output="sos"), x); x = x / np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) * .19
        if line.get("tempo", 1) != 1:  # the same take, said faster (1.2) or slower (.9), the voice keeps its height (29 Dec, Daniel: "Too slow")
            import subprocess; x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={line['tempo']}", "-f", "f32le", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, dtype=np.float32).astype(np.float64)
        x = x * line.get("loud", 1)  # loudness per line: shout 1.3-1.5, mumble .6-.8
        over = np.abs(x) > .45; x[over] = np.sign(x[over]) * (.45 + np.tanh((np.abs(x[over]) - .45) * 1.5) * .25)
        return room(x, .35, .07 if line.get("far") is None else .22)
    if TODO is not None: TODO.append({"key": key, "who": line["who"], "text": line.get("say", line["text"]), "speed": speed * line.get("speed", 1), **({"feel": line["feel"]} if line.get("feel") is not None else {}), **({"act": line["act"]} if line.get("act") else {})})
    x, sr = kokoro().create(line.get("say", line["text"]), voice=line.get("voice", name), speed=speed * line.get("speed", 1), lang="en-gb" if name[0] == "b" else "en-us")
    x = resample_poly(x, SR, int(sr * (1.16 if line["who"] == "C" else 1)))
    loud = np.flatnonzero(np.abs(x) > .012)
    x = x[max(0, loud[0] - 600):loud[-1] + 3000]
    x = sosfilt(butter(2, 85, "highpass", fs=SR, output="sos"), x)
    x = x / np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) * .19 * line.get("loud", 1)
    over = np.abs(x) > .45; x[over] = np.sign(x[over]) * (.45 + np.tanh((np.abs(x[over]) - .45) * 1.5) * .25)  # gentle limiter, like a real mic chain
    if line.get("muffle"): x = sosfilt(butter(2, 900 if line["muffle"] >= 1 else 2600, fs=SR, output="sos"), x)
    if 0 < line.get("muffle", 0) < 1: x = x + .5 * band(x, 250, 900)  # talking inside a paper bag
    return room(x, .35, .07 if line.get("far") is None else .22)


def room(x, sec, wet):  # a little air around every sound
    n = int(sec * SR); ir = np.random.default_rng(1).standard_normal(n) * np.exp(-np.arange(n) / SR * 7 / sec); ir = sosfilt(butter(1, [250, 5000], "bandpass", fs=SR, output="sos"), ir)
    tail = fftconvolve(x, ir / np.sqrt(np.sum(ir ** 2)))
    out = tail * wet; out[:len(x)] += x; return out


def envelope(x):
    n = SR // FPS
    e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x), n)])
    return np.clip(e / (np.percentile(e, 92) + 1e-6), 0, 1.1)


# ---------- sound effects, all made from noise and sine waves ----------
def noise(sec): return rng.standard_normal(int(sec * SR))
def band(x, lo, hi): return sosfilt(butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), x)
def fade(sec, power=1.0): return np.linspace(1, 0, int(sec * SR)) ** power
def tone(f, sec): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, int(sec * SR))) / SR)


def pluck(f, sec=1.2, bright=.5):
    n = int(SR / f); buf = rng.uniform(-1, 1, n); x = np.zeros(int(sec * SR)); x[:n] = buf
    return lfilter([1], np.r_[1, np.zeros(n - 1), -.994 * bright, -.994 * (1 - bright)], x)


SOUNDS = ROOT / "sounds"  # real meme sounds (vidIQ library), only in the workspace, never in the public repo


def fx(name):
    f = next((f for f in (SOUNDS / f"{name}.wav", SOUNDS / f"{name}.mp3") if f.exists()), None)
    if not f: return fx_own(name)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(f), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64); on = np.flatnonzero(np.abs(x) > .01); x = x[on[0]:on[-1] + 1] if len(on) else x
    return x / max(1e-6, np.abs(x).max()) * {"vineboom": .52, "airhorn": .42, "crickets": .34, "scratch": .45, "kaching": .45, "violin": .55}.get(name, .6)


def fx_own(name):
    # ---- meme soundboard (all synthesized here, no samples) ----
    t_ = lambda d: np.arange(int(d * SR)) / SR
    if name == "vineboom":  # the deep dramatic boom
        t = t_(1.6); f = 62 * np.exp(-t * 1.2) + 32
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6) + band(noise(1.6), 40, 400) * np.exp(-t * 9) * .6
        return np.tanh(x * 2.2) * .55
    if name == "rimshot":  # ba-dum-tss
        out = np.zeros(int(1.4 * SR))
        for at, s in ((0, snare()), (.16, snare()), (.34, band(noise(1.0), 4000, 15000) * fade(1.0, 1.5) * .35)):
            a0 = int(at * SR); out[a0:a0 + len(s)] += s * .75
        out[:int(.12 * SR)] += kick()[:int(.12 * SR)] * .6; return out
    if name == "trombone":  # sad wah wah wah waaah
        out = np.zeros(int(2.6 * SR))
        for k, (n, d) in enumerate([(58, .32), (57, .32), (56, .32), (55, 1.4)]):
            t = t_(d); f = note(n) * (1 + (.025 * np.sin(2 * np.pi * 6 * t) if k == 3 else 0)); w = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in range(1, 7))
            a0 = int(sum(x for _, x in [(0, .32)] * k) * SR); out[a0:a0 + len(t)] += band(w, 150, 3000) * np.minimum(1, t * 30) * np.exp(-t * (1.2 if k == 3 else 3)) * .3
        return out
    if name == "slide_up" or name == "slide_down":  # slide whistle
        t = t_(.7); f = np.linspace(500, 1800, len(t)) if name == "slide_up" else np.linspace(1700, 380, len(t))
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t * 20) * fade(.7, .8) * .28
    if name == "crickets":  # awkward silence
        out = np.zeros(int(2.0 * SR))
        for i in range(7):
            t = t_(.09); c = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 55 * t) > 0) * np.exp(-t * 18) * .12
            a0 = int((.05 + i * .27 + (i % 2) * .06) * SR); out[a0:a0 + len(c)] += c
        return out
    if name == "dun":  # dun dun DUNNN
        out = np.zeros(int(2.4 * SR))
        for at, ch, d in ((0, (40, 47, 52), .3), (.42, (39, 46, 51), .3), (.84, (38, 45, 50), 1.4)):
            t = t_(d); w = sum(np.sign(np.sin(2 * np.pi * note(n) * t)) for n in ch) / 3
            a0 = int(at * SR); out[a0:a0 + len(t)] += band(w, 80, 2500) * np.minimum(1, t * 40) * np.exp(-t * (1.0 if d > 1 else 4)) * .35
        return out
    if name == "kaching":  # cash register
        t = t_(.9); bell = (np.sin(2 * np.pi * 2093 * t) + .6 * np.sin(2 * np.pi * 3136 * t)) * np.exp(-t * 5) * .25
        out = np.zeros(len(t)); out[:int(.12 * SR)] += band(noise(.12), 2000, 9000) * fade(.12) * .4; out[int(.08 * SR):] += bell[:len(out) - int(.08 * SR)]; return out
    if name == "zoom":  # dramatic zoom whoosh
        t = t_(.6); return band(noise(.6), 300, 6000) * np.sin(np.pi * t / .6) ** 2 * .45
    if name == "airhorn":  # the meme horn: three brassy blasts
        out = np.zeros(int(1.0 * SR))
        for k, (at, d) in enumerate([(0, .14), (.18, .14), (.36, .5)]):
            t = np.arange(int(d * SR)) / SR; w = sum(np.sign(np.sin(2 * np.pi * f * t + .5 * np.sin(2 * np.pi * 6 * t))) for f in (415, 523, 622)) / 3
            a0 = int(at * SR); out[a0:a0 + len(t)] += band(w, 300, 4000) * (1 - np.exp(-t * 60)) * np.exp(-t * (1 if d > .2 else 4)) * .35
        return out
    if name == "scratch":  # vinyl scratch
        t = np.arange(int(.35 * SR)) / SR; return band(noise(.35), 300, 3000) * np.abs(np.sin(2 * np.pi * 9 * t)) * fade(.35, 2) * .5
    if name == "flap": return band(noise(.12), 250, 1900) * fade(.12, 3) * .5 + tone(120, .12) * fade(.12, 4) * .35
    if name == "splash": return band(noise(.4), 500, 5000) * fade(.4, 2.5) * .22
    if name == "big_splash": return band(noise(1.1), 250, 5000) * fade(1.1, 2) * .7
    if name == "plop": return tone(np.linspace(300, 900, int(.12 * SR)), .12) * fade(.12, 1.5) * .5
    if name == "boing": t = np.arange(int(.7 * SR)) / SR; return np.sin(2 * np.pi * (170 * t + 5 * np.sin(2 * np.pi * 9 * t) * np.exp(-4 * t))) * fade(.7, 2) * .5
    if name == "crack": return np.concatenate([band(noise(.04), 900, 6000) * fade(.04, 1), np.zeros(int(.03 * SR)), band(noise(.07), 500, 5000) * fade(.07, 2)]) * .9
    if name == "click": return band(noise(.03), 1500, 7000) * fade(.03, 2) * .6
    if name == "munch": return np.concatenate([np.r_[band(noise(.09), 700, 4500) * fade(.09, 2), np.zeros(int(.1 * SR))] for _ in range(3)]) * .5
    if name == "whoosh": x = band(noise(.4), 300, 2500); return x * np.sin(np.linspace(0, np.pi, len(x))) * .45
    if name == "gull":
        a = [tone(np.r_[np.linspace(900, 1500, int(.07 * SR)), np.linspace(1500, 950, int(.2 * SR))], .27) * np.sin(np.linspace(0, np.pi, int(.27 * SR))) for _ in range(3)]
        x = np.concatenate([np.r_[k, np.zeros(int(.07 * SR))] for k in a]); return np.tanh(x * 2.2) * .16
    if name == "engine": t = np.arange(int(2.4 * SR)) / SR; return band(np.sign(np.sin(2 * np.pi * 31 * t + np.sin(40 * t))) + .3 * noise(2.4)[:len(t)], 50, 600) * .3 * np.minimum(1, (2.4 - t) * 2)
    if name == "hair": t = np.arange(int(2.5 * SR)) / SR; return (band(noise(2.5), 700, 4000) * .16 + np.sin(2 * np.pi * 215 * t) * .05) * np.minimum(1, t * 6)
    if name == "sting":  # signature ending: wobbly surf guitar
        x = np.zeros(int(2 * SR))
        for i, f in enumerate([164.8, 207.7, 246.9, 329.6]):
            p = pluck(f, 1.6, .6); a = int(i * .085 * SR); x[a:a + len(p)] += p * .5
        t = np.arange(len(x)) / SR; x *= 1 + .35 * np.sin(2 * np.pi * 7 * t)
        for d, g in [(.031, .4), (.047, .3), (.071, .22)]: x[int(d * SR):] += g * x[:-int(d * SR)]
        return x * fade(2, .7) * .42
    if name == "hit":
        x = pluck(164.8, .9, .6) * .6; b = pluck(246.9, .8, .6) * .5; a = int(.04 * SR); x[a:a + len(b)] += b; return x * fade(.9) * .5
    if name == "boom": t = np.arange(int(1.8 * SR)) / SR; return np.sin(2 * np.pi * (38 * t + 14 * (1 - np.exp(-t * 9)))) * np.exp(-t * 2.4) * .95 + band(noise(1.8), 60, 400) * np.exp(-t * 6) * .3
    if name == "clunk": return tone(95, .25) * fade(.25, 3) * .7 + band(noise(.25), 300, 2500) * fade(.25, 7) * .5
    if name == "putt": return tone(np.linspace(105, 55, int(.1 * SR)), .1) * fade(.1, 2.5) * .5 + band(noise(.1), 200, 1500) * fade(.1, 5) * .3  # one stroke of a very small engine
    if name == "wind": n = int(3.4 * SR); t = np.arange(n) / SR; return band(rng.standard_normal(n), 250, 1100) * (.6 + .4 * np.sin(2 * np.pi * .45 * t)) * np.minimum(1, np.minimum(t * 6, (3.4 - t) * 3)) * .22
    if name == "cupsurf": n = int(2.6 * SR); t = np.arange(n) / SR; return band(rng.standard_normal(n), 2600, 7000) * (.25 + .75 * np.sin(np.pi * ((t * .75) % 1)) ** 2) * np.minimum(1, np.minimum(t * 12, (2.6 - t) * 6)) * .12  # the sea, but in a cup
    if name == "fair":  # a barrel organ far away, our own little waltz
        out = np.zeros(int(3.4 * SR)); q = .2
        for i, m in enumerate([76, 0, 79, 84, 83, 81, 79, 0, 76, 77, 0, 74, 72, 0, 0]):
            for n, g in ([(m, .16)] if m else []) + ([(48, .13)] if i % 3 == 0 else [(64, .05), (67, .05)]):
                t = t_(q * (1.0 if n == m else .7)); w = sum(np.sin(2 * np.pi * note(n) * h * t) / h for h in (1, 2, 3, 4)) * np.minimum(1, t * 60) * np.minimum(1, (t[-1] - t) * 30) * g; a0 = int(i * q * SR); out[a0:a0 + len(w)] += w
        return room(band(out, 350, 3500), .5, .25)
    if name == "tink": t = np.arange(int(.5 * SR)) / SR; return sum(np.sin(2 * np.pi * f * t) for f in (2630, 3910, 5270)) * np.exp(-t * 14) * .09
    if name == "splat": return band(noise(.22), 200, 1800) * fade(.22, 2) * .8 + tone(np.linspace(260, 90, int(.22 * SR)), .22) * fade(.22, 2) * .5
    if name == "slide": return band(noise(.8), 900, 5000) * np.sin(np.linspace(0, np.pi, int(.8 * SR))) * .14
    if name == "rustle": return np.concatenate([band(noise(.1), 2000, 9000) * fade(.1, 1.5) * rng.uniform(.4, 1) for _ in range(6)]) * .3
    if name == "squeal": t = np.arange(int(.7 * SR)) / SR; return band(np.sign(np.sin(2 * np.pi * (760 * t + 8 * np.sin(33 * t)))), 600, 3000) * fade(.7, 1) * .12
    if name == "wash": t = np.arange(int(.75 * SR)) / SR; return band(noise(.75), 400, 6500) * np.sin(np.pi * t / .75) ** 1.5 * .34
    if name == "plane": t = np.arange(int(3.2 * SR)) / SR; return (band(noise(3.2), 80, 1400) * .5 + np.sin(2 * np.pi * (140 * t + 30 * t * t)) * .07) * np.sin(np.pi * t / 3.2)
    if name == "stamp": return band(noise(.09), 100, 1800) * fade(.09, 2) * 1.2
    if name == "tape": return np.concatenate([band(noise(.06), 1500, 8000) * rng.uniform(.4, 1) for _ in range(9)]) * .3
    if name == "shiver": t = np.arange(int(.8 * SR)) / SR; return band(noise(.8), 2500, 8000) * (np.sin(2 * np.pi * 13 * t) > .2) * .25
    if name == "page": return band(noise(.28), 1500, 8000) * np.sin(np.linspace(0, np.pi, int(.28 * SR))) * .22
    if name == "cheer": t = np.arange(int(2.2 * SR)) / SR; return band(noise(2.2), 500, 3200) * np.sin(np.pi * t / 2.2) ** .6 * (.8 + .2 * np.sin(2 * np.pi * 7 * t)) * .5
    if name == "scribble": return np.concatenate([band(noise(.07), 2500, 7000) * fade(.07, .6) * rng.uniform(.5, 1) for _ in range(5)]) * .3
    if name == "bonk": t = np.arange(int(.4 * SR)) / SR; return (np.sin(2 * np.pi * (210 * t + 6 * (1 - np.exp(-t * 30)))) * np.exp(-t * 11) + band(noise(.4), 500, 3000) * np.exp(-t * 40) * .8) * .8
    if name == "thud": t = np.arange(int(.5 * SR)) / SR; return np.sin(2 * np.pi * (55 * t + 4 * (1 - np.exp(-t * 20)))) * np.exp(-t * 9) * .9 + band(noise(.5), 100, 900) * np.exp(-t * 14) * .5
    if name == "rumble": t = np.arange(int(3 * SR)) / SR; return band(noise(3), 30, 260) * np.sin(np.pi * t / 3) ** .7 * .9
    if name == "crash": t = np.arange(int(2.6 * SR)) / SR; return (band(noise(2.6), 80, 900) * .8 + band(noise(2.6), 900, 7000) * .35) * np.exp(-t * 1.6) * np.minimum(1, t * 25)
    if name == "bell": t = np.arange(int(1.6 * SR)) / SR; return sum(np.sin(2 * np.pi * f * t) * a for f, a in ((880, .5), (1760, .25), (2637, .16))) * np.exp(-t * 3) * .3
    if name in ("tick", "tack"):  # the indicator of a car: a small relay behind the dashboard
        t = t_(.06); f = 2350 if name == "tick" else 1750; return (np.sin(2 * np.pi * f * t) * np.exp(-t * 130) * .5 + np.sin(2 * np.pi * f * .41 * t) * np.exp(-t * 90) * .45 + band(noise(.06), 1800, 8000) * np.exp(-t * 260) * .8) * .62
    if name == "clack":  # the indicator lever snaps back
        t = t_(.12); a = band(noise(.12), 700, 5200) * np.exp(-t * 95) * 1.0 + np.sin(2 * np.pi * 520 * t) * np.exp(-t * 70) * .5; k = int(.034 * SR); a[k:] += (band(noise(.12), 900, 6000) * np.exp(-t * 130) * .6)[:len(a) - k]; return a * .7
    if name == "shutter":  # a dry camera click, nothing more
        t = t_(.2); a = band(noise(.2), 1200, 9000) * np.exp(-t * 120) * .9; k = int(.075 * SR); a[k:] += (band(noise(.2), 900, 6500) * np.exp(-t * 90) * .6)[:len(a) - k]; return a
    if name == "ding": t = np.arange(int(.5 * SR)) / SR; return (np.sin(2 * np.pi * 1320 * t) + .6 * np.sin(2 * np.pi * 1980 * t)) * np.exp(-t * 9) * .22
    if name == "quack":  # a duck: nasal sawtooth with a falling pitch, twice
        def q(d):
            t = np.arange(int(d * SR)) / SR; f0 = 520 - 220 * t / d; ph = np.cumsum(f0) / SR
            return band(((ph % 1) * 2 - 1) * np.sin(np.pi * t / d) ** .5, 700, 2600) * 1.6
        return np.concatenate([q(.2), np.zeros(int(.07 * SR)), q(.26)]) * .5
    raise KeyError(name)


# ---------- music: a tiny surf band ----------
def note(n): return 440 * 2 ** ((n - 69) / 12)


@functools.cache
def twang(n, sec=1.4):  # spring-reverb guitar
    x = np.tanh((pluck(note(n), sec, .55) + .6 * pluck(note(n) * 1.003, sec, .5)) * 1.3)
    t = np.arange(len(x)) / SR; x = x * (1 + .3 * np.sin(2 * np.pi * 6.5 * t)) * np.minimum(1, (sec - t) * 8)
    return room(x, .9, .5) * .3


def pad(n, sec):
    t = np.arange(int(sec * SR)) / SR; f = note(n); x = sum(np.sin(2 * np.pi * f * d * t + p) for d, p in ((1, 0), (1.004, 1), (.996, 2), (2, 0.5))) * .05
    return x * np.minimum(1, t / .9) * np.minimum(1, (sec - t) / 1.0)
def bass(n, sec): t = np.arange(int(sec * SR)) / SR; return (np.sin(2 * np.pi * note(n) * t) + .35 * np.sin(4 * np.pi * note(n) * t)) * np.exp(-t * 3) * .3
def kick(): t = np.arange(int(.22 * SR)) / SR; return np.sin(2 * np.pi * (48 * t + 5 * (1 - np.exp(-t * 40)))) * np.exp(-t * 14) * .6
def snare(): return band(noise(.16), 900, 7000) * fade(.16, 3) * .28
def hat(): return band(noise(.04), 6000, 15000) * fade(.04, 3) * .13


def laze(bars=10, B=.6975, band_on=True):
    """m-gary-edit: our own laid-back off-beat groove, 86 a minute (one beat .6975 s = 20.925 frames), F with a flat seventh.
    Ten bars that run into their own beginning; bars 6 to 8 belong to the ship. The few scene sounds sit on the beat, inside the band."""
    N = round(bars * 4 * B * SR); r = np.random.default_rng(86); dry = np.zeros(2 * N + 6 * SR); wet = np.zeros_like(dry)
    chord = {"F": (65, 69, 72), "G": (67, 70, 74), "E": (67, 70, 75)}; form = "FGFEGFFFFE"
    line = {"F": ((.5, 41, .4), (1, 45, .4), (1.5, 48, .9), (3, 45, .4), (3.5, 43, .4)), "G": ((.5, 43, .4), (1, 46, .4), (1.5, 50, .9), (3, 46, .4), (3.5, 45, .4)), "E": ((.5, 39, .4), (1, 43, .4), (1.5, 46, .9), (3, 43, .4), (3.5, 41, .4))}
    q1, q2 = ((1.5, 72, .4), (2, 74, .4), (2.5, 77, 1.2)), ((.5, 79, .4), (1, 77, .4), (1.5, 74, .9), (3, 70, .8))
    a1, a2 = ((1.5, 72, .4), (2, 74, .4), (2.5, 81, 1.2)), ((.5, 79, .4), (1, 77, .4), (1.5, 75, .9), (3, 74, .8))
    tune = {0: q1, 1: q2, 2: a1, 3: a2, 4: ((0, 74, 2.2),), 8: tuple((p, n + 12, d) for p, n, d in q1), 9: a2}
    T_ = lambda d: np.arange(int(d * SR)) / SR
    def put(bus, beat, x, g=1.0, late=0.0): a = int((beat * B + late) * SR); bus[a:a + len(x)] += x[:len(bus) - a] * g
    def shape(x, up, down): k, m = max(1, int(up * SR)), max(1, int(down * SR)); x = x.copy(); x[:k] *= np.linspace(0, 1, k); x[-m:] *= np.linspace(1, 0, m); return x
    def low(n, d):  # warm, but with enough overtones that a phone still plays it
        t = T_(d * B); f = note(n); return shape(np.tanh(1.7 * (np.sin(2 * np.pi * f * t) + .6 * np.sin(4 * np.pi * f * t) + .28 * np.sin(6 * np.pi * f * t))) * np.exp(-t * 1.5), .015, .05) * .3
    def organ(n, d): t = T_(d); f = note(n); return shape(sum(np.sin(2 * np.pi * f * h * t) * g for h, g in ((1, 1), (2, .5), (3, .28), (4, .12))), .004, .03) * .05
    def chop(c): x = sum(pluck(note(n), .13, .35)[:int(.09 * SR)] * .3 + organ(n, .09) * .55 for n in c); return band(shape(x, .001, .02), 500, 3500)
    def reed(n, d):  # melodica: two pulse waves, a breath, vibrato that comes late
        t = T_(d * B + .06); f = note(n) * 2 ** (np.sin(2 * np.pi * 5 * t) * .16 * np.clip((t - .25) / .3, 0, 1) / 12); x = 0
        for cents in (-3, 3):
            ph = 2 * np.pi * np.cumsum(f * 2 ** (cents / 1200)) / SR; x = x + sum(np.sin(h * ph) * np.sin(np.pi * h * .3) / h for h in range(1, 13))
        b = band(r.standard_normal(len(t)), 1500, 5000) * np.exp(-t * 40) * .3
        x = sosfilt(butter(2, 2500, "lowpass", fs=SR, output="sos"), x + b); return shape(x, .03, .07) * .085
    def one(): t = T_(.24); return np.sin(2 * np.pi * (52 * t + 4 * (1 - np.exp(-t * 45)))) * np.exp(-t * 13) * .55
    def rim(): t = T_(.07); return (np.sin(2 * np.pi * 820 * t) + .6 * np.sin(2 * np.pi * 1730 * t)) * np.exp(-t * 70) * .26 + band(r.standard_normal(len(t)), 1500, 6000) * np.exp(-t * 90) * .14
    def tick(g): t = T_(.045); return band(r.standard_normal(len(t)), 7000, 15000) * np.exp(-t * 85) * .16 * g
    def wood(f): t = T_(.12); return np.sin(2 * np.pi * f * t) * np.exp(-t * 42) * .26
    # the scenes, quiet
    def plank(f): t = T_(.32); return (np.sin(2 * np.pi * f * t * (1 + .02 * np.exp(-t * 60))) * np.exp(-t * 17) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 26)) * .34 + band(r.standard_normal(len(t)), 200, 1600) * np.exp(-t * 45) * .4
    def crack(): t = T_(.3); return band(r.standard_normal(len(t)), 1800, 9000) * (np.exp(-t * 60) + .5 * (t > .045) * np.exp(-(t - .045).clip(0) * 55)) * .3 + np.sin(2 * np.pi * (900 * t - 1500 * t * t)) * np.exp(-t * 22) * .1
    def chug(): t = T_(.13); return (np.sin(2 * np.pi * (98 * t + 1.5 * (1 - np.exp(-t * 60)))) * np.exp(-t * 30) * .5 + band(r.standard_normal(len(t)), 250, 1400) * np.exp(-t * 45) * .3)
    def horn(): t = T_(2.4); return shape(np.tanh(1.4 * sum(np.sin(2 * np.pi * 87.31 * h * k * t) / h ** .8 for h in range(1, 7) for k in (1, 1.004))), .22, .9) * .13
    def pour(): t = T_(.36); f = np.cumsum(620 + 900 * (t / .36) ** 1.3) / SR; return shape(band(r.standard_normal(len(t)), 700, 5000) * .1 + np.sin(2 * np.pi * f) * (.6 + .4 * np.sin(2 * np.pi * 23 * t)) * .07, .03, .05)
    def click(): t = T_(.05); return band(r.standard_normal(len(t)), 2000, 9000) * (np.exp(-t * 260) + .7 * (t > .018) * np.exp(-(t - .018).clip(0) * 300)) * .6
    for rep in (0, 1):
        for b in range(bars):
            if not band_on: break  # only the few sounds of the scenes, for a version with a real song
            z = (rep * bars + b) * 4; c = chord[form[b]]; ship = b in (5, 6); still = b == 7; last = b == 8
            if still:  # the bow has stopped: nothing. Then three hits and the bass runs in
                for k, n in enumerate((41, 43, 45)): put(dry, z + 3.5 + k / 6, low(n, .16), 1.0); put(dry, z + 3.5 + k / 6, [rim(), rim(), one()][k], .9)
                continue
            hush = lambda p: last and p >= 3.5  # the lamp cord: dark and mute
            for i in range(8):
                p = i / 2
                if hush(p): continue
                put(dry, z + p, tick((.5 if i % 2 == 0 else 1.0) * (.6 if ship else 1)), 1, .015 if i % 2 else 0)
                if i % 2 and (not ship or p == 1.5): put(dry, z + p, chop(c), 4.6, .015)
                if i % 2 and not ship:
                    for s in (-.21, .29): put(dry, z + p + s, organ(c[0] - 12, .1) + organ(c[1] - 12, .1), 1.0)
            if ship:  # one long note under everything, and an engine that comes nearer: the band is there until the bow stops
                for h in (0, 2): put(dry, z + h, low(41, 1.9), (.7, .78, .88, 1.0)[(b - 5) * 2 + h // 2])
                for k in range(16):
                    g = ((b - 5) * 16 + k - 10) / 22
                    if g > 0: put(dry, z + k / 4, chug(), .16 + 1.0 * g ** 1.5 * (1 if k % 2 == 0 else .7))
            else:
                for p, n, d in line[form[b]]:
                    if not hush(p): put(dry, z + p, low(n, d), 1.0)
                put(dry, z + 2, one(), 1.0); x = rim(); put(dry, z + 2, x, .95 if b != 0 else .8); put(wet, z + 2, x, .35)
                if b % 2 and not last: put(dry, z + 3.75, wood(520), .8)
                for p, n, d in tune.get(b, ()):
                    x = reed(n, d if not (last and p + d > 3.45) else 3.45 - p); put(dry, z + p, x, 2.1 if not last else 1.5); put(wet, z + p, x, .55 if not last else .15)
        z = rep * bars * 4
        for p, f in ((3, 210), (4, 185), (5, 235), (6, 140)): put(dry, z + p, plank(f), .55)
        for p in (14, 15, 16): put(dry, z + p, crack(), .5)
        put(dry, z + 22, horn(), 1.0); put(dry, z + 30.5, pour(), 1.0); put(dry, z + 35.5, click(), .6)
    e = np.zeros_like(wet); d = int(.75 * B * SR); x = wet.copy(); dark = butter(1, [300, 2200], "bandpass", fs=SR, output="sos")
    for k in range(1, 6): x = sosfilt(dark, np.r_[np.zeros(d), x[:-d]]) * (.62 if k == 1 else .42); e += x
    for z in (28, 68):  # where the ship stops and where it goes dark, the echo stops too
        for a, b in ((z, z + 3.5), (z + 7.5, z + 8)): i, j = int(a * B * SR), int(b * B * SR); w = int(.03 * SR); e[i:i + w] *= np.linspace(1, 0, w); e[i + w:j] = 0
    out = (dry + e)[N:2 * N]; w = int(.012 * SR); lv = np.sqrt(np.convolve(np.tile(out, 3) ** 2, np.ones(w) / w, "same"))[N:2 * N]  # a gentle hand on the loudest hits
    out = out / np.maximum(1, lv / .42) ** .6; return out * .95


def music(style, sec):
    if style.startswith("laze"):  # lazescenes100 = only the scene sounds, at 100 beats a minute
        x = laze() if style == "laze" else laze(B=60 / float(style[10:] or 89), band_on=False); return np.resize(x, int(sec * SR))
    x = np.zeros(int((sec + 4) * SR))
    def put(at, s, g=1):
        a = int(at * SR)
        if at < sec: x[a:a + len(s)] += s[:len(x) - a] * g
    if style == "tense":  # ticking clock and a slow, worried bass
        for i in range(int(sec / .42) + 1):
            put(i * .42, hat(), .9 if i % 2 else 1.5)
            if i % 4 == 0: put(i * .42, bass([40, 40, 41, 39][i // 4 % 4], 1.3), 1.0)
            if i % 8 == 6: put(i * .42, twang([64, 63][i // 8 % 2], 1.1), .5)
    if style == "western":  # high noon
        for i, (b, n) in enumerate([(0, 52), (.9, 59), (1.2, 57), (1.5, 59), (2.4, 55), (3.6, 52), (4.5, 59), (4.8, 57), (5.1, 60), (6.0, 59), (7.2, 52), (8.1, 59), (8.4, 57), (8.7, 59), (9.6, 54)]): put(b, twang(n, 2.0), 1.1)
        for i in range(int(sec / 1.2) + 1): put(i * 1.2, bass(28 if i % 2 else 40, 1.1), .9); put(i * 1.2 + .6, hat(), 1.2)
    if style == "chase":  # something is coming
        at, gap, i = 0, .62, 0
        while at < sec: put(at, bass(40 + i % 2, .5), 1.5); put(at, kick(), .8); put(at + gap / 2, hat(), 1.3); at += gap; gap = max(.16, gap * .9); i += 1
    if style == "sweet":  # ukulele, a little sad
        ch = [[67, 72, 76, 72], [67, 71, 74, 71], [64, 69, 72, 69], [65, 69, 72, 69]]
        for i in range(int(sec / .3) + 1):
            c = ch[i // 8 % 4]; put(i * .3, room(pluck(note(c[i % 4]), .9, .5) * fade(.9, .6), .5, .3) * .3)
            if i % 8 == 0: put(i * .3, bass([48, 43, 45, 41][i // 8 % 4], 2.0), .9)
    if style == "island":  # lazy off-beat guitar
        ch = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [65, 69, 72]]
        for i in range(int(sec / .3) + 1):
            c = ch[i // 8 % 4]
            if i % 2: [put(i * .3, pluck(note(n), .22, .5) * fade(.22, .8) * .2) for n in c]
            if i % 8 in (0, 3, 5): put(i * .3, bass(c[0] - 24 + (7 if i % 8 == 5 else 0), .55), 1.2)
            if i % 4 == 2: put(i * .3, snare(), .55)
            if i % 2: put(i * .3 + .15, hat(), .8)
    if style == "sneaky":  # tiptoe
        for i, n in enumerate([45, 0, 48, 0, 51, 50, 0, 48, 45, 0, 44, 0, 45, 0, 0, 0] * (int(sec / 3.5) + 1)):
            if n: put(i * .24, pluck(note(n), .3, .45) * fade(.3, 1.2) * .75)
            if i % 4 == 2: put(i * .24, hat(), .9)
    if style == "epic":  # drums of doom
        for i in range(int(sec / .25) + 1):
            if i % 8 in (0, 3, 6): put(i * .25, kick(), 1.5); put(i * .25, fx("thud"), .35)
            if i % 16 == 0:
                for n in ([40, 47, 52], [43, 50, 55], [45, 52, 57], [47, 54, 59])[i // 16 % 4]: put(i * .25, pad(n, 4.2), .8)
            if i % 4 == 2: put(i * .25, snare(), .6)
    if style == "dream":  # inside the wave
        for i in range(int(sec / 4) + 1):
            for n in ([60, 64, 67, 71], [57, 60, 64, 67], [65, 69, 72, 76], [55, 59, 62, 69])[i % 4]: put(i * 4, pad(n, 5.2), .62)
        for i in range(int(sec / .4) + 1): put(i * .4, room(pluck(note([72, 76, 79, 83, 84, 79, 76, 71][i % 8]), .9, .5) * fade(.9, .7), .8, .5) * .16)
    if style == "surf":  # full band
        b = .19; riff = [52, 52, 55, 52, 57, 52, 55, 52, 50, 50, 54, 50, 55, 54, 50, 47]
        for i in range(int(sec / b) + 1):
            put(i * b, twang(riff[i % 16] + 12, .5), .75); put(i * b, hat(), 1)
            if i % 4 == 0: put(i * b, kick()); put(i * b, bass(riff[i // 8 * 8 % 16] - 12, .5), 1.1)
            if i % 8 in (4, 7): put(i * b, snare())
    if style == "phonk":  # drift-phonk: cowbell riff, sliding 808, clap on 2 and 4, hi-hat rolls
        b = .115  # sixteenth at 130 bpm
        def bell(n, d=.22):
            t = np.arange(int(d * SR)) / SR; f = note(n); w = np.sign(np.sin(2 * np.pi * f * t)) + np.sign(np.sin(2 * np.pi * f * 1.48 * t))
            return band(w, 500, 6000) * np.exp(-t * 11) * .12
        def b808(n, d=.9):
            t = np.arange(int(d * SR)) / SR; f = note(n) * (1 + .5 * np.exp(-t * 30)); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 2.2) * .5
        riff = [64, 0, 64, 67, 0, 64, 0, 62, 64, 0, 64, 67, 0, 69, 67, 0]
        for i in range(int(sec / b) + 1):
            r = riff[i % 16]
            if r: put(i * b, bell(r + 12 * (i // 64 % 2)), 1.0)
            if i % 16 in (0, 10): put(i * b, b808([40, 40, 43, 38][i // 32 % 4], 1.0), 1.2); put(i * b, kick(), 1.0)
            if i % 8 == 4: put(i * b, snare(), 1.3); put(i * b, band(noise(.12), 1200, 9000) * fade(.12, 3) * .3, 1)
            put(i * b, hat(), 1.0 if i % 2 == 0 else .55)
            if i % 16 == 14: [put(i * b + q * b / 4, hat(), .8) for q in range(4)]
        x *= .68
    if style == "hunt":  # m-shark-scroll: wood, a hand drum, a trembling cluster far up, water. One layer more per step. The bass is ONE note that never changes; no melody, no two notes taking turns
        ends, tempo = [1.45, 2.9, 4.3, sec - 1.0, sec], [96, 120, 144, 160, 176]; N = int(sec * SR); T_ = np.arange(N) / SR; step = np.searchsorted(ends, T_, "right").clip(0, 4)
        def wood(f): t = np.arange(int(.09 * SR)) / SR; return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 75) * .2
        def hand(): t = np.arange(int(.2 * SR)) / SR; return np.sin(2 * np.pi * (196 * t + 1.1 * (1 - np.exp(-t * 60)))) * np.exp(-t * 24) * .42 + band(noise(.2), 900, 5000) * np.exp(-t * 85) * .2
        at, i = 0.0, 0
        while at < sec - .01:
            k = int(np.searchsorted(ends, at + 1e-6, "right").clip(0, 4)); q = 60 / tempo[k] / 2
            if i % 2 == 0 or k >= 2: put(at, wood(940), [1.25, 1.15, 1.1, 1.0, 1.15][k] * (1 if i % 2 == 0 else .55))
            if k >= 1 and i % 4 in (0, 3): put(at, hand(), [0, .85, 1.0, .95, 1.2][k])
            if k >= 2 and i % 2: put(at, hat(), 1.0)
            if k >= 4: put(at + q / 2, wood(940), .6); put(at + q / 2, hat(), .8)
            at += q; i += 1
        grow = T_ / sec; up = 2 ** (grow ** 1.4 * 7 / 12); trem = .62 + .38 * np.sin(2 * np.pi * np.cumsum(9 + 6 * grow) / SR); cl = np.zeros(N)
        for m, d in ((76, 1), (77, 1.003), (78, .998), (80, 1.002)): ph = np.cumsum(note(m) * d * up) / SR; cl += (ph % 1) * 2 - 1
        x[:N] += band(cl, 900, 6000) * trem * (.006 + .05 * grow ** 1.6)
        lv = np.convolve(np.array([.45, .55, .68, .72, 1.0])[step], np.ones(4000) / 4000, "same")
        x[:N] += (np.sin(2 * np.pi * 55 * T_) * .16 + np.sin(2 * np.pi * 110 * T_) * .1 + np.sin(2 * np.pi * 220 * T_) * .035) * lv
        x[:N] += (band(rng.standard_normal(N), 350, 2600) * .16 + band(rng.standard_normal(N), 2600, 8000) * .06) * (lv - .22) * (.8 + .2 * np.sin(2 * np.pi * 2.6 * T_))
        x = x[:N] * 1.5; x[-120:] *= np.linspace(1, 0, 120); return x  # stops on one frame, no fade
    if style in ("sleigh", "sleighsurf"):  # The Naughty List: our own little winter tune on glass bells; when Santa sees the wave, the same tune becomes surf rock
        fast = style == "sleighsurf"; q = .17 if fast else .27; t8 = lambda d: np.arange(int(d * SR)) / SR
        tune = [71, 74, 79, 74, 76, 0, 72, 69, 66, 69, 74, 72, 71, 0, 67, 62, 71, 74, 79, 81, 83, 0, 79, 76, 74, 72, 69, 66, 67, 0, 0, 0]; root = [43, 48, 50, 43, 43, 40, 50, 43]
        def shake(g): t = t8(.14); f = sum(np.sin(2 * np.pi * h * t + h) for h in (5230, 6170, 7480, 8810, 9930)); return (f * .16 + band(noise(.14), 5000, 14000) * .5) * np.exp(-t * 34) * (.6 + .4 * np.sin(2 * np.pi * 47 * t)) * .1 * g
        def glass(n): t = t8(1.1); f = note(n + 12); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 11) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 24)) * .16
        for i in range(int(sec / q) + 1):
            n = tune[i % 32]; b = root[i // 4 % 8]; put(i * q, shake(1.3 if i % 2 == 0 else .7))
            if fast:
                if n: put(i * q, twang(n, .5), .8); put(i * q + q / 2, twang(n, .3), .45); put(i * q, glass(n), .4)
                put(i * q, bass(b + (0 if i % 2 == 0 else 12), .3), 1.2)
                if i % 4 == 0: put(i * q, kick(), 1.2)
                if i % 8 == 4 or i % 8 == 7: put(i * q, snare(), 1.1)
            else:
                if n: put(i * q, glass(n), .9)
                if i % 4 == 0: put(i * q, pluck(note(b), .5, .5) * fade(.5, 1), .8)
                if i % 4 == 2: put(i * q, pluck(note(b + 12), .3, .5) * fade(.3, 1), .4)
        x *= .8 if fast else 1.0
    n = int(sec * SR); x = x[:n]; e = min(n, int(.12 * SR)); x[-e:] *= np.linspace(1, 0, e); return x


def ambience(n, level):
    t = np.arange(n) / SR
    swell = .55 + .3 * np.sin(2 * np.pi * t / 5.3) + .15 * np.sin(2 * np.pi * t / 3.1 + 1)
    return (band(rng.standard_normal(n), 120, 900) * swell * .06 + band(rng.standard_normal(n), 900, 4500) * swell ** 3 * .022) * level


# ---------- the first three seconds ----------
def hook_check(ep, plan):
    """Problems with the opening. New films must have none (see EPISODES.md, 'The first three seconds')."""
    P, s0 = [], ep["shots"][0]
    first = plan[0]["lines"][0]["start"] if plan[0]["lines"] else 99
    if ep.get("kind") != "meme" and not ep.get("hook"): P.append("no hook text on screen (hook: '...')")
    if not ep.get("angle"): P.append("angle missing: name the idea that makes it spread (relatable, absurd, format, trend, character...)")
    if first > .35: P.append(f"first word only at {first:.2f} s (at most 0.35 s)")
    if not any(f.get("at", 0) <= .1 and "after" not in f for f in s0.get("sfx", [])) and first > .1: P.append("no sound hit at 0 s (sfx at 0)")
    if plan[0]["frames"] / FPS > 3.2: P.append(f"first shot is {plan[0]['frames'] / FPS:.1f} s long (cut by 3 s)")
    if s0.get("wipe") or s0.get("big"): P.append("first shot opens with a wipe or a big title")
    return P


def craft_check(ep, plan):
    """How the film is built (CONCEPT.md, 19 Dec): the first season cut every ~3 s and talked little; later films got slow and talky."""
    P, secs = [], sum(p["frames"] for p in plan) / FPS
    L = [l for p in plan for l in p["lines"]]
    words = sum(len(l["text"].split()) for l in L)
    if secs / len(plan) > 4.5: P.append(f"slow cutting: {secs / len(plan):.1f} s per shot (aim for 3-4 s)")
    if secs and words / secs > 1.4: P.append(f"talky: {words / secs:.1f} words per second (aim for 1.2 or less, let pictures carry it)")
    if len({l["who"] for l in L}) > 4: P.append(f"{len({l['who'] for l in L})} speakers (keep it to 2-4 people we care about)")
    noise = [l["text"] for l in L if re.fullmatch(r"[.\u2026\s]*(m+|hm+|mhm|ha(ha)*h?|heh|uh+|ah+|oh+|pfff*|hmph)[.!?\s]*", l["text"].lower())]
    if noise: P.append(f"sounds instead of words (they sound weird from the voices, use a silent face instead): {noise}")
    if ep.get("kind") != "meme" and not ep.get("feel"): P.append("no feel: '...' (what the viewer feels at 1 s, ~20 s and the end)")
    return P


# ---------- one episode ----------
def plan_audio(ep):
    plan, track, t0 = [], [], 0
    for s in ep["shots"]:
        t, lines = s.get("pre", .2), []
        prev = None
        for l in s["lines"]:
            # timing (Daniel 19 Dec: "jokes are all about timing", the thinking pause was far too short):
            # a beat before every reply, a real pause before a "..." line, or an explicit beat
            want = l.get("beat", 1.1 if l["text"].lstrip().startswith(("...", "…")) else .38 if prev and prev["who"] != l["who"] else 0)
            if lines and want: t = max(t, lines[-1]["end"] + want)
            prev = l
            x = speak(l)
            lines.append({"who": l["who"], "text": l["text"], "start": t, "end": t + len(x) / SR - .3, "env": envelope(x).round(3).tolist()})
            track.append((t0 + t, x * l.get("vol", 1)))
            t += len(x) / SR - .3 + l.get("gap", .22)
        if lines: t = lines[-1]["end"]
        frames = round(max(t + max(s.get("post", .4), .75 if lines and not (ep.get("tight") or ep.get("loop")) else 0), s.get("min", 0)) * FPS)  # room to laugh after the last line
        dur = frames / FPS
        for f in s.get("sfx", []):
            at = f.get("at", 0) + (lines[f["after"]]["end"] if "after" in f else 0)
            stop = min(f.get("to", dur), dur) if "every" in f else at + .01
            if "until" in f: stop = min(stop, lines[f["until"]]["end"] - f.get("cut", 0))  # a sound that stops together with a line
            while at < stop:
                x = fx(f["n"]) * f.get("vol", 1)
                if "len" in f: x = x[:max(1, int(f["len"] * SR))].copy(); k = min(len(x), 90); x[-k:] *= np.linspace(1, 0, k)  # a sound that is cut off hard (m-shark-scroll: total silence on one frame)
                track.append((t0 + at, x)); at += f.get("every", 99)
        if s.get("wipe"): track.append((max(0, t0 - .38), fx("wash")))
        plan.append({"frames": frames, "lines": lines}); t0 += dur
    last = t0 - plan[-1]["frames"] / FPS + max([l["end"] for l in plan[-1]["lines"]], default=0)
    if not ep.get("loop"): track.append((max(t0 - .85, last + .05), fx("sting")))  # never over the punchline; track.append((0, fx("hit")))
    n = int(t0 * SR); mix = np.zeros(n + 4 * SR); score = np.zeros(n + 4 * SR); pos = 0
    k = 0  # one piece of music runs on until a shot asks for another
    while k < len(plan):
        j = k + 1
        while j < len(plan) and ep["shots"][j].get("music") is None: j += 1
        style = ep["shots"][k].get("music"); sec = sum(p["frames"] for p in plan[k:j]) / FPS; at = int(sum(p["frames"] for p in plan[:k]) / FPS * SR)
        if style and style != "none": m = music(style, sec) * ep["shots"][k].get("mvol", 1); score[at:at + len(m)] += m
        k = j
    for s, p in zip(ep["shots"], plan):
        k = p["frames"] * SR // FPS; mix[pos:pos + k] += ambience(k, s.get("sea", 1)); pos += k
    duck = np.ones(len(score)); p0 = 0  # the band steps back when someone talks
    for p in plan:
        for l in p["lines"]: duck[int((p0 / FPS + l["start"] - .12) * SR):int((p0 / FPS + l["end"] + .1) * SR)] = .38
        p0 += p["frames"]
    w = int(.09 * SR); duck = np.convolve(duck, np.ones(w) / w, "same")
    for at, x in track:
        a = int(at * SR); x = x[:len(mix) - a]; mix[a:a + len(x)] += x
    if ep.get("loop"): mix[:4 * SR] += mix[n:n + 4 * SR].copy()  # a film that runs into its own beginning: the last sound rings on in the first second
    return plan, np.tanh((mix + score * duck * .62)[:n] * 1.15) * .9


def browser(p):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    page = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]).new_page()
    page.on("pageerror", lambda e: print("Page error:", e))
    page.goto(f"http://127.0.0.1:{srv.server_port}/web/index.html")
    page.wait_for_function("!!window.frame")
    return page


def make(name, only_voices=False):
    from playwright.sync_api import sync_playwright
    from scipy.io import wavfile
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        page = browser(p)
        ep = page.evaluate("n => load(n)", name)
        plan, sound = plan_audio(ep)
        wav = OUT / f"{name}.wav"
        wavfile.write(wav, SR, (sound * 32767).astype(np.int16))
        (OUT / f"{name}.json").write_text(json.dumps({"nr": ep["nr"], "title": ep["title"], "caption": ep["caption"], "kind": ep.get("kind", "story"), "comment": ep.get("comment", ""), "angle": ep.get("angle", ""), "hook": ep.get("hook", ""), "tags": ep.get("tags", []), "markY": ep.get("markY", 0), "plan": plan}, ensure_ascii=False))
        if only_voices: return wav
        total = page.evaluate("p => start(p)", plan)
        tmp, final = OUT / f"{name}.tmp.mp4", OUT / f"{name}.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-i", str(wav),
                               "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000",
                               "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(tmp)], stdin=subprocess.PIPE)
        began = time.time()
        for i in range(total):
            ff.stdin.write(base64.b64decode(page.evaluate("i => frame(i)", i).split(",", 1)[1]))
            if i % 150 == 149: print(f"{name}: {i + 1}/{total} frames, {(time.time() - began) / (i + 1):.2f} s each", flush=True)
        ff.stdin.close()
        if ff.wait(): sys.exit("ffmpeg failed")
        tmp.rename(final); wav.unlink()
        print(f"{final} ({total / FPS:.1f} s)")
        return final


def retake(name, shots):
    """Films single shots again and cuts them into the finished video. The sound stays as it is."""
    from playwright.sync_api import sync_playwright
    plan = json.loads((OUT / f"{name}.json").read_text("utf-8"))["plan"]
    starts = np.cumsum([0] + [s["frames"] for s in plan]); old = OUT / f"{name}.mp4"; parts = []
    with sync_playwright() as p:
        page = browser(p); page.evaluate("n => load(n)", name); page.evaluate("p => start(p)", plan)
        for k in shots:
            f = OUT / f"{name}.{k}.mp4"; parts.append(f)
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "12", "-preset", "veryfast", str(f)], stdin=subprocess.PIPE)
            for i in range(starts[k], starts[k + 1]): ff.stdin.write(base64.b64decode(page.evaluate("i => frame(i)", int(i)).split(",", 1)[1]))
            ff.stdin.close(); ff.wait()
    chain, last = "", "0:v"
    for n, k in enumerate(shots, 1):
        a, b = starts[k] / FPS, starts[k + 1] / FPS
        chain += f"[{n}:v]setpts=PTS+{a}/TB[s{n}];[{last}][s{n}]overlay=enable='between(t,{a - .01:.3f},{b - .02:.3f})':eof_action=pass[o{n}];"; last = f"o{n}"
    new = OUT / f"{name}.new.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(old), *sum([["-i", str(f)] for f in parts], []), "-filter_complex", chain.rstrip(";"), "-map", f"[{last}]", "-map", "0:a", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(new)], check=True)
    new.replace(old); [f.unlink() for f in parts]


def finish(name):
    """Puts a filmed episode on the shelf that post.py takes from."""
    shelf = ROOT / "fertig"; shelf.mkdir(exist_ok=True)
    info = json.loads((OUT / f"{name}.json").read_text("utf-8"))
    # small channel name at the top, so shared clips lead back to the account
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(OUT / f"{name}.mp4"), "-vf",
                    f"drawtext=fontfile={ROOT / 'fonts' / 'Poppins-Bold.ttf'}:text='@brody.the.surfer':fontsize=34:fontcolor=white@0.72:borderw=3:bordercolor=0x10212e@0.45:x=(w-tw)/2:y={info.get('markY') or 212}",
                    "-c:v", "libx264", "-crf", "21", "-maxrate", "3600k", "-bufsize", "7200k", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(shelf / f"{name}.mp4")], check=True)
    (shelf / f"{name}.json").write_text(json.dumps({"name": name, "nr": info["nr"], "title": info["title"], "caption": info["caption"], "kind": info.get("kind", "story"), "comment": info.get("comment", ""), "angle": info.get("angle", ""), "hook": info.get("hook", ""), "tags": info.get("tags", []), "seconds": round(sum(s["frames"] for s in info["plan"]) / 30)}, ensure_ascii=False, indent=1), "utf-8")


if __name__ == "__main__":
    names = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--new" in sys.argv:
        names = [p.stem for p in sorted((ROOT / "episodes").glob("*.js")) if not (ROOT / "fertig" / f"{p.stem}.mp4").exists()]
    for n in names:
        make(n, "--voices" in sys.argv)
        if "--new" in sys.argv or "--finish" in sys.argv: finish(n)
