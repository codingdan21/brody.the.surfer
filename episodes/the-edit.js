import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// "How it felt" vs "How it looked". Felt: a drop, a cutback with a tsunami of spray, a backflip while the board kickflips
// five times under him, a barrel. Looked: knee high, he stands up, the nose catches, he falls in like a plank.
// Physics: the board is locked to the soles of his feet every frame (stick), except in the air, where it spins on purpose.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -12.6, SINK = .12, G = -9
const slow = (t, a, b, r) => t < a ? t : t < b ? a + (t - a) * r : a + (b - a) * r + (t - b)   // slow motion between a and b (real time)
const big = (w, h = 5.4, z = -15.6) => { w.swell = .14; w.wv = w.add(props.wave(h, 62), 0, 0, z); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.T.mood('proud'); sprayInit(w) }
// the board sits under both soles, its long axis along the line between the feet, nose towards travel
const stick = (f, b, roll = 0, pitch = 0) => { const a = f.j.fL.getWorldPosition(V(0, 0, 0)), c = f.j.fR.getWorldPosition(V(0, 0, 0)), base = f.root.rotation.y + 1.8
  let th = Math.atan2(-(c.x - a.x), -(c.z - a.z)); const d = Math.atan2(Math.sin(th - base), Math.cos(th - base)); if (Math.abs(d) > Math.PI / 2) th += Math.PI
  b.position.set((a.x + c.x) / 2, Math.min(a.y, c.y) - .075, (a.z + c.z) / 2); b.rotation.set(-1.5 + pitch, th, roll, 'YXZ') }
