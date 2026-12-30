"""Sound of "Just one photo" (30 Dec 2026): python3 tools/mix_photo.py OUT.wav m-photo"""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
def outside(a, b, v=.16, off=0.): bed_("rocks", a, b, v, .15, .85, off, .05); bed_("sand", a, b, v * .45, -.2, .9, off + 2, .05); bed_("lap", a, b, v * .4, -.3, 1., off + 1, .05)
def roar(at, v, pan=0., r=.62, d=1.4): play("bigsplash", at, v, pan, r, 0, d, .05, .5); play("whdeep", at - .15, v * .6, pan, .8)
outside(0, S[2], .17); outside(S[2], S[10], .17, 4.)
for k in range(5): step(.04 + k * .125, .30, -.1, .8); grit(.05 + k * .125, .07, .07, -.1)
grit(.58, .30, .34, -.1); thud(.60, .22, -.1, 84); play("whsoft", .20, .20, .5, 1.3); roar(.25, .20, -.4); play("gull", 1.4, .06, .5, .9, 0, .8, fo=.3)
roar(S[1] + .25, .30, .3); roar(S[1] + 1.35, .16, -.4, .7)
for k, c, g in ((2, .92, .24), (4, 1.12, .34), (5, 1.30, .34)): roar(S[k] + .15, g, -.2 + .1 * k); shutter(S[k] + c, .75)
rise(S[3] - .1, S[4], .16, 150, 1500); roar(S[3] + .1, .34, .5, .55)
play("whsoft", S[5] + .90, .30, 0, 1.5); step(S[5] + .84, .22); step(S[5] + .90, .20, .2)
for k in (6, 7, 8): shutter(S[k] + .16, .80); roar(S[k], .26, .1 * (k - 7), .55 + .05 * (k - 6), .55)
roar(S[9] + .1, .22, .3); cloth(S[9] + .2, .06, .2)
# the wave of his life
bed_("rocks", S[10], S[11], .42, .1, .85, 2., .03); bed_("rocks", S[10], S[11], .34, -.3, .6, 7., .03); roar(S[10] + .1, .55, -.2, .55, 1.6); play("whdeep", S[10] - .1, .40, 0, .7)
bed_("deep", S[11], S[12], .46, 0, .85, 2., .03); bed_("rocks", S[11], S[12], .22, .2, .55, 3., .03); play("heart", S[11] + .06, .55, 0, 1.0, 0, S[12] - S[11] - .1, fo=.08)
outside(S[12], S[13], .12, 9.); roar(S[12] + .05, .20, 0, .5)
outside(S[13], S[14], .13, 3.); 
for k in range(3): splash(S[13] + .05 + k * .15, .26 - .06 * k, -.05); step(S[13] + .10 + k * .15, .14)
drops_(S[13] + .4, S[14], 9, .07)
# the film: far away the wave of his life, close by a nose
T0, T1 = S[14], S[15]; n = int((T1 - T0) * sr); a = snd("rocks", .7)[int(3 * sr):][:n].copy(); b = snd("bigsplash", .6); a[:min(n, len(b))] += 1.4 * b[:min(n, len(b))]; h = snd("heart", 1.)[:n]
put(T0, one(bp(a, 420, 2600)) * edge(len(a), .01), .17)
br = lambda at, d, v, lo, hi: put(at, one(bp(nz(int(d * sr)), lo, hi)) * np.sin(np.linspace(0, np.pi, int(d * sr))) ** 1.3, v)
br(T0 + .15, .75, .34, 700, 2600); br(T0 + 1.05, .62, .26, 380, 1500); br(T0 + 1.85, .70, .36, 700, 2600); tick(T0 + .02, .20, 1500)
# nothing. The sea is flat
bed_("lap", S[15], E, .10, -.1, .9, 2., .03); play("gull", S[15] + .25, .10, .4, .85, 0, 1.0, fo=.3); drops_(S[15] + .2, E, 8, .10); play("whsoft", I(15) - .12, .16, .4, 1.6)
finish()
