"""Sound of "Invited to surf 40-foot waves" (1 Jan 2027): python3 tools/mix_invite.py OUT.wav m-invite
What rises is a pen on a card. CLACK. Then nothing."""
exec(open("/home/claude/brody.the.surfer/tools/mixlib.py").read())
P = .14; st = lambda k, n=0: L[k][n]["start"]; en = lambda k, n=0: L[k][n]["end"]
# 0 to 3: a very small sea
for k in range(4): bed_("lap", S[k], S[k + 1], .42, .2, 1., 1.3 * k, .04); bed_("sand", S[k], S[k + 1], .05, -.3, .9, 2. * k, .04)
bed_("rocks", 0, 1.1, .26, -.2, .9, 2., .15); play("splash", .55, .30, -.2, 1.2, 0, .6, fo=.2); play("plop2", 1.06, .34, -.1, .9); step(1.42, .30, -.05); step(1.60, .20, 0); play("gull", 2.0, .06, .6, .9, 0, .8, fo=.3)
play("splash", S[2] + 2.9, .12, -.2, 1.4, 0, .5, fo=.2); cloth(S[3] + st(3, 1) - .12, .08, -.2, .3); cloth(S[3] + en(3, 1) + .05, .05, -.2, .25); play("plop2", S[3] + en(3, 1) + .28, .20, 0, 1.1)
# 4 to 8: the other side of the beach. Wind, a gull, and somebody is writing
for k in range(4, 11): bed_("wind", S[k], S[k + 1] if k < 9 else S[k] + (.50 if k == 9 else 0.) or S[k + 1], .16 if k < 9 else .10, 0, .8, 1.1 * k, .03) if k != 10 else None
def pen(a, b, v, pan=.35, rate=1.):
    v *= 2.4
    if b > a + .05: bed_("pencil", a, b, v, pan, rate, (1.3 * a) % max(.05, len(snd("pencil", rate)) / sr - .6), .02)
def stroke(a, b, v): n = int((b - a) * sr); t = np.linspace(0, 1, n); put(a, one(bp(nz(n), 900, 5200)) * (np.sin(np.pi * t) ** .6) * (.75 + .25 * np.sin(2 * np.pi * 61 * t * (b - a))), v, .1)
def ticks(a, d, v): stroke(a, a + d * .34, v * .8); stroke(a + d * .36, a + d, v); tick(a, v * .5, 1500.); thud(a + d, v * .25, 0, 210.)
C4 = S[4] + en(4, 1) + .05; pen(S[4], S[4] + st(4, 0) - .05, .10); ticks(C4 + .28, .45, .42)
C5 = S[5] + en(5, 1) + .02; ticks(C5 + .15, .35, .46); pen(C5 + .80, S[6], .16)
pen(S[6], S[6] + st(6, 1) - .25, .18); k0, k1 = S[6] + st(6, 1) - .1, S[6] + st(6, 2) + .35; t = k0
while t < k1: step(t, .24, -.2, .8); grit(t + .05, .18, .12, -.2); t += .30
pen(S[6] + en(6, 1) + .1, S[7], .21)
C7 = S[7] + en(7, 1) + .02; ticks(C7 + .12, .30, .50)
C8 = S[8] + en(8, 1) + .02
for z in range(4): stroke(C8 + .12 + z * .155, C8 + .25 + z * .155, .46)
thud(C8 + .78, .14, 0, 210.); G0 = C8 + .95; play("page", G0 - .05, .34, .3, 1.2); play("rip", G0 - .10, .10, .3, 1.4, 0, .15, fo=.05)
t, z = G0 + .25, 0
while t < G0 + 3.7: step(t, .20 * (1 - .13 * z * .6), .35, .8); t += .33; z = min(z + 1, 9)
play("gull", S[8] + en(8, 3) + .1, .05, -.5, .85, 0, .8, fo=.3)
# 9: CLACK. And nothing
CL = S[9] + .55; play("page", S[9] + .10, .20, .4, 1.3); n = int(.5 * sr); t = np.arange(n) / sr; put(CL, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((412, 15), (733, 20), (1190, 27), (2050, 40))) * .35 + .5 * one(bp(nz(n), 900, 6000)) * np.exp(-t * 60), .85, .25); thud(CL, .50, .25, 150.); play("card", CL, .40, .25, .8)
n = int(.25 * sr); t = np.arange(n) / sr; put(CL + .14, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((430, 22), (760, 28))) * .2, .40, .25)
bed_("wind", S[10] + st(10, 1) - P, S[11], .10, 0, .8, 3., .2)
# 11: Hawaii. It gets louder and louder. 40
T = S[11]; C = 1.65; n = int((C + .02) * sr); g = np.linspace(.25, 1., n) ** 1.3
for r, o, w, p in ((.45, 1., .55, .3), (.38, 4., .55, -.3), (.75, 6., .28, 0)): put(T, np.tile(snd("rocks", r), 8)[int(o * sr):int(o * sr) + n] * g * edge(n, .01), w, p)
put(T, nrm(lp(nz(n), 90)) * g * edge(n, .01), .12); play("breath", T + .62, .30, -.3, .8, 0, .7, fo=.3)
play("card", T + C + .02, .60, 0, .75); play("woodk", T + C + .06, .50, 0, .8); thud(T + C + .06, .40, 0, 130.)
t = T + 3.2
while t < E - .1: step(t, .26, -.35, .7); grit(t + .06, .22, .16, -.35); t += .56
t = T + 4.1
while t < E - .1: step(t, .24, .35, .6); grit(t + .06, .20, .14, .35); t += .56
finish()
