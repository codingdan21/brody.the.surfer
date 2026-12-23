import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// Meme. Surf truth: the drop-in guy who always says "Sorry! Didn't see you!". Rule of three, each time Brody is MORE visible.
// 23 Dec, new standard: one line per cut, close-ups, a siren on the head ("Didn't HEAR you!"), Gary's last word.
// Payoff: Gary drops in on him and gives the line back. Feel: everyone has met this guy -> revenge. Why send: tag your drop-in guy.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11.9
const RIDE = [[.6, 2.4, -4.3], [.4, 2.05, Z], 46]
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
const hide = f => { if (f.board) f.board.visible = false }, off = f => { f.root.visible = false; hide(f) }
const cu = (x, y = 1.12, d = 2.7) => [[x + .15, y + .16, Z + d], [x, y, Z], 33]
const SUIT = '#ff2fb3', PINK = w => w.wetsuit(w.T, SUIT)
// one person alone in the water, close
const solo = (w, who) => { w.swell = .06; if (who === 'P') { w.g = w.actor(guy(), 0, 0); w.g.mood('proud') } }
const tT = m => (w, t) => { off(w.G); w.float(w.T, 0, Z, t, .12); hide(w.T); w.T.mood(m).look(V(.4, 1.3, Z + 4)); w.tk?.(t) }
const tP = (w, t) => { off(w.G); off(w.T); w.float(w.g, 0, Z, t, .12); hide(w.g); w.g.mood('proud').look(V(.4, 1.3, Z + 4)) }
const tG = (w, t) => { off(w.T); w.float(w.G, 0, Z, t, .1); w.bb ||= w.add(props.bodyboard(), 0, 0, 0); hide(w.G); w.bb.position.set(.02, w.seaY(0, Z, t) + .14, Z + .42); w.bb.rotation.set(-1.25, .1, 0); w.G.want.aL = w.G.want.aR = [.7, .35, .7]; w.G.mood('dry').look(V(.4, 1.1, Z + 4)) }
// the siren: a blinking red light on his head
const siren = w => { const g = new T.Group(), m = new T.MeshStandardMaterial({ color: '#ff2020', emissive: '#ff0000', emissiveIntensity: 1, roughness: .2 }), k = new T.MeshStandardMaterial({ color: '#22262b' }); const b = new T.Mesh(new T.CylinderGeometry(.2, .22, .08, 24), k), d = new T.Mesh(new T.SphereGeometry(.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); d.position.y = .04; d.scale.y = 1.25; g.add(b, d); const l = new T.PointLight('#ff2020', 8, 4); l.position.y = .3; g.add(l); w.si ||= null; w.T.head.add(g); g.position.set(0, .4, -.04); w.sr = g; w.blink = t => { const on = Math.sin(t * 16) > 0; m.emissiveIntensity = on ? 3 : .2; l.intensity = on ? 9 : 0 }; w.T.sirenObj = g; return g }
const noSiren = w => { if (w.T.sirenObj) { w.T.sirenObj.visible = false } }
const S = o => ({ music: 'none', time: 'tag', pre: .2, post: .3, ...o })
const ride = (meme, extra, tk) => ({ meme, music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { noSiren(w); set(w, extra) }, tick: (w, t) => { crash(w, t); tk?.(w, t) } })
const says = (who, text, act, o = {}, x = {}) => S({ cam: who === 'G' ? cu(0, .92, 3) : cu(0), lines: [[who, text, { act, speed: 1, feel: .6, ...o }]], init: w => { noSiren(w); solo(w, who); if (who === 'T' && !x.bare) PINK(w) }, tick: who === 'T' ? tT(x.mood || 'tired') : who === 'P' ? tP : tG, ...x })
const sorry = (meme, x = {}) => says('P', "Sorry! Didn't see you!", 'smug, cheerful, not sorry at all, smiling', { say: "Sorry! Didn't see you!", speed: 1.05, loud: 1.1 }, { meme, ...x })
export default {
  nr: 121, kind: 'meme', angle: 'relatable', feel: 'everyone has met this guy -> each excuse more insane -> "Didn\'t HEAR you!" -> Gary -> revenge, bone dry',
  hook: 'Every drop-in ever.', place: 'portugal', tags: ['#dropin', '#surfetiquette', '#surfhumor'], title: "Didn't see you", caption: '“I had a SIGN.” “I can\'t read.” 🙄🌊 Every line-up has this guy.', comment: 'Tag the guy who never sees you 👇',
  shots: [
    { ...ride('Every drop-in ever:'), sfx: [{ n: 'airhorn', at: 0, vol: .4 }, { n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }] },
    sorry('Every drop-in ever:'),
    says('T', "We're the only two people here.", 'baffled, tired, stating the obvious', { feel: .45 }, { bare: true, post: .45, sfx: [{ n: 'crickets', after: 0, at: 0, vol: .5 }] }),
    ride('Next wave: in pink', PINK, (w, t) => { if (t < 1.3) w.T.want.aL = w.T.want.aR = [2.8 + Math.sin(t * 14) * .3, .5, .3] }),
    sorry('Next wave: in pink'),
    says('G', 'You can see him from space.', 'dry sports commentator, bored', { speed: .95, feel: .15, loud: .9 }, { post: .45, sfx: [{ n: 'rimshot', after: 0, at: .1, vol: .7 }] }),
    ride('Next wave: with a sign', w => { PINK(w); w.sg = w.add(props.card('HERE!'), 0, 0, 0); w.sg.scale.setScalar(1.0) }, (w, t) => { const p = w.T.root.position, k = Math.max(0, t - 1.3); if (t < 1.3) w.T.want.aR = [2.9, -.2, .1]; w.sg.position.set(p.x - .32 - k * 1.2, p.y + 2.35 + k * 1.2 - k * k * 5, Z + .25); w.sg.rotation.z = Math.sin(t * 7) * .1 + k * 5 }),
    says('T', 'I had a SIGN!', 'furious, desperate, voice cracking', { say: 'I had a sign!', feel: .85, loud: 1.2 }, { mood: 'angry', init: w => { noSiren(w); solo(w, 'T'); PINK(w); w.sg = w.add(props.card('HERE!'), .28, 1.3, Z - .35); w.sg.scale.setScalar(.46); w.tk = t => { w.sg.position.y = 1.52 + w.seaY(.5, Z, t) } } }),
    says('P', "I can't read.", 'cheerful, shameless, proud of it', { speed: 1, feel: .6 }, { pre: .5, post: .45, sfx: [{ n: 'vineboom', after: 0, at: 0, vol: .8 }] }),
    { ...ride('Next wave: with a siren', w => { PINK(w); siren(w) }, (w, t) => w.blink(t)), sfx: [{ n: 'airhorn', at: .05, vol: .5 }, { n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { noSiren(w); set(w, w => { PINK(w); siren(w) }) } },
    says('P', "Sorry! Didn't HEAR you!", 'smug, cheerful, not sorry at all, even happier than before', { say: "Sorry! Didn't hear you!", speed: 1.05, feel: .7, loud: 1.15 }, { post: .2 }),
    S({ cam: cu(0, 1.22), push: .18, pre: 1.5, post: 0, min: 1.6, lines: [], sfx: [{ n: 'crickets', at: 0, vol: .8 }], init: w => { noSiren(w); solo(w, 'T'); PINK(w); siren(w) }, tick: (w, t) => { tT('shock')(w, t); w.blink(t * .4) } }),
    { meme: 'Then Gary:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { noSiren(w); set(w); w.k.visible = false; w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }, true).mood('dry'); w.T.root.visible = false },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const k = t - 1.3, gx = mix(1.7, .5, clamp(t / 1.3)), px = mix(-1.0, .4, clamp(t / 1.3)); if (k < 0) { w.ride(w.g, w.gb, px, 1.0, Z, t, -.4); w.spongeride(w.G, w.b2, gx, .9, Z + .4, t + 1, -.4) } else { w.spongeride(w.G, w.b2, .5 - k * 1.2, .9, Z + .4, t + 1, -.4); w.g.at(.4 + k * .4, 1.0 + k * 1.5 - k * k * 6, Z, 0); w.g.body.rotation.z = -k * 5; w.g.pose('cheer'); w.g.mood('shock'); w.gb.position.set(.4 + k, .6 + Math.max(0, k * 2 - k * k * 5), Z); w.gb.rotation.z = -k * 6; w.trail(t, .4, .6, Z, 8) } } },
    says('P', 'HEY! You looked right AT me!', 'outraged, for the first time not smiling', { say: 'Hey! You looked right at me!', feel: .8, loud: 1.2 }, { tick: (w, t) => { tP(w, t); w.g.mood('angry') } }),
    says('G', '...I thought you were a buoy.', 'bone dry, not sorry at all, slow', { say: 'I thought you were a buoy.', speed: .92, feel: .1, loud: .9 }, { pre: .9, post: 1.5, sfx: [{ n: 'vineboom', after: 0, at: .1, vol: .9 }] }),
  ],
}
