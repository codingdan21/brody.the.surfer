import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme: the last wave never comes.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11
const C = [[0, 1.75, -4.4], [0, 1.45, Z], 30]
const one = (w, two) => { w.swell = .08; w.T.board = w.add(kevin(1), 0, 0, Z); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.pose('straddle', true).mood('proud'); if (two) { w.b2 = w.add(props.bodyboard(), 0, 0, Z); w.G.pose('straddle', true).mood('dry') } }
const sit = (w, t, x = 0) => w.float(w.T, x, Z, t, .05)
const shot = (time, text, say, o = {}) => ({ time, cam: C, pre: .05, post: .3, lines: [['T', text, { say, speed: 1.05 }]], init: w => one(w), tick: (w, t) => { sit(w, t); w.T.look(V(0, 1.5, -4)) }, ...o })
export default {
  nr: 115, kind: 'meme', angle: 'relatable', place: 'portugal', title: 'Last wave', caption: 'Send this to the one who always says "last one". 🌊', comment: 'What is your record? Wrong answers only.', meme: 'Surfers: "last wave"',
  shots: [
    shot('gold', 'Last wave!', 'Last wave!', { music: 'surf', sfx: [{ n: 'splash', at: 0 }] }),
    shot('abend', 'Okay. LAST last wave.', 'Okay. Last, last wave.', { tick: (w, t) => { sit(w, t); w.T.look(V(0, 1.5, -4)).mood('normal') } }),
    shot('nacht', "This one doesn't count.", "This one doesn't count.", { tick: (w, t) => { sit(w, t); w.T.look(V(0, 1.5, -4)).mood('suspicious') } }),
    { time: 'morgen', cam: [[.25, 1.8, -3.0], [.25, 1.4, Z], 33], pre: .2, post: 1.3, lines: [['G', 'Morning.', { speed: .9, gap: .3 }], ['T', 'Last wave.', { speed: .95 }]], sfx: [{ n: 'gull', at: .3, vol: .4 }], init: w => one(w, true), tick: (w, t, s) => { sit(w, t, -.45); const y = w.seaY(.95, Z, t + .5); w.b2.position.set(.95, y - .02, Z); w.b2.rotation.set(-1.5, Math.PI - .3, 0, 'YXZ'); w.G.at(.95, y, Z, -.3); w.G.sink = .6; w.G.want.lL = w.G.want.lR = [1.0, .5, 1.2]; w.G.look(w.T); w.T.look(t > s.L[1].start - .2 ? w.G : V(0, 1.5, -4)).mood('tired') } },
  ],
}
