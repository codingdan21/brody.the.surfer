import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
import { plate } from '../web/signs.js'
// Meme. Surf truth: the drop-in guy who always says "Sorry! Didn't see you!". Rule of three, each time Brody is MORE visible.
// 23 Dec, second draft (drier, more pictures): his excuses are logical, one ocean with two dots, his own sign THERE, a lighthouse on the head.
// Payoff: Gary drops in on him and gives the line back. Feel: everyone has met this guy -> revenge. Why send: tag your drop-in guy.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11.9
const RIDE = [[.6, 2.4, -4.3], [.4, 2.05, Z], 46]
// Daniel, 23 Dec: he looked and sounded like Brody. Now: ginger curls, sunburn, moustache, mirrored sunglasses, green suit, posh deep voice.
// The glasses are the joke behind the joke: they only come off when he is the one who gets hit.
const X = (c, r = .6, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m })
const guy = (w, up = false) => { const f = dude({ skin: '#f2b09a', lid: '#dd8f78', hair: '#9c3d14', suit: '#17301c', name: 'P' }), add = (g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = true; f.head.add(q); return q }
  for (let i = 0; i < 26; i++) { const a = i * 2.4, y = .12 + (i / 26) * .27, k = Math.sqrt(Math.max(0, 1 - ((y - .02) / .42) ** 2)) * .3; const zz = Math.sin(a) * k; if (zz > .16 && y < .27) continue; add(new T.SphereGeometry(.088, 14, 10), X('#a8431a', .9), Math.cos(a) * k, y, zz - .02) }
  for (const s of [-1, 1]) { const m = add(new T.SphereGeometry(.07, 16, 12), X('#a8431a', .8), s * .075, -.135, .325); m.scale.set(1.35, .5, .55); m.rotation.z = -s * .25; const c = add(new T.TorusGeometry(.045, .016, 8, 16, 3.6), X('#a8431a', .8), s * .175, -.115, .3); c.rotation.z = s > 0 ? -2.2 : 1.8 }
  const gl = new T.Group(); for (const s of [-1, 1]) { const l = new T.Mesh(new T.CylinderGeometry(.108, .1, .035, 28), X('#ff7a1a', .12, .75)), o = new T.Mesh(new T.TorusGeometry(.107, .014, 10, 30), X('#101316', .3)); l.rotation.x = Math.PI / 2; l.position.x = o.position.x = s * .112; o.position.z = .016; gl.add(l, o) } const b = new T.Mesh(new T.BoxGeometry(.05, .016, .016), X('#101316', .3)); b.position.set(0, .03, .01); gl.add(b); f.head.add(gl); gl.position.set(0, .055, .365); if (up) { gl.position.set(.05, .27, .3); gl.rotation.set(-.5, 0, -.35) }
  f.glasses = gl; return f }
const suitP = (w, f) => w.wetsuit(f, '#4fd13a')
const set = (w, extra) => { w.swell = .1; w.wv = w.add(props.wave(3.0, 56), 0, 0, -15.2); w.k = w.add(kevin(1), 0, 0, 0); w.g = w.actor(guy(w), 0, 0); suitP(w, w.g); w.gb = w.add(props.shortboard(1, '#ffd23a'), 0, 0, 0); w.g.mood('proud'); w.T.mood('proud'); extra?.(w) }
// both ride, the guy cuts in from behind at ~1.0 s, both fly off at 1.3 s
const crash = (w, t, rider = w.T, board = w.k, sponge = false) => {
  w.wv.position.x = -t * 1.3; w.wv.tick(t); const k = t - 1.3, bx = mix(1.7, .5, clamp(t / 1.3)), gx = mix(-1.4, .35, clamp(t / 1.3))
  if (k < 0) { sponge ? w.spongeride(rider, board, bx, .95, Z, t, -.4) : w.ride(rider, board, bx, 1.0, Z, t, -.4, Math.sin(t * 3) * .08); w.ride(w.g, w.gb, gx, .95, Z + .35, t + 1, .6, 0); w.g.pose('cheer'); w.trail(t, bx + .8, .9, Z, 4) }
  else { for (const [f, b, x, s] of [[rider, board, .5, 1], [w.g, w.gb, .35, -1]]) { f.at(x + s * k * .6, 1.0 + k * 1.5 - k * k * 6, Z, 0); f.body.rotation.z = s * k * 5; f.pose('cheer'); f.mood('shock'); b.position.set(x + s * k, .6 + Math.max(0, k * 2 - k * k * 5), Z); b.rotation.z = k * 6 * s } w.trail(t, .45, .6, Z, 8) } }
