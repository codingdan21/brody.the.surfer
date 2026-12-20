import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// Meme. Surf truth: the drop-in guy who always says "Sorry! Didn't see you!". Rule of three, each time Brody is MORE visible.
// Payoff: Gary drops in on him and gives the line back. Feel: everyone has met this guy -> revenge. Why send: tag your drop-in guy.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11.9
const RIDE = [[.6, 2.4, -4.6], [.4, 1.6, Z], 40]
const guy = () => dude({ skin: '#f08f6e', lid: '#d9775a', hair: '#e9d27a', suit: '#2fb8ff', name: 'P' })
const set = (w, extra) => { w.swell = .1; w.wv = w.add(props.wave(3.0, 56), 0, 0, -15.2); w.k = w.add(kevin(1), 0, 0, 0); w.g = w.actor(guy(), 0, 0); w.gb = w.add(props.shortboard(1, '#ffd23a'), 0, 0, 0); w.g.mood('proud'); w.T.mood('proud'); extra?.(w) }
// both ride, the guy cuts in from behind at ~1.0 s, both fly off at 1.3 s
const crash = (w, t, rider = w.T, board = w.k, sponge = false) => {
  w.wv.position.x = -t * 1.3; w.wv.tick(t); const k = t - 1.3, bx = mix(1.7, .5, clamp(t / 1.3)), gx = mix(-1.4, .35, clamp(t / 1.3))
  if (k < 0) { sponge ? w.spongeride(rider, board, bx, .95, Z, t, -.4) : w.ride(rider, board, bx, 1.0, Z, t, -.4, Math.sin(t * 3) * .08); w.ride(w.g, w.gb, gx, .95, Z + .35, t + 1, .6, 0); w.g.pose('cheer'); w.trail(t, bx + .8, .9, Z, 4) }
  else { for (const [f, b, x, s] of [[rider, board, .5, 1], [w.g, w.gb, .35, -1]]) { f.at(x + s * k * .6, 1.0 + k * 1.5 - k * k * 6, Z, 0); f.body.rotation.z = s * k * 5; f.pose('cheer'); f.mood('shock'); b.position.set(x + s * k, .6 + Math.max(0, k * 2 - k * k * 5), Z); b.rotation.z = k * 6 * s } w.trail(t, .45, .6, Z, 8) } }
const SORRY = [[.15, 1.25, -6.6], [.05, .55, Z + .2], 36]
const after = (w, extra) => { w.swell = .08; w.g = w.actor(guy(), 0, 0); w.g.mood('proud'); w.T.mood('tired'); extra?.(w) }
const bob = (w, t) => { const y1 = w.seaY(-.45, Z, t), y2 = w.seaY(.5, Z + .2, t + 1); w.T.at(-.45, y1 - 1.05, Z, .3); w.g.at(.5, y2 - 1.05, Z + .2, -.3); w.T.look(w.g); w.g.look(V(.15, 1.25, -6.6)) }
const line = ['P', 'Sorry! Didn\'t see you!', { speed: 1.08 }]
export default {
  nr: 121, kind: 'meme', angle: 'relatable', place: 'portugal', tags: ['#dropin', '#surfetiquette'], title: "Didn't see you", caption: 'Every lineup has this guy. 🙄🌊', comment: 'Tag the guy who never sees you.',
  shots: [
    { meme: 'Every drop-in ever:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => set(w), tick: (w, t) => crash(w, t) },
    { meme: 'Every drop-in ever:', music: 'chase', time: 'tag', cam: SORRY, pre: .15, post: .5, lines: [line], init: w => after(w), tick: (w, t) => bob(w, t) },
    { meme: 'Next wave:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => set(w, w => w.wetsuit(w.T, '#ff2fb3')), tick: (w, t) => { crash(w, t); if (t < 1.3) w.T.want.aL = w.T.want.aR = [2.8 + Math.sin(t * 14) * .3, .5, .3] } },
    { meme: 'Next wave:', music: 'chase', time: 'tag', cam: SORRY, pre: .1, post: .5, lines: [line], init: w => after(w, w => w.wetsuit(w.T, '#ff2fb3')), tick: (w, t) => bob(w, t) },
    { meme: 'Next wave:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => set(w, w => { w.wetsuit(w.T, '#ff2fb3'); w.sg = w.T.hold(props.card('HERE!'), 'R'); w.sg.scale.setScalar(1.6); w.sg.rotation.set(0, 1.9, 0); w.sg.scale.x *= -1 }), tick: (w, t) => { crash(w, t); if (t < 1.3) w.T.want.aR = [2.9, -.2, .1] } },
    { meme: 'Next wave:', music: 'none', time: 'tag', cam: SORRY, pre: .1, post: 1.0, lines: [line, ['T', '...I had a SIGN.', { say: 'I had a sign.', speed: .88, beat: 1.3 }]], init: w => after(w, w => { w.wetsuit(w.T, '#ff2fb3'); w.sg = w.put(props.card('HERE!'), -.05, Z - .9, 0); w.sg.scale.setScalar(1.15) }), tick: (w, t) => { bob(w, t); w.sg.position.y = w.seaY(-.05, Z - .9, t) + 1.15 } },
    { meme: 'Then Gary:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { set(w); w.k.visible = false; w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }, true).mood('dry'); w.T.root.visible = false },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const k = t - 1.3, gx = mix(1.7, .5, clamp(t / 1.3)), px = mix(-1.0, .4, clamp(t / 1.3)); if (k < 0) { w.ride(w.g, w.gb, px, 1.0, Z, t, -.4); w.spongeride(w.G, w.b2, gx, .9, Z + .4, t + 1, -.4) } else { w.spongeride(w.G, w.b2, .5 - k * 1.2, .9, Z + .4, t + 1, -.4); w.g.at(.4 + k * .4, 1.0 + k * 1.5 - k * k * 6, Z, 0); w.g.body.rotation.z = -k * 5; w.g.pose('cheer'); w.g.mood('shock'); w.gb.position.set(.4 + k, .6 + Math.max(0, k * 2 - k * k * 5), Z); w.gb.rotation.z = -k * 6; w.trail(t, .4, .6, Z, 8) } } },
    { meme: 'Then Gary:', music: 'none', time: 'tag', cam: [[.05, 1.3, -6.6], [-.05, .5, Z + .2], 38], pre: .1, post: 1.6, lines: [['P', 'HEY!', { say: 'Hey!', speed: 1.05 }], ['G', '...Sorry. Didn\'t see you.', { say: "Sorry. Didn't see you.", speed: .86, beat: 1.2 }]],
      init: w => { w.swell = .08; w.g = w.actor(guy(), 0, 0); w.g.mood('angry'); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }, true).mood('dry') },
      tick: (w, t) => { const y = w.seaY(.5, Z + .2, t + 1); w.g.at(.5, y - 1.05, Z + .2, -.3); w.spongeride(w.G, w.b2, -.45, w.seaY(-.45, Z, t), Z, t, .4); w.g.look(V(-.45, .4, Z)); w.G.look(V(.05, 1.3, -6.6)) } },
  ],
}
