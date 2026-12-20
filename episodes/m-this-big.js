import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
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
    { meme: 'The air:', music: 'epic', time: 'gold', cam: [[1.6, 1.0, 1.4], [0, .6, -3], 40], min: 2.2, pre: 2.2, post: 0, lines: [], sfx: [{ n: 'boing', at: .5 }, { n: 'splash', at: .95 }],
      init: w => { w.swell = .03; w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(.9); w.T.mood('proud') },
      tick: (w, t) => { const k = t - .5; if (k < 0) { w.ride(w.T, w.k, 0, .12, -3, t, -.3, 0) } else { w.k.position.set(.1, .1, -3); const y = .15 + Math.max(-.6, k * .9 - k * k * 5); w.T.at(-k * .3, y, -3, -.3); w.T.body.rotation.z = -Math.min(1.5, k * 3); w.T.pose('cheer'); if (k > .45) w.T.mood('shock') } } },
    { music: 'none', time: 'gold', cam: [[.15, 1.85, 10.8], [.15, 1.4, 4.5], 31], push: .1, pre: .3, post: 1.6, lines: [['G', '...A duck passed you.', { say: 'A duck passed you.', speed: .84, beat: 1.0 }], ['T', '...The duck was also surfing.', { say: 'The duck was also surfing.', speed: .88, beat: 1.2 }]],
      init: w => story(w, 'proud'), tick: (w, t, s) => { w.T.pose(t < s.L[0].start ? WIDE : {}); w.G.look(t < s.L[0].end + .4 ? w.T : V(.4, 1.6, 10)); w.T.look(t > s.L[0].end ? w.G : V(.1, 1.8, 10)).mood(t > s.L[0].end ? 'worried' : 'proud') } },
  ],
}
