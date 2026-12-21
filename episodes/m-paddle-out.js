import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { stick, sprayInit, burst, sprayDraw } from '../web/fx.js'
// Story: "I just want ONE wave." Five waves, five lineup types take them away from Brody: the local drops in ("No."),
// the kook spins across his line, Steve sells wax, Gary explains yesterday. Wave 5: the polite shark says "After you."
// Brody finally rides, the nicest local in the lineup is a shark. Easy to follow: one wave per shot, numbered.
const V = (x, y, z) => new T.Vector3(x, y, z), CAM = [[-2.2, 1.95, -4.1], [.35, .75, -10.0], 52], Z = -10.6
const set = (w, h = 1.7) => { w.swell = .08; w.wv = w.add(props.wave(h, 60), 0, 0, -13.2); w.T.mood('proud'); sprayInit(w) }
const roll = (w, t, go = .5) => { w.wv.position.x = 6 - Math.max(0, t - go) * 3.6; w.wv.tick(t) }
const brody = (w, t, paddle, look) => { w.float(w.T, -.9, -8.4, t, Math.PI + .35); if (paddle) { w.T.want.aL = [Math.sin(t * 11) * 1.3 + .9, .3, .3]; w.T.want.aR = [-Math.sin(t * 11) * 1.3 + .9, -.3, -.3]; w.T.body.rotation.x = .35 } w.T.look(look ?? V(2, 1, -12)) }
const rider = (w, f, b, x, t) => { f.pose('surf'); w.ride(f, b, x, .55, Z, t, -.55 + Math.PI, -.1); f.sink = .12; stick(f, b) }
// the scoreboard, top right, in every shot: the whole plot in one number
const score = n => (g, t) => { const W = g.canvas.width, k = W / 1080; g.save(); g.fillStyle = 'rgba(20,24,28,.82)'; g.beginPath(); g.roundRect(660 * k, 470 * k, 380 * k, 120 * k, 24 * k); g.fill(); g.fillStyle = '#ffffff'; g.font = `800 ${34 * k}px sans-serif`; g.fillText('WAVES CAUGHT', 690 * k, 518 * k); g.font = `900 ${58 * k}px sans-serif`; g.fillStyle = n ? '#4ee07a' : '#ff5a5a'; g.fillText(String(n), 950 * k, 570 * k); g.restore() }
export default {
  nr: 34, angle: 'relatable', feel: 'want (one wave) -> blocked x4, each more absurd -> the shark is the only polite one -> joy',
  hook: 'I just want ONE wave.', tags: ['#lineup', '#surfers', '#dropin'], title: 'I just want ONE wave', caption: 'The nicest local in the lineup. 🦈🤙', comment: 'Who stole YOUR last wave? 👇',
  shots: [
    { music: 'surf', time: 'tag', cam: [[-.9, 1.35, -5.4], [-.9, 1.0, -8.4], 40], push: .06, pre: .3, post: .6, lines: [['T', 'Today, I catch ONE wave.', { speed: 1.0 }]], over: score(0),
      init: w => { w.swell = .07; w.T.mood('proud') }, tick: (w, t) => { w.float(w.T, -.9, -8.4, t, 0); w.T.want.aR = [2.2, -.4, -.3]; w.T.look(V(-.9, 1.35, -5.4)) } },
    { meme: 'Wave 1:', over: score(0), music: 'none', time: 'tag', cam: CAM, pre: 1.6, post: .9, lines: [['P', '...No.', { say: 'No.', speed: .8 }]], sfx: [{ n: 'rumble', at: .3, vol: .5 }, { n: 'whoosh', at: 1.1 }],
      init: w => { set(w); w.p = w.actor(dude({ skin: '#9c6240', lid: '#80492c', hair: '#eeebe2', suit: '#2f7f9e', beard: .34, name: 'P' }), 0, 0); w.p.mood('angry'); w.pb = w.add(props.shortboard(), 0, 0, 0) },
      tick: (w, t) => { roll(w, t); const x = 5.5 - Math.max(0, t - .5) * 3.6; rider(w, w.p, w.pb, x, t); w.p.look(w.T.head.getWorldPosition(V(0, 0, 0))); brody(w, t, t > .4 && t < 1.2, w.p.root.position); if (t > 1.2) w.T.mood('shock'); if (Math.floor(t * 30) % 2) burst(w, x - .5, .55, Z - .2, 5, 1.6, .7, -.3, t); sprayDraw(w, t) } },
    { meme: 'Wave 2:', over: score(0), music: 'surf', time: 'tag', cam: CAM, pre: .5, post: .9, lines: [['C', "I'm SURFING!", { say: 'I am surfing!', speed: 1.05 }]], sfx: [{ n: 'rumble', at: .2, vol: .5 }, { n: 'splash', every: .3, to: 2.4, vol: .3 }],
      init: w => { set(w); w.ki = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#ff8a1f', suit: '#ff3d8b', scale: .8, name: 'C' }), 0, 0); w.ki.mood('proud') },
      tick: (w, t) => { roll(w, t, .3); w.float(w.ki, .5, -9.6, t, t * 3.2); w.ki.want.aL = [Math.sin(t * 14) * 1.4 + .6, .3, .2]; w.ki.want.aR = [-Math.sin(t * 14) * 1.4 + .6, -.3, -.2]; brody(w, t, t < .7, V(.5, 1, -9.6)); if (t > .7) { w.T.want.aL = [1.6, .3, .6]; w.T.want.aR = [1.6, -.3, -.6]; w.T.mood('shock') } if (Math.floor(t * 20) % 3 === 0) burst(w, .5 + Math.sin(t * 14) * .4, .02, -9.6, 5, 1.1, 0, .3, t); sprayDraw(w, t) } },
    { meme: 'Wave 3:', over: score(0), music: 'none', time: 'tag', cam: CAM, pre: .4, post: 1.0, lines: [['M', 'Wax? Ten euros.', { speed: .9 }], ['T', '...NO!', { say: 'No!', speed: 1.0, beat: .6 }]], sfx: [{ n: 'rumble', at: .2, vol: .5 }, { n: 'ding', at: .5, vol: .4 }],
      init: w => { set(w); w.sb = w.add(props.shortboard(1.9, '#2bb3c0'), 0, 0, 0); const g = w.add(props.gull(), 0, 0, 0); g.scale.setScalar(1.5); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); w.g = w.say.M = g; w.wx = w.add(new T.Mesh(new T.BoxGeometry(.16, .09, .12), new T.MeshStandardMaterial({ color: '#ff8a1f' })), 0, 0, 0) },
      tick: (w, t, s) => { roll(w, t, .3); const y = w.seaY(.5, -8.1, t); w.sb.position.set(.5, y - .02, -8.1); w.sb.rotation.set(-1.52, 0, 0, 'YXZ'); w.g.position.set(.5, y + .02, -8.2); w.g.rotation.y = -1.2; w.wx.position.set(.42, y + .32, -7.85); const back = t > s.L[1].start; brody(w, t, false, back ? V(2, 1, -12) : w.g.position); w.T.mood(back ? 'shock' : 'suspicious') } },
    { meme: 'Wave 4:', over: score(0), music: 'none', time: 'tag', cam: CAM, pre: .4, post: 1.6, lines: [['G', 'Yesterday was better.', { speed: .86 }]], sfx: [{ n: 'rumble', at: .2, vol: .5 }],
      init: w => { set(w); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.G.mood('dry') },
      tick: (w, t, s) => { roll(w, t, .3); w.spongeride(w.G, w.bb, .7, w.seaY(.7, -8.0, t) + .02, -8.0, t, -1.3); w.G.body.rotation.x = .9; w.G.look(w.T); const gone = t > s.L[0].end + .3; brody(w, t, false, gone ? V(3, 1, -12) : w.G.root.position); w.T.mood(gone ? 'tired' : 'normal') } },
    { meme: 'Wave 5:', over: score(0), music: 'sweet', time: 'tag', cam: CAM, pre: .7, post: .5, lines: [['S', 'After you.', { speed: .9 }], ['T', '...Really?', { say: 'Really?', speed: .95, beat: .5 }]], sfx: [{ n: 'plop', at: .1 }, { n: 'rumble', at: 1.2, vol: .5 }],
      init: w => { set(w); w.sh = w.say.S = w.add(props.shark(), .5, -1.6, -8.1); w.sh.scale.setScalar(.85) },
      tick: (w, t) => { w.wv.position.x = 6; w.wv.tick(t); w.sh.position.y = mix(-1.6, -.75, ease(clamp(t / .6))) + Math.sin(t * 1.5) * .04; w.sh.rotation.y = -1.1 + Math.sin(t * 1.2) * .1; brody(w, t, false, w.sh.position.clone().setY(.6)); w.T.mood('shock') } },
    { meme: 'Finally:', over: score(1), music: 'epic', time: 'gold', shadow: 13, cam: [[2.4, 2.3, -5.6], [-.3, 1.9, -11], 60], pre: .9, post: .5, lines: [['T', 'THANK YOU, SHARK!', { say: 'Thank you, shark!', speed: 1.05 }], ['S', 'Anytime.', { speed: .9, beat: .4 }]], sfx: [{ n: 'whoosh', at: .1 }, { n: 'cheer', at: .5, vol: .5 }],
      init: w => { set(w, 2.2); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.sh = w.say.S = w.add(props.shark(), -1.3, -.7, -8.8); w.sh.scale.setScalar(.85) },
      tick: (w, t) => { w.wv.position.x = -t * 1.4; w.wv.tick(t); const x = mix(2.0, -1.6, clamp(t / 4)), y = .8 + Math.sin(t * 2.4) * .35, yaw = -.55 + Math.sin(t * 2.4) * .4, f = w.T; f.pose('surf'); w.ride(f, w.k, x, y, Z, t, yaw, -Math.sin(t * 2.4) * .3); f.sink = .12; stick(f, w.k); f.mood('proud'); if (t > 1.2) { f.want.aL = [.2, 2.6, .2] } w.sh.rotation.y = .6; w.sh.position.y = -.7 + Math.sin(t * 1.5) * .04; if (Math.floor(t * 30) % 2) burst(w, x + .5, y, Z - .2, 6, 1.9, .6, -.3, t); sprayDraw(w, t) } },
  ],
}
