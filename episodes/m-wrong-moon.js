import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: it was never him.
const at = (w, x = 0) => { w.swell = .05; w.stand(w.T, x, 4.6, .05).mood('suspicious') }
const one = (time, text, o = {}) => ({ time, cam: [[0, 2.0, 11.2], [.02, 1.85, 4.5], 30], push: .04, pre: .12, post: .16, lines: [['T', text, { speed: 1.05 }]], init: w => at(w), tick: (w, t, s) => { w.T.look(V(.1, 1.9, 11)); w.T.pose(o.p || 'shrug') }, ...o })
export default {
  nr: 108, kind: 'meme', place: 'portugal', title: 'Wrong moon', caption: 'Number 5 is a real problem. 🌕', comment: 'Best excuse you have ever used? We collect them.', meme: "Why surfers didn't catch a wave:",
  shots: [
    one('tag', 'Wrong tide.', { music: 'island', pre: .4, init: w => { w.scenery(); at(w) } }), one('gold', 'Wrong wind.', { p: 'hips' }), one('tropen', 'Wrong wax.', { p: 'point' }), one('abend', 'Wrong wetsuit.', { p: 'hips' }), one('nacht', 'Wrong MOON.', { lines: [['T', 'Wrong MOON.', { say: 'Wrong moon.', speed: .95 }]], p: 'think' }),
    { music: 'none', time: 'tag', cam: C, push: .08, pre: .7, post: 1.2, lines: [['G', 'You forgot your board.', { speed: .88, gap: 1.0 }], ['T', 'Wrong board.', { speed: .9 }]], init: w => { at(w, -.6); w.stand(w.G, .7, 4.5, -.5).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }, tick: (w, t, s) => { w.G.look(w.T); w.T.look(t > .5 && t < s.L[1].start - .3 ? w.G : V(-.3, 1.8, 12)).mood(t > s.L[0].start + .8 && t < s.L[1].start ? 'shock' : 'suspicious') } },
  ],
}
