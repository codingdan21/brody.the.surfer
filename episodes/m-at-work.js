import { props, T, ball, box, sign, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { linda } from '../web/more.js'
import { slow, stick, sprayInit, burst, ring, sprayDraw, spin } from '../web/fx.js'
// Meme. Surf truth: it fires while you are at work and dies the minute you get there.
// 1 Why send: to the friend who is stuck in the office ("this is us, today"). 2 The meme: "The waves while I work / when I get there" - anyone can refill it.
// 3 Why stay: will he make it in time? 4 Why twice: the last wave rises behind his back and leads straight into the first shot; the duck surfs better than he does.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -12.6
const ride = (w, f, b, x, y, z, yaw, lean, t) => { f.pose('surf'); w.ride(f, b, x, y, z, t, yaw, lean); f.sink = .12; stick(f, b) }
const wave = (w, h = 5.4, z = -15.6) => { w.swell = .14; w.wv = w.add(props.wave(h, 62), 0, 0, z); sprayInit(w) }
const office = (w, time) => { w.flat = 0; const g = w.add(new T.Group()); box(30, .1, 20, '#8f9aa0', 0, -.05, 0, g); box(30, 8, .2, '#dfe5e6', 0, 4, -2.6, g); for (let i = -3; i < 4; i++) box(.05, 8, .05, '#c4cdd0', i * 1.6, 4, -2.48, g)
  box(2.5, .08, .95, '#b98a5a', 0, .78, .6, g); for (const x of [-1.15, 1.15]) box(.08, .78, .85, '#6f7a80', x, .39, .6, g); box(2.2, .5, .05, '#9c7448', 0, .5, 1.0, g)
  w.clock = box(.95, .42, .06, sign(time, .95, .42, '#15181c', '#ff5a3c', 330), .8, 2.35, -2.4, g)
  for (let i = 0; i < 9; i++) { const p = box(.42, .03, .32, i % 2 ? '#ffffff' : '#f3ead2', -.72, .84 + i * .033, .62, g); p.rotation.y = Math.sin(i * 5) * .25 } }
const tie = w => { const g = new T.Group(); box(.07, .3, .02, '#c4281c', 0, -.17, 0, g).rotation.z = .03; box(.075, .06, .035, '#8f1c12', 0, 0, 0, g); g.position.set(0, .5, .15); w.T.torso.add(g); w.temp.push(g) }
export default {
  nr: 122, kind: 'meme', angle: 'relatable', feel: 'envy (everyone is on the wave of the year) -> caught (that is me at my desk) -> hope (he runs) -> the pain every surfer knows, twice',
  tags: ['#surfvswork', '#shouldabeenhere'], title: 'While I was at work', caption: 'Send this to someone who is at work right now. 🌊💼', comment: 'What time do the waves die where you live? 👇',
  shots: [
    { meme: 'The waves while I work:', music: 'surf', time: 'gold', shadow: 13, cam: [[2.7, 1.7, -4.0], [.35, 2.15, Z], 52], pre: .1, post: 1.5, min: 2.9, lines: [['L', 'Best day EVER!', { say: 'Best day ever!', speed: 1.05 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'cheer', at: .9, vol: .5 }],
      init: w => { wave(w); w.L = w.actor(linda(), 0, 0); w.L.mood('proud'); for (const k of ['fL', 'fR']) { w.L.j[k].children.forEach(o => { o.visible = false }); ball(.075, '#f4bda2', 0, -.02, .05, w.L.j[k], .85, .6, 1.7) } w.lb = w.add(props.shortboard(2.0, '#7a4fc9'), 0, 0, 0); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.G.mood('proud'); w.sh = w.add(props.shark(), 0, 0, 0); w.sh.scale.setScalar(.85); w.sb = w.add(props.shortboard(2.3, '#2bb3c0'), 0, 0, 0) },
      tick: (w, t) => { w.wv.position.x = -t * 1.8; w.wv.tick(t); const s = Math.sin(t * 2.4) * .25, d = -t * .25
        ride(w, w.L, w.lb, .75 + d, 1.05 + s * .6, Z + .3, -.5, -s * .7, t); w.L.want.aL = [2.7, .5, .2]; w.L.want.aR = [2.7, .5, .2]
        w.sb.position.set(-.95 + d, 1.35 - s, Z - .3); w.sb.rotation.set(-1.45, 1.2, Math.sin(t * 3) * .1, 'YXZ'); w.sh.position.set(-.95 + d, 1.82 - s, Z - .3); w.sh.rotation.set(0, .1, Math.sin(t * 3) * .12)
        w.spongeride(w.G, w.bb, 1.95 + d, 2.1 + s, Z - .2, t + 1, -.5)
        if (Math.floor(t * 30) % 2) { burst(w, 1.3 + d, 1.0, Z + .2, 6, 2.0, .7, -.3, t); burst(w, -.3 + d, 1.3, Z - .4, 5, 1.8, .7, -.3, t) } sprayDraw(w, t) } },
    { meme: 'Me:', music: 'none', set: 'none', time: 'drinnen', sea: 0, cam: [[.1, 1.65, 5.4], [.1, 1.35, 0], 34], pre: 1.9, post: 0, min: 1.9, lines: [], sfx: [{ n: 'click', every: .5, to: 1.8, vol: .7 }],
      init: w => { office(w, '4:58'); w.T.mood('tired'); tie(w) }, tick: (w, t) => { w.T.at(0, 0, 0, 0); w.T.sink = .34; w.T.want.aL = [.9, .15, .75]; w.T.want.aR = [.9, .15, .75]; w.T.look(t > .7 ? V(.8, 2.35, -1.2) : V(.1, 1.6, 5)) } },
    { meme: 'The waves while I work:', music: 'surf', time: 'gold', shadow: 13, cam: [[2.0, 1.7, -5.4], [.0, 2.5, Z], 46], pre: 2.8, post: 0, min: 2.8, lines: [], sfx: [{ n: 'whoosh', at: .3 }, { n: 'quack', at: 1.1 }, { n: 'cheer', at: 1.5, vol: .5 }], rate: t => t > .7 && t < 2.2 ? .35 : 1,
      init: w => { wave(w, 4.6, -15.0); w.d = w.add(props.duck(), 0, 0, 0); w.d.scale.setScalar(2.7); w.db = w.add(props.shortboard(1.5, '#ff3d8b'), 0, 0, 0) },
      tick: (w, t) => { const tt = slow(t, .7, 2.2, .35); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const a = clamp((tt - .5) / .85), x = mix(1.2, -1.0, clamp(tt / 1.8)), y = a <= 0 ? mix(1.2, 2.0, tt / .5) : a < 1 ? 2.0 + Math.sin(a * Math.PI) * 1.1 : 2.0 - (tt - 1.35) * .8   // the duck does a full rotation. Of course it lands
        w.db.position.set(x, y, Z); w.db.rotation.set(-1.45, 1.35, 0, 'YXZ'); w.d.position.set(x, y + .04, Z); w.d.rotation.set(0, -.75, 0); spin([w.d, w.db], V(x, y + .3, Z), V(0, 0, 1), ease(a) * Math.PI * 2)
        if (a > 0 && !w._u) { w._u = 1; burst(w, x + .3, y, Z, 110, 3.2, .4, -.2, tt) } if (a >= 1 && !w._l) { w._l = 1; ring(w, x, y, Z, 130, 2.8, tt) } if (a <= 0 || a >= 1) burst(w, x + .5, y, Z - .1, 3, 1.8, .7, -.3, tt); sprayDraw(w, tt) } },
    { meme: 'Me:', music: 'chase', set: 'none', time: 'drinnen', sea: 0, cam: [[.1, 1.65, 5.4], [.1, 1.35, 0], 34], pre: 1.9, post: 0, min: 1.9, lines: [], sfx: [{ n: 'bell', at: .1 }, { n: 'whoosh', at: .55 }, { n: 'rustle', at: .7 }],
      init: w => { office(w, '5:00'); w.T.mood('shock'); tie(w); w.k = w.add(kevin(1), -.95, 1.0, -.7); w.pp = []; for (let i = 0; i < 14; i++) { const p = box(.3, .008, .22, '#ffffff', 0, 0, 0, w.add(new T.Group())); p.visible = false; w.pp.push(p) } },
      tick: (w, t) => { const k = Math.max(0, t - .5), x = -k * k * 5.5; w.T.at(x, 0, 0, k > 0 ? -1.4 : 0); w.T.sink = .34 * clamp(1 - k * 5); w.T.walk(k > 0 ? 2.6 : 0); if (k > 0) { w.T.want.aR = [2.6, .2, .1]; w.T.body.rotation.x = .3 }
        if (k > .2) { w.k.position.set(x - .1, 1.75, .25); w.k.rotation.set(0, 0, 1.5) } w.pp.forEach((p, i) => { p.visible = k > .12; const q = Math.max(0, k - .12); p.position.set(-.85 + Math.sin(i * 7) * q * 1.6, .95 + q * (2 + (i % 4) * .5) - q * q * 1.7, .7 + Math.cos(i * 3) * q * .8); p.rotation.set(q * (4 + i % 3), i, q * 5) }) } },
    { meme: 'The waves when I get there:', music: 'none', sea: .25, time: 'grau', cam: [[.15, 2.0, 11.9], [.15, 1.55, 3.6], 37], push: .08, pre: 1.6, post: 1.2, lines: [['G', '...You just missed it.', { say: 'You just missed it.', speed: .86, beat: 0 }]], sfx: [{ n: 'slide', at: .05 }, { n: 'plop', at: .95 }],
      init: w => { w.swell = .003; w.stand(w.G, .95, 3.7, -.5).mood('dry'); w.carry(w.G, props.bodyboard(), 'L'); w.k = w.carry(w.T, kevin(1), 'R'); w.T.mood('proud'); tie(w); w.d = w.put(props.duck(), .3, 2.2, -.2); w.d.scale.setScalar(1.7) },
      tick: (w, t, s) => { const k = ease(clamp(t / .55)); w.stand(w.T, mix(-2.6, -.55, k), 3.9, mix(1.3, .1, k)); w.T.walk(k < 1 ? 2 : 0); w.T.look(t > s.L[0].end + .3 ? V(-.2, 1.7, 11) : t > s.L[0].start ? w.G : V(-.4, 1.2, 10)).mood(t > .9 ? 'shock' : 'proud'); w.G.look(w.T) } },
    { meme: 'The waves when I leave:', music: 'none', sea: .4, time: 'grau', shadow: 13, cam: [[.1, 1.9, 12.4], [.1, 2.15, 3.6], 42], pre: .5, post: 2.4, lines: [['T', '...Maybe tomorrow.', { say: 'Maybe tomorrow.', speed: .86, beat: 0 }]], sfx: [{ n: 'rumble', at: .5, vol: 1 }, { n: 'boom', at: 2.3, vol: .7 }],
      init: w => { w.swell = .02; w.stand(w.G, .95, 3.4, 0).mood('dry'); w.carry(w.G, props.bodyboard(), 'L'); w.k = w.carry(w.T, kevin(1), 'R'); w.T.mood('tired'); tie(w); w.wv = w.add(props.wave(8, 70), 0, -8, -16); w.d = w.put(props.duck(), .3, 3.6, 0); w.d.scale.setScalar(1.7) },
      tick: (w, t) => { w.wv.position.y = mix(-8, 0, ease(clamp((t - .4) / 2.0))); w.wv.position.z = -17 + t * .6; w.wv.tick(t); w.stand(w.T, -.35, 4.2 + t * .4, -.05).walk(.7); w.T.look(V(-.6, .9, 11)); const z = clamp((t - 1.5) / .5); w.stand(w.G, .95, 3.4, mix(0, 2.7, ease(z))); w.d.rotation.y = ease(z) * 3.1 } },
  ],
}
