"""Openings side by side: python3 tools/openings.py -> studio/openings.png. Every posted Instagram film, sorted by the share of people who swiped away in the first seconds (STATS.md, column Skipped), with its pictures at 0, 0.4, 0.8, 1.2, 1.7, 2.4 and 3 s. Prints how closely swiping and views go together. A film that is not filmed for now (fertig/ missing) is only listed."""
import os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
rows = []; head = None
for l in open("STATS.md"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if "Skipped" in c and "Platform" in c and "Film" in c: head = c; continue
    if head and len(c) == len(head) and c[head.index("Platform")] == "instagram":
        g = lambda k: c[head.index(k)]
        if g("Skipped") and g("Views"): rows.append((float(g("Skipped")), g("Film"), int(g("Views")), int(g("Likes") or 0), float(g("Shares per 1000 views") or 0), g("Length")))
    if l.startswith("Plays per person"): break
rows.sort(); rk = lambda a: np.argsort(np.argsort(a))
def corr(rs): s, v = np.array([r[0] for r in rs]), np.array([r[2] for r in rs]); return round(float(np.corrcoef(s, np.log(v))[0, 1]), 2), round(float(np.corrcoef(rk(s), rk(v))[0, 1]), 2)
print(len(rows), "films. Swiped away against views (correlation with log views, rank correlation; -1 = more swiping, fewer views):", corr(rows)); print("without the best and the worst film:", corr(rows[1:-1]))
for r in rows: print(f"{r[0]:5.1f} %  {r[2]:6d} views  {r[3]:4d} likes  {r[4]:4.1f} shares/1000  {r[5]:>5}  {r[1]}")
f = ImageFont.truetype("fonts/" + next((x for x in sorted(os.listdir("fonts")) if "Bold" in x and x.endswith(".ttf")), sorted(os.listdir("fonts"))[0]), 17); T = (0, .4, .8, 1.2, 1.7, 2.4, 3.0); W, H = 118, 210
im = Image.new("RGB", (2 * (210 + len(T) * W + 20), (len(rows) + 1) // 2 * (H + 8)), "white"); d = ImageDraw.Draw(im)
for i, r in enumerate(rows):
    x0, y = (i // ((len(rows) + 1) // 2)) * (210 + len(T) * W + 20), (i % ((len(rows) + 1) // 2)) * (H + 8); p = f"fertig/{r[1]}.mp4"
    d.text((x0 + 4, y + 20), f"{r[0]:.0f} % swiped\n{r[1]}\n{r[2]} views\n{r[3]} likes\n{r[5]}", font=f, fill="black")
    for k, t in enumerate(T if os.path.exists(p) else ()):
        o = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(t), "-i", p, "-frames:v", "1", "-vf", f"scale={W-4}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        if len(o) == (W - 4) * H * 3: im.paste(Image.frombytes("RGB", (W - 4, H), o), (x0 + 210 + k * W, y))
im.quantize(256, dither=0).save("studio/openings.png")
