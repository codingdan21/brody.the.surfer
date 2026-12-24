"""How the NCS song was cut under Bodyboards are only for kids (24 Dec): 8 quiet beats without words (9.93 to 13.24 s), then straight to the drop at 19.862 s, tempo 145.00. Song file only in the workspace, never in the public repository (rules in MUSIC-NCS.md)."""
import numpy as np, subprocess, librosa
from scipy.io import wavfile
y,sr=librosa.load('/tmp/song/psychopathic.mp3',sr=48000,mono=False); B=60/145; D=19.862; CUT=99/30; N=int(13.2*sr)
pre=y[:,int((D-24*B)*sr)-int((CUT-8*B)*sr):int((D-16*B)*sr)].copy(); post=y[:,int(D*sr):int(D*sr)+N-int(CUT*sr)].copy(); pre=pre[:,-int(CUT*sr):]
print(pre.shape[1]/sr, post.shape[1]/sr)
n=pre.shape[1]; g=np.ones(n)*10**(6/20); k=int(B*sr); g[-k:]*=np.r_[np.linspace(1,.12,int(.12*sr)),np.full(k-int(.12*sr),.12)]; f=int(.02*sr); g[:f]*=np.linspace(0,1,f); g[-96:]*=np.linspace(1,0,96); pre*=g
m=int(.38*sr); h=np.ones(post.shape[1]); h[-m:]=np.linspace(1,0,m)**1.3; post*=h
x=np.concatenate([pre,post],1); wavfile.write('/tmp/song/mix.wav',sr,(np.clip(x*.5,-1,1).T*32767).astype(np.int16))
