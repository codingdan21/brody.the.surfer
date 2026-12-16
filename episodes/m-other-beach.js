import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme: three hours in the car, same ocean.
const V = (x, y, z) => new T.Vector3(x, y, z)
const duo = (w, g = 'dry') => { w.swell = .05; w.stand(w.T, -.6, 4.6, .25).mood('suspicious'); w.carry(w.T, kevin(1), 'R'); w.stand(w.G, .72, 4.5, -.3).mood(g); w.carry(w.G, props.bodyboard(), 'L') }
const look = (w, t, s) => { const d = t < s.L[0].start ? 0 : 1; w.T.look(d ? w.G : V(-3, 1.5, 12)); w.T.want.aL = d ? [0, .14, .15] : [1.5, -.35, 2.0]; w.G.look(V(1, 1.4, 12)) }
const C = [[0, 2.1, 13.0], [.02, 1.72, 4.5], 32]
export default {
  nr: 101, kind: 'meme', title: 'Let\'s check the other beach', caption: 'Send this to whoever was driving. 🚐', comment: 'What is your record for driving around without getting in?', meme: 'Surfers: "let\'s check the other beach"',
  shots: [
    { music: 'sneaky', time: 'tag', place: 'portugal', cam: C, pre: .55, post: .25, lines: [['T', 'Too windy.', { speed: .95 }]], init: w => { w.scenery(); duo(w) }, tick: look },
    { wipe: 1, big: '', time: 'gold', cam: C, pre: .45, post: .25, lines: [['T', 'Too small.', { speed: .95 }]], init: w => { duo(w); w.swell = .02 }, tick: look },
    { wipe: 1, time: 'tropen', place: 'island', cam: C, pre: .45, post: .25, lines: [['T', 'Too crowded.', { speed: .95, gap: .25 }], ['G', "That's a duck.", { speed: .92 }]], init: w => { w.scenery(); duo(w); w.d = w.add(props.duck(), .1, .1, -1.2); w.d.scale.setScalar(2.6) }, tick: (w, t, s) => { look(w, t, s); w.d.position.y = w.seaY(.1, -1.2, t) + .1; w.d.rotation.y = Math.sin(t) * .4; if (t > s.L[0].end) w.G.look(w.T) } },
    { wipe: 1, time: 'abend', place: 'portugal', cam: C, pre: .6, post: .3, lines: [['T', 'We should have stayed at the first one.', { speed: .9, gap: .55 }], ['G', 'This IS the first one.', { say: 'This is the first one.', speed: .86, gap: .5 }], ['T', '...Too dark.', { say: 'Too dark.', speed: .9 }]], init: w => { w.scenery(); duo(w, 'tired'); w.T.mood('tired') }, tick: (w, t, s) => { w.T.look(t < s.L[1].end ? w.G : V(-.4, 1.8, 11)).mood(t > s.L[1].start + .7 ? 'shock' : 'tired'); w.G.look(t > s.L[0].end ? w.T : V(1, 1.4, 12)) } },
  ],
}
