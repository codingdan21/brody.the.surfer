import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid } from '../web/more.js'
import { kevin } from '../web/travel.js'
// Meme: the rules are strict. Until somebody cute breaks them.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11
const RIDE = [[.5, 2.5, -.8], [.6, 2.25, -12.4], 42]
const wave = w => { w.swell = .1; w.wv = w.add(props.wave(3.0, 56), 0, 0, -15.2); w.k = w.add(kevin(1), 0, 0, 0); w.c = w.actor(kid(), 0, 0); w.cb = w.add(props.surfbaby(), 0, 0, 0); w.c.mood('normal'); w.T.mood('angry') }
export default {
  nr: 117, kind: 'meme', angle: 'relatable', place: 'portugal', title: 'Drop in', caption: 'Tag the surfer who goes soft for groms. 🥹', comment: 'Who dropped in on you last? Be kind.', meme: 'Surfers when someone drops in:',
  shots: [
    { music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: .05, post: .25, lines: [['T', 'MY WAVE!', { say: 'My wave!', speed: 1.12 }]], sfx: [{ n: 'boom', at: 0 }, { n: 'splash', at: .3 }], init: wave, tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.6, .4, clamp(t / 2)); w.ride(w.T, w.k, x + .7, 1.0, -11.9, t, -.4, Math.sin(t * 3) * .1); w.T.want.aL = [2.6, .4, .3]; w.ride(w.c, w.cb, x - .5, .85, -11.5, t + 1, -.4); w.c.pose('cheer'); w.T.look(w.c); w.trail(t, x + 1.5, .85, -11.9, 5) } },
    { time: 'tag', shadow: 11, cam: [[-.3, 1.3, -8.6], [-.4, 1.35, -11.5], 30], pre: .1, post: .3, lines: [['C', 'Sorry, mister!', { speed: 1.05 }]], init: wave, tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); w.ride(w.c, w.cb, -.4, .85, -11.5, t + 1, -.4); w.c.pose('cheer').look(V(-.3, 1.5, -9)) } },
    { music: 'sweet', time: 'tag', shadow: 11, cam: [[.6, 2.6, -6.0], [.8, 2.45, -11.9], 36], pre: .15, post: .4, lines: [['T', "...You're doing GREAT.", { say: "You're doing great.", speed: .9 }]], init: wave, tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); w.ride(w.T, w.k, .8, 1.0, -11.9, t, -.4); w.T.mood('normal').look(V(-.6, 1.4, -12)); w.T.want.aR = [1.6, .2, .6] } },
    { music: 'none', time: 'tag', cam: [[.15, 1.75, -3.0], [.1, 1.4, Z], 33], pre: .2, post: 1.2, lines: [['G', 'You never say that to me.', { speed: .9, gap: .3 }], ['T', 'You never say sorry.', { speed: .92 }]], init: w => { w.swell = .08; w.T.board = w.add(kevin(1), 0, 0, Z); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.pose('straddle', true).mood('normal'); w.b2 = w.add(props.bodyboard(), 0, 0, Z); w.G.pose('straddle', true).mood('dry') }, tick: (w, t, s) => { w.float(w.T, -.6, Z, t, .2); const y = w.seaY(.62, Z, t + .5); w.b2.position.set(.62, y - .02, Z); w.b2.rotation.set(-1.5, Math.PI - .2, 0, 'YXZ'); w.G.at(.62, y, Z, -.2); w.G.sink = .6; w.G.want.lL = w.G.want.lR = [1.0, .5, 1.2]; w.G.look(w.T); w.T.look(t > s.L[1].start - .2 ? w.G : V(-.4, 1, -4)) } },
  ],
}
