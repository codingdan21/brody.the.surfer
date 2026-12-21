import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { slow, stick, sprayInit, burst, sprayDraw } from '../web/fx.js'
// Meme. Surf truth: every surfer's wave grows with every telling. Picture first: arms spread wide = the universal fish story.
// Rule of three, each "reality" cut more pathetic; a duck overtakes him in the first one (set-up), the payoff names it.
// Feel: caught (that's me / that's my friend). Why send: tag the friend whose waves are always "double overhead".
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[.05, 1.85, 11.8], [.05, 1.35, 4.5], 33]
const WIDE = { aL: [.25, 1.5, .1], aR: [.25, 1.5, .1] }
const story = (w, mood = 'proud') => { w.swell = .04; w.stand(w.T, -.45, 4.6, .1).mood(mood); w.stand(w.G, .85, 4.4, -.45).mood('dry'); w.kv = w.put(kevin(1), -1.3, 3.8, .25); w.kv.position.y = .92; w.kv.rotation.z = .1 }
const LOW = [[2.4, .75, 4.2], [.15, .55, -2.9], 40]
const tiny = w => { w.swell = .03; w.wv = w.add(props.wave(.42, 30), 0, 0, -3.6); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(.9) }
export default {
  nr: 120, kind: 'meme', angle: 'relatable', tags: ['#surferproblems', '#doubleoverhead'], title: 'It was this big', caption: 'Every surfer. Every time. 🌊📏', comment: 'Tag the friend whose waves are always "double overhead".',
  shots: [
    { meme: 'Surfers describing their wave:', music: 'epic', time: 'gold', cam: C, push: .06, pre: .05, post: .2, lines: [['T', 'It was DOUBLE overhead!', { say: 'It was double overhead!', speed: 1.05 }]], sfx: [{ n: 'boom', at: 0, vol: .6 }],
      init: w => story(w), tick: (w, t) => { w.T.pose(WIDE); w.T.look(V(.1, 1.8, 10)); w.G.look(w.T) } },
    { meme: 'The wave:', music: 'epic', time: 'gold', cam: LOW, cam2: [[1.7, .7, 4.0], [-.3, .55, -2.9], 40], min: 2.8, pre: 2.8, post: 0, lines: [], sfx: [{ n: 'whoosh', at: .3 }, { n: 'quack', at: 1.7 }],
      init: w => { tiny(w); w.d = w.add(props.duck(), 0, 0, -2.6); w.d.scale.setScalar(1.7); w.T.mood('angry') },
      tick: (w, t) => { w.wv.position.x = -t * .5; w.wv.tick(t); const x = mix(1.2, -.1, t / 2.8); w.ride(w.T, w.k, x, .18 + Math.sin(t * 4) * .03, -2.9, t, -.4, -.15); w.T.pose({ aL: [.5, 1.3, .2], aR: [.2, -1.3, .1] }); w.T.look(V(-2, .6, -3)); const dx = mix(1.9, -1.4, ease(t / 2.8)); w.d.position.set(dx, w.seaY(dx, -2.6, t) + .02, -2.6); w.d.rotation.y = -1.57; w.trail(t, x + .5, .12, -2.9, 2) } },
    { meme: 'Surfers describing their wave:', music: 'epic', time: 'gold', cam: C, push: .06, pre: .1, post: .2, lines: [['T', 'Then I got BARRELLED.', { say: 'Then I got barrelled.', speed: 1.0 }]],
      init: w => story(w), tick: (w, t) => { w.T.want.aL = [2.7, .9, 1.4]; w.T.want.aR = [2.7, -.9, 1.4]; w.T.look(V(.1, 1.8, 10)); w.G.look(w.T) } },
    { meme: 'The barrel:', music: 'epic', time: 'gold', cam: [[.5, 1.35, 1.2], [0, 1.15, -3], 40], min: 2.3, pre: 2.3, post: 0, lines: [], sfx: [{ n: 'whoosh', at: .3 }, { n: 'splash', at: .95 }],
      init: w => { w.swell = .03; w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(.9); w.T.mood('proud'); w.lip = w.add(props.wave(1.15, 7), 0, 0, -3.85)
        const g = new T.Group(), m = new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#bfe6ff', emissiveIntensity: .45, roughness: .3 }); [[0, 0, 0, .3], [.22, .05, .05, .22], [-.22, .04, .02, .22], [.1, .2, 0, .2], [-.1, .18, .06, .18], [0, -.15, .1, .2]].forEach(([x, y, z, r]) => { const b = new T.Mesh(new T.SphereGeometry(r, 16, 12), m); b.position.set(x, y, z); g.add(b) }); w.blob = w.add(g, 0, 0, 0) },
      tick: (w, t) => { w.lip.position.x = .9 - t * .5; w.lip.tick(t); w.ride(w.T, w.k, 0, .12, -3, t, -.1, 0); w.T.look(V(.5, 1.35, 1.2)); const k = clamp((t - .55) / .4); w.blob.position.set(-.05 + (1 - k) * .4, mix(2.9, 1.95, k * k), -3.0 + (1 - k) * -.4); w.blob.scale.set(1 + k * .5, 1 - k * .45, 1 + k * .5); w.blob.visible = t > .5 && t < 1.25; if (t > .93) { w.T.mood('shock'); w.trail(t * 3, 0, 1.95, -2.95, 6) } } },
    { meme: 'Surfers describing their wave:', music: 'epic', time: 'gold', cam: C, push: .06, pre: .1, post: .2, lines: [['T', 'Then a HUGE air.', { say: 'Then a huge air.', speed: 1.02 }]],
      init: w => story(w), tick: (w, t) => { w.T.want.aR = [2.9, -.3, .2]; w.T.want.aL = [.4, 1.2, .2]; w.T.body.position && 0; w.T.look(V(.1, 1.8, 10)); w.G.look(w.T) } },
    { meme: 'The air:', music: 'epic', time: 'gold', cam: [[1.0, .18, .7], [0, 1.15, -3], 50], pre: 2.4, post: 0, min: 2.4, lines: [], sfx: [{ n: 'whoosh', at: .45 }, { n: 'boom', at: .5, vol: .5 }], rate: t => t > .5 ? .25 : 1,
      init: w => { w.swell = .03; w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(.9); w.T.mood('proud'); sprayInit(w) },   // from the worm's eye, in slow motion, it looks HUGE
      tick: (w, t) => { const tt = slow(t, .5, 9, .25), f = w.T, k = Math.max(0, tt - .5); f.pose('surf'); w.ride(f, w.k, 0, .12 + Math.min(.06, k * .5), -3, tt, -.3, 0); f.sink = .12; stick(f, w.k); if (k > 0) { f.want.aL = [.2, 2.6, .2]; f.want.aR = [.2, 2.6, .2] } if (k > 0 && !w._b) { w._b = 1; burst(w, 0, .1, -3, 40, 1.6, 0, .2, tt) } sprayDraw(w, tt) } },
    { meme: 'The air (side view):', music: 'none', time: 'gold', cam: [[6.6, 1.15, -2.5], [-.3, .65, -2.3], 42], pre: 3.4, post: .3, min: 3.4, lines: [], sfx: [{ n: 'splat', at: .95 }, { n: 'bonk', at: 1.5 }, { n: 'quack', at: 2.4 }], rate: t => t < .9 ? .3 : 1,
      init: w => { w.swell = .02; w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(.9); w.du = w.add(props.duck(), 0, 0, 0); w.T.mood('proud'); sprayInit(w) },   // 4 cm. Belly flop. The board lands on his head. The duck moves in.
      tick: (w, t) => { const f = w.T, tt = slow(t, 0, .9, .3), k = clamp((tt - .3) / .25)
        if (tt < .3) { f.pose('surf'); w.ride(f, w.k, 0, .16, -3, tt, -.3, 0); f.sink = .12; stick(f, w.k); f.want.aL = [.2, 2.6, .2]; f.want.aR = [.2, 2.6, .2] }
        else { f.pose('cheer'); f.at(-.25 * k, .1 - k * .25, -3, -.3); f.root.rotation.order = 'YXZ'; f.root.rotation.set(0, -.3, -k * 1.5); f.mood(k > .5 ? 'shock' : 'proud'); if (k >= 1 && !w._s) { w._s = 1; burst(w, -.6, .05, -3, 70, 1.8, 0, .2, tt) }
          const q = clamp((tt - .6) / .45), hp = f.head.getWorldPosition(V(0, 0, 0)); w.hp = hp; w.k.position.set(mix(.2, hp.x, q), mix(.1, hp.y + .16, q) + Math.sin(q * Math.PI) * 1.0, mix(-3, hp.z, q)); w.k.rotation.set(-1.5 + q * Math.PI * 2, 1.4, 0, 'YXZ') }
        const d = clamp((t - 1.7) / .9), hp = w.hp ?? V(-.75, .1, -3); w.du.position.set(hp.x, .05 + (d >= 1 ? hp.y + .2 : 0), mix(-5.2, hp.z, d)); w.du.rotation.y = 0; sprayDraw(w, tt) } },
    { music: 'none', time: 'gold', cam: [[.15, 1.85, 10.8], [.15, 1.4, 4.5], 31], push: .1, pre: .3, post: 1.6, lines: [['G', '...A duck passed you.', { say: 'A duck passed you.', speed: .84, beat: 1.0 }], ['T', '...The duck was also surfing.', { say: 'The duck was also surfing.', speed: .88, beat: 1.2 }]],
      init: w => story(w, 'proud'), tick: (w, t, s) => { w.T.pose(t < s.L[0].start ? WIDE : {}); w.G.look(t < s.L[0].end + .4 ? w.T : V(.4, 1.6, 10)); w.T.look(t > s.L[0].end ? w.G : V(.1, 1.8, 10)).mood(t > s.L[0].end ? 'worried' : 'proud') } },
  ],
}