const SORRY = [[.15, 1.25, -6.6], [.05, .55, Z + .2], 36]
const after = (w, extra) => { w.swell = .08; w.g = w.actor(guy(w), 0, 0); suitP(w, w.g); w.g.mood('proud'); w.T.mood('tired'); extra?.(w) }
const bob = (w, t) => { const y1 = w.seaY(-.45, Z, t), y2 = w.seaY(.5, Z + .2, t + 1); w.T.at(-.45, y1 - 1.05, Z, .3); w.g.at(.5, y2 - 1.05, Z + .2, -.3); w.T.look(w.g); w.g.look(V(.15, 1.25, -6.6)) }
const hide = f => { if (f.board) f.board.visible = false }, off = f => { f.root.visible = false; hide(f) }
const cu = (x, y = 1.12, d = 2.7) => [[x + .15, y + .16, Z + d], [x, y, Z], 33]
const cuL = (y = 1.12, d = 2.7) => [[-.02, y + .16, Z + d], [-.15, y, Z], 33] // room on the left for the score
const SUIT = '#ff2fb3', PINK = w => w.wetsuit(w.T, SUIT)
// one person alone in the water, close
const solo = (w, who, n, up) => { w.swell = .06; w.sc = null; if (n) score(w, n); if (who === 'P') { w.g = w.actor(guy(w, up), 0, 0); suitP(w, w.g); w.g.mood('proud') } }
const tT = m => (w, t) => { bobS(w, t); off(w.G); w.float(w.T, 0, Z, t, .12); hide(w.T); w.T.mood(m).look(V(.4, 1.3, Z + 4)); w.tk?.(t) }
const tP = (w, t) => { bobS(w, t); off(w.G); off(w.T); w.float(w.g, 0, Z, t, .12); hide(w.g); w.g.mood('proud').look(V(.4, 1.3, Z + 4)) }
const tG = (w, t) => { bobS(w, t); off(w.T); w.float(w.G, 0, Z, t, .1); w.bb ||= w.add(props.bodyboard(), 0, 0, 0); hide(w.G); w.bb.position.set(.02, w.seaY(0, Z, t) + .14, Z + .42); w.bb.rotation.set(-1.25, .1, 0); w.G.want.aL = w.G.want.aR = [.7, .35, .7]; w.G.mood('dry').look(V(.4, 1.1, Z + 4)) }
// round three: he wears a small lighthouse, the lamp turns
const light = w => { const g = new T.Group(), t = (r1, r2, h, c, y) => { const m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 28), new T.MeshStandardMaterial({ color: c, roughness: .5 })); m.position.y = y; m.castShadow = true; g.add(m); return m }
  t(.26, .28, .05, '#22262b', 0); for (let i = 0; i < 5; i++) t(.2 - i * .018, .218 - i * .018, .16, i % 2 ? '#ffffff' : '#e2352b', .1 + i * .16); t(.18, .18, .03, '#22262b', .83); const lamp = t(.1, .1, .16, '#fff2a8', .93); lamp.material.emissive.set('#ffd84a'); lamp.material.emissiveIntensity = 2.2; t(.01, .15, .14, '#e2352b', 1.08); t(.05, .05, .1, '#22262b', .06).position.z = .2
  const b = new T.Group(); for (const s of [0, Math.PI]) { const c = new T.Mesh(new T.ConeGeometry(.75, 3.4, 24, 1, true), new T.MeshBasicMaterial({ color: '#fff3a0', transparent: true, opacity: .34, side: T.DoubleSide, depthWrite: false })); c.geometry = c.geometry.clone().rotateX(-Math.PI / 2).translate(0, 0, 1.7); c.rotation.y = s; b.add(c) } b.position.y = .93; g.add(b); const l = new T.PointLight('#ffe27a', 5, 5); l.position.set(0, .93, .5); b.add(l)
  w.T.head.add(g); g.position.set(0, .38, -.04); w.temp.push(g); w.beam = t => { b.rotation.y = t * 3.2 }; return g }
