"""Quick test of the movement: films shots small (270 x 480) and every frame, about six times faster than the real thing.
python3 tools/motion.py FILM OUT.mp4 K [K ...]   also prints how far the joints travel (0 = a statue) and the hardest jerk"""
import sys, json, base64, subprocess, time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
name, out = sys.argv[1:3]
with sync_playwright() as p:
    pg = make.browser(p); pg.on("console", lambda m: print("console:", m.text[:300]) if m.type == "error" else 0); ep = pg.evaluate("n => load(n)", name); plan, _ = make.plan_audio(ep); st = [0]
    for q in plan: st.append(st[-1] + q["frames"])
    pg.evaluate("p => { window.SMALL = .25; return start(p) }", plan); pg.evaluate("""() => { const c = document.createElement('canvas'); c.width = 270; c.height = 480; const x = c.getContext('2d'); window.mini = i => { frame(i); x.drawImage(document.querySelector('canvas'), 0, 0, 270, 480); return c.toDataURL('image/jpeg', .9) } }""")
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", "30", "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE); t0 = time.time(); n = 0
    for k in (map(int, sys.argv[3:]) if len(sys.argv) > 3 else range(len(plan))):
        for i in range(st[k], st[k + 1]): ff.stdin.write(base64.b64decode(pg.evaluate("i => mini(i)", i).split(",", 1)[1])); n += 1
    ff.stdin.close(); ff.wait(); print(f"{n} frames, {(time.time() - t0) / n:.2f} s per frame")
