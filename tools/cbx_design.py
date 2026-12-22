"""Runs on GitHub (cbx.yml), step 1: Qwen3-TTS VoiceDesign (Apache 2.0) invents each character's voice from cbx/voices.json
and acts every line of cbx/todo.json from its stage direction. Several tries per line, tools/cbx_check.py keeps the best."""
import json, sys, time
from pathlib import Path
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
sys.path.insert(0, str(Path(__file__).parent))
from cbx_check import score
D = Path(__file__).parent.parent / "cbx"; RAW = Path("/tmp/raw"); RAW.mkdir(exist_ok=True); (D / "ref").mkdir(exist_ok=True)
V = json.loads((D / "voices.json").read_text()); todo = json.loads((D / "todo.json").read_text())
torch.manual_seed(11); torch.set_num_threads(4)
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
t0, budget = time.time(), 60 * float(sys.argv[1])


def best(out, text, instruct, f0, tries, cap):
    top = -9
    for i in range(tries):
        t = time.time(); w, sr = m.generate_voice_design(text=text, language="English", instruct=instruct, max_new_tokens=cap)
        s, heard, hz, sec = score(w[0], sr, text, f0)
        print(f"  {s} {hz} Hz {sec} s ({time.time() - t:.0f} s) {heard!r}", flush=True)
        if s > top: top = s; sf.write(out, w[0], sr)
        if s > .93: break
    return top


for k, v in V.items():
    if k != "_note" and not (D / "ref" / f"{k}.wav").exists() and any(t["who"] == k for t in todo):
        print("VOICE", k, flush=True); best(D / "ref" / f"{k}.wav", v["text"], v["desc"], v["f0"], 3, 260)
rep = {}
for t in todo:
    if (D / f"{t['key']}.wav").exists() or time.time() - t0 > budget: continue
    v = V[t["who"]]; print(t["who"], t["text"], flush=True)
    rep[t["key"]] = best(RAW / f"{t['key']}.wav", t["text"], v["desc"] + (f" Acting for this line: {t['act']}." if t.get("act") else ""), v["f0"], 4, 60 + 12 * len(t["text"].split()))
(RAW / "report.json").write_text(json.dumps(rep))
