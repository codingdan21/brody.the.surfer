import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin, kevinHalf } from '../web/travel.js'
// Never lend your board. One goal (Brody wants Kevin back), and Kevin returns piece by piece, each time from a worse place:
// the kook has the nose, Steve sells the fin, the shark returns the tail. Gary fixes him. Callback ending: "...Tiny ding."
const V = (x, y, z) => new T.Vector3(x, y, z)
const P = { T: [-.85, 4.7, .35], G: [.05, 4.5, .1], H: [1.35, 4.3, -.45] }, HY = { T: 2.12, G: 1.92, H: 2.06 }, STV = [2.6, 3.5]
const cu = (k, dx = .12, d = 2.4) => { const [x, z] = P[k]; return [[x + dx, HY[k] + .04, z + d], [x, HY[k] - .02, z], 30] }
const M = (c, r = .6) => new T.MeshStandardMaterial({ color: c, roughness: r })
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const toCam = (f, k) => f.look(V(P[k][0] + .5, HY[k], P[k][1] + 3))
const kook = w => { const f = w.actor(dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a3b22', suit: '#ff8a1f', name: 'H' }), 0, 0); const b = new T.Mesh(new T.SphereGeometry(.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#5a3b22', .9)); b.scale.set(1.5, 1.05, 1.5); b.position.set(0, .1, -.02); b.rotation.z = .22; f.head.add(b); return f }
const steve = w => { w.put(props.post(), STV[0], STV[1]); const g = w.put(props.gull(), STV[0], STV[1]); g.position.y = 1.38; g.scale.setScalar(1.3); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); g.rotation.y = -.3; w.stv = w.say.M = g }
const beach = (w, k = true) => { w.swell = .05; w.put(props.umbrella('#ffd23c'), -2.6, 3.2); w.put(props.towel('#2bb3c0'), -2.3, 3.6, .3); w.put(props.signpost('LOCALS ONLY'), 3.3, 2.4, -.3); steve(w); w.stand(w.T, ...P.T).mood('dry'); w.stand(w.G, ...P.G).mood('dry'); if (k) { w.h = kook(w); w.stand(w.h, ...P.H).mood('worried') } }
// Kevin after Gary: the tail on crooked, far too much tape, plasters
const fixed = () => { const g = new T.Group(); g.nose = kevinHalf(true); g.nose.rotation.z = -.38; g.nose.position.set(.02, .05, 0); g.add(g.nose); const t = kevinHalf(false); t.rotation.z = .1; g.add(t)
  g.tape = new T.Group(); for (const [y, r] of [[-.1, .3], [-.02, -.25], [.06, .12], [.13, -.4]]) { const b = new T.Mesh(new T.BoxGeometry(.52, .07, .085), M('#aab3b8', .4)); b.position.y = y; b.rotation.z = r; g.tape.add(b) } g.add(g.tape)
  for (const [x, y] of [[.05, -.5], [-.07, -.3]]) { const p = props.bandage(); p.scale.setScalar(.45); p.position.set(x, y, .055); g.add(p) } return g }
export default {
  nr: 41, angle: 'relatable', feel: 'trust -> dread ("a tiny ding") -> grief in instalments, each worse -> tenderness (he is beautiful) -> rage -> deadpan callback',
  hook: 'Never lend your board.', tags: ['#surfboard', '#kook', '#surfers'], title: 'Just a tiny ding', caption: 'Never. Lend. Your. Board. 💔🏄‍♂️', comment: 'Tag the friend who still owes you a board 👇',
  shots: [
    { meme: 'Never lend your board.', music: 'none', time: 'tag', cam: [[-.38, 2.0, 10.2], [-.38, 1.62, 4.5], 32], pre: .2, post: .5, lines: [['T', 'I lent him my board.', { speed: 1, feel: .5, gap: .2 }], ['G', '...You did what?', { say: 'You did what?', speed: .9, beat: .6, feel: .4 }]], sfx: [{ n: 'zoom', at: 0, vol: .5 }, { n: 'scratch', after: 0, at: .05, vol: .7 }],
      init: w => { beach(w, false); w.T.mood('proud') }, tick: (w, t, s) => { w.T.look(t > s.L[1].start ? headOf(w.G) : V(3, 1.9, 6)); w.G.look(t > s.L[0].end ? headOf(w.T) : V(3, 1.9, 6)); w.G.mood(t > s.L[0].end ? 'shock' : 'dry') } },
    { music: 'none', time: 'tag', cam: [[1.25, 1.95, 9.3], [1.25, 1.55, 4.3], 32], pre: 1.0, post: .4, lines: [['H', 'So... there is a tiny ding.', { say: 'So, there is a tiny ding.', speed: .98, feel: .45, loud: .85 }]], sfx: [{ n: 'crickets', after: 0, at: 0, vol: .8 }],
      init: w => beach(w), tick: (w, t) => { const k = clamp(t / 1.0); w.stand(w.h, mix(2.6, P.H[0], k), P.H[1], k < 1 ? -1.2 : -.2).walk(k < 1 ? 1.1 : 0); w.h.want.aL = [-.75, .15, -.3]; w.h.want.aR = [-.75, -.15, .3]; w.h.look(t < 1 ? V(-1, 1.9, 5) : V(Math.sin(t * 3) * 1.6, 2.2, 8)); w.h.mood('worried') } },
    { music: 'none', time: 'tag', cam: cu('T'), pre: .25, post: .3, lines: [['T', 'How tiny?', { speed: .9, feel: .3, loud: .8 }]], init: w => beach(w), tick: w => { w.T.mood('suspicious'); toCam(w.T, 'T') } },
    { music: 'none', time: 'tag', cam: [[1.3, 1.95, 8.3], [1.3, 1.72, 4.3], 32], push: .1, pre: 1.9, post: 0, min: 2.1, lines: [], sfx: [{ n: 'slide_up', at: .1, vol: .8 }, { n: 'vineboom', at: .75, vol: 1 }],
      init: w => { beach(w); w.n = w.add(kevinHalf(true), 1.3, 0, 4.85) }, tick: (w, t) => { const k = ease(clamp((t - .15) / .5)); w.n.position.set(1.3, mix(.3, 1.22, k), 4.85); w.n.rotation.set(0, Math.sin(t * 5) * .06, .06); w.h.want.aL = [1.35, .12, .35]; w.h.want.aR = [1.35, -.12, .35]; w.h.look(V(1.6, 2, 9)); w.h.mood(t > 1.2 ? 'proud' : 'worried') } },
    { music: 'none', time: 'tag', cam: cu('T'), push: .16, pre: 1.2, post: .4, lines: [['T', '...Where is the rest of him?', { say: 'Where is the rest of him?', speed: .88, feel: .75, loud: .75 }]], sfx: [{ n: 'zoom', at: 0, vol: .5 }],
      init: w => beach(w), tick: w => { w.T.mood('shock'); toCam(w.T, 'T') } },
    { music: 'none', time: 'tag', cam: cu('H', -.15), pre: .7, post: .5, lines: [['H', '...Which part?', { say: 'Which part?', speed: .95, feel: .5 }]], sfx: [{ n: 'rimshot', after: 0, at: .05, vol: .7 }], init: w => beach(w), tick: w => { w.h.mood('worried'); toCam(w.h, 'H') } },
    { meme: 'The fin:', music: 'none', time: 'tag', cam: [[STV[0] - .3, 1.95, STV[1] + 3.2], [STV[0], 1.62, STV[1]], 32], pre: .4, post: .5, lines: [['M', 'Surfboard fin. Ten euros.', { speed: .95, feel: .45 }]], sfx: [{ n: 'kaching', after: 0, at: 0, vol: .8 }],
      init: w => { w.swell = .05; w.put(props.signpost('LOCALS ONLY'), 3.3, 2.4, -.3); steve(w); const s = new T.Shape(); s.moveTo(-.12, 0); s.quadraticCurveTo(-.1, .24, .14, .34); s.quadraticCurveTo(.04, .16, .12, 0); w.f = w.add(new T.Mesh(new T.ExtrudeGeometry(s, { depth: .025, bevelEnabled: false }), M('#222c35')), STV[0] - .3, 1.42, STV[1] + .3); w.tg = w.add(props.card('10€', '#c4281c'), STV[0] + .3, 1.32, STV[1] + .4); w.tg.scale.setScalar(.36) }, tick: (w, t) => { w.stv.rotation.y = -.15 + Math.sin(t * 2) * .12; w.f.rotation.y = Math.sin(t * 2.4) * .5 } },
    { meme: 'The tail:', music: 'none', time: 'tag', cam: [[.1, 1.35, -5.4], [.05, .62, -11.4], 34], pre: 1.0, post: .6, lines: [['S', 'Terribly sorry. I thought he was a biscuit.', { speed: .92, feel: .35 }]], sfx: [{ n: 'plop', at: .1 }, { n: 'dun', after: 0, at: 0, vol: .6 }],
      init: w => { w.swell = .08; w.sh = w.say.S = w.add(props.shark(), .4, -2, -11.6); w.tl = w.add(kevinHalf(false), -.6, -2, -11.0) }, tick: (w, t) => { const k = ease(clamp(t / .7)), b = Math.sin(t * 1.6) * .05; w.sh.position.y = mix(-2.2, -.6, k) + b; w.sh.rotation.y = -.12 + Math.sin(t) * .06; w.tl.position.y = mix(-1.4, 1.0, k) + b; w.tl.rotation.set(0, .1, .16 + Math.sin(t * 2) * .05) } },
    { music: 'none', time: 'tag', cam: cu('G'), pre: .7, post: .5, lines: [['G', 'I can fix him.', { speed: .88, feel: .2, loud: .85 }]], sfx: [{ n: 'vineboom', after: 0, at: 0, vol: .8 }], init: w => beach(w), tick: w => toCam(w.G, 'G') },
    { meme: 'One hour later:', music: 'sweet', time: 'gold', cam: [[-.25, 2.0, 11.2], [-.25, 1.62, 4.6], 35], push: .08, pre: 1.5, post: .8, lines: [['T', "He's beautiful.", { speed: .85, feel: .8, loud: .8 }]],
      init: w => { beach(w, false); w.k = w.add(fixed(), -.3, 1.25, 5.15); w.stand(w.T, -.95, 4.6, .55); w.stand(w.G, .55, 4.4, -.5) }, tick: (w, t) => { w.k.rotation.z = Math.sin(t * 1.5) * .03; w.T.want.aR = [1.4, .2, .2]; w.T.want.aL = [1.3, .3, .5]; w.T.look(V(-.3, 1.7, 5.2)); w.G.look(V(-.3, 1.8, 5.2)); w.T.mood('proud') } },
    { music: 'none', time: 'gold', cam: cu('H', -.15), pre: .4, post: .3, lines: [['H', 'Can I borrow him tomorrow?', { speed: 1.05, feel: .85, loud: 1.15 }]], sfx: [{ n: 'scratch', at: 0, vol: .8 }], init: w => beach(w), tick: w => { w.h.mood('proud'); toCam(w.h, 'H') } },
    { music: 'none', time: 'gold', cam: cu('T'), push: .22, pre: 1.6, post: 0, min: 1.7, lines: [], sfx: [{ n: 'crickets', at: 0, vol: .7 }, { n: 'boom', at: 1.3, vol: .7 }], init: w => beach(w), tick: (w, t) => { w.T.mood(t > .8 ? 'angry' : 'tired'); toCam(w.T, 'T') } },
    { music: 'chase', time: 'gold', cam: [[.05, 2.0, 11], [.05, 1.55, 4.5], 34], pre: 3.3, post: 1.6, lines: [['G', '...Tiny ding.', { say: 'Tiny ding.', speed: .85, feel: .1, loud: .8 }]], sfx: [{ n: 'clunk', at: 2.75 }, { n: 'vineboom', after: 0, at: 0, vol: .9 }],
      init: w => { beach(w); w.stand(w.G, .45, 5.1, -.1); w.k = w.add(fixed(), -.3, 1.25, 5.4); w.ny = w.k.nose.position.clone() },   // the chase runs behind Gary; then Kevin loses his nose again
      tick: (w, t, s) => { const lap = t * 4.4, x = 2.3 - (lap % 5.4), l2 = Math.floor(lap / 5.4) % 2, dir = l2 ? -1 : 1, run = (f, d, arms) => { const xx = dir * (x + d); f.stand; w.stand(f, xx, 3.3, dir > 0 ? -1.45 : 1.45).walk(3.4); f.want.aL = arms; f.want.aR = [arms[0], -arms[1], -arms[2]] }
        run(w.h, 0, [2.7, .3, .2]); run(w.T, .95, [1.6, .1, .1]); w.h.mood('shock'); w.T.mood('angry'); w.h.look(V(dir * -6, 1.9, 4)); w.T.look(headOf(w.h))
        const k = clamp((t - 2.45) / .32), n = w.k.nose; n.position.set(w.ny.x + k * .45, w.ny.y - k * k * .95, .05 + k * .25); n.rotation.z = -.38 - k * 1.3
        w.G.want.aL = [1.2, .3, .5]; w.G.look(t > 2.5 && t < 3.2 ? V(.2, .5, 5.9) : t >= 3.2 ? V(.2, 2, 11) : V(dir * x, 1.7, 3.3)) } },
  ],
}
