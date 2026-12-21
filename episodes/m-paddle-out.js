import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { kid } from '../web/more.js'
import { sprayInit, burst, sprayDraw } from '../web/fx.js'
// POV: you paddle out. One beat per lineup type, straight into the lens: the local ("No."), the kook (sitting backwards,
// paddling hard, going nowhere), Steve selling wax on a surfboard, Gary ("Yesterday was better."), the polite shark ("After you.").
// Then the set wave comes... and the shark takes it. Brody: "...Fair."
const V = (x, y, z) => new T.Vector3(x, y, z), POV = [[.05, .55, -5.6], [0, .75, -9.4], 40], POV2 = [[-.05, .62, -5.9], [0, .78, -9.4], 40]
const face = (w, f, x = 0, z = -8.6) => { w.float(f, x, z, w.t ?? 0, 0) }   // sitting on the board, looking into the lens
export default {
  nr: 34, angle: 'relatable', feel: 'recognition x5 (every lineup has them) -> anticipation (the set) -> absurd payoff: the shark gets the wave',
  hook: 'POV: you paddle out', tags: ['#lineup', '#surfers', '#pov'], title: 'POV: you paddle out', caption: 'Every. Single. Lineup. 🏄‍♂️', comment: 'Which one are you? 👇',
  shots: [
    { meme: 'The local', music: 'none', time: 'tag', cam: POV, cam2: POV2, pre: .9, post: .9, lines: [['P', '...No.', { say: 'No.', speed: .8 }]], sfx: [{ n: 'splash', at: .1, vol: .3 }],
      init: w => { w.swell = .08; w.p = w.actor(dude({ skin: '#9c6240', lid: '#80492c', hair: '#eeebe2', suit: '#2f7f9e', beard: .34, name: 'P' }), 0, 0); w.p.mood('angry') }, tick: (w, t) => { w.float(w.p, 0, -8.6, t, t < .5 ? Math.PI * .5 : mix(Math.PI * .5, 0, ease(clamp((t - .5) / .4)))); w.p.look(V(0, .6, -5.6)) } },
    { meme: 'The kook', music: 'surf', time: 'tag', cam: POV, cam2: POV2, pre: .4, post: 1.0, lines: [['C', 'I\'m surfing!', { speed: 1.05 }]], sfx: [{ n: 'splash', every: .35, to: 2.6, vol: .3 }],
      init: w => { w.swell = .08; w.ki = w.actor(dude({ skin: '#f6cdb8', lid: '#e2ac93', hair: '#ff8a1f', suit: '#ff3d8b', scale: .8, name: 'C' }), 0, 0); w.ki.mood('proud'); w.fb = w.add(props.shortboard(2.8, '#ff8a1f'), 0, 0, 0); sprayInit(w) },
      tick: (w, t) => { const y = w.seaY(0, -8.6, t); w.fb.visible = false; w.float(w.ki, 0, -8.6, t, t * 2.4); w.ki.want.aL = [Math.sin(t * 14) * 1.4 + .6, .3, .2]; w.ki.want.aR = [-Math.sin(t * 14) * 1.4 + .6, -.3, -.2]; w.ki.look(V(0, .6, -5.6)); if (Math.floor(t * 20) % 3 === 0) burst(w, Math.sin(t * 14) > 0 ? .4 : -.4, y, -8.6, 5, 1.1, 0, -.3, t); sprayDraw(w, t) } },
    { meme: 'The businessman', music: 'none', time: 'tag', cam: POV, cam2: POV2, pre: .4, post: 1.0, lines: [['M', 'Wax. Ten euros.', { speed: .9 }]], sfx: [{ n: 'ding', at: .2, vol: .5 }],
      init: w => { w.swell = .08; w.sb = w.add(props.shortboard(1.9, '#2bb3c0'), 0, 0, 0); const g = w.add(props.gull(), 0, 0, 0); g.scale.setScalar(1.5); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); w.g = w.say.M = g
        w.wx = []; for (let i = 0; i < 3; i++) { const b = new T.Mesh(new T.BoxGeometry(.16, .09, .12), new T.MeshStandardMaterial({ color: ['#ff8a1f', '#ffd23c', '#ff3d8b'][i], roughness: .6 })); w.add(b, 0, 0, 0); w.wx.push(b) } },
      tick: (w, t) => { const y = w.seaY(0, -8.6, t); w.sb.position.set(0, y - .02, -8.6); w.sb.rotation.set(-1.52, Math.PI / 2, 0, 'YXZ'); w.g.position.set(-.25, y + .02, -8.6); w.g.rotation.y = .25; w.wx.forEach((b, i) => b.position.set(.15 + i * .2, y + .07, -8.6)) } },
    { meme: 'The guy who was here yesterday', music: 'none', time: 'tag', cam: POV, cam2: POV2, pre: .4, post: 1.0, lines: [['G', 'Yesterday was better.', { speed: .86 }]],
      init: w => { w.swell = .05; w.G.mood('dry'); w.bb = w.add(props.bodyboard(), 0, 0, 0) }, tick: (w, t) => { const y = w.seaY(0, -8.6, t); w.spongeride(w.G, w.bb, 0, y + .02, -8.6, t, 0); w.G.body.rotation.x = .9; w.G.look(V(0, .6, -5.6)) } },
    { meme: 'The polite one', music: 'none', time: 'tag', cam: POV, cam2: POV2, pre: .8, post: 1.0, lines: [['S', 'After you.', { speed: .9 }]], sfx: [{ n: 'plop', at: .1 }],
      init: w => { w.swell = .08; w.sh = w.say.S = w.add(props.shark(), 0, -1.6, -9.2) }, tick: (w, t) => { w.sh.position.y = mix(-1.6, -.85, ease(clamp(t / .6))) + Math.sin(t * 1.5) * .04; w.sh.rotation.y = Math.sin(t * .9) * .1 } },
    { meme: 'The set', music: 'epic', time: 'tag', shadow: 13, cam: [[.7, 1.5, -5.2], [-.1, 1.95, -12], 54], pre: 2.8, post: 1.3, lines: [['T', '...Fair.', { say: 'Fair.', speed: .85 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .9 }, { n: 'cheer', at: 1.0, vol: .4 }],
      init: w => { w.swell = .12; w.wv = w.add(props.wave(3.0, 60), 0, 0, -14.6); w.sb = w.add(kevin(1), 0, 0, 0); w.sb.scale.setScalar(1.3); w.sh = w.say.S = w.add(props.shark(), 0, 0, 0); w.sh.scale.setScalar(1.0); w.T.mood('proud'); sprayInit(w) },
      tick: (w, t) => { w.wv.position.x = -t * 1.6; w.wv.tick(t); const k = clamp((t - .7) / 2.4), x = mix(1.7, -.85, k), y = .9 + Math.sin(k * Math.PI * 2) * .5   // the shark rides it, standing, fin up
        w.sb.position.set(x, y, -12.2); w.sb.rotation.set(-1.45, 1.2, Math.sin(t * 3) * .1, 'YXZ'); w.sh.position.set(x, y + .52, -12.2); w.sh.rotation.set(0, -.9 + Math.sin(t * 3) * .2, Math.sin(t * 3) * .15); if (Math.floor(t * 30) % 2) burst(w, x + .5, y, -12.3, 6, 1.8, .7, -.3, t)
        sprayDraw(w, t) } },
  ],
}
