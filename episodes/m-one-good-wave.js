import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32], ONE = [[0, 2.0, 11.4], [.02, 1.85, 4.5], 30]
// Meme: four hours of hate, one wave.
const alone = (w, m) => { w.swell = .07; w.T.board = w.add(kevin(1), 0, 0, -11); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.pose('straddle', true).mood(m) }
const S = [[.1, 1.7, -3.8], [.04, 1.32, -11], 31]
const bad = (big, time, text, o = {}) => ({ wipe: 1, time, cam: S, push: .05, pre: .45, post: .4, lines: [['T', text, { speed: .92 }]], init: w => alone(w, 'tired'), tick: (w, t) => { w.float(w.T, 0, -11, t, .15); w.T.look(V(0, 1.2, -4)) }, ...o })
export default {
  nr: 112, kind: 'meme', title: 'One good wave', caption: 'And this is why we can never quit. 🌊', comment: 'How many bad hours is one good wave worth?', meme: 'Surfers during a four hour session:',
  shots: [
    bad('', 'tag', 'I hate this.', { wipe: 0, music: 'sneaky' }), bad('', 'gold', 'I am selling the board.'), bad('', 'abend', 'I am moving to the mountains.'),
    { wipe: 1, meme: 'Surfers after one okay wave:', music: 'epic', time: 'abend', cam: C, push: .12, pre: .35, post: 1.2, lines: [['T', 'BEST DAY OF MY LIFE!', { say: 'Best day of my life!', speed: 1.08, gap: .45 }], ['T', 'Same time tomorrow?', { speed: 1.05 }]], sfx: [{ n: 'cheer', at: .1 }], init: w => { w.swell = .06; w.stand(w.G, .72, 4.5, -.5).mood('dry'); w.carry(w.G, props.bodyboard(), 'L'); w.T.mood('normal') }, tick: (w, t, s) => { w.stand(w.T, -.6, 4.6, .45); if (t < s.L[0].end) { w.T.root.position.y += Math.abs(Math.sin(t * 7)) * .22; w.T.pose('cheer') } else w.T.pose('stand'); w.T.look(t > s.L[0].end ? w.G : V(0, 2, 12)); w.G.look(w.T) } },
  ],
}