// background story: Steve keeps the score on a buoy, all day. In the end Gary gets a point
const score = (w, n) => { const g = new T.Group(), b = new T.Mesh(new T.CylinderGeometry(.34, .42, .5, 24), new T.MeshStandardMaterial({ color: '#e8483f', roughness: .5 })), p = plate(n, .8, .54, { edge: '#1d2126' }), k = new T.Mesh(new T.CylinderGeometry(.04, .04, 1.2, 10), new T.MeshStandardMaterial({ color: '#f2f5f6' })); b.position.y = .1; k.position.y = .7; p.position.set(0, 1.32, .06); const s = props.gull(), h = props.fedora(); h.position.set(0, .085, -.005); s.head.add(h); s.position.y = 1.59; s.rotation.y = .5; s.scale.setScalar(1.05); g.add(b, k, p, s); w.sc = w.add(g, -1.06, 0, Z - 4.6); return g }
const NOW = w => 'DROP-INS\n' + w
const bobS = (w, t) => { if (w.sc) { w.sc.position.y = w.seaY(-1.06, Z - 4.6, t) - .1; w.sc.rotation.z = Math.sin(t * 1.3) * .04 } }
const S = o => ({ music: 'none', time: 'tag', pre: .2, post: .3, ...o })
const ride = (meme, extra, tk) => ({ meme, music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { set(w, extra) }, tick: (w, t) => { crash(w, t); tk?.(w, t) } })
const says = (who, text, act, o = {}, x = {}) => S({ cam: who === 'G' ? cuL(.92, 3) : who === 'P' ? cuL(1.16, 3.2) : cuL(), lines: [[who, text, { act, speed: 1, feel: .6, ...o }]], init: w => { solo(w, who, x.n, x.up); if (who === 'T' && !x.bare) PINK(w) }, tick: who === 'T' ? tT(x.mood || 'tired') : who === 'P' ? tP : tG, ...x })
const sorry = (meme, x = {}) => says('P', "Sorry! Didn't see you!", 'very deep and calm, slow, polite, chest voice, like greeting someone at the golf club', { say: "Sorry! Didn't see you!", speed: 1.05, loud: 1.1 }, { meme, ...x })
export default {
  nr: 121, kind: 'meme', angle: 'relatable', feel: 'everyone has met this guy -> each excuse is perfectly logical and more insane -> Gary uses his own words against him: "You said you were THERE." "I was HERE!" "Get a sign."',
  hook: 'Every drop-in ever.', place: 'portugal', tags: ['#dropin', '#surfetiquette', '#surfhumor'], title: "Didn't see you", caption: '“I had a SIGN!” “It said HERE. I was THERE.” 🪧🌊', comment: 'Tag the guy who never sees you 👇',
  shots: [
    { ...ride('Every drop-in ever:'), sfx: [{ n: 'airhorn', at: 0, vol: .4 }, { n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }] },
    sorry('Every drop-in ever:', { n: NOW(41) }),
    says('T', "We're the only two people here.", 'baffled, tired, stating the obvious', { feel: .45 }, { bare: true, post: .2 , n: NOW(41) }),
    // the picture that proves it: one ocean, two dots, touching
    S({ cam: [[0, 42, -2], [0, 0, -20], 36], push: .03, pre: 1.9, post: 0, min: 1.9, lines: [], sfx: [{ n: 'crickets', at: 0, vol: .7 }], init: w => { w.swell = .05; w.g = w.actor(guy(w), 0, 0); suitP(w, w.g) }, tick: (w, t) => { off(w.G); w.float(w.T, -.5, -19, t, .4); hide(w.T); w.float(w.g, .5, -19, t, -.4); hide(w.g) } }),
    says('P', "Exactly. I wasn't expecting anyone.", 'jovial, reasonable, as if that settled the matter', { speed: 1, feel: .4 }, { pre: .3, post: .45, sfx: [{ n: 'rimshot', after: 0, at: .1, vol: .6 }] , n: NOW(41) }),
    ride('Next wave: in pink', PINK, (w, t) => { if (t < 1.3) w.T.want.aL = w.T.want.aR = [2.8 + Math.sin(t * 14) * .3, .5, .3] }),
    says('T', "I'm PINK!", 'furious, desperate', { say: "I'm pink!", feel: .8, loud: 1.15 }, { mood: 'angry' , n: NOW(42) }),
    says('P', "I'm colour-blind.", 'dignified, a little hurt, expecting sympathy', { feel: .4 }, { pre: .5 , n: NOW(42) }),
    says('G', 'On Monday he was deaf.', 'bone dry, stating a fact, bored', { speed: .95, feel: .12, loud: .9 }, { pre: .5, post: .5, sfx: [{ n: 'vineboom', after: 0, at: .05, vol: .7 }] , n: NOW(42) }),
    ride('Next wave: with a sign', w => { PINK(w); w.sg = w.add(props.card('HERE!'), 0, 0, 0); w.sg.scale.setScalar(1.0) }, (w, t) => { const p = w.T.root.position, k = Math.max(0, t - 1.3); if (t < 1.3) w.T.want.aR = [2.9, -.2, .1]; w.sg.position.set(p.x - .32 - k * 1.2, p.y + 2.35 + k * 1.2 - k * k * 5, Z + .25); w.sg.rotation.z = Math.sin(t * 7) * .1 + k * 5 }),
    says('T', 'I had a SIGN!', 'furious, desperate, voice cracking', { say: 'I had a sign!', feel: .85, loud: 1.2 }, { mood: 'angry', cam: cu(-.03), init: w => { solo(w, 'T', NOW(43)); PINK(w); w.sg = w.add(props.card('HERE!'), .22, 1.3, Z - .35); w.sg.scale.setScalar(.46); w.tk = t => { w.sg.position.y = 1.52 + w.seaY(.5, Z, t) } } }),
    // he has brought his own sign
    says('P', 'It said HERE. I was THERE.', 'patient, friendly, like a gentleman explaining the rules of golf', { say: 'It said here. I was there.', speed: .95, feel: .4 }, { pre: .45, post: .5, sfx: [{ n: 'slide_up', at: 1.15, vol: .6 }], cam: cu(-.03, 1.16, 3.2), init: w => { solo(w, 'P', NOW(43)); w.sg = w.add(props.card('THERE!', '#1f5fa8'), .27, 1, Z - .3); w.sg.scale.setScalar(.42) }, tick: (w, t, s) => { tP(w, t); const k = ease(clamp((t - (s.L[0].end - .75)) / .25)); w.sg.position.y = mix(.3, 1.86, k) + w.seaY(.5, Z, t) } }),
    { ...ride('Next wave: with a lighthouse', w => { PINK(w); light(w) }, (w, t) => w.beam(t * 1.6)), sfx: [{ n: 'airhorn', at: .05, vol: .5 }, { n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }] },
    says('P', 'I saw a light. I followed it.', 'peaceful, enlightened, almost religious', { speed: .92, feel: .4 }, { music: 'sweet', pre: .4, post: .4 , n: NOW(44) }),
    S({ cam: [[.15, 1.75, Z + 4.4], [0, 1.6, Z], 33], push: .12, pre: 2.2, post: 0, min: 2.2, lines: [], sfx: [{ n: 'crickets', at: 0, vol: .8 }, { n: 'squeal', at: .1, vol: .2 }], init: w => { solo(w, 'T', NOW(44)); PINK(w); light(w) }, tick: (w, t) => { tT('tired')(w, t); w.beam(t) } }),
    { meme: 'Then Gary:', music: 'chase', time: 'tag', shadow: 11, cam: RIDE, pre: 2.1, post: 0, min: 2.1, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: 1.35 }], init: w => { set(w); w.k.visible = false; w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose({ aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }, true).mood('dry'); w.T.root.visible = false },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const k = t - 1.3, gx = mix(1.7, .5, clamp(t / 1.3)), px = mix(-1.0, .4, clamp(t / 1.3)); if (k < 0) { w.ride(w.g, w.gb, px, 1.0, Z, t, -.4); w.spongeride(w.G, w.b2, gx, .9, Z + .4, t + 1, -.4) } else { w.spongeride(w.G, w.b2, .5 - k * 1.2, .9, Z + .4, t + 1, -.4); w.g.at(.4 + k * .4, 1.0 + k * 1.5 - k * k * 6, Z, 0); w.g.body.rotation.z = -k * 5; w.g.pose('cheer'); w.g.mood('shock'); w.gb.position.set(.4 + k, .6 + Math.max(0, k * 2 - k * k * 5), Z); w.gb.rotation.z = -k * 6; w.trail(t, .4, .6, Z, 8) } } },
    says('P', 'HEY! You looked right AT me!', 'outraged gentleman, for the first time not jovial', { say: 'Hey! You looked right at me!', feel: .8, loud: 1.2 }, { tick: (w, t) => { tP(w, t); w.g.mood('angry') } , n: 'GARY\n1', up: true }),
    says('G', 'You said you were THERE.', 'bone dry, factual, not sorry at all', { say: 'You said you were there.', speed: .95, feel: .12, loud: .9 }, { pre: .6 , n: 'GARY\n1' }),
    says('P', 'I was HERE!', 'outraged gentleman, helpless', { say: 'I was here!', feel: .85, loud: 1.2 }, { pre: .3, tick: (w, t) => { tP(w, t); w.g.mood('angry') } , n: 'GARY\n1', up: true }),
    says('G', '...Get a sign.', 'bone dry, final, slow', { say: 'Get a sign.', speed: .9, feel: .1, loud: .9 }, { pre: 1.0, post: 1.7, sfx: [{ n: 'vineboom', after: 0, at: .1, vol: .9 }] , n: 'GARY\n1' }),
  ],
}
