"""Sound of "Leaving the water with dignity" (30 Dec 2026): python3 tools/mix_dignity.py OUT.wav m-dignity"""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
def calm(a, b, v=.10, off=0.): bed_("lap", a, b, v, -.2, .95, off, .05); bed_("sand", a, b, v * .7, .2, .85, off + 1, .05)
def wade(at, v): splash(at, v, 0, .30, 300, 2400); play("plop2", at + .05, v * .5, 0, .8)
def coming(a, b, v): rise(a, b, v, 70, 700); bed_("rocks", a, b, v * .55, 0, .6, 3., .5)
def boom(at, v): play("bigsplash", at - .02, v, 0, .72, fo=.6); play("quake", at - .02, v * .55, 0, 1.0, 0, 1.2, fo=.5); thud(at, v * .7, 0, 62); play("splash", at + .12, v * .5, .3, .9); play("plunge", at + .05, v * .5, -.2, .8)
TB = O(0, 1) + .62; calm(0, TB); [wade(.25 + 1.33 * k, .16) for k in range(2)]; coming(I(0, 1) - .3, TB, .30); boom(TB, .95); bed_("rocks", TB, S[1], .30, 0, .8, 5., .04)
# up on his face, and back down
grit(S[1] + .05, .75, .50); play("splash", S[1], .40, 0, .8); play("thump", S[1] + .30, .34, 0, .8); bed_("sand", S[1], S[2], .16, .1, .9, 2., .04); play("pop", S[1] + .66, .10, 0, .7)
n = int(.80 * sr); t = np.linspace(0, 1, n); q = one(bp(nz(n), 900, 5200)) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 14 * t))) * t ** 1.2; put(S[1] + 1.34, q, .34); play("creak", S[1] + 1.36, .20, 0, 1.5, 0, .7, fo=.2)
calm(S[2], S[3], .10, 3.); play("gull", S[2] + .1, .07, .5, .9, 0, .8, fo=.3)
# he looks round
A = O(3); TB = A + .12 + .62 + .95; calm(S[3], A + .1, .10, 5.); wade(S[3] + .2, .14); coming(A - .1, TB, .42); play("whdeep", A + .10, .30, 0, .7); boom(TB, 1.0); bed_("rocks", TB, S[4], .34, 0, .8, 1., .04)
# round and round
calm(S[4], S[5], .08, 7.)
for a, d in ((S[4], 1), (I(4) - .10, -1)):
    n = int(1.12 * sr); t = np.linspace(0, 1, n); q = nrm(bp(nz(n), 160, 1900)) * (.45 + .55 * np.sin(2 * np.pi * 1.8 * t) ** 2) * np.sin(np.pi * t) ** .8 * .16; pan = np.linspace(.8, -.8, n) * d; i0 = int(a * sr); m = min(n, N - i0); x[0, i0:i0 + m] += (q * (1 - pan))[:m] * 1.4; x[1, i0:i0 + m] += (q * (1 + pan))[:m] * 1.4
    for z in range(5): play("plunge" if z % 2 else "plop2", a + .10 + z * .20, .22, (.7 - .35 * z) * d, .8 + .1 * z, fo=.1)
# dry sand
calm(S[5], S[6], .09, 2.); [step(S[5] + .10 + .42 * k, .22, 0, .7) for k in range(2)]; drops_(S[5] + .1, S[6], 12, .06); play("gull", S[5] + .3, .06, -.5, .95, 0, .8, fo=.3)
# the leash
calm(S[6], S[7], .06, 4.); n = int(.34 * sr); t = np.arange(n) / sr; play("creak", S[6] + .22, .40, 0, 1.7, 0, .5, fo=.15); grit(S[6] + .28, .20, .20); f = 90 + 330 * np.minimum(1, t / .28); put(S[6] + .25, np.sin(2 * np.pi * np.cumsum(f) / sr) * np.minimum(1, t / .05) * np.exp(-t * 5), .20)
# goodbye
T = S[7] + .40; calm(S[7], E, .09, 6.); n = int(.7 * sr); t = np.arange(n) / sr; put(T - .02, (np.sin(2 * np.pi * 118 * t + 2.2 * np.sin(2 * np.pi * 9 * t)) + .4 * np.sin(2 * np.pi * 236 * t)) * np.exp(-t * 7), .42); thud(T + .18, .55, 0, 80); grit(T + .18, .50, .42); play("whsoft", T + .05, .34, 0, 1.2); play("splash", T + .52, .55, 0, .9); play("bigsplash", T + .62, .34, 0, 1.0, 0, 1.0, fo=.6); play("whdeep", T + .6, .18, 0, 1.4)
finish()
