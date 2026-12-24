"""python3 review/pack.py NAME [NAME...]  ->  review/packs/NAME/ : what a viewer gets, for the independent reviewer (REVIEWER.md).
first3.png  : frames at 0.0, 0.5, 1.0 ... 3.0 s (the swipe decision)
film.png    : one frame every 1.5 s after that, each with its time
lines.txt   : every spoken line with speaker, from the script (and what a listener actually hears, if the speech model is here)
facts.json  : title, kind, length, caption, comment, hook, on-screen banner texts, and the numbers if it was posted
"""
import sys, json, re, io, subprocess, pathlib
from PIL import Image, ImageDraw
R = pathlib.Path(__file__).resolve().parent.parent
NAMES = {'T': 'Brody', 'G': 'Gary', 'M': 'Steve (gull)', 'K': 'crab', 'S': 'shark', 'L': 'Linda', 'C': 'kid', 'D': 'clerk/judge', 'B': 'big guy', 'O': 'old woman', 'P': 'man P', 'H': 'man H', 'N': 'man N', 'Q': 'mother', 'A': 'lifeguard', 'F': 'farmer', 'R': 'French longboarder', 'E': 'ski teacher', 'J': 'comedian', 'W': 'Santa the inspector', 'X': 'crowd'}

def frame(f, t, w=270):
    j = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", f"{t:.2f}", "-i", str(f), "-frames:v", "1", "-vf", f"scale={w}:-1", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True).stdout
    return Image.open(io.BytesIO(j)).convert("RGB")

def sheet(f, times, out, cols):
    T = [frame(f, t) for t in times]; w, h = T[0].size
    o = Image.new("RGB", (w * cols, (h + 22) * ((len(T) + cols - 1) // cols)), "white"); d = ImageDraw.Draw(o)
    for i, (t, im) in enumerate(zip(times, T)):
        x, y = w * (i % cols), (h + 22) * (i // cols); o.paste(im, (x, y + 22)); d.text((x + 6, y + 5), f"{t:.1f} s", fill="black")
    o.save(out)

def heard(f):
    try:
        import numpy as np, sherpa_onnx as so
        b = "/root/surf/tts/sherpa-onnx-whisper-small/small-"
        rec = so.OfflineRecognizer.from_whisper(b + "encoder.int8.onnx", b + "decoder.int8.onnx", b + "tokens.txt", language="en", num_threads=2)
    except Exception:
        return None
    x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32); out = []
    for a in range(0, len(x), 5 * 16000):
        c = rec.create_stream(); c.accept_waveform(16000, np.r_[x[a:a + 5 * 16000], np.zeros(6000, np.float32)]); rec.decode_stream(c); out.append(f"{a / 16000:4.0f}-{a / 16000 + 5:.0f} s: {c.result.text.strip()}")
    return out

for n in sys.argv[1:]:
    f = R / "fertig" / f"{n}.mp4"; card = json.loads((R / "fertig" / f"{n}.json").read_text()); s = (R / "episodes" / f"{n}.js").read_text()
    o = R / "review" / "packs" / n; o.mkdir(parents=True, exist_ok=True)
    D = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)
    sheet(f, [i * .5 for i in range(7)], o / "first3.png", 7)
    sheet(f, [3.5 + i * 1.5 for i in range(int((D - 3.6) / 1.5) + 1)], o / "film.png", 8)
    L = [f"{NAMES.get(w, w)}: {a or b}" for w, a, b in re.findall(r"\['([A-Z])', (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")", s)]
    h = heard(f)
    (o / "lines.txt").write_text("SCRIPT (in order):\n" + "\n".join(L) + ("\n\nWHAT A LISTENER HEARS (speech model, 5 s chunks):\n" + "\n".join(h) if h else "") + "\n")
    banners = re.findall(r"(?:meme|big|hook): '((?:[^'\\]|\\.)*)'", s)
    st = json.loads((R / "stats.json").read_text()).get(n, {}) if (R / "stats.json").exists() else {}
    posted = [d for d in json.loads((R / "posted.json").read_text()) if d["name"] == n]
    facts = {k: card.get(k) for k in ("title", "kind", "caption", "comment", "hook", "angle", "tags")} | {"seconds": round(D, 1), "on_screen_texts": banners, "posted": posted[0]["date"] if posted else None, "numbers": st}
    (o / "facts.json").write_text(json.dumps(facts, indent=1, ensure_ascii=False))
    print(o)
