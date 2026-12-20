import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Action meme. Brody's surf edit: drop, slow-mo cutback with a wall of spray, aerial, barrel... and the nose dive.
// Surf truth: the wipeout is always the clip that goes viral. Feel: "sick!" -> "sick!" -> "SICK!" -> laugh.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -12.6
const big = (w, h = 5.4) => { w.swell = .14; w.wv = w.add(props.wave(h, 62), 0, 0, -15.6); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.T.mood('proud') }
const slow = (t, a, b, r) => t < a ? t : t < b ? a + (t - a) * r : a + (b - a) * r + (t - b)   // slow motion between a and b
const board = (w, x, y, yaw, pitch = 0, roll = 0) => { w.k.position.set(x, y, Z); w.k.rotation.set(-1.42 + pitch, yaw + 1.8, roll, 'YXZ') }
const rider = (w, x, y, yaw, lean, t, roll = 0) => { w.T.pose('surf'); w.ride(w.T, w.k, x, y, Z, t, yaw, lean); w.T.sink = SINK; w.k.rotation.z += roll }  // feet on the deck, knees bent, board rolls onto the rail
const SINK = .12
const spray = (w, x, y, n = 16, p = 1.4) => w.splash(x, y, Z + .1, n, p)
export default {
  nr: 30, angle: 'relatable', feel: 'awe (sick drop) -> awe in slow motion -> SICK aerial -> laugh: the nose dive is the clip people want',
  hook: 'My surf edit:', tags: ['#surfedit', '#wipeout'], title: 'The Edit', caption: 'Every surf edit. Every time. 🎬🌊', comment: 'Which clip would YOU post?',
  shots: [
    { music: 'epic', time: 'gold', shadow: 13, cam: [[2.8, 1.6, -6.4], [.7, 2.6, Z], 54], pre: 2.4, post: 0, min: 2.4, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .5 }],
      init: w => big(w), tick: (w, t) => { w.wv.position.x = -t * 1.8; w.wv.tick(t); const k = ease(clamp(t / 2.2)), x = mix(1.9, .6, k), y = mix(3.6, 1.2, k); rider(w, x, y, -.55, -.15, t); w.trail(t, x + .7, y - .1, Z, 5) } },
    { music: 'epic', time: 'gold', shadow: 13, cam: [[.4, 2.0, -6.6], [-.3, 2.1, Z], 56], pre: 3.4, post: 0, min: 3.4, lines: [], sfx: [{ n: 'whoosh', at: .9 }, { n: 'big_splash', at: 1.0, vol: .6 }], rate: t => t > .9 && t < 2.6 ? .25 : 1,
      init: w => big(w), tick: (w, t) => { const tt = slow(t, .9, 2.6, .25); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const turn = clamp((tt - .6) / .9), x = mix(.6, -1.0, clamp(tt / 1.0)) + turn * .7, y = 1.15 + Math.sin(turn * Math.PI) * .9, yaw = mix(-.6, 1.5, ease(turn)), lean = -Math.sin(turn * Math.PI) * .3
        rider(w, x, y, yaw, lean, tt, Math.sin(turn * Math.PI) * .3); if (turn > .2 && turn < .95) { spray(w, x - .35, y + .05, 26, 2.3); spray(w, x - .2, y + .2, 12, 1.2) }; w.trail(tt, x + .5, y - .1, Z, 3) } },
    { music: 'epic', time: 'gold', shadow: 13, cam: [[1.6, 3.3, -6.6], [-.4, 3.0, Z], 56], pre: 3.4, post: 0, min: 3.4, lines: [], sfx: [{ n: 'whoosh', at: .5 }, { n: 'splash', at: 3.0 }], rate: t => t > .6 && t < 2.4 ? .3 : 1,
      init: w => big(w), tick: (w, t) => { const tt = slow(t, .6, 2.4, .3); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const a = clamp((tt - .3) / 1.0), x = mix(1.2, -1.6, clamp(tt / 1.6)), y = 1.6 + Math.sin(a * Math.PI) * 2.4, spin = ease(a) * Math.PI * 2
        rider(w, x, y, -.4, .1, tt); w.k.rotation.x += -.35 * Math.sin(a * Math.PI * 1.6) * (a < .62 ? 1 : 0); w.T.want.aL = [.4, 1.8, .2]; w.T.want.aR = a > .15 && a < .85 ? [1.4, .2, -.4] : [-.2, 1.4, .1]; w.T.want.lL = [1.3, .4, 1.7]; w.T.want.lR = [1.1, .4, 1.7]; w.T.sink = SINK + Math.sin(a * Math.PI) * .4; if (a < .08 || a > .95) spray(w, x, y - .1, 10, 1.2) } },
    { music: 'epic', set: 'none', time: 'gold', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], pre: 3.0, post: 0, min: 3.0, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .8 }],
      init: w => { w.bar = w.add(props.barrel()); w.kb = w.add(kevin(1), 0, 0, 0); w.kb.scale.setScalar(.75); w.T.mood('proud') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .15; w.kb.position.set(x, -.8, -.8); w.kb.rotation.set(-1.45, 1.8 + .1, 0, 'YXZ'); w.T.at(x, -.76, -.8, .1); w.T.sink = .6; w.T.body.rotation.z = .25; w.T.want.aL = [.9, 1.4, .1]; w.T.want.aR = [.3, 1.2, .5]; w.trail(t, x, -.85, -1.5, 5) } },
    { meme: 'The last clip:', music: 'epic', time: 'gold', shadow: 13, cam: [[1.6, 1.9, -7.2], [.2, 2.1, Z], 56], pre: 3.6, post: 0, min: 3.6, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.5 }, { n: 'boing', at: 2.1 }], rate: t => t > .8 && t < 2.6 ? .3 : 1,
      init: w => big(w, 4.2), tick: (w, t) => { const tt = slow(t, .8, 2.6, .3); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const k = tt - .75, x = mix(1.6, .5, clamp(tt / .75))
        if (k < 0) { const y = mix(3.0, 1.6, ease(clamp(tt / .75))); rider(w, x, y, -.5, -.15, tt) }
        else { board(w, .5 - k * .3, 1.4 - k * .2 + Math.max(0, k * 2.5 - k * k * 4), -.5, -1.2 - k * 3, k * 2); w.T.at(.5 - k * 1.2, 1.7 + k * 2.2 - k * k * 3.5, Z, -.5); w.T.body.rotation.z = -k * 4.5; w.T.body.rotation.x = k * 3; w.T.pose('cheer'); w.T.mood('shock'); if (k < .5) spray(w, .4, 1.3, 10, 1.3); if (k > .7 && k < 1.0) spray(w, .5 - k * 1.2, .9, 24, 1.8) } } },
    { music: 'none', time: 'abend', cam: [[.05, 1.9, 10.6], [.05, 1.45, 4.5], 31], push: .1, pre: .3, post: 1.6, lines: [['T', 'Which clip do I post?', { speed: .95 }], ['G', '...The last one.', { say: 'The last one.', speed: .86, beat: 1.0 }]],
      init: w => { w.swell = .05; w.stand(w.T, -.55, 4.6, .4).mood('proud'); w.stand(w.G, .65, 4.5, -.4).mood('dry'); w.ph = w.G.hold(props.phone(), 'R'); w.ph.rotation.set(-1.9, 0, 0) }, tick: (w, t, s) => { w.G.want.aR = [1.5, -.2, .5]; w.G.look(V(.65, 1.2, 5.2)); w.T.look(t > s.L[1].end ? V(0, 1.8, 10) : w.G).mood(t > s.L[1].end ? 'tired' : 'proud') } },
  ],
}
