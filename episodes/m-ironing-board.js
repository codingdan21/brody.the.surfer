import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude } from '../web/travel.js'
import { stick, sprayInit, burst, sprayDraw } from '../web/fx.js'
// bau.ronny grammar, surf world: one sentence sets the situation ("He shaped his own board. To save money."),
// then fast close-up ping-pong (one line per cut, ~2.5 s), roast similes, one visual gag object (the ironing board),
// and a twist where the pros lose: the ironing board rides the wave of the day. "...How much was the ironing board?"
const V = (x, y, z) => new T.Vector3(x, y, z)
const P = { T: [-.85, 4.7, .35], G: [.05, 4.5, .1], H: [1.35, 4.3, -.45] }
const HY = { T: 2.12, G: 1.92, H: 2.06 }
const cu = (k, dx = .12) => { const [x, z] = P[k]; return [[x + dx, HY[k] + .04, z + 2.4], [x, HY[k] - .02, z], 30] }   // close-up on a face
const WIDE = [[.25, 1.75, 10.6], [.2, 1.3, 4.4], 32]
const ironing = () => { const g = new T.Group(), M = c => new T.MeshStandardMaterial({ color: c, roughness: .55 })
  const top = props.shortboard(1.5, '#cfe3f5'); g.add(top); const cover = new T.Mesh(new T.BoxGeometry(.3, .012, 1.0), M('#7fb3e0')); cover.position.set(0, .03, 0); cover.rotation.x = -1.57; top.add?.(cover)
  g.legs = new T.Group(); for (const s of [-1, 1]) { const l = new T.Mesh(new T.CylinderGeometry(.018, .018, 1.1, 8), M('#9aa3ab')); l.rotation.x = s * .6; l.position.set(0, 0, -.45); g.legs.add(l) } g.add(g.legs)
  const tag = props.card('40€', '#c4281c'); tag.scale.setScalar(.28); tag.position.set(.12, .45, .05); g.add(tag)   // the price tag is still on it
  g.iron = new T.Group(); const ib = new T.Mesh(new T.BoxGeometry(.11, .07, .2), M('#e9ecef')); g.iron.add(ib); const ih = new T.Mesh(new T.TorusGeometry(.05, .012, 6, 12, Math.PI), M('#2bb3c0')); ih.position.y = .05; g.iron.add(ih); const cord = new T.Mesh(new T.CylinderGeometry(.006, .006, .5, 5), M('#22272b')); cord.position.y = .3; g.iron.add(cord); g.iron.position.set(.18, -.35, .12); g.add(g.iron)   // and the iron dangles on its cord
  const fin = new T.Mesh(new T.ConeGeometry(.08, .18, 3), M('#33373c')); fin.position.set(0, -.62, -.07); fin.rotation.x = Math.PI; g.add(fin); const tape = new T.Mesh(new T.BoxGeometry(.16, .07, .03), M('#c9ccd0')); tape.position.set(0, -.6, -.03); g.add(tape); return g }
