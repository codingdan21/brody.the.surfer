"""Sound of "When someone borrows your board" (30 Dec 2026): python3 tools/mix_note.py OUT.wav m-note
Every KLONK has to hurt. And when he sees his name: nothing at all."""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
RT = 1.5
def shore(a, b, v=.10, off=0.): bed_("rocks", a, b, v, .2, .75, off, .04); bed_("lap", a, b, v * .8, -.2, .95, off + 1, .04)
def klonk(T, g, pan=0., k=0): grit(T - .20, .20, .16 * g, pan); bonk(T, .42 * g, 150 + 18 * (k % 3), pan); play("woodk", T, .62 * g, pan, .78 + .07 * (k % 3)); play("card", T + .015, .30 * g, pan, .72); play("ice", T + .02, .12 * g, pan, 1.3, 0, .30, fo=.12); thud(T, .16 * g, pan, 92)
def krrk(T, g=1.): play("creak", T - .34, .30 * g, .1, 1.5, 0, .36, fo=.05); grit(T - .10, .30, .40 * g, .1); play("ice", T, .55 * g, .1, .95, 0, .5, fo=.2); play("rip", T - .02, .28 * g, .1, 1.3, 0, .30, fo=.1); bonk(T, .24 * g, 230, .1); play("plink", T + .55, .16 * g, .3, .8); play("card", T + .56, .20 * g, .3, 1.4)
# 30 Dec, 17:30, "Learn this" (first something rises, then silence): the tide comes in under the talk, a little more with every shot, and twice it is simply gone:
# while he hangs in the air above the board, and when the board turns over and shows the name. Only real sounds, no music, no whoosh.
CUT1 = S[12] + .50; CUT2 = S[13] + 1.12
def tide(a, b, v0, v1, off=0.):   # the sea, getting louder from v0 to v1, cut off hard
    n = int((b - a) * sr); g = np.linspace(0, 1, n) ** 1.6 * (v1 - v0) + v0
    tt = a + np.arange(n) / sr; duck = np.ones(n)
    for q in range(len(plan)):
        for l in L[q]: duck[(tt > S[q] + l["start"] - .10) & (tt < S[q] + l["end"] + .10)] = .60   # words first
    g = g * np.convolve(np.pad(duck, 2400, mode="edge"), np.ones(4801) / 4801, "valid")
    for name, pan, rate, w in (("rocks", .2, .75, 1.), ("rocks", -.35, .60, .8), ("lap", -.2, .95, .7)):
        y = snd(name, rate); y = np.tile(y[int(off * sr) % len(y):], int(np.ceil(n / max(1, len(y) - int(off * sr) % len(y)))) + 1)[:n] * g * w; m = int(.03 * sr); y[:m] *= np.linspace(0, 1, m); y[-int(.012 * sr):] *= np.linspace(1, 0, int(.012 * sr)); put(a, y, 1., pan); off += 1.3
tide(0, S[10], .10, .17); tide(S[10], S[11], .17, .22, 3.); tide(S[11], CUT1, .22, .46, 5.)
tide(S[12] + 1.5, S[13], .05, .10, 2.); tide(S[13], CUT2, .10, .42, 4.)
for k in range(15, len(plan)): shore(S[k], S[k + 1], {15: .03, 16: .05, 17: .035, 18: .045, 20: .34, 21: .08, 22: .05}.get(k, .08), 1.7 * k % 9)
# 0: he drags it
n = 1
while (n - .45) / RT < S[1] - .1: klonk((n - .45) / RT, 1.0, .05, n); step((n - .45) / RT - .22, .16, -.1, .6); n += 1
play("gull", 1.0, .07, -.5, .9, 0, .8, fo=.3)
# 1: from far away
n = 1
while S[1] + (n - .55) / RT < S[2] - .1: klonk(S[1] + (n - .55) / RT, .34, .15, n); n += 1
klonk(S[2] + .20, .30, 0, 1); klonk(S[2] + .50, .22, 0, 2)
krrk(S[4] + .62); krrk(S[6] + .42); krrk(S[6] + .98, 1.1)
play("whsoft", S[4] + .66, .16, .3, 1.4); play("whsoft", S[6] + .46, .16, .3, 1.5); play("whsoft", S[6] + 1.02, .16, .3, 1.3)
klonk(S[8] + .18, .30, 0, 1); klonk(S[8] + .44, .24, 0, 2)
# 10: four metres
T = S[10]; step(T + .20, .22); grit(T + .44, .16, .30); play("rip", T + .54, .40, 0, 1.0, 0, .34, fo=.1); slap(T + .57, .22); step(T + 1.60, .18); step(T + 1.95, .20)
grit(T + 2.06, .18, .26); slap(T + 2.24, .62); thud(T + 2.24, .60, 0, 78); play("thump", T + 2.24, .40, 0, .8); play("breath", T + 2.95, .14, 0, .8, 0, .5, fo=.2); step(T + 3.8, .20); step(T + 4.12, .22)
play("whsoft", T + 4.20, .22, 0, 1.4); thud(T + 4.38, .70, 0, 70); play("thump", T + 4.38, .46, 0, .7); play("card", T + 4.39, .26); step(T + 5.3, .18); cloth(T + 5.35, .10)
# 12: with both feet
T = S[12]; L_ = T + .98; play("ice", L_, 1.0, 0, .62, 0, .9, fo=.4); play("woodk", L_, .95, 0, .60); play("rip", L_ + .01, .60, 0, .8, 0, .4, fo=.15); bonk(L_, .55, 120); thud(L_, .85, 0, 64); play("card", L_ + .02, .5, 0, .6); grit(L_ + .05, .5, .22); [play("plink", L_ + .35 + .12 * z, .12, .3 - .2 * z, 1. + .2 * z) for z in range(4)]
# 13: it turns over
T = S[13]; play("creak", T + .12, .22, 0, .8, 0, .9, fo=.2); klonk(T + 1.10, .55, 0, 2); play("card", T + 1.24, .12, 0, 1.3)
play("gull", S[14] + .75, .06, .5, .8, 0, .9, fo=.3)
# 20, 21: the sea comes up to him, and he surfs
T = S[20]; [step(T + .12 + .40 * k, .22) for k in range(3)]; rise(T, T + 1.3, .42, 120, 1400); play("bigsplash", T + 1.18, .95, 0, .85, 0, 1.2, fo=.5); play("plunge", T + 1.30, .50)
bed_("rocks", S[21], S[22], .72, .1, .9, 2., .04); bed_("rocks", S[21], S[22], .42, -.3, .62, 6., .04); play("bigsplash", S[21] + .1, .62, -.2, .6, 0, 1.8, fo=.5)
# 22: the van
T = S[22]; bed_("wind", T, E, .26, 0, .8, 0, .10); play("page", T + .9, .24, .3); play("page", T + 2.5, .16, .3, 1.1); play("gull", T + 1.6, .13, -.5, .85, 0, 1.0, fo=.3)
finish()
