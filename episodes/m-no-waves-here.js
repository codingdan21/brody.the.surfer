import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32], ONE = [[0, 2.0, 11.4], [.02, 1.85, 4.5], 30]
// Meme: how to protect a secret.
const duo = w => { w.swell = .08; w.stand(w.T, -.62, 4.6, .6).mood('suspicious'); w.h = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#5b3a26', suit: '#f0b429', name: 'H' }), .68, 4.5, -.6); w.h.mood('normal'); w.carry(w.h, props.surfbaby(), 'L'); w.wv = w.add(props.wave(3.4, 60), 0, 0, -16) }
const tk = (w, t) => { w.wv.position.x = -t * 2; w.wv.tick(t) }
export default {
  nr: 113, kind: 'meme', place: 'island', title: 'No waves here', caption: 'Never tell. Not even your mother. 🤫', comment: 'Without names: how far would you go to protect your spot?', meme: 'Tourist: "Are there any waves here?"',
  shots: [
    { music: 'western', time: 'tropen', cam: C, push: .08, pre: .5, post: .25, lines: [['T', 'Here? No. Never.', { speed: .95, gap: .5 }], ['H', 'What is that behind you?', { speed: 1.0 }]], sfx: [{ n: 'rumble', at: 0, vol: .5 }], init: w => { w.scenery(); duo(w) }, tick: (w, t, s) => { tk(w, t); w.T.look(t > s.L[1].end ? V(-.4, 1.9, 12) : w.h).mood(t > s.L[1].start + .5 ? 'shock' : 'suspicious'); w.h.look(t > s.L[0].end ? V(-1, 1.6, -10) : w.T) } },
    { music: 'none', time: 'tropen', cam: C, push: .1, pre: .9, post: 1.4, lines: [['T', '...A lake.', { say: 'A lake.', speed: .88, gap: .6 }], ['H', 'It has a surfer in it.', { speed: 1.0, gap: .5 }], ['T', 'He is lost.', { speed: .88 }]], sfx: [{ n: 'rumble', at: 0, vol: .5 }], init: w => { duo(w); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.2, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }, true).mood('proud') }, tick: (w, t, s) => { tk(w, t); w.spongeride(w.G, w.b2, mix(1.9, -2.2, clamp(t / 8)), 1.3, -13.8, t, -.4); w.trail(t, mix(1.9, -2.2, clamp(t / 8)) + .8, 1.2, -13.8, 4); w.T.look(t < .7 ? V(-.4, 1.9, 12) : w.h).mood('suspicious'); w.h.look(t > s.L[0].end && t < s.L[2].start ? V(0, 1.4, -12) : w.T) } },
  ],
}