const kook = w => { const f = w.actor(dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a3b22', suit: '#ff8a1f', name: 'H' }), 0, 0); const bowl = new T.Mesh(new T.SphereGeometry(.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: '#5a3b22', roughness: .9 })); bowl.scale.set(1.5, 1.05, 1.5); bowl.position.set(0, .1, -.02); bowl.rotation.z = .22; f.head.add(bowl); f.mood('proud'); return f }
const decor = w => { w.put(props.umbrella('#ffd23c'), -2.6, 3.2); w.put(props.towel('#2bb3c0'), -2.3, 3.6, .3); w.put(props.chair(), 2.6, 3.4, -.5); w.put(props.signpost('LOCALS ONLY'), 3.1, 2.6, -.3); w.put(props.post(), -1.9, 2.4); const g = w.put(props.gull(), -1.9, 2.4); g.position.y = 1.38; g.scale.setScalar(1.3); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); w.stv = g }
const beach = (w, withKook = true) => { decor(w); w.swell = .05; w.stand(w.T, P.T[0], P.T[1], P.T[2]).mood('dry'); w.stand(w.G, P.G[0], P.G[1], P.G[2]).mood('dry'); if (withKook) { w.h = kook(w); w.stand(w.h, P.H[0], P.H[1], P.H[2]); w.ib = w.carry(w.h, ironing(), 'R') } }
const toCam = (f, k) => f.look(V(P[k][0] + .5, HY[k], P[k][1] + 3))   // the speaker in a close-up talks past the lens, like bau.ronny
const looks = (w, at) => { w._n = (w._n || 0) + 1; if (w.stv) w.stv.rotation.y = Math.sin(w._n / 27) * .3; if (w.ib?.iron) w.ib.iron.rotation.z = Math.sin(w._n / 9) * .25; w.T.look(at ?? w.h?.head.getWorldPosition(V(0, 0, 0)) ?? V(3, 1.6, 4)); w.G.look(at ?? w.h?.head.getWorldPosition(V(0, 0, 0)) ?? V(3, 1.6, 4)) }
export default {
  nr: 39, angle: 'relatable', feel: 'situation in one line -> fast roast ping-pong -> the kook fights back -> twist: the cheap board wins -> the pros secretly want one',
  hook: 'He shaped his own board. To save money.', tags: ['#kook', '#surfboard', '#surfers'], title: 'He shaped his own board', caption: 'Forty euros. Wave of the day. 🏄‍♂️🧺', comment: 'What\'s the cheapest board you ever rode? 👇',
  shots: [
    { meme: 'He shaped his own board.', music: 'none', time: 'tag', cam: [[-.35, 2.05, 9.6], [-.35, 1.7, 4.5], 30], pre: .3, post: .3, lines: [['G', 'He shaped his own board, mate.', { speed: .95, gap: .2 }], ['T', '...To save money, brah.', { say: 'To save money, brah.', speed: .95, beat: .4 }]],
      init: w => beach(w, false), tick: w => looks(w, V(3, 1.6, 4)) },
    { music: 'none', time: 'tag', cam: cu('T'), pre: .1, post: .25, lines: [['T', 'Dude. Where is it?', { speed: 1.0 }]], init: w => beach(w, false), tick: w => { looks(w, V(3, 1.6, 4)); toCam(w.T, 'T') } },
    { music: 'none', time: 'tag', cam: [[1.6, 1.9, 9.2], [1.35, 1.5, 4.3], 30], pre: .5, post: .6, lines: [['H', 'HERE! Cowabunga!', { say: 'Here! Cowabunga!', speed: 1.1 }]], sfx: [{ n: 'boing', at: .3 }],
      init: w => { beach(w); w.h.pose('cheer') }, tick: (w, t) => { w.h.want.aL = [2.7, .3, .2]; w.h.look(V(1.6, 1.6, 8)); looks(w) } },
    { music: 'none', time: 'tag', cam: cu('G'), pre: .2, post: .3, lines: [['G', 'That\'s an ironing board, mate.', { speed: .9 }]], init: w => beach(w), tick: w => { looks(w); toCam(w.G, 'G') } },
    { music: 'none', time: 'tag', cam: cu('H', -.15), pre: .1, post: .25, lines: [['H', 'Forty euros, bro-dude! Yours cost six hundred!', { speed: 1.08 }]], init: w => beach(w), tick: (w, t) => { toCam(w.h, 'H'); w.h.want.aL = [1.4, .2, .4] } },
    { music: 'none', time: 'tag', cam: cu('T'), pre: .1, post: .3, lines: [['T', 'Brah. Did you cut your hair yourself too?', { speed: 1.0 }], ['T', 'To save money?', { speed: .95, gap: .1 }]], init: w => beach(w), tick: w => { looks(w); toCam(w.T, 'T') } },
    { music: 'none', time: 'tag', cam: cu('H', -.15), pre: .5, post: .7, lines: [['H', '...Yes.', { say: 'Yes.', speed: .9 }]], init: w => beach(w), tick: (w, t) => { toCam(w.h, 'H'); w.h.mood(t > 1.0 ? 'proud' : 'normal') } },
    { music: 'island', time: 'tag', cam: [[1.4, 1.1, -5.2], [.3, .5, -8.8], 40], pre: 1.2, post: .4, lines: [['G', 'He paddles like a cat in a bathtub.', { speed: .9 }]], sfx: [{ n: 'splash', every: .3, to: 3.6, vol: .35 }],
      init: w => { w.swell = .06; w.h = kook(w); w.ib = w.add(ironing(), 0, 0, 0); sprayInit(w) },
      tick: (w, t) => { const k = clamp(t / 3.6), y = w.seaY(.3, -8.8, t) - k * .35; w.ib.position.set(.3, y - .05 - k * .1, -8.8); w.ib.rotation.set(-1.5, 1.57, Math.sin(t * 9) * .08, 'YXZ'); w.ib.legs.visible = false; w.spongeride(w.h, w.ib, .3, y, -8.8, t, Math.PI / 2); w.h.want.aL = [Math.sin(t * 16) * 1.5 + .8, .3, .3]; w.h.want.aR = [-Math.sin(t * 16) * 1.5 + .8, -.3, -.3]; w.h.mood('worried'); w.h.look(V(1.4, 1.1, -5.2)); if (Math.floor(t * 20) % 2) burst(w, .3 + (Math.sin(t * 16) > 0 ? .45 : -.45), y, -8.8, 6, 1.3, 0, .2, t); sprayDraw(w, t) } },
    { music: 'none', time: 'tag', cam: [[.38, .78, -6.7], [.3, .62, -8.8], 34], pre: .1, post: .4, lines: [['H', 'Shut up, you jellyfish in a bucket hat!', { speed: 1.1 }]],
      init: w => { w.swell = .06; w.h = kook(w); w.ib = w.add(ironing(), 0, -.6, -8.8) }, tick: (w, t) => { w.float(w.h, .3, -8.8, t, 0); w.h.root.position.y -= .42; w.h.board.visible = false; w.ib.position.y = -.5; w.h.mood('angry'); w.h.look(V(.6, .7, -6)); w.h.want.aR = [1.9, -.3, -.3] } },
    { music: 'none', time: 'tag', cam: cu('G'), pre: .9, post: .6, lines: [['G', '...Fair.', { say: 'Fair.', speed: .85 }]], init: w => beach(w, false), tick: (w, t) => { looks(w, V(1, .6, -6)); if (t > .6) toCam(w.G, 'G') } },
    { meme: 'The set:', music: 'epic', time: 'gold', shadow: 13, cam: [[2.2, 1.9, -5.4], [-.3, 1.6, -11], 58], pre: 3.6, post: 0, min: 3.6, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .5 }, { n: 'clunk', at: 1.6 }, { n: 'airhorn', at: 1.7, vol: .6 }], rate: t => t > 1.6 && t < 2.6 ? .3 : 1,
      init: w => { w.swell = .12; w.wv = w.add(props.wave(2.6, 62), 0, 0, -14.4); w.h = kook(w); w.ib = w.add(ironing(), 0, 0, 0); sprayInit(w) },   // it rides. Perfectly. Then the legs unfold, mid-turn, and it still rides.
      tick: (w, t) => { const tt = t < 1.6 ? t : t < 2.6 ? 1.6 + (t - 1.6) * .3 : 1.9 + (t - 2.6); w.wv.position.x = -tt * 1.5; w.wv.tick(tt); const x = mix(2.2, -1.8, clamp(tt / 3.0)), y = 1.0 + Math.sin(tt * 2.4) * .4, yaw = -.55 + Math.sin(tt * 2.4) * .45, f = w.h
        f.pose('surf'); w.ride(f, w.ib, x, y + (tt > 1.6 ? .55 : 0), -12.1, tt, yaw, -Math.sin(tt * 2.4) * .3); f.sink = .12; stick(f, w.ib); f.mood('proud'); w.ib.legs.visible = true; w.ib.legs.rotation.x = tt > 1.6 ? -1.57 * clamp((tt - 1.6) / .2) : 0; w.ib.legs.position.y = 0
        if (Math.floor(tt * 30) % 2) burst(w, x + .5, y, -12.2, 7, 2.0, .6, -.3, tt); sprayDraw(w, tt) } },
    { music: 'none', time: 'gold', cam: [[-.3, 2.15, 9.2], [-.4, 1.85, 4.6], 38], push: .08, pre: .9, post: 1.5, lines: [['G', '...How much was the ironing board?', { say: 'How much was the ironing board?', speed: .88 }], ['T', 'Asking for a friend, brah.', { speed: .9, beat: .6 }]],
      init: w => beach(w, false), tick: (w, t, s) => { looks(w, V(1, 1.2, -8)); if (t > s.L[1].start) w.T.look(w.G.head.getWorldPosition(V(0, 0, 0))) } },
  ],
}
