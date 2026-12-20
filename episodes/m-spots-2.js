import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { linda } from '../web/more.js'
import { slow, stick, sprayInit, burst, ring, sprayDraw, spin } from '../web/fx.js'
// What it's like to surf, part 2. Teahupo'o (the wave sucks the reef dry, the crab owns it), the wave pool (perfect wave,
// Steve charges by the second), surf camp (twelve beginners pop up together and fall like dominoes; Brody gets the last board).
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11.6
const ride = (w, f, b, x, y, z, yaw, lean, t) => { f.pose('surf'); w.ride(f, b, x, y, z, t, yaw, lean); f.sink = .12; stick(f, b) }
export default {
  nr: 33, angle: 'relatable', feel: 'dread (a wave below sea level) -> absurd (the crab owns the reef) -> joy (perfect wave) -> pain (ninety euros) -> slapstick (domino surf camp, Brody last)',
  hook: 'What it\'s like to surf:', tags: ['#teahupoo', '#wavepool', '#surfcamp'], title: 'What it\'s like to surf... part 2', caption: 'Part 2. Which spot is next? 🌊', comment: 'Which spot should be in part 3? 👇',
  shots: [
    { meme: 'Teahupo\'o', music: 'epic', time: 'grau', cam: [[4.2, 1.9, -2.6], [-.4, 1.4, -11], 56], push: .05, pre: 1.2, post: 1.3, lines: [['K', '...I AM the reef.', { say: 'I am the reef.', speed: .82 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'slide', at: .2, vol: .6 }],
      init: w => { w.swell = .12; w.wv = w.add(props.wave(5.2, 70), 0, 0, -17.2); w.wv.scale.z = 1.9; w.wv.traverse(o => { const c = o.geometry?.attributes?.color; if (!c) return; for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * .45, c.getY(i) * .55, c.getZ(i) * .62); c.needsUpdate = true })
        w.reef = []; for (let i = 0; i < 26; i++) { const r = new T.Mesh(new T.DodecahedronGeometry(.35 + Math.random() * .5, 0), new T.MeshStandardMaterial({ color: ['#7a5a3a', '#8e6b45', '#5f4a36', '#b08a5a'][i % 4], roughness: 1, flatShading: true })); r.scale.y = .5; w.add(r, -3.2 + (i % 9) * .8 + Math.random() * .4, -.05, -8.9 - Math.floor(i / 9) * .8 - Math.random() * .3); w.reef.push(r) }
        w.c = w.say.K = w.add(props.crab(), .2, .12, -9.2); w.c.scale.setScalar(2.8); w.T.mood('shock') },
      tick: (w, t) => { w.wv.position.z = -17.2 + t * .25; w.wv.tick(t); w.reef.forEach((r, i) => r.position.y = mix(-.6, .28, ease(clamp(t / 1.0)))); w.c.position.y = mix(-.4, .3, ease(clamp(t / 1.0))); w.c.rotation.y = .7 + Math.sin(t * 1.4) * .2; w.float(w.T, 2.5, -7.6, t, -1.9); w.T.look(w.c.position) } },
    { meme: 'Wave pool', music: 'surf', time: 'drinnen', shadow: 10, cam: [[2.8, 1.7, -5.0], [-.2, 1.6, -12.1], 60], pre: 2.4, post: 0, min: 2.4, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .5 }, { n: 'cheer', at: .6, vol: .4 }],
      init: w => { w.pool(); w.swell = .05; w.wv = w.add(props.wave(2.6, 56), 0, 0, -14.4); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.05); w.T.mood('proud'); sprayInit(w) },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.8, -1.0, clamp(t / 2.4)), y = 1.0 + Math.sin(t * 2.6) * .35, yaw = -.5 + Math.sin(t * 2.6) * .4; ride(w, w.T, w.k, x, y, -12.1, yaw, -Math.sin(t * 2.6) * .3, t); if (Math.floor(t * 30) % 2) burst(w, x + .5, y, -12.2, 5, 1.6, .6, -.3, t); sprayDraw(w, t) } },
    { meme: 'Wave pool', music: 'none', time: 'drinnen', cam: [[-.3, 1.7, 11.2], [-.25, 1.3, 4.3], 34], push: .1, pre: .5, post: 1.6, lines: [['M', 'Nine seconds.', { speed: .9 }], ['M', 'Ninety euros.', { speed: .9, beat: .8 }]], sfx: [{ n: 'ding', at: 2.2 }],
      init: w => { w.pool(); w.ct = w.put(props.counter('WAVE WORLD'), .45, 4.0); const g = w.put(props.gull(), .45, 4.0); g.position.y = 1.07; g.scale.setScalar(1.5); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); g.rotation.y = -.35; w.g = w.say.M = g
        w.stand(w.T, -.85, 4.7, .6).mood('proud'); w.k = w.carry(w.T, kevin(1), 'L') }, tick: (w, t, s) => { w.T.look(w.g.position).mood(t > s.L[1].end ? 'shock' : 'proud'); w.g.rotation.y = -.35 + Math.sin(t * 1.3) * .08 } },
    { meme: 'Surf camp', music: 'surf', time: 'tag', shadow: 13, cam: [[.5, 1.8, -1.0], [.3, .7, -10.2], 62], pre: .6, post: 3.4, lines: [['L', 'And... POP UP!', { say: 'And pop up!', speed: 1.0 }], ['T', '...Amateurs.', { say: 'Amateurs.', speed: .9, beat: 1.7 }]], sfx: [{ n: 'squeal', after: 0, at: .05, vol: .5 }, { n: 'splash', after: 0, at: .9 }, { n: 'splash', after: 0, at: 1.1 }, { n: 'splash', after: 0, at: 1.3 }, { n: 'splash', after: 0, at: 1.5 }, { n: 'bonk', after: 1, at: .55 }, { n: 'big_splash', after: 1, at: .75 }],
      init: w => { w.swell = .06; w.L = w.actor(linda(), -2.4, -7.6, 2.6); w.kids = []; for (let i = 0; i < 9; i++) { const f = w.extra(i, 0, 0, 0); f.fb = w.add(props.shortboard(2.6, '#3fa7d6'), 0, 0, 0); w.kids.push(f) } w.k = w.add(kevin(1), 0, 0, 0); w.T.mood('proud'); sprayInit(w) },
      tick: (w, t, s) => { const up = s.L[0].end - .1, b = s.L[1].end + .4; w.L.look(V(0, 1, -10)); w.L.want.aR = [2.6, .3, .2]
        w.kids.forEach((f, i) => { const x = -2.5 + i * .52, z = -10.6 + (i % 2) * .25, fall = up + .7 + i * .18, k = clamp((t - fall) / .4)
          if (t < up) { w.float(f, x, z, t + i, Math.PI); f.board.visible = false; f.fb.position.set(x, -.02, z - .3); f.fb.rotation.set(-1.52, Math.PI + 1.57, 0, 'YXZ'); return }
          f.pose('surf'); w.ride(f, f.fb, x, .02, z, t, .55, Math.sin(t * 8 + i) * .25); f.sink = .12; stick(f, f.fb); f.mood('shock')
          if (k > 0) { spin([f.root], V(x, 0, z), V(0, 0, 1), -k * 1.5); if (k > .9 && !f._s) { f._s = 1; burst(w, x + .8, 0, z, 30, 1.6, .3, .2, t) } } })
        // Brody: the only one still standing, until the last foam board arrives
        const x = 1.7, k = clamp((t - b) / .5); ride(w, w.T, w.k, x, .02, -9.3, .3, 0, t); w.T.mood(k > 0 ? 'shock' : 'proud')
        const fb = w.kids[8].fb, q = clamp((t - b + .35) / .35); if (q > 0) { fb.position.set(mix(1.66, x, q), .3 + Math.sin(q * Math.PI) * .9, mix(-10.6, -9.3, q)); fb.rotation.set(-1.5 + q * 6, 2.6, q * 4, 'YXZ') }
        if (k > 0) { spin([w.T.root], V(x, 0, -9.3), V(0, 0, 1), -k * 1.55); if (k > .9 && !w._s) { w._s = 1; burst(w, x + .9, 0, -9.3, 60, 2.2, .3, .2, t) } } sprayDraw(w, t) } },
  ],
}
