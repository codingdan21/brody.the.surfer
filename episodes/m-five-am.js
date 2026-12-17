import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32], ONE = [[0, 2.0, 11.4], [.02, 1.85, 4.5], 30]
// Meme: the same person, three hours apart.
export default {
  nr: 110, kind: 'meme', place: 'portugal', title: '5 AM', caption: 'Same person. Same day. ⏰', comment: 'What time do you get up for waves? And for work?',
  shots: [
    { meme: 'Me at 5 AM when there are waves:', music: 'surf', time: 'morgen', cam: C, pre: .4, post: .7, lines: [['T', "IT'S OFFSHORE! GET UP! GET UP!", { say: "It's offshore! Get up! Get up!", speed: 1.18 }]], sfx: [{ n: 'cheer', at: .1, vol: .6 }], init: w => { w.scenery(); w.swell = .08; w.stand(w.G, .75, 4.4, -.3).mood('tired'); w.carry(w.G, props.bodyboard(), 'L'); w.T.mood('shock') }, tick: (w, t) => { const j = Math.abs(Math.sin(t * 7)) * .28; w.stand(w.T, -.55 + Math.sin(t * 3.5) * .2, 4.6, .3); w.T.root.position.y += j; w.T.pose('cheer'); w.T.look(w.G); w.G.look(w.T); w.G.want.h = [.15, 0, .1] } },
    { wipe: 1, meme: 'Me at 8 AM when there is work:', music: 'none', time: 'tag', cam: [[0, 2.0, 12.2], [.02, 1.45, 4.5], 32], pre: 1.1, post: 1.4, lines: [['G', 'Brody. Work.', { speed: .9, gap: .9 }], ['T', 'I am sick.', { speed: .8 }]], sfx: [{ n: 'plop', at: .2 }], init: w => { w.scenery(); w.swell = .05; w.stand(w.G, .85, 4.2, -.6).mood('dry'); w.G.hold(props.coffee(), 'R').rotation.set(0, 0, 0); const b = w.put(props.towel('#2b6cb0'), -.35, 4.9); b.scale.set(1.3, 1, 1); w.bd = w.add(props.bodyboard(), 0, 0, 0); w.bd.visible = false; w.T.pose({ aL: [.1, .2, .1], aR: [.1, .2, .1], h: [-.9, 0, .5], lL: [0, .1, .1], lR: [0, .1, .05] }, true).mood('tired') }, tick: (w, t, s) => { w.spongeride(w.T, w.bd, -.35, w.constructor.ground(-.35, 4.9) + .02, 5.0, 0, 1.2); w.T.blinkAt = t > s.L[1].start - .2 ? w.T.blinkAt : 0; w.T.want.h = [-.75, 0, .55]; w.G.want.aR = [1.0, -.1, 1.3]; w.G.look(V(-.4, .4, 5)) } },
  ],
}
