import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: the interview.
export default {
  nr: 106, kind: 'meme', place: 'portugal', title: 'I also surf', caption: 'Send this to the friend who went to surf camp. Once. 🟦', comment: 'What was your first board? Blue counts.', meme: 'When someone at a party says "I also surf"',
  shots: [
    { music: 'western', time: 'abend', cam: C, push: .1, pre: .45, post: .2, lines: [['H', 'I also surf!', { speed: 1.08, gap: .5 }], ['T', 'Where?', { speed: .88, gap: .25 }], ['H', 'On holiday. Once.', { speed: 1.05 }]], init: w => { w.scenery(); w.stand(w.T, -.62, 4.6, .65).mood('normal'); w.h = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#5b3a26', suit: '#f0b429', name: 'H' }), .68, 4.5, -.6); w.h.mood('normal'); w.h.hold(props.coffee(), 'L').rotation.set(0, 0, 0) }, tick: (w, t, s) => { w.h.want.aL = [1.0, .1, 1.2]; w.h.look(w.T); w.T.look(w.h).mood(t > s.L[0].start + .4 ? 'suspicious' : 'normal') } },
    { music: 'tense', time: 'abend', cam: [[-.1, 2.05, 11.6], [.02, 1.78, 4.5], 32], push: .16, pre: .5, post: 1.4, lines: [['T', 'And what board do you ride?', { speed: .88, gap: 1.0 }], ['H', 'Blue.', { speed: 1.0 }]], sfx: [{ n: 'boom', after: 1, at: .05 }], init: w => { w.stand(w.T, -.62, 4.6, .65).mood('suspicious'); w.h = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#5b3a26', suit: '#f0b429', name: 'H' }), .68, 4.5, -.6); w.h.mood('normal'); w.h.hold(props.coffee(), 'L').rotation.set(0, 0, 0) }, tick: (w, t, s) => { w.h.want.aL = [1.0, .1, 1.2]; w.h.look(t > s.L[0].end + .2 && t < s.L[1].start ? V(1, 3, 10) : w.T); w.T.look(t > s.L[1].end + .45 ? V(-.3, 1.85, 11) : w.h).mood(t > s.L[1].end ? (t > s.L[1].end + .45 ? 'tired' : 'shock') : 'suspicious') } },
  ],
}
