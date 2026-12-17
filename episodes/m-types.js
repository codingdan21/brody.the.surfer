import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32], ONE = [[0, 2.0, 11.4], [.02, 1.85, 4.5], 30]
// Meme: every beach has these five.
const solo = (text, time, say, who, init, o = {}) => ({ meme: text, time, cam: ONE, push: .05, pre: .75, post: .55, lines: [[who, ...say]], init, ...o })
export default {
  nr: 111, kind: 'meme', title: 'Five people at every beach', caption: 'Which one are you? Be honest. 👀', comment: '1, 2, 3, 4 or 5?',
  shots: [
    solo('1. The one who only talks about it', 'tag', ['I would go in, but my shoulder...', { say: 'I would go in, but my shoulder.', speed: 1.1 }], 'T', w => { w.swell = .07; w.stand(w.T, 0, 4.6, .1).mood('worried'); w.T.hold(props.coffee(), 'R').rotation.set(0, 0, 0) }, { music: 'island', pre: .5, tick: w => { w.T.look(V(.1, 1.9, 11)); w.T.want.aR = [1.0, .1, 1.2]; w.T.want.aL = [.9, -.6, 2.2] } }),
    solo('2. The one who was here at five', 'gold', ['It was better before.', { speed: .92 }], 'G', w => { w.swell = .05; w.stand(w.G, 0, 4.6, .05).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }, { cam: [[0, 1.95, 11.2], [.02, 1.65, 4.5], 30], tick: w => w.G.look(V(.1, 1.6, 11)) }),
    solo('3. The one who is never cold', 'polar', ['Lovely and warm!', { speed: 1.05 }], 'O', w => { w.scenery('iceland'); w.o = w.actor(cast.old(), 0, 4.6, .05); w.o.mood('normal').pose('hips', true) }, { place: 'iceland', cam: [[0, 1.95, 11.0], [.02, 1.6, 4.5], 30], tick: w => w.o.look(V(.1, 1.5, 11)) }),
    solo('4. The one with the new board', 'tropen', ["Don't touch it.", { speed: .95 }], 'H', w => { w.swell = .06; w.h = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#5b3a26', suit: '#f0b429', name: 'H' }), -.25, 4.6, .15); w.h.mood('suspicious'); const b = w.put(props.shortboard(undefined, '#ff3d8b'), .55, 4.5, -.1, .88); b.rotation.z = -.04 }, { tick: w => { w.h.look(V(.1, 1.9, 11)); w.h.want.aL = [.9, .7, .2] } }),
    solo('5. The owner', 'gold', ['All of you. Out.', { speed: .88 }], 'K', w => { w.swell = .06; w.c = w.say.K = w.put(props.crab(), 0, 5.0); w.c.scale.setScalar(2.6) }, { music: 'none', pre: 1.0, post: 1.4, cam: [[0, .95, 10.4], [0, .95, 5], 30], tick: (w, t) => { w.c.rotation.y = Math.sin(t * 1.2) * .12 } }),
  ],
}
