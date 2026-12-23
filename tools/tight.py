"""python tools/tight.py FILM : cuts the dead air out of a finished film, without filming again.
Daniel, 23 Dec: "It feels really long, not flowing. Long breaks can be good if comically used, but often it's just awkward dead silence, that's when you swipe."
Every line starts at once (.05 s) and the cut comes right after it (.08 s); pauses inside a line shrink to .18 s. Only the pauses written down in CUTS stay:
those are jokes. The sound is mixed again from the voices, the pictures are taken from fertig/FILM.mp4. The old film goes to /tmp/long/."""
import copy, json, shutil, subprocess, sys
from pathlib import Path
import numpy as np
ROOT = Path(__file__).parent.parent; sys.path.insert(0, str(ROOT))
import make
F, SR = make.FPS, make.SR
LONG = ROOT / "long"  # the films as they were filmed, only in the workspace
PRE, POST, INSIDE = .05, .08, .18
# shot number: pre / post = pause before / after the lines that is meant; beats = {line: pause before it}; pictures without words: off = skip at the start, len = how long; loop = no guitar at the end
CUTS = json.loads((ROOT / "tools" / "cuts.json").read_text("utf-8"))


def squeeze(x):
    """Shortens silence inside a line. Returns the sound and the cuts as (position in seconds in the new sound, seconds removed)."""
    n = int(.02 * SR); e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)]); body = np.flatnonzero(e > .02)
    if not len(body): return x, []
    quiet, out, cuts, pos, i = e < .012, [], [], 0, body[0]
    while i < body[-1]:
        if quiet[i]:
            j = i
            while j < body[-1] and quiet[j]: j += 1
            if (j - i) * .02 > INSIDE + .06:
                keep = int(INSIDE / 2 * SR); a, b = i * n + keep, j * n - keep; f = int(.008 * SR)
                p = x[pos:a].copy(); p[-f:] *= np.linspace(1, 0, f); out.append(p); cuts.append((sum(map(len, out)) / SR, (b - a) / SR)); pos = b
            i = j
        else: i += 1
    return np.concatenate(out + [x[pos:]]), cuts


def tight(name):
    from playwright.sync_api import sync_playwright
    from scipy.io import wavfile
    with sync_playwright() as p: ep = make.browser(p).evaluate("n => load(n)", name)
    old, _ = make.plan_audio(copy.deepcopy(ep)); done = ROOT / "fertig" / f"{name}.mp4"; count = lambda f: int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip().strip(",") or 0)
    LONG.mkdir(exist_ok=True); src = LONG / f"{name}.mp4"
    total = sum(s["frames"] for s in old)
    if count(done) == total: shutil.copy(done, src)  # freshly filmed: keep the long version, every new cut starts from it
    if not src.exists() or count(src) != total: sys.exit(f"{name}: no filmed version with {total} frames: film it again first")
    spec, new_ep, cuts, speak = CUTS.get(name, {}), copy.deepcopy(ep), [], make.speak
    new_ep["tight"] = True
    for k, s in enumerate(new_ep["shots"]):
        c = spec.get(str(k), {}); was = s.get("pre", .2)
        if s["lines"]:
            s["pre"] = min(c.get("pre", PRE), was); s["post"] = c.get("post", POST) if not c.get("sfx") or any((make.SOUNDS / f"{f['n']}{e}").exists() for f in c["sfx"] for e in (".wav", ".mp3")) else POST; s["min"] = 0; shift = was - s["pre"]
            for i, l in enumerate(s["lines"]): l["gap"] = 0; l["beat"] = c.get("beats", {}).get(str(i), .1 if i else 0)
        else:
            shift = c.get("off", 0); L = c.get("len", 1.4); s["pre"] = 0; s["post"] = L; s["min"] = L
        for f in s.get("sfx", []):
            if "after" not in f: f["at"] = max(0, f.get("at", 0) - shift); f.update({"to": f["to"] - shift} if "to" in f else {})
        s["sfx"] = [f for f in s.get("sfx", []) if f["n"] not in c.get("mute", [])] + [f for f in c.get("sfx", []) if (make.SOUNDS / f"{f['n']}.wav").exists() or (make.SOUNDS / f"{f['n']}.mp3").exists()]
        if "music" in c: s["music"] = c["music"]
        s["shift"] = shift
    def shorter(l):
        x, c = squeeze(speak(l)); cuts.append(c); return x
    fx = make.fx
    if spec.get("loop"): make.fx = lambda n: np.zeros(1) if n == "sting" else fx(n)  # "loop": true = the last word runs straight into the first one: no guitar at the end, .08 s fade
    make.speak = shorter; plan, sound = make.plan_audio(new_ep); make.speak, make.fx = speak, fx
    if spec.get("loop"): sound[-int(.08 * SR):] *= np.linspace(1, 0, int(.08 * SR))
    # which old frame shows at every new frame?
    want, base, n = [], 0, 0
    for s, o, e in zip(plan, old, new_ep["shots"]):
        mine = cuts[n:n + len(s["lines"])]; n += len(s["lines"])
        for i in range(s["frames"]):
            t = i / F
            if not s["lines"]: q = t + e["shift"]
            else:
                j = max((k for k, l in enumerate(s["lines"]) if t >= l["start"] - (.05 if k else 9)), default=0); a, b = s["lines"][j], o["lines"][j]
                q = b["start"] + (t - a["start"]); q += sum(d for at, d in mine[j] if t - a["start"] >= at)
            want.append(base + min(o["frames"] - 1, max(0, round(q * F))))
        base += o["frames"]
    want = list(np.maximum.accumulate(want)); wav = Path(f"/tmp/{name}.wav"); wavfile.write(wav, SR, (sound * 32767).astype(np.int16)); out = Path(f"/tmp/{name}.tight.mp4"); size = 1080 * 1920 * 3 // 2
    dec = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", str(src), "-f", "rawvideo", "-pix_fmt", "yuv420p", "-"], stdout=subprocess.PIPE)
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", "1080x1920", "-r", str(F), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-crf", "19", "-maxrate", "5000k", "-bufsize", "10000k", "-preset", "veryfast", "-pix_fmt", "yuv420p",
                            "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
    at, pic = -1, b""
    for w in want:
        while at < w: pic = dec.stdout.read(size); at += 1
        enc.stdin.write(pic)
    enc.stdin.close(); dec.kill()
    if enc.wait(): sys.exit("ffmpeg failed")
    shutil.move(out, done)
    info = ROOT / "fertig" / f"{name}.json"; d = json.loads(info.read_text("utf-8")); d["seconds"] = round(len(want) / F); info.write_text(json.dumps(d, ensure_ascii=False, indent=1), "utf-8")
    t, starts = 0, []
    for s in plan: starts.append(round(t, 1)); t += s["frames"] / F
    print(f"{name}: {total / F:.1f} s -> {len(want) / F:.1f} s", starts)


for n in sys.argv[1:]: tight(n)
