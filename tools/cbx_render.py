"""Runs on GitHub (cbx.yml), step 2: Chatterbox voice conversion (MIT) gives every acted line the character's own voice,
so Brody is always the same Brody however he feels. Keeps the original take where the conversion hurts the words."""
import json, sys
from pathlib import Path
import soundfile as sf, torchaudio as ta
from chatterbox.vc import ChatterboxVC
sys.path.insert(0, str(Path(__file__).parent))
from cbx_check import score
D = Path(__file__).parent.parent / "cbx"; RAW = Path("/tmp/raw")
V = json.loads((D / "voices.json").read_text()); todo = json.loads((D / "todo.json").read_text())
vc = ChatterboxVC.from_pretrained("cpu"); left, rep = [], []
for t in todo:
    out, raw = D / f"{t['key']}.wav", RAW / f"{t['key']}.wav"
    if out.exists(): continue
    if not raw.exists(): left.append(t); continue
    f0 = V[t["who"]]["f0"]; x, sr = sf.read(raw); a = score(x, sr, t["text"], f0)
    y = vc.generate(str(raw), target_voice_path=str(D / "ref" / f"{t['who']}.wav")); b = score(y.squeeze().cpu().numpy(), vc.sr, t["text"], f0)
    conv = b[0] >= a[0] - .12
    if conv: ta.save(str(out), y.cpu(), vc.sr)
    else: sf.write(out, x, sr, subtype="PCM_16")
    rep.append({"who": t["who"], "text": t["text"], "own_voice": conv, "before": a, "after": b}); print(rep[-1], flush=True)
(D / "todo.json").write_text(json.dumps(left, indent=1)); (D / "report.json").write_text(json.dumps(rep, indent=1, ensure_ascii=False))
