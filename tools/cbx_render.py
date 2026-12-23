"""Runs on GitHub (cbx.yml), step 2: Chatterbox voice conversion (MIT) gives every acted line the character's own voice,
so Brody is always the same Brody however he feels. Keeps the original take where the conversion hurts the words."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf, torch, torchaudio as ta
from chatterbox.vc import ChatterboxVC
sys.path.insert(0, str(Path(__file__).parent))
from cbx_check import score
D = Path(__file__).parent.parent / "cbx"; RAW = Path("/tmp/raw")
V = json.loads((D / "voices.json").read_text()); todo = json.loads((D / "todo.json").read_text())
vc = ChatterboxVC.from_pretrained("cpu"); left, rep = [], []


def convert(raw, who):
    """Very short lines ("Before.", "Gary.") give the converter too little to hold on to and come back as a stranger's voice
    (Daniel heard it, 23 Dec). So a short line is said three times in a row and the middle one is cut out."""
    x, sr = sf.read(raw); ref = str(D / "ref" / f"{who}.wav"); x = x if x.ndim == 1 else x.mean(1)
    if len(x) / sr >= 1.5: return vc.generate(str(raw), target_voice_path=ref)
    gap = np.zeros(int(.35 * sr)); sf.write("/tmp/three.wav", np.concatenate([x, gap, x, gap, x]), sr); y = vc.generate("/tmp/three.wav", target_voice_path=ref)
    a = (len(x) + len(gap)) / sr; return y[..., max(0, int((a - .06) * vc.sr)):int((a + len(x) / sr + .08) * vc.sr)]


for t in todo:
    out, raw = D / f"{t['key']}.wav", RAW / f"{t['key']}.wav"
    if out.exists(): continue
    if not raw.exists(): left.append(t); continue
    f0 = V[t["who"]]["f0"]; x, sr = sf.read(raw); a = score(x, sr, t["text"], f0)
    y = convert(raw, t["who"]); b = score(y.squeeze().cpu().numpy(), vc.sr, t["text"], f0)
    conv = b[0] >= a[0] - .12
    if conv: ta.save(str(out), y.cpu(), vc.sr)
    else: sf.write(out, x, sr, subtype="PCM_16")
    rep.append({"who": t["who"], "text": t["text"], "own_voice": conv, "before": a, "after": b}); print(rep[-1], flush=True)
(D / "todo.json").write_text(json.dumps(left, indent=1)); (D / "report.json").write_text(json.dumps(rep, indent=1, ensure_ascii=False))
