import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// DRAFT, 23 Dec 2026: only the first picture of "Not You" (studio/scripts/m-not-you.md). Not a film yet: do not film, voice or post.
// Three in a line (positions by the consultant): Gary (near, from behind) -> Brody -> the shark behind him. 0.0 Gary waves, 0.3 the shark's fin answers, 1.0 Brody thinks it was for him.
// THE ARM: always the LEFT one, upper arm out to the side, elbow bent, forearm up, small waggle. Never straight, never to the front.
const V = (x, y, z) => new T.Vector3(x, y, z)
const ARM = (k, a = .16) => [.12, 2.42 + k * a * .3, 0, -.62 + k * a * 1.9]
const beat = t => Math.sin(t * 8.5)          // Gary and the shark wave in the SAME rhythm: that is what ties the two together
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const G0 = [.45, 1.25], B0 = [.05, -1.5], S0 = [-.6, -4.4]
const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1])
// an OPEN hand, five spread fingers: the normal hand of our figures looks like a raised fist from far away, and that would be another film
const open5 = (w, f, side, c, k = 1.25) => { const h = f.j['h' + side], g = new T.Group(), m = new T.MeshStandardMaterial({ color: c, roughness: .75 }), s = side === 'L' ? 1 : -1
  const palm = new T.Mesh(new T.SphereGeometry(.07, 18, 14), m); palm.scale.set(1, 1.05, .5); palm.position.y = -.05; g.add(palm)
  for (let i = 0; i < 5; i++) { const a = i < 4 ? (i - 1.5) * .3 : -s * 1.15, l = i < 4 ? .1 : .07, q = new T.Mesh(new T.CapsuleGeometry(.0185, l, 6, 10), m); q.position.set(Math.sin(a) * (i < 4 ? .125 : .09), -.05 - Math.cos(a) * (i < 4 ? .125 : .09), 0); q.rotation.z = a; g.add(q) }
  g.traverse(o => { o.castShadow = true }); g.scale.setScalar(k); h.children.forEach(o => { o.visible = false }); h.add(g); w.temp.push(g); return g }
// Brody can only talk or close his mouth. For this film he gets a grin: white teeth in a half moon
const grin = w => { const g = new T.Group(), M = c => new T.MeshStandardMaterial({ color: c, roughness: .4 }); const sh = new T.Shape(); sh.absarc(0, 0, .092, Math.PI, Math.PI * 2, false); sh.closePath()
  const t = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, curveSegments: 24 }), M('#ffffff')); t.scale.y = .72; const l = new T.Mesh(new T.TorusGeometry(.096, .011, 8, 30, Math.PI), M('#b5654f')); l.rotation.z = Math.PI; l.scale.y = .76; g.add(t, l); g.position.set(0, -.135, .235); g.rotation.x = .3; w.T.head.add(g); w.temp.push(g); return g }
const first = w => { w.swell = .03; w.stand(w.G, ...G0).mood('dry'); w.stand(w.T, ...B0).mood('normal'); w.carry(w.T, kevin(1), 'R'); open5(w, w.T, 'L', '#efb487', 1.5); open5(w, w.G, 'R', '#f4bda2', 1.35); w.gr = grin(w)
  const s = w.sh = w.say.S = w.add(props.shark(), S0[0], -.5, S0[1]); s.scale.setScalar(1.1); w.G.want.aR = ARM(0) }
const tickFirst = (w, t, s) => { const k = beat(t), up = t > 1.0
  w.G.root.rotation.y = yawTo(G0, S0); w.G.want.aR = ARM(k); w.G.look(V(S0[0], 1.4, S0[1]))
  w.T.root.rotation.y = yawTo(B0, [.2, 6]); w.T.look(headOf(w.G)); w.T.moodWant = t > .5 ? [.05, -.02, .12] : [0, 0, .18]; if (up) w.T.want.aL = [.12, 2.3 + Math.sin(t * 17) * .08, 0, -.72 + Math.sin(t * 17) * .42]
  const talk = s.L[1] && t > s.L[1].start - .05 && t < s.L[1].end; w.gr.visible = t > .5 && !talk; w.T.mouth.visible = !w.gr.visible
  w.sh.rotation.y = yawTo(S0, G0) * .8; w.sh.nod = .1; w.sh.arms[0].rotation.z = mix(-.15, -2.6 + k * .28, ease(clamp((t - .3) / .18))); w.sh.arms[1].rotation.z = .2 }
const CAM = [[-.1, 3.1, 6.2], [.2, 1.1, -1.35], 47]
export default {
  nr: 47, angle: 'relatable', feel: 'oh no, I have done that', hook: 'When somebody waves at you', title: "He wasn't waving at you", caption: '“Not you.” “I know. I\'m drowning.” 👋', tag: '', end: false, tight: true, markY: 140,
  shots: [
    { meme: 'When somebody\nwaves at you:', music: 'none', time: 'tag', cam: CAM, push: .02, punch: 0, pre: .12, post: .1, lines: [['G', 'Morning.', { act: 'dry, but for once almost warm, greeting an old friend', speed: 1 }], ['T', 'MORNING, GARY!', { say: 'Morning, Gary!', act: 'overjoyed, far too loud, he has waited years for this', feel: .9, loud: 1.2, beat: .35 }]], sfx: [], init: first, tick: tickFirst },
  ],
}
