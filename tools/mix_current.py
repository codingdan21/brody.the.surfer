"""Sound of "The current is a little strong" (30 Dec 2026): python3 tools/mix_current.py OUT.wav m-current"""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
def calm(a, b, v=.10, off=0.): bed_("lap", a, b, v, -.2, .95, off, .04); bed_("sand", a, b, v * .5, .2, .85, off + 1, .04)
def glide(a, b, v, r=.7): bed_("river", a, b, v, 0, r, 1., .06)
calm(0, S[4], .10); glide(0, S[1], .07, .7); glide(S[1], S[2], .10, .85); glide(S[2], S[3], .13, 1.0); glide(S[3], S[3] + 1.6, .15, 1.15)
for k, at in enumerate((.35, S[1] + .2, S[1] + 1.6, S[2] + .5, S[2] + 1.9, S[3] + .4)): play("plop2" if k % 2 else "plop", at, .13, rng.uniform(-.4, .4), .9 + .1 * k)
play("gull", .25, .08, -.5, .9, 0, .8, fo=.3)
def horn(at, v): n = int(1.3 * sr); t = np.arange(n) / sr; put(at, (np.sin(2 * np.pi * 98 * t) + .6 * np.sin(2 * np.pi * 147 * t) + .4 * np.sin(2 * np.pi * 196 * t)) * np.minimum(1, t / .08) * np.minimum(1, (1.3 - t) / .4), v, .4)
horn(S[1] + .25, .045)
def fair(at, v):   # a fairground organ, far away: three notes, no tune
    for k, f in enumerate((523, 659, 784, 659, 523)): n = int(.17 * sr); t = np.arange(n) / sr; put(at + k * .19, (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .25 * np.sin(6 * np.pi * f * t)) * np.sin(np.pi * t / .17) ** .5, v, .3)
fair(S[2] + .15, .035); fair(S[2] + 1.35, .03)
# they paddle for their lives
n = 0; t = S[4]
while t < S[5] - .05: splash(t, .42 * (1 if n % 2 else .8), .35 if n % 2 else -.35, .16, 380, 4200); t += .068 + .02 * rng.random(); n += 1
bed_("river", S[4], S[5], .16, 0, 1.2, 3., .03); [play("plunge", S[4] + .3 * k, .16, rng.uniform(-.4, .4), 1.2) for k in range(10)]; bed_("pant", S[4], S[5], .20, .2, 1.1, 0, .05); [play("plop", S[4] + .5 + .9 * k, .22, -.5 + .3 * k, .8) for k in range(3)]
# the long way back
bed_("wind", S[5], S[6], .08, 0, .8, 0, .08); bed_("sand", S[5], S[6], .04, .3, .7, 2., .08)
for k in range(8): step(S[5] + .12 + k * .295, .24 if k % 2 else .18, -.1 if k % 2 else .3, .55); shuffle(S[5] + .22 + k * .295, .05, .3)
play("creak", S[5] + .5, .07, -.6, 1.3)
# right here
calm(S[6], E, .11, 4.); play("gull", S[6] + .3, .07, .5, .95, 0, .8, fo=.3); A = O(6, 1) + .28; n = int((E - A) * sr); q = snd("river", 1.)[int(2 * sr):][:n].copy(); q = np.pad(q, (0, n - len(q))) * np.linspace(0, 1, n) ** 1.1; put(A, q, .34, -.3); play("plop2", A + .3, .20, -.2, .9); play("plop", A + .8, .20, -.5, .8)
finish()
