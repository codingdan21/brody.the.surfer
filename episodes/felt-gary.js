import { props, T, mix, ease, clamp } from '../web/world.js'
import { slow, sprayInit, burst, ring, sprayDraw, spin } from '../web/fx.js'
// How it felt: GARY. Bodyboard edition. Felt: air drop into a slab, a double air roll spin with a spray halo,
// the barrel spits him out like a cannonball. Looked: knee-high whitewater rolls him up the beach like a sausage.
// Ending (deadpan, Gary face down in the sand): Brody "...Sick." Gary: "I know."
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -12.6
const big = (w, h = 6.5, z = -16.6) => { w.swell = .14; w.wv = w.add(props.wave(h, 62), 0, 0, z); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.bb.scale.setScalar(1.25); w.G.mood('dry'); sprayInit(w) }
const prone = (w, x, y, yaw, t) => { w.spongeride(w.G, w.bb, x, y, Z, t, yaw); w.G.want.aL = [.9, .2, .3]; w.G.want.aR = [.9, -.2, -.3] }
export default {
  nr: 32, angle: 'relatable', feel: 'awe (slab drop) -> SICK (double ARS in a spray halo) -> absurd (spat out of the barrel like a cannonball) -> hard cut: tumbled up the beach -> laugh at the deadpan "I know."',
  hook: 'How it felt:', tags: ['#bodyboarding', '#howitfelt', '#wipeout'], title: 'How it felt: Gary', caption: 'Bodyboarders know. 🧽🌊', comment: 'Bodyboarders, be honest 👇',
  shots: [
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[3.6, 1.0, -4.8], [.3, 3.6, Z], 66], pre: 3.0, post: 0, min: 3.0, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .4 }, { n: 'boom', at: 2.2, vol: .7 }, { n: 'big_splash', at: 2.2 }], rate: t => t > .5 && t < 2.1 ? .3 : 1,
      init: w => big(w), tick: (w, t) => { const tt = slow(t, .5, 2.1, .3); w.wv.position.x = -tt * 2.0; w.wv.tick(tt); const k = clamp((tt - .4) / .6), x = mix(2.2, -.2, clamp(tt / 1.4)), y = tt < .4 ? 5.6 : mix(5.6, 1.0, k * k)
        prone(w, x, y, -.9, tt); if (k > 0 && k < 1) { w.G.want.lL = [.6, .3, 1.4]; w.G.want.lR = [.6, -.3, 1.4] } if (k >= 1 && !w._l) { w._l = 1; ring(w, x, 1.0, Z, 220, 3.6, tt) } if (tt < .4) burst(w, x + .4, y, Z - .2, 4, 1.3, .5, -.3, tt); sprayDraw(w, tt) } },
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[2.8, 3.4, -4.4], [-.3, 4.4, Z], 58], pre: 3.8, post: 0, min: 3.8, lines: [], sfx: [{ n: 'whoosh', at: .45 }, { n: 'whoosh', at: 1.3 }, { n: 'whoosh', at: 2.1 }, { n: 'big_splash', at: 3.15 }], rate: t => t > .55 && t < 2.95 ? .26 : 1,
      init: w => big(w, 5.4, -15.6), tick: (w, t) => { const tt = slow(t, .55, 2.95, .26); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const yaw = -1.1, x = mix(1.6, -1.4, clamp(tt / 1.6)), a = clamp((tt - .4) / .8)
        const y = tt < .4 ? mix(1.4, 3.2, tt / .4) : a < 1 ? 3.2 + Math.sin(a * Math.PI) * 2.6 : mix(3.2, 1.4, clamp((tt - 1.2) / .3)); prone(w, x, y, yaw, tt)
        if (a > 0 && a < 1) { const c = V(x, y + .15, Z); spin([w.G.root, w.bb], c, V(Math.sin(yaw), 0, Math.cos(yaw)), -ease(a) * Math.PI * 4); spin([w.G.root, w.bb], c, V(0, 1, 0), ease(a) * Math.PI * 2); if (!w['_h' + Math.floor(a * 12)]) { w['_h' + Math.floor(a * 12)] = 1; ring(w, x, y, Z, 26, 1.4, tt, .8) } }   // double roll + 360: the ARS
        if (tt < .42 && tt > .34 && !w._t) { w._t = 1; burst(w, x, 3.1, Z, 90, 3.0, .2, -.3, tt) } if (a >= 1 && !w._l) { w._l = 1; ring(w, x, 3.2, Z, 160, 3.2, tt) } sprayDraw(w, tt) } },
    { meme: 'How it felt:', music: 'epic', set: 'none', time: 'gold', sea: 0, cam: [[.3, -.05, 3.9], [0, -.6, -1.5], 48], pre: 1.8, post: 0, min: 1.8, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .9 }],
      init: w => { w.bar = w.add(props.barrel()); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.G.mood('dry') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.3) * .12; w.spongeride(w.G, w.bb, x, -.82, -.2, t, Math.PI); w.trail(t, x, -.85, -1.2, 5) } },
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[.6, 2.2, -6.4], [-1.0, 2.5, Z + .6], 64], pre: 2.6, post: 0, min: 2.6, lines: [], sfx: [{ n: 'boom', at: .25 }, { n: 'big_splash', at: .25 }, { n: 'whoosh', at: .3 }, { n: 'ding', at: 2.1 }], rate: t => t > .3 && t < 1.6 ? .35 : 1,
      init: w => { big(w, 5.4, -15.6); w.hat = null }, tick: (w, t) => { const tt = slow(t, .3, 1.6, .35); w.wv.position.x = -tt * 1.8; w.wv.tick(tt)   // the barrel spits: Gary leaves it like a cannonball
        if (tt > .2 && !w._b) { w._b = 1; burst(w, -2.6, 1.6, Z + .6, 600, 5.5, 1.2, .3, tt, 1.6) } const k = Math.max(0, tt - .2), x = -2.6 + k * 6.5, y = 1.6 + k * 2.4 - k * k * 1.6
        w.spongeride(w.G, w.bb, x, y, Z + .6, tt, -1.57); spin([w.G.root, w.bb], V(x, y, Z + .6), V(1, 0, 0), -k * 16); w.G.mood(k > .1 ? 'shock' : 'dry'); sprayDraw(w, tt) } },
    { meme: 'How it looked:', music: 'none', time: 'grau', look: 'vlog', cam: [[1.0, 1.5, 10.2], [-.3, .4, 1.8], 38], pre: 4.0, post: 0, min: 4.0, lines: [], sfx: [{ n: 'wash', at: .3, vol: .7 }, { n: 'wash', at: 1.2, vol: .6 }, { n: 'thud', at: 2.6 }, { n: 'plop', at: 3.0 }],
      init: w => { w.swell = .05; w.wv = w.add(props.wave(.45, 30), 0, 0, -2.4); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.G.mood('dry'); sprayInit(w) },
      tick: (w, t) => { w.wv.position.z = -2.4 + t * 1.2; w.wv.tick(t); const k = clamp(t / 2.6), z = mix(-1.6, 3.2, k), x = .1 + Math.sin(t * 2) * .1   // the whitewater rolls him up the beach like a sausage
        if (t < .5) w.spongeride(w.G, w.bb, x, .05, z, t, 0); else { w.spongeride(w.G, w.bb, x, .05 + Math.max(0, .25 * Math.sin(k * Math.PI)), z, t, 0); spin([w.G.root, w.bb], V(x, .25, z), V(0, 0, 1), -(t - .5) * 6 * (1 - k * .7)) }
        if (k >= 1) { w.stand(w.G, x, 3.35, Math.PI / 2); w.G.sink = w.G.d.leg * 2 + w.G.d.foot - .14; w.G.body.rotation.x = -1.5; w.bb.position.set(x + .1, .32, 3.2); w.bb.rotation.set(-1.3, .4, .2) }
        if (t < 2.6 && Math.floor(t * 10) % 2) burst(w, x, .1, z + .2, 6, 1.0, 0, .4, t); sprayDraw(w, t) } },
    { music: 'none', time: 'grau', cam: [[-.38, 2.0, 11.2], [-.38, 1.05, 3.6], 39], push: .08, pre: .9, post: 1.7, lines: [['T', '...Sick.', { say: 'Sick.', speed: .9 }], ['G', 'I know.', { speed: .85, beat: 1.1 }]],
      init: w => { w.swell = .04; w.bb = w.add(props.bodyboard(), .5, .32, 3.3); w.bb.rotation.set(-1.3, .4, .2); w.stand(w.T, -1.32, 3.4, .9).mood('dry') }, tick: (w, t) => { w.stand(w.G, .25, 3.35, Math.PI / 2); w.G.sink = w.G.d.leg * 2 + w.G.d.foot - .14; w.G.body.rotation.x = -1.5; w.G.want.aL = [0, 0, .2]; w.G.want.aR = [0, 0, -.2]; w.T.look(V(.25, .2, 3.4)) } },
  ],
}
