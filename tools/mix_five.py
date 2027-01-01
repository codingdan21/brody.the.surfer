"""Sound of "That friend who's five minutes away" (1 Jan 2027): python3 tools/mix_five.py OUT.wav m-five-away
Outside the sea, a little louder with every call. Inside only a clock, ticking. And when he asks where the van is: nothing at all."""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
P = .14
def sea_(a, b, v, off=0., big=0.):
    v *= 2.3
    bed_("rocks", a, b, v, .2, .75, off % 9, .02); bed_("rocks", a, b, v * .7, -.3, .60, (off + 3) % 9, .02); bed_("lap", a, b, v * .5, -.2, .95, (off + 1) % 9, .02)
    if big: bed_("rocks", a, b, big, 0, .48, (off + 5) % 9, .05)
def room_(a, b, off=0.):   # a bedroom: the clock, and the sea behind the glass
    t = np.ceil(a * 2) / 2
    while t < b - .03: tick(t, .13 if int(t * 2) % 2 else .10, 1900. if int(t * 2) % 2 else 1500., .35); t += .5
    n = int((b - a) * sr); y = snd("rocks", .6); y = np.tile(y[int((off % 8) * sr):], int(np.ceil(n / sr / 4)) + 2)[:n]; put(a, lp(y, 260) * edge(n, .02), .30)
def call(k, cuts_, v):   # cuts_: [[from, "out" or "in"], ...] inside the shot, in seconds
    C = cuts_ + [[S[k + 1] - S[k], ""]]
    for (a, w), (b, _) in zip(C, C[1:]): (sea_(S[k] + a, S[k] + b, v, 1.7 * k + a) if w == "out" else room_(S[k] + a, S[k] + b, k))
st = lambda k, n=0: L[k][n]["start"]; en = lambda k, n=0: L[k][n]["end"]
# 0: perfect waves, and somebody else has them
sea_(0, S[1], .11, 0., .24); play("bigsplash", .02, .34, -.3, .8, .1, 1.4, fo=.6); play("whsoft", .10, .26, .2, 1.0); play("gull", 2.9, .07, .5, .9, 0, .9, fo=.3)
call(1, [[0, "out"]], .11)
call(2, [[0, "in"]], 0); cloth(S[2] + .30, .05, 0, .3); play("breath", S[2] + .15, .16, 0, .75, 0, .6, fo=.2)
call(3, [[0, "out"], [st(3, 1) - .30, "in"]], .12)
call(4, [[0, "out"]], .13); cloth(S[4] + en(4, 1) + .35, .05, .3, .2); tick(S[4] + en(4, 1) + .55, .05, 1400., .3)
call(5, [[0, "out"], [st(5, 1) - .32, "in"]], .14)
call(6, [[0, "out"], [st(6, 2) - .62, "in"]], .15)
call(7, [[0, "out"], [st(7, 1) - .22, "in"], [st(7, 2) - P, "out"], [st(7, 3) - .22, "in"]], .16)
call(8, [[0, "out"], [st(8, 1) - .95, "in"], [st(8, 2) - P, "out"]], .18); g = st(8, 1) - .95; n = int((st(8, 2) - P - g) * sr); y = snd("rocks", .7)[2 * sr:2 * sr + n]; put(S[8] + g, lp(y, 700) * edge(len(y), .05), .30)   # the wave in the window
# 9: the alarm clock. In the room it hurts, on the beach it comes out of the phone
FA = en(9, 1) + .18
def bell(a, b):
    n = int((b - a) * sr); t = np.arange(n) / sr; y = np.zeros(n); h = 1 / 23.
    for z in range(int((b - a) / h)):
        i = int(z * h * sr); m = min(int(.16 * sr), n - i); u = np.arange(m) / sr; f = 2310. if z % 2 else 2740.
        y[i:i + m] += (np.sin(2 * np.pi * f * u) + .6 * np.sin(2 * np.pi * f * 1.52 * u) + .35 * np.sin(2 * np.pi * f * 2.3 * u)) * np.exp(-u * 26) * np.minimum(1, u / .0008)
    return y / np.abs(y).max()
Y = bell(.10, FA); cut = lambda a, b: Y[int((a - .10) * sr):int((b - .10) * sr)]; A0, B0, C0, D0 = st(9, 0) - P, st(9, 1) - .30, st(9, 2) - P, st(9, 3) - .30
def duck(y, a, k=9):   # words first
    t = a + np.arange(len(y)) / sr; g = np.ones(len(y))
    for l in L[k]: g[(t > l["start"] - .05) & (t < l["end"] + .05)] = .42
    return y * np.convolve(np.pad(g, 1200, mode="edge"), np.ones(2401) / 2401, "valid")
q = cut(.10, A0); put(S[9] + .10, duck(q, .10), .30, .25); q = cut(A0, B0); put(S[9] + A0, duck(bp(q, 900, 3200, 3), A0), .16, -.25); q = cut(B0, FA); put(S[9] + B0, duck(q, B0), .30, .25)
T = S[9] + FA; [play("plink", T + .22 + .07 * z, .30 / (1 + z), .4, 1.3 + .2 * z, 0, .3) for z in range(3)]; thud(T + .24, .34, .4, 140.); play("card", T + .24, .26, .4, .8); tick(T + .40, .08, 2400., .4)
call(9, [[0, "in"], [A0, "out"], [B0, "in"], [C0, "out"], [D0, "in"]], .19)
call(10, [[0, "out"], [st(10, 1) - .75, "in"], [st(10, 2) - P, "out"], [st(10, 3) - .35, "in"]], .22)
# 11: and where is the van? The sea comes up under the question and is gone
a = en(11, 0) + .06; n = int(a * sr); g = np.linspace(.22, .46, n); [put(S[11], (np.tile(snd("rocks", r), 6)[int(o * sr):int(o * sr) + n]) * g * w * edge(n, .012), 1., p) for r, o, w, p in ((.75, 2., 1., .2), (.6, 5., .8, -.3))]
TU = S[11] + en(11, 1) + .30; [step(TU + .08 + .17 * z, .20 - .03 * z, -.2 + .15 * z, .8) for z in range(4)]; cloth(TU + .10, .07, 0, .3)
# 12: the back door
T = S[12]; play("creak", T + .22, .42, 0, 1.15, 0, .70, fo=.1); thud(T + .86, .42, 0, 92.); tick(T + .20, .22, 1200.); play("card", T + .87, .16, 0, .7); sea_(T + .22, S[13], .045, 2.); play("gull", T + 1.35, .15, .4, .85, 0, 1.0, fo=.3)
sea_(S[13], S[14], .050, 5.); cloth(S[13] + st(13, 1) - .25, .05, 0, .3)
# 14: evening. He is on his way
bed_("lap", S[14], E, .42, 0, .8, 2., .05); t = S[14] + .18
while t < E - .2: step(t, .34, .0, .55); grit(t + .05, .22, .22, 0); cloth(t + .1, .12, 0, .3); t += .68
play("gull", S[14] + 1.5, .09, -.4, .72, 0, 1.1, fo=.4)
finish()
