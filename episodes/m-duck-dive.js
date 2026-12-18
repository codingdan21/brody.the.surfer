import { props, T, mix, ease, clamp } from '../web/world.js'
import { cast, kevin } from '../web/travel.js'
// Meme: a duck dive that went too deep.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11
const C = [[0, 1.6, -4.0], [0, 1.25, Z], 31]
const one = (w, s = .08) => { w.swell = s; w.T.board = w.add(kevin(1), 0, 0, Z); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.pose('straddle', true) }
const up = (w, t, x = 0, d = .35) => { const u = ease(t / d); w.float(w.T, x, Z, t, .05); w.T.root.position.y -= (1 - u) * 1.6; w.T.board.position.y -= (1 - u) * 1.6; if (t < d + .2) w.splash(x, w.seaY(x, Z, t), Z, 6, .9) }
export default {
  nr: 118, kind: 'meme', angle: 'absurd', title: 'Duck dive', caption: 'Some duck dives go deeper than others. 🦆🌍', comment: 'Where would YOU like to pop up?', meme: 'My duck dive under one wave:',
  shots: [
    { music: 'sneaky', time: 'tag', place: 'portugal', cam: C, pre: .05, post: .25, lines: [['T', 'Duck dive!', { speed: 1.1 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'big_splash', at: .7 }], init: w => { one(w); w.wv = w.add(props.wave(2.6, 50), 0, 0, -14.5); w.T.mood('proud') }, tick: (w, t) => { w.wv.position.z = mix(-15, -12.4, clamp(t / 1.2)); w.wv.tick(t); w.float(w.T, 0, Z, t, .05); const d = ease((t - .65) / .3); w.T.root.position.y -= d * 1.8; w.T.board.position.y -= d * 1.8; w.T.look(V(0, 1.4, -4)) } },
    { time: 'polar', place: 'iceland', cam: C, pre: .4, post: .3, lines: [['T', '...Iceland.', { say: 'Iceland.', speed: .88 }]], sfx: [{ n: 'splash', at: 0 }, { n: 'shiver', at: .5, vol: .7 }], init: w => { one(w, .06); w.au = w.add(props.aurora()); w.frost(w.T, 3); w.T.mood('shock') }, tick: (w, t) => { up(w, t); w.au.tick(t); w.T.root.position.x += Math.sin(t * 45) * .006; w.T.look(V(0, 1.4, -4)) } },
    { time: 'drinnen', cam: [[.2, 1.7, -3.6], [.3, 1.3, Z], 33], pre: .45, post: .3, lines: [['D', 'Ticket, please.', { speed: 1.0 }]], sfx: [{ n: 'splash', at: 0 }, { n: 'ding', at: .3 }], init: w => { w.pool(); one(w, .03); w.T.mood('shock'); w.d = w.actor(cast.clerk(), 1.0, Z + .5, -.6); w.d.mood('normal') }, tick: (w, t) => { up(w, t, -.2); w.d.at(1.0, w.seaY(1, Z + .5, t), Z + .5, -.6); w.d.sink = .8; w.d.look(w.T); w.T.look(w.d) } },
    { time: 'tag', place: 'portugal', cam: [[.15, 1.75, -3.0], [.1, 1.4, Z], 33], pre: .45, post: 1.2, lines: [['G', 'Where were you?', { speed: .92, gap: .3 }], ['T', 'Around.', { speed: .88 }]], sfx: [{ n: 'splash', at: 0 }], init: w => { one(w); w.b2 = w.add(props.bodyboard(), 0, 0, Z); w.G.pose('straddle', true).mood('dry'); w.T.mood('tired') }, tick: (w, t, s) => { up(w, t, -.6); const y = w.seaY(.62, Z, t + .5); w.b2.position.set(.62, y - .02, Z); w.b2.rotation.set(-1.5, Math.PI - .2, 0, 'YXZ'); w.G.at(.62, y, Z, -.2); w.G.sink = .6; w.G.want.lL = w.G.want.lR = [1.0, .5, 1.2]; w.G.look(w.T); w.T.look(t > s.L[0].end ? w.G : V(-.4, 1, -4)) } },
  ],
}
