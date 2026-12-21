"""Runs on GitHub (cbx.yml): renders every line in cbx/todo.json with Chatterbox (MIT, open source),
cloned from the character's own reference sample, with more or less acting per character."""
import json, sys, time
from pathlib import Path
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS
D = Path(__file__).parent.parent / "cbx"
todo = json.loads((D / "todo.json").read_text())
model = ChatterboxTTS.from_pretrained(device="cpu")
t0, left = time.time(), []
for t in todo:
    out = D / f"{t['key']}.wav"
    if out.exists(): continue
    if time.time() - t0 > 60 * float(sys.argv[1] if len(sys.argv) > 1 else 50): left.append(t); continue
    wav = model.generate(t["text"], audio_prompt_path=str(D / "ref" / f"{t['who']}.wav"), exaggeration=t["feel"], cfg_weight=.5 if t["feel"] < .6 else .35)
    ta.save(str(out), wav, model.sr); print("ok", t["who"], t["text"], flush=True)
(D / "todo.json").write_text(json.dumps(left, indent=1))