const rider = (w, x, y, yaw, lean, t, roll = 0) => { const f = w.T; f.pose('surf'); w.ride(f, w.k, x, y, Z, t, yaw, lean); f.sink = SINK; stick(f, w.k, roll) }
// big spray: one instanced cloud, every drop flies on its own parabola, so slow motion slows it too
const sprayInit = (w, N = 2600) => { const m = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshStandardMaterial({ color: '#f4fbfb', roughness: .35 }), N); m.castShadow = false; m.frustumCulled = false; m.drops = []; m.n = 0; m.o = new T.Object3D(); w.add(m); w.sp = m; sprayDraw(w, 0) }
const burst = (w, x, y, z, n, pow, dx, dz, tt) => { for (let i = 0; i < n; i++) { const s = pow * (.4 + Math.random()), sp = .55; w.sp.drops[w.sp.n++ % 2600] = { p: [x + (Math.random() - .5) * .7, y, z + (Math.random() - .5) * .5], v: [dx * s + (Math.random() - .5) * sp * pow, pow * (.6 + Math.random() * 1.1), dz * s + (Math.random() - .5) * sp * pow], t0: tt, life: .8 + Math.random() * .7, r: .018 + Math.random() * .05 } } }
const sprayDraw = (w, tt) => { const m = w.sp, o = m.o; for (let i = 0; i < 2600; i++) { const d = m.drops[i], age = d ? tt - d.t0 : -1; if (!d || age < 0 || age > d.life) o.scale.setScalar(0); else { o.position.set(d.p[0] + d.v[0] * age, d.p[1] + d.v[1] * age + .5 * G * age * age, d.p[2] + d.v[2] * age); o.scale.setScalar(d.r * (1 - age / d.life * .6)) } o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true }
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const pair = w => { w.swell = .05; w.stand(w.T, -.55, 4.6, .4).mood('proud'); w.stand(w.G, .65, 4.5, -.1).mood('dry'); w.ph = w.G.hold(props.phone(), 'R'); w.ph.rotation.set(-1.9, 0, 0); w.G.want.aR = [1.5, -.2, .5] }
export default {
  nr: 30, angle: 'relatable', feel: 'awe -> AWE (slow-mo spray) -> absurd SICK (backflip + board spinning) -> awe (barrel) -> hard cut: knee high, plank fall -> laugh, Gary filmed all of it',
  hook: 'How it felt:', tags: ['#howitfelt', '#surfing', '#wipeout'], title: 'How it felt', caption: "“How did I look?” “Like a falling wardrobe.” 🚪🌊", comment: 'Tag the friend who films your "sick waves" 👇',
  shots: [
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[3.8, .9, -4.6], [.3, 4.0, Z], 68], pre: 3.4, post: 0, min: 3.4, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .45 }, { n: 'boom', at: 2.5, vol: .7 }, { n: 'big_splash', at: 2.5 }], rate: t => t > .6 && t < 2.4 ? .3 : 1,
      init: w => big(w, 8.5, -17.4), tick: (w, t) => { const tt = slow(t, .6, 2.4, .3), x = mix(2.4, -.4, clamp(tt / 1.6)); w.wv.position.x = -tt * 2.2; w.wv.tick(tt)   // air drop from the lip of an 8 m wave
        const k = clamp((tt - .45) / .7), y = tt < .45 ? 6.9 : mix(6.9, 1.1, k * k); rider(w, x, y, -.55, -.1, tt); if (k > 0 && k < 1) { w.T.sink = .3; w.T.want.aL = [.2, 2.4, .2]; w.T.want.aR = [.2, 2.4, .2]; w.T.mood('shock') } else w.T.mood('proud')
        if (tt < .45) burst(w, x + .5, y - .1, Z - .2, 4, 1.4, .5, -.3, tt); if (k >= 1 && !w._land) { w._land = 1; burst(w, x, 1.1, Z, 260, 4.5, .3, -.4, tt) } if (k >= 1) burst(w, x + .6, 1.1, Z, 5, 2, .7, -.3, tt); sprayDraw(w, tt) } },
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[.8, 2.9, -3.8], [-.4, 3.9, Z], 68], pre: 4.0, post: 0, min: 4.0, lines: [], sfx: [{ n: 'whoosh', at: .7 }, { n: 'big_splash', at: .8, vol: .8 }, { n: 'boom', at: .9, vol: .5 }, { n: 'gull', at: 2.6 }, { n: 'bonk', at: 2.65 }], rate: t => t > .8 && t < 3.6 ? .25 : 1,
      init: w => { big(w); w.gull = w.add(props.gull(), 0, 0, 0); w.gull.scale.setScalar(2.4) }, tick: (w, t) => { const tt = slow(t, .8, 3.6, .25); w.wv.position.x = -tt * 1.8; w.wv.tick(tt)
        // a 450-degree roundhouse, lying on his rail, hand in the water; the spray goes up 7 m and takes out a gull
        const turn = clamp((tt - .65) / .9), e = ease(turn), R = 1.1, cx = mix(.9, -.6, clamp(tt / .65)), yaw = -.6 + e * Math.PI * 2.5, lean = -Math.sin(turn * Math.PI) * 1.05
        const x = turn > 0 ? cx - R * Math.sin(e * Math.PI * 2.5) : cx, y = 1.3 + (turn > 0 ? R * .55 * (1 - Math.cos(e * Math.PI * 2.5)) : 0)
        rider(w, x, y, yaw, lean, tt, lean * .7); if (turn > .1) { w.T.want.aL = [.2, .2, 1.2]; w.T.want.aR = [.3, 2.2, .2] }
        if (turn > .08 && turn < .95) { const q = Math.floor(tt * 90); if (!w['_c' + q]) { w['_c' + q] = 1; const tail = w.k.localToWorld(V(0, -.8, 0)); burst(w, tail.x, tail.y, tail.z - .2, 30, 6.2, Math.cos(yaw + 1.8) * .7, -.5, tt) } }
        const gt = tt - 1.38, g = w.gull; if (gt < 0) { g.position.set(-3.5 + tt * 2.6, 5.4, Z - .3); g.rotation.set(0, 1.57, Math.sin(tt * 20) * .15) } else { g.position.set(-3.5 + 1.38 * 2.6 + gt * .8, 5.4 + gt * 2 - gt * gt * 7, Z - .3); g.rotation.set(gt * 9, 1.57, gt * 13) }
        sprayDraw(w, tt) } },
    { meme: 'How it felt:', music: 'epic', time: 'gold', shadow: 13, cam: [[3.0, 4.6, -4.6], [-.3, 5.4, Z], 50], pre: 4.2, post: 0, min: 4.2, lines: [], sfx: [{ n: 'whoosh', at: .4 }, { n: 'whoosh', at: 1.2 }, { n: 'whoosh', at: 2.0 }, { n: 'big_splash', at: 3.4 }], rate: t => t > .6 && t < 2.9 ? .28 : 1,
      init: w => big(w), tick: (w, t) => { const tt = slow(t, .6, 2.9, .28); w.wv.position.x = -tt * 1.8; w.wv.tick(tt); const f = w.T, yaw = -.4, x = mix(1.4, -1.6, clamp(tt / 1.9))
        const a = clamp((tt - .4) / 1.1)
        if (tt < .4 || a >= 1) { const y = tt < .4 ? mix(1.6, 3.1, tt / .4) : mix(3.1, 1.6, clamp((tt - 1.5) / .35)); rider(w, x, y, yaw, .05, tt); if (a >= 1 && !w._land) { w._land = 1; burst(w, x, y, Z, 120, 2.6, .2, .4, tt) } }
        else { const cy = 3.1 + 1.0 + Math.sin(a * Math.PI) * 3.4, flip = -ease(a) * Math.PI * 2   // backflip around his middle
          f.pose({ aL: [.6, 1.9, .3], aR: [.6, 1.9, .3], lL: [1.6, .3, 2.2], lR: [1.4, .3, 2.2], t: [.4, 0, 0] }); f.mood('proud'); f.at(0, 0, 0, yaw); f.root.rotation.order = 'YXZ'; f.root.rotation.set(flip, yaw, 0); f.sink = SINK
          const o = V(0, .95 * Math.cos(flip), .95 * Math.sin(flip)).applyAxisAngle(V(0, 1, 0), yaw); f.root.position.set(x - o.x, cy - o.y, Z - o.z)
          w.k.position.set(x, cy - 1.05 - Math.sin(a * Math.PI) * .3, Z); w.k.rotation.set(-1.5, yaw + 1.8 + ease(a) * Math.PI * 2, a * Math.PI * 10, 'YXZ') }   // the board: a 360 and five kickflips
        if (tt < .45 && tt > .3) burst(w, x, 3.0, Z, 25, 2.2, 0, .3, tt); sprayDraw(w, tt) } },
    { meme: 'How it felt:', music: 'epic', set: 'none', time: 'gold', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], pre: 2.8, post: 0, min: 2.8, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .8 }],
      init: w => { w.bar = w.add(props.barrel()); w.kb = w.add(kevin(1), 0, 0, 0); w.kb.scale.setScalar(.75); w.T.mood('proud') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .15, f = w.T; f.pose('surf'); f.at(x, -.76, -.8, .1); f.sink = .25; f.body.rotation.z = .2; f.want.aL = [.9, 1.4, .1]; f.want.aR = [.3, 1.2, .5]; stick(f, w.kb); w.trail(t, x, -.85, -1.5, 5) } },
    { meme: 'How it looked:', music: 'none', time: 'grau', look: 'vlog', cam: [[3.6, 1.3, -3.0], [.1, .5, -11.6], 30], pre: 4.0, post: 0, min: 4.0, lines: [], sfx: [{ n: 'splash', at: .1, vol: .3 }, { n: 'splat', at: 2.35 }, { n: 'plop', at: 2.5 }],
      init: w => { w.swell = .05; w.wv = w.add(props.wave(.5, 30), 0, 0, -12.2); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.T.mood('proud') },
      tick: (w, t) => { w.wv.position.x = -t * .3; w.wv.tick(t); const f = w.T, x = mix(1.0, .1, clamp(t / 1.7)), y = .2, yaw = -.6, k = clamp((t - 1.7) / .65)
        if (k <= 0) { f.pose('surf'); w.ride(f, w.k, x, y, -11.6, t, yaw, Math.sin(t * 9) * .3); f.sink = SINK; f.want.aL = [.4, 1.5 + Math.sin(t * 11) * .9, .1]; f.want.aR = [-.2, 1.5 - Math.sin(t * 10) * .9, .1]; f.mood(t > 1.3 ? 'shock' : 'proud'); stick(f, w.k) }
        else { f.pose('stand'); f.at(x - k * k * .5, y + .03 - k * k * .22, -11.6, yaw); f.root.rotation.order = 'YXZ'; f.root.rotation.set(0, yaw, -k * k * 1.55); f.mood('shock'); w.k.position.set(.1 - k * .05, y - k * .05, -11.6); w.k.rotation.set(-1.5 + k * .35, yaw + 1.8, 0, 'YXZ')   // the nose catches, he falls like a plank
          if (k >= 1 && !w._sp) { w._sp = 1; w.splash(x - .9, y, -11.6, 30, 1.2) } } } },
    { music: 'none', time: 'abend', cam: [[.05, 1.9, 10.6], [.05, 1.45, 4.5], 31], pre: .3, post: .3, lines: [['T', 'Did you film it?', { act: 'out of breath, proud, hopeful', speed: .95 }], ['G', '...Every second.', { act: 'bone dry, enjoying it quietly', say: 'Every second.', speed: .86, beat: .6 }]],
      init: w => pair(w), tick: (w, t, s) => { w.T.look(headOf(w.G)).mood('proud'); w.G.look(t > s.L[0].end + .2 ? V(1.1, 1.9, 9) : V(.75, 1.72, 5.6)) } },
    { music: 'none', time: 'abend', cam: [[-.38, 2.1, 7.0], [-.5, 2.02, 4.6], 30], pre: .15, post: .2, lines: [['T', 'How did I look?', { act: 'smug, sure of a compliment', speed: .95, feel: .6 }]], init: w => pair(w), tick: w => { w.T.mood('proud').look(V(.2, 2.05, 8)) } },
    { music: 'none', time: 'abend', cam: [[.78, 1.95, 6.9], [.65, 1.9, 4.5], 30], pre: .7, post: .5, lines: [['G', 'Like a falling wardrobe.', { act: 'dry, factual, choosing his words carefully', speed: .88, feel: .2, loud: .9 }]], sfx: [{ n: 'rimshot', after: 0, at: .1, vol: .7 }], init: w => pair(w), tick: (w, t) => { w.G.look(t < .5 ? V(.75, 1.72, 5.6) : V(1.1, 1.92, 8)) } },
    { music: 'none', time: 'abend', cam: [[-.38, 2.1, 7.0], [-.5, 2.02, 4.6], 30], push: .1, pre: 1.0, post: .3, lines: [['T', '...A SICK wardrobe?', { act: 'hurt, but still hoping', say: 'A sick wardrobe?', speed: .9, feel: .5, loud: .85 }]], init: w => pair(w), tick: (w, t) => { w.T.mood(t < .9 ? 'tired' : 'worried').look(V(.2, 2.05, 8)) } },
    { music: 'none', time: 'abend', cam: [[.78, 1.95, 6.9], [.65, 1.9, 4.5], 30], push: .06, pre: .6, post: 1.0, lines: [['G', 'A cheap one.', { act: 'bone dry, final verdict', speed: .86, feel: .1, loud: .8 }]], sfx: [{ n: 'vineboom', after: 0, at: .05, vol: .8 }], init: w => pair(w), tick: w => { w.G.look(V(1.1, 1.92, 8)) } },
  ],
}
