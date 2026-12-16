import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid } from '../web/more.js'
import { cast, kevin } from '../web/travel.js'
// Meme: what every bodyboarder has heard. Gary does not need to answer.
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 1.95, 12.0], [.0, 1.55, 4.5], 32]
const gary = (w, x = .55) => { w.swell = .06; w.stand(w.G, x, 4.6, -.1).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }
export default {
  nr: 103, kind: 'meme', place: 'island', title: 'Things bodyboarders hear', caption: 'Tag a bodyboarder. They have heard all of these. 🟧', comment: 'Bodyboarders: which one did we forget?', meme: 'Things every bodyboarder has heard:',
  shots: [
    { music: 'sneaky', time: 'tag', cam: C, push: .05, pre: .35, post: .4, lines: [['O', 'Did it break, dear?', { speed: 1.0 }]], init: w => { gary(w); w.o = w.actor(cast.old(), -.65, 4.6, .8); w.o.mood('worried') }, tick: w => { w.o.look(V(.8, .9, 4.7)); w.G.look(V(.2, 1.5, 11)) } },
    { time: 'tag', cam: C, push: .05, pre: .25, post: .4, lines: [['C', 'My baby brother has that one!', { speed: 1.05 }]], init: w => { gary(w); w.k = w.actor(kid(), -.6, 4.7, .8); w.k.mood('normal') }, tick: w => { w.k.look(V(.8, .9, 4.7)); w.G.look(V(.2, 1.5, 11)) } },
    { time: 'tag', cam: C, push: .05, pre: .25, post: .75, lines: [['T', 'So when do you learn to stand up?', { speed: .98 }]], init: w => { gary(w); w.stand(w.T, -.65, 4.6, .7).mood('proud'); w.carry(w.T, kevin(1), 'R') }, tick: (w, t, s) => { w.T.look(w.G); w.G.look(t > s.L[0].end + .1 ? V(0, 1.75, 11.6) : V(.2, 1.5, 11)) } },
    { wipe: 1, meme: 'Bodyboarders, 10 minutes later:', music: 'dream', set: 'none', time: 'tropen', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], min: 4.2, pre: 2.2, post: 1.0, lines: [['G', 'Fine.', { speed: .86 }]], sfx: [{ n: 'rumble', at: 0, vol: .8 }, { n: 'whoosh', at: .3 }], init: w => { w.bar = w.add(props.barrel()); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.3, 0, 0], lL: [.05, .15, .2], lR: [0, .15, .3] }, true).mood('normal') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .12; w.spongeride(w.G, w.b2, x, -.78 + Math.sin(t * 2) * .03, -.6, t, .12); w.trail(t, x, -.85, -1.3, 5) } },
  ],
}
