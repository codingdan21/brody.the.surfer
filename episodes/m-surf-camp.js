import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { linda } from '../web/more.js'
import { stick, sprayInit, burst, sprayDraw, spin } from '../web/fx.js'
// Surf camp, day 1. On the sand: nine beginners paddle so hard the beach flies away; one is VERY proud ("I AM SO FAST!").
// In the water: "POP UP!", all up at once, then down like dominoes. Brody, the only one standing: "...Amateurs."
// The last foam board knocks him over. Certificates: everybody gets SURFER. Brody gets KOOK.
const V = (x, y, z) => new T.Vector3(x, y, z)
const ride = (w, f, b, x, y, z, yaw, lean, t) => { f.pose('surf'); w.ride(f, b, x, y, z, t, yaw, lean); f.sink = .12; stick(f, b) }
const grid = i => [-1.8 + (i % 3) * 1.8, 3.0 + Math.floor(i / 3) * 1.15]
export default {
  nr: 38, angle: 'relatable', feel: 'absurd effort (sand flying) -> chaos (domino) -> smug -> karma (board to the head) -> humiliation (BEGINNER)',
  hook: 'Surf camp, day 1:', tags: ['#surfcamp', '#beginner', '#surfing'], title: 'Surf camp, day 1', caption: 'Ten out of ten would pop up again. 🏄', comment: 'Tag your surf camp crew 👇',
  shots: [
    { meme: 'Surf camp, day 1:', music: 'chase', time: 'tag', cam: [[5.4, 3.8, 8.8], [-.1, .3, 3.6], 40], pre: .2, post: .7, lines: [['L', 'On the sand first. PADDLE!', { say: 'On the sand first. Paddle!', speed: 1.0 }], ['H', 'I AM SO FAST!', { say: 'I am so fast!', speed: 1.1, beat: .9 }]], sfx: [{ n: 'squeal', after: 0, at: .05, vol: .5 }, { n: 'rustle', after: 0, at: .2 }, { n: 'rustle', after: 0, at: .9 }],
      init: w => { w.swell = .05; w.L = w.actor(linda(), 2.4, 2.7, -1.2); w.kids = []; for (let i = 0; i < 5; i++) { const f = w.extra(i, 0, 0, 0); f.fb = w.add(props.shortboard(2.4, '#3fa7d6'), 0, 0, 0); w.kids.push(f) } w.h = w.actor(dude({ skin: '#e9b48f', lid: '#d39a76', hair: '#3a2a1e', suit: '#ffd23c', beard: .2, name: 'H' }), 0, 0); w.h.mood('proud'); w.h.fb = w.add(props.shortboard(2.4, '#ff8a1f'), 0, 0, 0); w.kids.splice(4, 0, w.h); sprayInit(w, '#e2c690') },
      tick: (w, t, s) => { const go = t > s.L[0].end - .4; w.L.look(V(0, .4, 3.6)); w.L.want.aR = go ? [2.6, .3, .2] : [.4, .1, .2]
        w.kids.forEach((f, i) => { const [x, z] = grid(i); w.stand(f, x, z, Math.PI); f.sink = f.d.leg * 2 + f.d.foot - .2; f.body.rotation.x = -1.45; f.fb.position.set(x, .32, z - .15); f.fb.rotation.set(-1.57, 0, 0); const sp = go ? (f === w.h ? 24 : 15) : 0; f.want.aL = [Math.sin(t * sp + i) * 1.4 + 1.2, .5, .4]; f.want.aR = [-Math.sin(t * sp + i) * 1.4 + 1.2, -.5, -.4]; f.mood(go ? 'shock' : 'normal'); if (go && Math.floor(t * 20 + i) % 3 === 0) burst(w, x + (Math.sin(t * sp) > 0 ? .5 : -.5), .3, z + .2, f === w.h ? 9 : 4, 1.6, 0, .7, t) })
        if (t > s.L[1].start) { w.h.look(V(0, 2.7, 9.8)); w.h.body.rotation.x = -1.1 } sprayDraw(w, t) } },
    { meme: 'In the water:', music: 'surf', time: 'tag', shadow: 13, cam: [[.5, 1.8, -1.0], [.3, .7, -10.2], 62], pre: .6, post: 3.0, lines: [['L', 'And... POP UP!', { say: 'And pop up!', speed: 1.0 }], ['T', '...Amateurs.', { say: 'Amateurs.', speed: .9, beat: 1.7 }]], sfx: [{ n: 'squeal', after: 0, at: .05, vol: .5 }, { n: 'splash', after: 0, at: .9 }, { n: 'splash', after: 0, at: 1.1 }, { n: 'splash', after: 0, at: 1.3 }, { n: 'splash', after: 0, at: 1.5 }, { n: 'bonk', after: 1, at: .55 }, { n: 'big_splash', after: 1, at: .75 }],
      init: w => { w.swell = .06; w.L = w.actor(linda(), -2.4, -7.6, 2.6); w.kids = []; for (let i = 0; i < 9; i++) { const f = w.extra(i, 0, 0, 0); f.fb = w.add(props.shortboard(2.6, '#3fa7d6'), 0, 0, 0); w.kids.push(f) } w.k = w.add(kevin(1), 0, 0, 0); w.T.mood('proud'); sprayInit(w) },
      tick: (w, t, s) => { const up = s.L[0].end - .1, b = s.L[1].end + .4; w.L.look(V(0, 1, -10)); w.L.want.aR = [2.6, .3, .2]
        w.kids.forEach((f, i) => { const x = -2.5 + i * .52, z = -10.6 + (i % 2) * .25, fall = up + .7 + i * .18, k = clamp((t - fall) / .4)
          if (t < up) { w.float(f, x, z, t + i, Math.PI); f.board.visible = false; f.fb.position.set(x, -.02, z - .3); f.fb.rotation.set(-1.52, Math.PI + 1.57, 0, 'YXZ'); return }
          ride(w, f, f.fb, x, .02, z, .55, Math.sin(t * 8 + i) * .25, t); f.mood('shock')
          if (k > 0) { spin([f.root], V(x, 0, z), V(0, 0, 1), -k * 1.5); if (k > .9 && !f._s) { f._s = 1; burst(w, x + .8, 0, z, 30, 1.6, .3, .2, t) } } })
        const x = 1.7, k = clamp((t - b) / .5); ride(w, w.T, w.k, x, .02, -9.3, .3, 0, t); w.T.mood(k > 0 ? 'shock' : 'proud')
        const fb = w.kids[8].fb, q = clamp((t - b + .35) / .35); if (q > 0) { fb.position.set(mix(1.66, x, q), .3 + Math.sin(q * Math.PI) * .9, mix(-10.6, -9.3, q)); fb.rotation.set(-1.5 + q * 6, 2.6, q * 4, 'YXZ') }
        if (k > 0) { spin([w.T.root], V(x, 0, -9.3), V(0, 0, 1), -k * 1.55); if (k > .9 && !w._s) { w._s = 1; burst(w, x + .9, 0, -9.3, 60, 2.2, .3, .2, t) } } sprayDraw(w, t) } },
    { meme: 'Certificates:', music: 'sweet', time: 'abend', cam: [[.1, 1.9, 11.4], [.1, 1.3, 4.2], 36], push: .08, pre: .3, post: 2.0, lines: [['L', 'Congratulations, everybody!', { speed: .95 }]], sfx: [{ n: 'cheer', at: .9 }],
      init: w => { w.swell = .05; w.L = w.actor(linda(), 1.8, 4.0, -.7); w.kids = []; for (let i = 0; i < 4; i++) { const f = w.extra(i, 0, 0, 0); f.cd = w.add(props.card('SURFER', '#1f7a4c'), 0, 0, 0); w.kids.push(f) } w.stand(w.T, -.35, 4.85, .05).mood('tired'); w.T.cd = w.add(props.card('KOOK'), -.3, 1.22, 5.15); w.bump = w.T.head.add(new T.Mesh(new T.SphereGeometry(.06, 12, 10), new T.MeshStandardMaterial({ color: '#e8483f' }))) },
      tick: (w, t, s) => { [[-1.9, 4.1], [-1.15, 3.6], [.55, 3.6], [1.1, 4.3]].forEach(([x, z], i) => { const f = w.kids[i]; w.stand(f, x, z, x < 0 ? .4 : -.4); const j = Math.abs(Math.sin(t * 6 + i)) * .18; f.root.position.y += j; f.want.aR = [2.0, -.2, .2]; f.want.aL = [2.0, .2, -.2]; f.cd.position.set(x, 1.5 + j, z + .3); f.mood('proud') }); w.L.look(w.T)
        w.T.want.aR = [1.0, -.3, .6]; w.T.want.aL = [1.0, .3, -.6]; const end = s.L[0].end; w.T.look(t < end + .6 ? w.T.cd.getWorldPosition(V(0, 0, 0)) : V(.1, 1.9, 11)).mood(t > end + .6 ? 'tired' : 'suspicious') } },
  ],
}
