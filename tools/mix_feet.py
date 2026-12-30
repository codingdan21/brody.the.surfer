"""Sound of "It looks small from the beach" (30 Dec 2026): python3 tools/mix_feet.py OUT.wav m-two-feet"""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
def calm(a, b, v=.10, off=0.): bed_("lap", a, b, v, -.2, .95, off, .04); bed_("sand", a, b, v * .7, .2, .85, off + 1, .04)
def low(a, b, v, r=.5, off=0.): bed_("rocks", a, b, v, 0, r, off, .10); bed_("deep", a, b, v * .7, 0, .5, off + 2, .10)
def paddle(a, b, v):
    t = a
    while t < b: splash(t, v, rng.uniform(-.5, .4), .20, 380, 3000); t += .21
# two feet
calm(0, S[1], .10); play("plop2", .35, .30, 0, 1.2); splash(.32, .14, 0, .5, 900, 5000); play("plop2", 1.9, .24, .1, 1.3); play("gull", 1.1, .08, .5, .9, 0, .8, fo=.3)
# it grows with every cut
calm(S[1], S[2], .08, 3.); paddle(S[1] + .02, S[1] + 1.1, .24); low(S[1], S[2], .10, .8, 1.); paddle(S[1] + 1.2, S[2], .12)
paddle(S[2], S[2] + 1.0, .22); low(S[2], S[3], .24, .62, 3.); rise(S[2], S[2] + 1.1, .10, 60, 500)
low(S[3], S[4], .36, .48, 5.); rise(S[3], S[3] + 1.2, .20, 45, 300); play("quake", S[3] + .3, .34, 0, .8, fo=.6); play("creak", S[3] + 1.9, .10, 0, .55)
low(S[4], S[5], .22, .40, 7.); drops_(S[4], S[5], 16, .10); play("heart", S[4] + .1, .50, 0, .9, 0, S[5] - S[4] - .2, fo=.1)
low(S[5], S[6], .24, .36, 9.); drops_(S[5], S[6], 14, .12); play("creak", S[5] + .05, .12, .2, .5); play("heart", S[5] + .1, .50, 0, 1.0, 0, S[6] - S[5] - .15, fo=.1)
low(S[6], S[7], .60, .42, 2.); bed_("rocks", S[6], S[7], .34, .2, .8, 6., .10); rise(S[6], S[7], .55, 50, 900); play("quake", S[6], .6, 0, .7, fo=.05); play("whdeep", S[6] + .7, .5, 0, .6); rise(S[6] + 1.0, S[7], .30, 900, 6000)
# and from the beach
T = S[7]; calm(T, E, .10, 5.); play("plop", T + .20, .34, .0, 1.4); splash(T + .20, .13, 0, .35, 900, 5200)
def tiny(at, f, d, v, pan): n = int(d * sr); t = np.arange(n) / sr; w = 2 * np.pi * np.cumsum(f * (1 - .30 * t / d) * (1 + .03 * np.sin(2 * np.pi * 9 * t))) / sr; put(at, (np.sin(w) + .4 * np.sin(2 * w)) * np.sin(np.pi * t / d) ** .6, v, pan)
tiny(T + .24, 980, .42, .045, -.1); tiny(T + .30, 1240, .36, .04, .1); tiny(T + .33, 760, .46, .045, 0); play("gull", T + 1.5, .07, -.5, .95, 0, .8, fo=.3); play("plop2", T + 2.2, .22, .1, 1.3)
finish()
