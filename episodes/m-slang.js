import { props, T, mix, ease, clamp } from '../web/world.js'
import { linda } from '../web/more.js'
import { dude } from '../web/travel.js'
// The kook learned surf slang online. All of it is made up. Brody: "Nobody talks like that." Then the whole beach does, even Gary.
// Last beat: Brody finally gives in - and is too late ("Nobody says that any more.").
const V = (x, y, z) => new T.Vector3(x, y, z)
const P = { T: [-.85, 4.7, .35], G: [.05, 4.5, .1], H: [1.35, 4.3, -.45] }, HY = { T: 2.12, G: 1.92, H: 2.06 }
const cu = (k, dx = .12, d = 2.4) => { const [x, z] = P[k]; return [[x + dx, HY[k] + .04, z + d], [x, HY[k] - .02, z], 30] }
const M = (c, r = .6) => new T.MeshStandardMaterial({ color: c, roughness: r })
const box = (w, h, d, m, x, y, z) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; return b }
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const toCam = (f, k) => f.look(V(P[k][0] + .5, HY[k], P[k][1] + 3))
const kook = w => { const f = w.actor(dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a3b22', suit: '#ff8a1f', name: 'H' }), 0, 0); const b = new T.Mesh(new T.SphereGeometry(.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#5a3b22', .9)); b.scale.set(1.5, 1.05, 1.5); b.position.set(0, .1, -.02); b.rotation.z = .22; f.head.add(b); return f }
const STV = [2.6, 3.5]
const beach = (w, k = true) => { w.swell = .05; w.put(props.umbrella('#ffd23c'), -2.6, 3.2); w.put(props.towel('#2bb3c0'), -2.3, 3.6, .3); w.put(props.signpost('LOCALS ONLY'), 3.3, 2.4, -.3); w.stand(w.T, ...P.T).mood('dry'); w.stand(w.G, ...P.G).mood('dry'); if (k) { w.h = kook(w); w.stand(w.h, ...P.H).mood('proud'); shades(w.h) } }
const shades = f => { const g = new T.Group(), m = new T.MeshStandardMaterial({ color: '#15181c', roughness: .15 }); for (const x of [-.085, .085]) { const l = new T.Mesh(new T.CylinderGeometry(.07, .07, .02, 20), m); l.rotation.x = Math.PI / 2; l.position.set(x, 0, 0); g.add(l) } g.add(box(.24, .015, .015, m, 0, .03, 0)); g.position.set(0, .16, .27); g.rotation.x = -.35; f.head.add(g); return g }
const shaka = (w, t) => { w.h.want.aR = [2.2, .7, .9 + Math.sin(t * 14) * .25] }
const one = (who, text, o, x = {}) => ({ music: 'none', time: 'tag', cam: cu(who, who === 'H' ? -.15 : .12), pre: .2, post: .35, lines: [[who, text, o]], init: w => beach(w), tick: (w, t) => { const f = who === 'H' ? w.h : w[who]; toCam(f, who); if (who === 'H') { w.h.mood('proud'); shaka(w, t) } }, ...x })
export default {
  nr: 42, angle: 'absurd', feel: 'confusion -> roast -> "Nobody talks like that." -> the whole beach does -> betrayal by Gary -> he gives in, too late',
  hook: 'He learned surf slang online.', tags: ['#surfslang', '#kook', '#surfers'], title: 'Surf slang', caption: "“He sounds like a blender full of flip-flops.” 🤙 Cowabunga, noodles.", comment: 'Teach us the best surf slang from YOUR beach. Made up counts 👇',
  shots: [
    { meme: 'He learned surf slang online.', music: 'none', time: 'tag', cam: [[-.38, 2.0, 10.6], [-.38, 1.62, 4.5], 33], pre: .15, post: .35, lines: [['G', 'He learned surf slang online.', { act: 'flat and dry, as if announcing a death', speed: .95, feel: .2, gap: .15 }], ['T', '...How bad is it?', { act: 'worried, quiet, expecting the worst', say: 'How bad is it?', speed: .95, feel: .5 }]], sfx: [{ n: 'whoosh', at: 0, vol: .4 }],
      init: w => beach(w, false), tick: (w, t, s) => { w.T.look(headOf(w.G)); w.G.look(t > s.L[0].end ? headOf(w.T) : V(3, 1.9, 6)); w.T.mood(t > s.L[0].end ? 'worried' : 'dry') } },
    { music: 'western', time: 'tag', cam: [[1.1, 1.95, 9.8], [1.1, 1.55, 4.3], 33], pre: .9, post: .3, lines: [['H', 'Cowabunga, my salty noodles!', { act: 'huge entrance, extremely loud and happy, like a TV presenter', speed: 1.02, feel: .95, loud: 1.35 }]], sfx: [{ n: 'airhorn', at: .55, vol: .5 }],
      init: w => beach(w), tick: (w, t) => { const k = clamp(t / .85); w.stand(w.h, mix(2.7, P.H[0], k), P.H[1], k < 1 ? -1.2 : -.2).walk(k < 1 ? 1.4 : 0); w.h.mood('proud').look(V(1.2, 2, 9)); if (k >= 1) { w.h.want.aL = [2.7, .5, .3]; w.h.want.aR = [2.7, .5, .3 + Math.sin(t * 14) * .2] } w.G.look(headOf(w.h)) } },
    one('T', 'What did he call me?', { act: 'offended, disbelief', speed: .95, feel: .5 }, { tick: (w, t) => { w.T.mood('suspicious'); toCam(w.T, 'T') } }),
    one('G', 'A noodle.', { act: 'bone dry, helpful', speed: .86, feel: .1, loud: .85 }, { pre: .4, sfx: [{ n: 'vineboom', after: 0, at: 0, vol: .7 }] }),
    one('H', 'I just surfed a totally FLUBBULAR wave!', { act: 'bragging, breathless, proud of the strange word', say: 'I just surfed a totally flubbular wave!', speed: 1.04, feel: .9, loud: 1.2 }),
    one('T', "That's not a word.", { act: 'firm, annoyed, like a teacher', speed: .95, feel: .5 }, { tick: w => { w.T.mood('dry'); toCam(w.T, 'T') } }),
    one('H', "Don't be such a soggy wax biscuit!", { act: 'cheerful, laughing, giving him a friendly insult', speed: 1.02, feel: .9, loud: 1.2 }, { sfx: [{ n: 'boing', after: 0, at: .05, vol: .6 }] }),
    one('G', 'He sounds like a blender full of flip-flops.', { act: 'dry sports commentator, bored', say: 'He sounds like a blender full of flip flops.', speed: .92, feel: .2 }, { post: .5, sfx: [{ n: 'rimshot', after: 0, at: .1, vol: .7 }] }),
    one('T', 'NOBODY talks like that!', { act: 'loud, final, completely sure of himself', say: 'Nobody talks like that!', speed: .98, feel: .8, loud: 1.2 }, { tick: w => { w.T.mood('proud'); toCam(w.T, 'T') } }),
    { music: 'none', time: 'tag', cam: [[.05, 2.0, 11.6], [.05, 1.6, 4.5], 36], pre: 1.0, post: .25, lines: [['L', 'Cowabunga, noodles!', { act: 'cheerful, casual greeting while walking past', speed: 1.05, feel: .7, loud: 1.15 }]], sfx: [{ n: 'ding', at: 0, vol: .5 }],
      init: w => { beach(w, false); w.G.root.visible = false; w.l = w.actor(linda(), 0, 0); w.sb = w.add(props.shortboard(), 0, 0, 0) }, tick: (w, t) => { const k = clamp(t / 1.0), x = mix(2.6, .55, k); w.G.root.visible = false; w.stand(w.l, x, 4.7, k < 1 ? -1.2 : -.1).walk(k < 1 ? 1.5 : 0); w.l.mood('proud'); w.l.look(k < 1 ? null : V(.3, 2, 9)); if (k > .6) w.l.want.aR = [2.5, .4, .5 + Math.sin(t * 13) * .25]; w.sb.position.set(x + .52, .95, 4.6); w.sb.rotation.set(0, -.2, .06); w.T.look(headOf(w.l)); w.T.mood('shock') } },
    { music: 'none', time: 'tag', cam: [[.1, 1.3, -6.4], [.05, .55, -11.6], 34], pre: .7, post: .25, lines: [['S', 'Cowabunga, dear noodles.', { act: 'extremely polite, gentle, as if greeting the queen', speed: .92, feel: .35 }]], sfx: [{ n: 'plop', at: .1 }],
      init: w => { w.swell = .08; w.sh = w.say.S = w.add(props.shark(), 0, -2, -11.6) }, tick: (w, t) => { w.sh.position.y = mix(-2.2, -.6, ease(clamp(t / .6))) + Math.sin(t * 1.6) * .05; w.sh.rotation.y = -.1 + Math.sin(t) * .06 } },
    { music: 'none', time: 'tag', cam: [[.25, .8, 7.6], [0, .34, 4.6], 32], push: .1, pre: .3, post: .3, lines: [['K', 'I AM the cowabunga.', { act: 'furious, proud, threatening', say: 'I am the cowabunga.', speed: .98, feel: .7, loud: 1.2 }]], sfx: [{ n: 'dun', after: 0, at: 0, vol: .7 }],
      init: w => { w.swell = .05; w.c = w.say.K = w.put(props.crab(), 0, 4.6, 0); w.c.scale.setScalar(1.9) } },
    { music: 'none', time: 'tag', cam: cu('T'), push: .18, pre: 1.3, post: .3, lines: [['T', '...Gary?', { act: 'small, lost, needing his only friend', say: 'Gary?', speed: .88, feel: .5, loud: .7 }]], sfx: [{ n: 'crickets', at: 0, vol: .8 }], init: w => beach(w), tick: (w, t) => { w.T.mood(t < 1.1 ? 'shock' : 'worried'); toCam(w.T, 'T') } },
    one('G', '...Flubbular.', { act: 'bone dry, confessing, not sorry at all', say: 'Flubbular.', speed: .82, feel: .1, loud: .85 }, { pre: 1.0, post: .7, sfx: [{ n: 'vineboom', after: 0, at: .05, vol: .9 }], tick: (w, t) => { toCam(w.G, 'G'); w.G.want.aR = t > .8 ? [2.1, .6, .9 + Math.sin(t * 12) * .15] : [0, 0, 0] } }),
    { meme: 'One hour later:', music: 'none', time: 'gold', cam: cu('T'), pre: .9, post: .3, lines: [['T', '...Cowabunga?', { act: 'shy, ashamed, trying the word for the first time', say: 'Cowabunga?', speed: .9, feel: .5, loud: .8 }]], init: w => beach(w), tick: (w, t) => { w.T.mood('worried'); w.T.look(t < .7 ? V(-2.5, 1.7, 8) : V(P.T[0] + .5, HY.T, P.T[1] + 3)); if (t > .8) w.T.want.aR = [2.1, .6, .9] } },
    { music: 'none', time: 'gold', cam: cu('H', -.15), pre: .7, post: 1.3, lines: [['H', 'Nobody says that any more.', { act: 'pitying, cool, slightly embarrassed for him', speed: .92, feel: .3, loud: .95 }]], sfx: [{ n: 'trombone', after: 0, at: .1, vol: .7 }], init: w => beach(w), tick: (w, t) => { w.h.mood('dry'); toCam(w.h, 'H') } },
  ],
}
