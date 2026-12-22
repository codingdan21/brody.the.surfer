"""Runs on GitHub (cbx.yml): creates each character's reference voice from its description in cbx/voices.json
with Parler-TTS large (Apache 2.0). Chatterbox then acts every line in that voice."""
import json
from pathlib import Path
import soundfile as sf, torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer
D = Path(__file__).parent.parent / "cbx"
voices = {k: v for k, v in json.loads((D / "voices.json").read_text()).items() if not k.startswith("_")}
todo = [k for k in voices if not (D / "ref" / f"{k}.wav").exists()]
if todo:
    name = "parler-tts/parler-tts-large-v1"; model = ParlerTTSForConditionalGeneration.from_pretrained(name); tok = AutoTokenizer.from_pretrained(name); torch.manual_seed(7)
    for k in todo:
        v = voices[k]; d = tok(v["desc"], return_tensors="pt"); p = tok(v["text"], return_tensors="pt")
        a = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        sf.write(D / "ref" / f"{k}.wav", a.cpu().numpy().squeeze(), model.config.sampling_rate); print("voice", k, flush=True)
