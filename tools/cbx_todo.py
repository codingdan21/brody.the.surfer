"""Lists every spoken line of the given films that has no Chatterbox take yet (cbx/todo.json),
and makes a reference sample of each character's current voice (cbx/ref/WHO.wav), so the new takes keep the same voice."""
import json, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, str(Path(__file__).parent.parent))
import make
REF = "Well, look at that. The waves are coming in, the sun is out, and honestly? This is going to be a really good day."
REFS = {"T": "Duuude. Brah, it is pumping out there. Like, totally firing. I am so stoked right now, it is gnarly, bro.",   # laid-back surf bro
        "G": "Right then, mate. Yesterday was better. Today is a bit rubbish, if I am honest. Fair enough.",   # dry, slow, deadpan
        "M": "Hello, my friend. Very good price for you. Ten euros. Today only. Special offer. You will not find better.",   # Steve, the salesman
        "H": "Oh my gosh, bro-dude! Cowabunga! I am totally a surfer now, this is the best day of my whole entire life!"}   # the over-excited kook
make.TODO = []
for name in sys.argv[1:]:
    make.make(name, True)
todo = {t["key"]: {**t, "feel": t.get("feel", make.CBX_FEEL.get(t["who"], .5))} for t in make.TODO if not (make.CBX / f"{t['key']}.wav").exists()}
cast = json.loads((make.CBX / "voices.json").read_text())
for who in {t["who"] for t in todo.values()}:
    ref = make.CBX / "ref" / f"{who}.wav"
    if not ref.exists() and who not in cast:  # characters without a description keep a sample of their old voice
        name, speed = make.CAST[who]
        x, sr = make.kokoro().create(REFS.get(who, REF), voice=name, speed=speed, lang="en-gb" if name[0] == "b" else "en-us")
        wavfile.write(ref, sr, (np.clip(x, -1, 1) * 32767).astype(np.int16))
old = json.loads((make.CBX / "todo.json").read_text()) if (make.CBX / "todo.json").exists() else []
old_keys = {t["key"] for t in old}
(make.CBX / "todo.json").write_text(json.dumps(old + [t for k, t in todo.items() if k not in old_keys], indent=1))
print(len(todo), "lines to render")
