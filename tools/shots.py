"""Films single shots here in the workspace, one file each, so that every shot can be looked at and repeated alone (Daniel, 25 Dec: the films made here are better).
python3 tools/shots.py FILM K [K ...]                films the shots K (0 = first) to out/FILM.shots/K.mp4
python3 tools/shots.py FILM --join SOUND.wav OUT.mp4 joins all shots, lays the sound under them and writes the channel name on top (--name-from 4.3 = only from that second on)"""
import sys, json, base64, subprocess, time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(ROOT)); import make
name = sys.argv[1]; D = ROOT / "out" / f"{name}.shots"; D.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    page = make.browser(p); ep = page.evaluate("n => load(n)", name); plan, _ = make.plan_audio(ep); st = [0]
    for q in plan: st.append(st[-1] + q["frames"])
    if "--join" not in sys.argv:
        page.evaluate("p => start(p)", plan)
        for k in map(int, sys.argv[2:]):
            t0 = time.time(); tmp = D / f"{k}.tmp.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", "30", "-i", "-", "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "13", "-preset", "veryfast", str(tmp)], stdin=subprocess.PIPE)
            for i in range(st[k], st[k + 1]): ff.stdin.write(base64.b64decode(page.evaluate("i => frame(i)", i).split(",", 1)[1]))
            ff.stdin.close()
            if ff.wait(): sys.exit("ffmpeg failed")
            tmp.rename(D / f"{k}.mp4"); print(f"shot {k}: {st[k + 1] - st[k]} frames, {time.time() - t0:.0f} s", flush=True)
if "--join" in sys.argv:
    snd, out = sys.argv[sys.argv.index("--join") + 1:][:2]; lst = D / "list.txt"; lst.write_text("".join(f"file '{D / f'{k}.mp4'}'\n" for k in range(len(plan))))
    for k, q in enumerate(plan):
        n = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", str(D / f"{k}.mp4")], capture_output=True, text=True).stdout.strip().strip(","))
        if n != q["frames"]: sys.exit(f"shot {k} has {n} frames, the sound needs {q['frames']}: film it again")
    F0, Y0 = (sys.argv[sys.argv.index(o) + 1] if o in sys.argv else d for o, d in (('--name-from', 0), ('--name-y', 196)))   # the channel name comes later when the opening has a big title
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-i", snd, "-map", "0:v", "-map", "1:a", "-vf",
                    f"drawtext=fontfile={ROOT / 'fonts' / 'Poppins-Bold.ttf'}:text='@brody.the.surfer':fontsize=34:fontcolor=white@0.72:borderw=3:bordercolor=0x10212e@0.45:x=(w-tw)/2:y={Y0}:enable='gte(t,{F0})'",
                    "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-t", f"{st[-1] / 30:.4f}", out], check=True)
    print(out, f"{st[-1] / 30:.2f} s")
