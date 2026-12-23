import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude } from '../web/travel.js'
import { spin } from '../web/fx.js'
// Recut 23 Dec evening, not filmed again: the man opens with the label next to his face, the penguin shot is out (git history has it), the end loops into the start.
// If it is filmed again: `hook` would also show as a banner over the first shot, so take one of the two away.
// Everything we learned, in one sketch. One line sets it up ("He bought his wetsuit online. Size S. To save money.").
// Close-up ping-pong with roast similes, surf slang, a visual gag (the human sausage), emotional voices with loudness,
// meme soundboard on every beat, a physical payoff (the suit snaps off and hits Steve), and a twist that escalates:
// Steve sells it on, Gary buys it. "One minute later": Gary is the sausage. "...It's fine." "Refunds: twenty euros."
const V = (x, y, z) => new T.Vector3(x, y, z)
const P = { T: [-.85, 4.7, .35], G: [.05, 4.5, .1], H: [1.35, 4.3, -.45] }, HY = { T: 2.12, G: 1.92, H: 2.06 }
const cu = (k, dx = .12) => { const [x, z] = P[k]; return [[x + dx, HY[k] + .04, z + 2.4], [x, HY[k] - .02, z], 30] }
const STV = [2.6, 3.5]   // Steve's post
const kook = w => { const f = w.actor(dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a3b22', suit: '#ff8a1f', name: 'H' }), 0, 0); const bowl = new T.Mesh(new T.SphereGeometry(.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: '#5a3b22', roughness: .9 })); bowl.scale.set(1.5, 1.05, 1.5); bowl.position.set(0, .1, -.02); bowl.rotation.z = .22; f.head.add(bowl); return f }
const sausage = (w, f) => { w.wetsuit(f, '#121518'); f.root.scale.set(.86, 1.03, .86) }   // two sizes too small
const stiff = (f, t, k = 1) => { f.want.aL = [.25, 1.05 + Math.sin(t * 9) * .05 * k, .15]; f.want.aR = [.25, 1.05 - Math.sin(t * 9) * .05 * k, .15]; f.mood('worried') }   // arms can't go down
const decor = w => { w.put(props.umbrella('#ffd23c'), -2.6, 3.2); w.put(props.towel('#2bb3c0'), -2.3, 3.6, .3); w.put(props.signpost('LOCALS ONLY'), 3.3, 2.4, -.3); w.put(props.post(), STV[0], STV[1]); const g = w.put(props.gull(), STV[0], STV[1]); g.position.y = 1.38; g.scale.setScalar(1.3); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); g.rotation.y = -.5; w.stv = w.say.M = g }
const beach = (w, k = true) => { decor(w); w.swell = .05; w.stand(w.T, P.T[0], P.T[1], P.T[2]).mood('dry'); w.stand(w.G, P.G[0], P.G[1], P.G[2]).mood('dry'); if (k) { w.h = kook(w); sausage(w, w.h); w.stand(w.h, P.H[0], P.H[1], P.H[2]) } }
const eyes = (w, at) => { const p = at ?? w.h?.head.getWorldPosition(V(0, 0, 0)) ?? V(3, 1.6, 4); w.T.look(p); w.G.look(p) }
const toCam = (f, k) => f.look(V(P[k][0] + .5, HY[k], P[k][1] + 3))
const suit = () => { const g = new T.Group(), m = new T.MeshStandardMaterial({ color: '#121518', roughness: .62 }), c = (r, h, x, y, rz) => { const o = new T.Mesh(new T.CylinderGeometry(r, r * .9, h, 10), m); o.position.set(x, y, 0); o.rotation.z = rz; g.add(o) }
  c(.17, .55, 0, 0, 0); c(.06, .55, -.09, -.52, .15); c(.06, .55, .09, -.52, -.15); c(.05, .48, -.3, .12, 1.2); c(.05, .48, .3, .12, -1.2); const z = new T.Mesh(new T.BoxGeometry(.012, .4, .012), new T.MeshStandardMaterial({ color: '#ffd21f' })); z.position.set(0, 0, .17); g.add(z); return g }
const unsausage = (w, f) => { for (const [o, m] of w.swaps || []) o.material = m; w.swaps = []; (w.hid || []).forEach(o => o.visible = true); (w.temp || []).forEach(o => { if (o.parent === f.torso) o.visible = false }); f.root.scale.set(1, 1, 1) }
// label next to a face: same white boxes as banner() in web/player.js
const label = (g, lines, x, y0, h = 80) => { g.save(); g.font = '700 62px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; lines.forEach((l, i) => { const w = g.measureText(l).width + 64; g.beginPath(); g.roundRect(x - w / 2, y0 + i * h - 6, w, h + 12, 24); g.fill() }); g.fillStyle = '#10212e'; lines.forEach((l, i) => g.fillText(l, x, y0 + i * h + h / 2 + 3)); g.restore() }
export default {
  nr: 40, angle: 'relatable', feel: 'the man and his label -> one-line setup -> the human sausage -> the pull, SNAP -> it hits Steve -> Steve sells it on -> Gary buys it -> Gary is the sausage: "...It\'s fine."',
  hook: 'Man: L. / Wetsuit: S.', tags: ['#wetsuit', '#kook', '#surfers'], title: 'Man: L. Wetsuit: S.', caption: "“...It's fine.” Send this to whoever gets a wetsuit for Christmas. Before they cut the label off. 🎁", comment: "Same man who gave Brody's board a tiny ding on Tuesday. Same gull who sold the fin. It's all on our profile. 🎩",
  shots: [
    { over: g => label(g, ['Man: L.', 'Wetsuit: S.'], 275, 560), music: 'none', time: 'tag', cam: [[1.4, 1.9, 9.4], [1.2, 1.5, 4.3], 32], pre: 1.6, post: .5, lines: [['H', 'It was on SALE, bro-dude!', { act: 'very proud and loud, but squeezed and short of breath because his suit is far too tight', say: 'It was on sale, bro dude!', speed: 1.08, feel: .95, loud: 1.35 }]], sfx: [{ n: 'squeal', every: .32, to: 1.7, vol: .35 }, { n: 'kaching', after: 0, at: .0, vol: .7 }],
      init: w => beach(w), tick: (w, t) => { const k = clamp(t / 1.6), x = mix(3.2, P.H[0], k); w.stand(w.h, x, P.H[1], -1.2).walk(k < 1 ? 1.1 : 0); stiff(w.h, t); if (k >= 1) { w.h.look(V(1.4, 1.9, 9.4)); w.h.mood('proud') } eyes(w) } },
    { meme: 'He bought his wetsuit online.', music: 'none', time: 'tag', cam: [[-.38, 2.0, 10.6], [-.38, 1.62, 4.5], 33], pre: .3, post: .4, lines: [['G', 'He bought his wetsuit online.', { act: 'flat and dry, as if announcing a death', speed: .95, gap: .2, feel: .2 }], ['T', '...Size S. To save money.', { act: 'gossiping, trying not to laugh', say: 'Size S. To save money.', speed: .95, beat: .5, feel: .5 }]], sfx: [{ n: 'crickets', after: 1, at: .05, vol: .9 }],
      init: w => beach(w, false), tick: w => eyes(w, V(3, 1.6, 4)) },
    { music: 'none', time: 'tag', cam: cu('T'), pre: .1, post: .3, lines: [['T', 'You look like a sausage in cling film.', { act: 'laughing at him, mocking', speed: 1.0, feel: .65 }]], sfx: [{ n: 'vineboom', after: 0, at: .0, vol: .9 }],
      init: w => beach(w), tick: w => { eyes(w); toCam(w.T, 'T') } },
    { music: 'none', time: 'tag', cam: cu('H', -.15), pre: .6, post: .5, lines: [['H', 'Cowa... bunga. I can\'t feel my legs.', { act: 'squeezed, almost no air left, a pathetic little cowabunga, then scared', say: 'Cowa, bunga. I can\'t feel my legs.', speed: .9, feel: .2, loud: .65 }]], sfx: [{ n: 'crickets', after: 0, at: .05, vol: .8 }],
      init: w => beach(w), tick: (w, t) => { toCam(w.h, 'H'); stiff(w.h, t, .3) } },
    { meme: 'Plan B:', music: 'chase', time: 'tag', cam: [[.35, 1.9, 9.8], [.35, 1.45, 4.4], 34], pre: .2, post: 2.6, lines: [['T', 'On three! One... two...', { act: 'counting down loudly, straining before pulling hard', say: 'On three! One, two.', speed: 1.05, feel: .8, loud: 1.2 }], ['G', 'Three.', { act: 'flat, bored, one short word', speed: .9, feel: .1, loud: .8 }]], sfx: [{ n: 'squeal', at: .3, vol: .5 }, { n: 'squeal', at: 1.0, vol: .5 }, { n: 'boing', after: 1, at: .35 }, { n: 'whoosh', after: 1, at: .4 }, { n: 'slide_up', after: 1, at: .45, vol: .8 }],
      init: w => { beach(w); w.stand(w.h, .35, 4.4, 0); w.stand(w.T, -.45, 4.45, 1.45); w.stand(w.G, 1.15, 4.35, -1.45); w.sf = w.add(suit(), 0, -5, 0) },
      tick: (w, t, s) => { const snap = s.L[1].end + .35, k = clamp((t - snap) / 1.4), pull = Math.min(1, t / 1.2) * (t < snap ? 1 : 0)
        w.T.want.aR = [1.55, .1, .1]; w.T.want.aL = [1.55, .1, .1]; w.G.want.aR = [1.55, .1, .1]; w.G.want.aL = [1.55, .1, .1]; w.T.body.rotation.z = .25 * pull; w.G.body.rotation.z = -.25 * pull; w.T.mood(k > 0 ? 'shock' : 'angry'); w.G.mood(k > 0 ? 'shock' : 'dry')
        if (t < snap) { w.stand(w.h, .35, 4.4, 0); w.h.root.scale.set(.86 - pull * .08, 1.03 + pull * .07 + Math.sin(t * 30) * .01 * pull, .86); stiff(w.h, t, 2); w.h.want.aL = [.1, 1.55, .1]; w.h.want.aR = [.1, 1.55, .1]; w.h.mood('worried') }
        else { if (!w._u) { w._u = 1; unsausage(w, w.h) } w.stand(w.h, .35, 4.4, 0); spin([w.h.root], V(.35, 1.0, 4.4), V(0, 1, 0), k * 14 * (1 - k * .5)); w.h.mood(k > .6 ? 'proud' : 'shock'); w.h.pose('cheer')
          w.sf.position.set(.35 + k * 6, 1.3 + k * 4 - k * k * 2.5, 4.4 - k * 1.2); w.sf.rotation.set(k * 9, k * 4, k * 11) }
        eyes(w, w.h.head.getWorldPosition(V(0, 0, 0))) } },
    { music: 'none', time: 'tag', cam: [[STV[0] - .4, 1.75, STV[1] + 3.2], [STV[0], 1.55, STV[1]], 34], pre: .9, post: .5, lines: [['M', 'Wetsuit. Ten euros.', { act: 'cheerful sales pitch', speed: .9, feel: .45 }]], sfx: [{ n: 'whoosh', at: 0, vol: .5 }, { n: 'splat', at: .45 }, { n: 'vineboom', after: 0, at: .0, vol: .8 }],
      init: w => { decor(w); w.sf = w.add(suit(), 0, 0, 0) }, tick: (w, t) => { const k = clamp(t / .45); if (k < 1) { w.sf.position.set(mix(STV[0] - 3, STV[0], k), mix(3.2, 1.55, k), STV[1] + .1); w.sf.rotation.set(k * 6, 0, k * 8) } else { w.sf.position.set(STV[0] + .02, 1.5, STV[1] + .12); w.sf.rotation.set(0, 0, Math.PI / 2); w.sf.scale.setScalar(.85) } w.stv.rotation.y = -.5 + (t > .5 ? .35 : 0) } },
    { music: 'none', time: 'tag', cam: cu('G'), pre: .5, post: .3, lines: [['G', '...What size?', { act: 'pretending not to be interested, quiet', say: 'What size?', speed: .9, feel: .2, loud: .8 }]], init: w => beach(w, false), tick: w => { eyes(w, V(STV[0], 1.6, STV[1])); toCam(w.G, 'G') } },
    { music: 'none', time: 'tag', cam: [[STV[0] - .2, 1.95, STV[1] + 2.6], [STV[0], 1.72, STV[1]], 30], pre: .2, post: .4, lines: [['M', 'S.', { act: 'smug, says only the letter S', speed: .9, feel: .35 }]], sfx: [{ n: 'zoom', at: 0, vol: .5 }],
      init: w => { decor(w); w.sf = w.add(suit(), STV[0] + .02, 1.5, STV[1] + .12); w.sf.rotation.set(0, 0, Math.PI / 2); w.sf.scale.setScalar(.85) }, tick: w => { w.stv.rotation.y = -.15 } },
    { music: 'none', time: 'tag', cam: cu('G'), push: .12, pre: 1.3, post: .5, lines: [['G', '...I\'ll take it.', { act: 'quiet and defeated, swallowing his pride', say: 'I\'ll take it.', speed: .88, feel: .15, loud: .75 }]], sfx: [{ n: 'dun', after: 0, at: .0, vol: .7 }],
      init: w => beach(w, false), tick: (w, t) => { eyes(w, V(STV[0], 1.6, STV[1])); if (t > .9) toCam(w.G, 'G') } },
    { meme: 'One minute later:', music: 'none', time: 'tag', cam: [[-.25, 2.0, 10.8], [-.25, 1.5, 4.4], 36], pre: 1.8, post: .9, lines: [['G', '...It\'s fine.', { act: 'squeezed and in pain, pretending everything is all right', say: 'It\'s fine.', speed: .85, feel: .1, loud: .7 }]], sfx: [{ n: 'squeal', every: .34, to: 1.8, vol: .35 }],
      init: w => { decor(w); w.swell = .05; w.stand(w.T, -1.05, 4.7, .5).mood('dry'); w.h = kook(w); w.stand(w.h, 1.25, 4.4, -.6).mood('proud'); sausage(w, w.G) },
      tick: (w, t) => { const k = clamp(t / 1.8), x = mix(1.0, .1, k); w.stand(w.G, x, 4.5, k < 1 ? -1.3 : 0).walk(k < 1 ? 1.0 : 0); w.G.root.scale.set(.84, 1.04, .84); stiff(w.G, t); if (k >= 1) { w.G.mood('dry'); w.G.look(V(-.1, 2.0, 9.6)) } const p = w.G.head.getWorldPosition(V(0, 0, 0)); w.T.look(p); w.h.look(p) } },
    { music: 'none', time: 'tag', cam: [[STV[0] - .1, 1.95, STV[1] + 2.9], [STV[0], 1.7, STV[1]], 30], push: .06, pre: .4, post: 1.3, lines: [['M', 'Refunds: twenty euros.', { act: 'smug, very pleased with himself', speed: .92, feel: .45 }]], sfx: [{ n: 'kaching', after: 0, at: .05, vol: .7 }, { n: 'trombone', after: 0, at: .5, vol: .6 }],
      init: w => { w.swell = .05; decor(w) } },
  ],
}
