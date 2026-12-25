"""The surf school film, YouTube version with the owner's two wishes (25 Dec): it starts with the empty beach (first seconds of m-secret-spot), and the ski teacher is introduced
(owner: "no one understands [pizza] if the teacher didn't get introduced as a ski teacher"): freeze frame, cowbell, name tag. python3 tools/school_day_intro.py tag | build PROLOGUE_SECONDS"""
import subprocess, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent; OUT = Path("/tmp/sd"); OUT.mkdir(exist_ok=True); PLAIN = "/tmp/ss/src.mp4"; FREEZE, HOLD = 238, 50   # PLAIN: m-secret-spot without its caption (git show 9fea936..: fertig/m-secret-spot.mp4 as filmed)
#   # frame that stands still, for how many frames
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
    x *= .55 / np.abs(x).max(); f = int(.01 * sr); x[-f:] *= np.linspace(1, 0, f); from scipy.io import wavfile; wavfile.write(OUT / "bell.wav", sr, (np.stack([x, x], 1) * 32767).astype(np.int16))
def build(sec):
    """Piece by piece (one big filter ran out of memory): beach, bus, freeze frame with name tag, the rest. Sound is put together on its own."""
    tag(); bell(); sh(f"[ -f {OUT}/old.mp4 ] || cp fertig/m-school-day.mp4 {OUT}/old.mp4"); F = OUT / "old.mp4"; n = round(sec * 30); a = FREEZE / 30; E = "-an -r 30 -c:v libx264 -crf 21 -preset fast -pix_fmt yuv420p -video_track_timescale 30000"
    sh(f"ffmpeg -y -loglevel error -i {F} -frames:v {FREEZE} {E} {OUT}/2.mp4"); sh(f"ffmpeg -y -loglevel error -i {F} -vf \"select='eq(n,{FREEZE})'\" -vsync 0 -frames:v 1 {OUT}/f.png"); sh(f'ffmpeg -y -loglevel error -framerate 30 -loop 1 -i {OUT}/f.png -i {OUT}/tag.png -filter_complex "[0][1]overlay=0:0" -frames:v {HOLD} {E} {OUT}/3.mp4')
    sh(f"ffmpeg -y -loglevel error -i {F} -vf \"select='gte(n,{FREEZE})',setpts=N/30/TB\" {E} {OUT}/4.mp4"); parts = ["2.mp4", "3.mp4", "4.mp4"]
    if n: sh(f"ffmpeg -y -loglevel error -i {PLAIN} -frames:v {n} {E} {OUT}/1.mp4"); parts.insert(0, "1.mp4")
    (OUT / "l.txt").write_text("".join(f"file '{OUT}/{p}'\n" for p in parts)); from scipy.io import wavfile
    def wav(f): sh(f"ffmpeg -y -loglevel error -i {f} -ac 2 -ar 48000 {OUT}/w.wav"); return wavfile.read(OUT / "w.wav")[1]
    y, c = wav(F), int(a * 48000); snd = [y[:c], wavfile.read(OUT / "bell.wav")[1][:HOLD * 1600], y[c:]]
    if n: p = wav(PLAIN)[:n * 1600].astype(float); p[-480:] *= np.linspace(1, 0, 480)[:, None]; snd.insert(0, p.astype(np.int16))
    wavfile.write(OUT / "s.wav", 48000, np.concatenate(snd)); sh(f"ffmpeg -y -loglevel error -f concat -safe 0 -i {OUT}/l.txt -i {OUT}/s.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart {OUT}/out.mp4")
if sys.argv[1] == "tag": tag(); sh(f"ffmpeg -y -loglevel error -i fertig/m-school-day.mp4 -i {OUT}/tag.png -filter_complex \"[0:v]select='eq(n,{FREEZE})'[a];[a][1:v]overlay=0:0,scale=540:-1\" -vsync 0 -frames:v 1 {OUT}/tag_on.png")
else: build(float(sys.argv[2]))
