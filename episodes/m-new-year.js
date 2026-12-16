import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: resolutions. They last four seconds.
const duo = w => { w.swell = .06; w.stand(w.T, -.62, 4.6, .45).mood('proud'); w.carry(w.T, kevin(1), 'R'); w.stand(w.G, .74, 4.5, -.5).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }
export default {
  nr: 105, kind: 'meme', place: 'portugal', title: 'New Year, new Brody', caption: 'How long did yours last? 🎆', comment: 'Your surf resolution for this year?', meme: "Surfers' New Year's resolutions:",
  shots: [
    { music: 'island', time: 'morgen', cam: C, push: .06, pre: .35, post: .25, lines: [['T', 'This year I will paddle more and talk less.', { speed: 1.0, gap: 1.0 }], ['T', 'Because talking, Gary, is the thing that...', { say: 'Because talking, Gary, is the thing that,', speed: 1.1, gap: .12 }], ['G', 'Four seconds.', { speed: .88, gap: .4 }]], sfx: [{ n: 'bell', at: .05, vol: .6 }], init: w => { w.scenery(); duo(w) }, tick: (w, t, s) => { const L = s.L; w.T.look(t > L[0].end && t < L[1].start ? V(-.3, 1.8, 12) : w.G).mood(t > L[2].start + .3 ? 'shock' : 'proud'); w.G.look(t > L[2].start - .2 ? w.T : V(.4, 1.5, 12)) } },
    { wipe: 1, music: 'none', time: 'morgen', cam: C, push: .1, pre: .6, post: 1.5, lines: [['T', 'And yours?', { speed: .95, gap: 1.1 }], ['G', 'Same.', { speed: .86, gap: .8 }], ['T', 'Same WHAT?', { say: 'Same what?', speed: 1.0 }]], init: duo, tick: (w, t, s) => { const L = s.L; w.T.look(w.G).mood(t > L[2].start - .1 ? 'suspicious' : 'normal'); w.G.look(t > L[0].end + .4 && t < L[1].end ? w.T : V(.4, 1.5, 12)).mood(t > L[2].end ? 'normal' : 'dry') } },
  ],
}
