import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: that one was always there.
const rack = (w, n) => { w.rk = []; for (let i = 0; i < n; i++) { const b = w.put(i % 4 === 2 ? props.surfbaby() : props.shortboard(undefined, ['#e8483f', '#2bb3c0', '#f0b429', '#7a4fc9', '#2f9e6e'][i % 5]), -1.5 + i * .42, 2.9 - (i % 2) * .25, .1 - (i % 3) * .1, .86); b.rotation.z = (i % 2 ? -.05 : .05); w.rk.push(b) } }
const duo = w => { w.swell = .05; rack(w, 8); w.stand(w.T, -.6, 4.7, .55).mood('worried'); w.l = w.actor(cast.clerk(), .7, 4.6, -.6); w.l.mood('suspicious').pose('hips', true) }
export default {
  nr: 109, kind: 'meme', place: 'portugal', title: 'That one was always there', caption: 'The right number of boards is one more. 🏄', comment: 'How many boards do you own? And how many does your partner know about?', meme: 'POV: you bought another board',
  shots: [
    { music: 'sneaky', time: 'tag', cam: C, push: .08, pre: .5, post: .25, lines: [['D', 'Is that a new board?', { speed: .98, gap: .55 }], ['T', 'That? That was always there.', { speed: 1.06, gap: .35 }], ['D', 'It still has the price on it.', { speed: .95 }]], init: w => { w.scenery(); duo(w) }, tick: (w, t, s) => { const L = s.L; w.l.look(t < L[0].end ? V(.2, 1.6, 2.9) : w.T); w.T.look(t > L[1].start && t < L[1].start + .8 ? V(.2, 1.6, 2.9) : w.l).mood(t > L[2].start + .6 ? 'shock' : 'worried') } },
    { music: 'none', time: 'tag', cam: C, push: .1, pre: .6, post: 1.4, lines: [['T', "It's not for me. It's for Kevin.", { speed: .98, gap: .7 }], ['D', 'Kevin is a BOARD?', { say: 'Kevin is a board?', speed: .95, gap: 1.1 }], ['T', 'He wanted to tell you himself.', { speed: .88 }]], init: duo, tick: (w, t, s) => { const L = s.L; w.l.look(w.T).mood(t > L[1].start - .25 ? 'shock' : 'suspicious'); w.T.look(t > L[1].end && t < L[2].start ? V(-.4, 1.8, 12) : w.l).mood(t > L[1].start ? 'worried' : 'proud') } },
  ],
}
