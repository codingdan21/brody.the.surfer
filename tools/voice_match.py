"""python tools/voice_match.py FILM ... : how well does every line fit its character's voice? (columns: likeness to the reference, likeness to the other lines, pitch)
Daniel, 23 Dec: \"the first line, the voice is really weird\". It was the only line that had not been converted (0.67, all others 0.83 and more).
Rule: under 0.70 (under 0.65 for one or two words) -> record again, several takes, use the best. Never bend a take by computer.
Needs: pip install resemblyzer"""
import sys, json, warnings, numpy as np, librosa; warnings.filterwarnings('ignore')
sys.path.insert(0,str(__import__('pathlib').Path(__file__).parent.parent)); import make
import torch, functools
_l=torch.load; torch.load=lambda *a,**k: _l(*a,**{**k,'weights_only':False})  # the weights ship inside the same pip package as the code
from resemblyzer import VoiceEncoder, preprocess_wav
enc=VoiceEncoder('cpu',verbose=False)
def emb(f):
    x,sr=librosa.load(str(f),sr=16000); 
    p,v,_=librosa.pyin(x,fmin=55,fmax=480,sr=16000); hz=np.nanmedian(p[v]) if v.any() else 0
    x=x/max(1e-6,np.abs(x).max())*.7; 
    if len(x)<16000*1.7: x=np.tile(x,int(np.ceil(16000*1.7/len(x))))
    return enc.embed_utterance(x),hz
C=make.CBX
if __name__=='__main__':
    seen={}
    for name in sys.argv[1:]:
        log=[]; o=make.cbx_key
        def rec(line,*a,**k):
            r=o(line,*a,**k); log.append({'key':r,'who':line['who'],'text':line.get('say',line['text'])}); return r
        make.cbx_key=rec; make.TODO=[]; make.make(name,True); make.cbx_key=o
        for t in log:
            f=C/f"{t['key']}.wav"
            if f.exists(): seen[t['key']]=(name,t)
    E={k:emb(C/f"{k}.wav") for k in seen}
    who={}
    for k,(n,t) in seen.items(): who.setdefault(t['who'],[]).append(k)
    for w,ks in sorted(who.items()):
        ref=emb(C/'ref'/f'{w}.wav')[0] if (C/'ref'/f'{w}.wav').exists() else None
        for k in ks:
            o=[float(E[k][0]@E[j][0]) for j in ks if j!=k]
            r=float(E[k][0]@ref) if ref is not None else 1; print(("CHECK " if r<(.65 if len(seen[k][1]['text'].split())<3 else .70) else "ok    ")+f"{w} {float(E[k][0]@ref) if ref is not None else 0:.2f} {np.mean(o) if o else 0:.2f} {E[k][1]:.0f}Hz {seen[k][0]} | {seen[k][1]['text']}")
