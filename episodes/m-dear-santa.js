import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// Meme: what surfers want for Christmas.
const V = (x, y, z) => new T.Vector3(x, y, z)
const santa = (w, x, z, yaw) => { const f = dude({ base: 'G', skin: '#f4bda2', lid: '#e3a388', hair: '#ffffff', suit: '#c4281c', beard: .34, name: 'B' }); f.root.traverse(o => { if (o.isMesh && o.material.map && o.parent === f.torso) { o.material = new T.MeshStandardMaterial({ color: '#c4281c', roughness: .7 }) } }); f.head.children.filter(o => o.type === 'Group' && o.children.length === 2 && o.position.y > .1).forEach(o => { o.visible = false }); const h = props.santa(); h.position.set(0, .17, -.03); f.head.add(h); w.s = w.actor(f, x, z, yaw); return f }
const C = [[0, 2.05, 12.9], [.02, 1.72, 4.5], 32]
const sc = w => { w.swell = .06; w.stand(w.T, -.62, 4.6, .7).mood('normal'); santa(w, .68, 4.5, -.6).mood('normal'); w.put(props.palm(3.4), 1.5, 2.2, 1) }
export default {
  nr: 102, kind: 'meme', place: 'island', title: 'Dear Santa', caption: 'All I want for Christmas is offshore wind. 🎄🌊', comment: 'One wave, anywhere on earth, as a present. Where?', meme: 'Surfers writing to Santa:',
  shots: [
    { music: 'sweet', time: 'morgen', cam: C, push: .08, pre: .4, post: .3, lines: [['T', 'One barrel, please.', { speed: .98, gap: .35 }], ['B', 'Everyone asks for that. Something realistic?', { speed: .92 }]], sfx: [{ n: 'bell', at: .05 }], init: sc, tick: (w, t, s) => { w.T.look(w.s); w.s.look(w.T) } },
    { time: 'morgen', cam: [[-.1, 2.0, 12.0], [0, 1.72, 4.5], 32], push: .1, pre: .35, post: .3, lines: [['T', 'An empty beach. On a Sunday. With sun.', { speed: .98, gap: .75 }], ['B', 'What KIND of barrel?', { say: 'What kind of barrel?', speed: .9 }]], init: sc, tick: (w, t, s) => { w.T.look(w.s).mood('proud'); w.s.look(t > s.L[0].end + .2 && t < s.L[1].start - .1 ? V(0, 1.7, 11) : w.T).mood(t > s.L[0].end ? 'tired' : 'normal') } },
    { music: 'none', time: 'morgen', cam: C, push: .1, pre: .5, post: 1.2, lines: [['G', 'Socks, please.', { speed: .9, gap: .5 }], ['B', 'FINALLY.', { say: 'Finally!', speed: .92 }]], sfx: [{ n: 'cheer', after: 1, at: -.1, vol: .6 }], init: w => { sc(w); w.stand(w.T, -1.25, 3.6, .7).mood('suspicious'); w.stand(w.G, -.45, 4.7, .7).mood('dry') }, tick: (w, t, s) => { w.G.look(w.s); w.s.look(w.G); w.T.look(w.G).mood(t > s.L[1].start ? 'shock' : 'suspicious'); if (t > s.L[1].start - .1) w.s.pose('cheer') } },
  ],
}
