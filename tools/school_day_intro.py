"""The surf school film, YouTube version with the owner's two wishes (25 Dec): it starts with the empty beach (first seconds of m-secret-spot), and the ski teacher is introduced
(owner: "no one understands [pizza] if the teacher didn't get introduced as a ski teacher"): freeze frame, cowbell, name tag. python3 tools/school_day_intro.py tag | build PROLOGUE_SECONDS"""
import subprocess, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent; OUT = Path("/tmp/sd"); OUT.mkdir(exist_ok=True); FREEZE, HOLD = 238, 50   # frame that stands still, for how many frames
sh = lambda c: subprocess.run(c, shell=True, check=True, cwd=ROOT)
def font(size): return ImageFont.truetype(str(ROOT / "fonts" / "Poppins-Bold.ttf"), size)
def tag():
    im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x0, y0, x1, y1 = 100, 1010, 980, 1330
    d.rounded_rectangle((x0 + 8, y0 + 14, x1 + 8, y1 + 14), 34, fill=(8, 20, 34, 110)); d.rounded_rectangle((x0, y0, x1, y1), 34, fill="white"); d.rounded_rectangle((x0, y0, x0 + 26, y1), 13, fill="#e02f24")
    d.text((x0 + 70, y0 + 28), "SEPP", font=font(118), fill="#e02f24"); d.text((x0 + 70, y0 + 178), "Ski teacher.", font=font(58), fill="#0f1c2e"); d.text((x0 + 70 + d.textlength("Ski teacher. ", font=font(58)), y0 + 178), "Summer job.", font=font(58), fill="#6b7a8c"); im.save(OUT / "tag.png")
def bell():
    sr = 48000; N = int(HOLD / 30 * sr); x = np.zeros(N); rng = np.random.default_rng(2)
    for t0, v in ((.0, 1), (.27, .7), (.54, .9), (.80, .6)):
        t = np.arange(int(.5 * sr)) / sr; s = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in ((587, .6, 9), (845, .7, 10), (1420, .3, 15), (2210, .18, 22))) + .12 * rng.normal(size=t.size) * np.exp(-t * 90); i = int(t0 * sr); n = min(len(s), N - i); x[i:i + n] += v * s[:n]
    x *= .30 / np.abs(x).max(); f = int(.01 * sr); x[-f:] *= np.linspace(1, 0, f); from scipy.io import wavfile; wavfile.write(OUT / "bell.wav", sr, (np.stack([x, x], 1) * 32767).astype(np.int16))
def build(sec):
    tag(); bell(); a = FREEZE / 30; F = "fertig/m-school-day.mp4" if not (OUT / "old.mp4").exists() else str(OUT / "old.mp4"); sh(f"[ -f {OUT}/old.mp4 ] || cp {F} {OUT}/old.mp4"); F = OUT / "old.mp4"; n = round(sec * 30)
    pre = f"-t {n / 30} -i fertig/m-secret-spot.mp4" if n else "-f lavfi -t 0.0333 -i color=black:s=1080x1920:r=30"
    v = f"[1:v]trim=end_frame={FREEZE},setpts=PTS-STARTPTS[a];[1:v]trim=start_frame={FREEZE}:end_frame={FREEZE + 1},setpts=PTS-STARTPTS,loop={HOLD - 1}:1:0,setpts=N/30/TB[f0];[f0][2:v]overlay=0:0[f];[1:v]trim=start_frame={FREEZE},setpts=PTS-STARTPTS[b]"
    s = f"[1:a]atrim=end={a},asetpts=PTS-STARTPTS[aa];[3:a]aresample=48000[ab];[1:a]atrim=start={a},asetpts=PTS-STARTPTS[ac]"
    head = "[0:v]setpts=PTS-STARTPTS,fps=30[p];[0:a]aresample=48000,asetpts=PTS-STARTPTS[pa];" if n else ""; g = head + v + ";" + s + (";[p][pa][a][aa][f][ab][b][ac]concat=n=4:v=1:a=1[v][s]" if n else ";[a][aa][f][ab][b][ac]concat=n=3:v=1:a=1[v][s]")
    sh(f'ffmpeg -y -loglevel error {pre} -i {F} -i {OUT}/tag.png -i {OUT}/bell.wav -filter_complex "{g}" -map "[v]" -map "[s]" -r 30 -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart {OUT}/out.mp4')
if sys.argv[1] == "tag": tag(); sh(f"ffmpeg -y -loglevel error -i fertig/m-school-day.mp4 -i {OUT}/tag.png -filter_complex \"[0:v]select='eq(n,{FREEZE})'[a];[a][1:v]overlay=0:0,scale=540:-1\" -vsync 0 -frames:v 1 {OUT}/tag_on.png")
else: build(float(sys.argv[2]))
