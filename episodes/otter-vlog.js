import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Animal selfie-vlog in the charming, always-positive style of the Alpine marmot vlogs, for surfers.
// Surf truth: the famous sea otter that steals surfboards. Otto vlogs his perfect day on Brody's board.
// Feel: cute (1 s) -> caught: "I found it" -> joy (a real ride, golden light) -> laugh at the "sharing" -> button.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -6
const fur = c => new T.MeshPhysicalMaterial({ color: c, roughness: .85, sheen: 1, sheenRoughness: .5, sheenColor: new T.Color('#e8c9a0') })
const shiny = c => new T.MeshPhysicalMaterial({ color: c, roughness: .08, clearcoat: 1 })
export const otter = () => {
  const g = new T.Group(), b = fur('#6b4a32'), l = fur('#d8bfa0'), d = shiny('#140c08'), w = shiny('#fff')
  const body = new T.Group(); g.add(body); g.body = body
  ball(.34, b, 0, 0, 0, body, .9, .62, 1.55); ball(.3, l, 0, .08, .12, body, .78, .5, 1.25)          // body lying on its back, pale belly up
  ball(.16, b, 0, -.02, -.62, body, 1, .7, 2.2)                                                        // tail
  const h = g.head = new T.Group(); h.position.set(0, .2, .56); body.add(h)
  ball(.23, b, 0, 0, 0, h, 1.05, .95, 1); ball(.17, l, 0, -.05, .12, h, 1.1, .8, 1)                      // head, pale face
  const m = g.muzzle = new T.Group(); m.position.set(0, -.06, .2); h.add(m); ball(.1, l, 0, 0, 0, m, 1.3, .8, 1); ball(.045, d, 0, .04, .09, m, 1.3, .9, .9)   // muzzle, nose
  const jaw = ball(.06, fur('#4a2e1d'), 0, -.07, .05, m, 1.2, .35, .8)
  for (const s of [-1, 1]) { ball(.04, d, s * .085, .06, .17, h); ball(.012, w, s * .085 + .012, .075, .205, h); ball(.05, b, s * .17, .14, -.02, h, 1, 1, .6)
    for (const k of [-1, 0, 1]) { const wh = new T.Mesh(new T.CylinderGeometry(.003, .003, .2, 4), shiny('#f4efe8')); wh.position.set(s * .1, -.01 + k * .018, .07); wh.rotation.set(0, 0, s * (1.4 + k * .12)); m.add(wh) } }
  g.paws = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .22, .18, .32); body.add(a); ball(.07, b, 0, .05, .07, a, .8, 1.6, .8); ball(.055, fur('#3d2718'), 0, .14, .11, a); return a })
  const st = new T.Mesh(new T.CylinderGeometry(.012, .012, 1.0, 6), shiny('#222')); st.position.set(.02, .5, .05); g.paws[1].add(st); g.stick = st
  const ph = new T.Mesh(new T.BoxGeometry(.13, .24, .02), shiny('#0d0d0f')); ph.position.set(0, .5, 0); st.add(ph)
  g.talk = a => { jaw.scale.y = .35 + a * 1.4; h.rotation.set(-.15 - a * .12 + (g.nod || 0), g.turn || 0, g.tilt || 0) }
  g.traverse(o => { if (o.isMesh) o.castShadow = true }); return g
}
const sea = (w, x = 0, z = Z, t = 0) => w.seaY(x, z, t)
const place = (w, t, x = 0, z = Z, ry = 0) => { const y = sea(w, x, z, t); w.o.position.set(x, y + .05, z); w.o.rotation.set(0, ry, Math.sin(t * 1.3) * .05); w.o.body.rotation.x = -.5 + Math.sin(t * 1.1) * .04 }
const SELFIE = [[.25, 1.05, Z + 2.0], [0, .35, Z + .25], 46]
const go = (w, ry = 0) => { w.o = w.add(otter(), 0, 0, Z, ry); w.say.U = w.o; w.o.stick.rotation.set(-.5, 0, -.25) }
export default {
  nr: 29, angle: 'absurd', look: 'vlog', feel: 'cute (1 s, an otter vlogging) -> caught ("I found it") -> pure joy on a golden wave -> laugh at "sharing" -> button',
  hook: 'Otter vlog: my perfect surf day.', tags: ['#seaotter', '#surflife'], title: 'Otto the Otter', caption: 'He found a board. 🦦🏄', comment: 'Would you let Otto keep the board?', tag: 'OTTO, DAY 2 TOMORROW',
  shots: [
    { music: 'island', time: 'gold', cam: SELFIE, push: .03, pre: .05, post: .3, lines: [['U', 'Good morning, friends! Otto here!', { speed: 1.0 }]], sfx: [{ n: 'splash', at: 0, vol: .3 }],
      init: w => { w.swell = .04; go(w) }, tick: (w, t) => { place(w, t); w.o.turn = Math.sin(t * 2) * .1; w.o.paws[0].rotation.z = .4 + Math.sin(t * 6) * .4 } },
    { music: 'island', time: 'gold', cam: SELFIE, push: .03, pre: .1, post: .35, lines: [['U', 'Today is a good day for a good wave!', { speed: 1.0 }]],
      init: w => { w.swell = .04; go(w) }, tick: (w, t) => { place(w, t); w.o.tilt = Math.sin(t * 3) * .12 } },
    { music: 'island', time: 'gold', cam: [[.5, 1.05, Z + 2.2], [-.1, .3, Z - .2], 46], pre: .2, post: .3, lines: [['U', 'This is my board. I found it.', { speed: .95 }]],
      init: w => { w.swell = .04; go(w, .3); w.kv = w.add(kevin(1), 0, 0, 0); w.kv.scale.setScalar(.8) }, tick: (w, t) => { const y = sea(w, -.15, Z - .1, t); w.kv.position.set(-.15, y + .02, Z - .1); w.kv.rotation.set(-1.5, .3, 0, 'YXZ'); place(w, t, -.1, Z - .1, .15); w.o.position.y = y + .12; w.o.turn = .25 } },
    { music: 'none', time: 'gold', cam: [[-.5, 1.75, 8.6], [-.4, 1.25, 3.0], 32], pre: .1, post: .45, lines: [['T', 'HEY! That is MY board!', { say: 'Hey! That is my board!', speed: 1.08 }]],
      init: w => { w.swell = .04; w.stand(w.T, -.4, 3.0, .2).mood('angry') }, tick: (w, t) => { w.T.want.aR = [1.6, -.3, .4]; w.T.look(V(0, .5, Z)) } },
    { music: 'none', time: 'gold', cam: SELFIE, push: .08, pre: .8, post: .5, lines: [['U', '...Locals.', { say: 'Locals.', speed: .86 }]],
      init: w => { w.swell = .04; go(w) }, tick: (w, t) => { place(w, t); w.o.turn = -.25 } },
    { music: 'epic', time: 'gold', shadow: 11, cam: [[1.4, 1.6, -1.4], [.2, 1.4, -12.2], 40], cam2: [[-.4, 1.6, -1.2], [-.4, 1.5, -12.2], 40], min: 3.6, pre: 3.6, post: 0, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .6 }, { n: 'whoosh', at: .8 }, { n: 'cheer', at: 2.2, vol: .3 }],
      init: w => { w.swell = .1; w.wv = w.add(props.wave(2.6, 56), 0, 0, -13.6); w.kv = w.add(kevin(1), 0, 0, 0); w.o = w.add(otter(), 0, 0, 0); w.o.stick.rotation.set(-.3, 0, -.6) },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.6, -1.2, clamp(t / 3.6)), y = 1.05 + Math.sin(t * 2) * .25; w.kv.position.set(x, y, -11.8); w.kv.rotation.set(-1.45, -.35 + 1.8 - 1.8, 0, 'YXZ'); w.kv.rotation.set(-1.45, 1.2, Math.sin(t * 2) * .15, 'YXZ'); w.o.position.set(x, y + .12, -11.8); w.o.rotation.set(0, -1.9, 0); w.o.body.rotation.x = 0; w.trail(t, x + .8, y - .1, -11.8, 6) } },
    { music: 'island', time: 'gold', cam: [[.45, 1.3, Z + 2.8], [-.3, .55, Z - .6], 48], pre: .2, post: .3, lines: [['T', 'Give it BACK!', { say: 'Give it back!', speed: 1.05 }], ['U', 'He wants to share. Sweet.', { speed: .95, beat: .6 }]],
      init: w => { w.swell = .04; go(w, .2); w.kv = w.add(kevin(1), 0, 0, 0); w.kv.scale.setScalar(.8); w.T.mood('angry') }, tick: (w, t) => { const y = sea(w, .1, Z, t); w.kv.position.set(.1, y + .02, Z); w.kv.rotation.set(-1.5, .2, 0, 'YXZ'); place(w, t, .1, Z, .1); w.o.position.y = y + .12; w.float(w.T, -1.1, Z - 1.4, t, .6); w.T.look(V(.1, .4, Z)) } },
    { music: 'sweet', time: 'abend', cam: SELFIE, push: .06, pre: .4, post: 1.7, lines: [['U', 'Best day ever.', { speed: .92 }], ['U', 'Tomorrow: his car.', { speed: .95, beat: 1.1 }]],
      init: w => { w.swell = .03; go(w) }, tick: (w, t) => { place(w, t); w.o.turn = Math.sin(t * 1.2) * .08 } },
  ],
}
