import { T, TIMES, World, props, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { plate } from '../web/signs.js'
import { M, add, bx, bl, cy, hs, BOARDS, settle, foamie, beginner, teacher, pose, bake, herd, boardGeo } from '../web/school.js'
// "The Secret Spot" (nr 132, studio/brief-secret-spot.md; owner, 24 Dec 2026, 23:31: "start first from a view where you don't see nobody: we got the whole beach for the two of us").
// ONE camera, ONE shot. The two in front hardly move and never turn round. Only the back of the picture changes: 0, 1, 4, 40 on the ridge, 400 down to their shoulders.
// The caption "When he shows you / his secret spot" is laid over the finished film (tools/caption.py, 92, top 246): no face between y 230 and 450.
// We stand in the shallows and look at the land. Picture left is +x. D = distance from the camera.
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI, sin = Math.sin
TIMES.geheim = { sky: ['#1f86de', '#d3f1ff'], fog: '#dff3fb', sun: '#fff1d2', si: 2.8, hemi: 1.2, dir: [13, 25, -17], sea: ['#0f9fb0', '#8fece0'] }

// ================= the place: water in front, a clean dune behind
const ZC = -5.8, CH = 1.5, ZR = 32, FOV = 46, AIM = 3.02   // camera, its height, the ridge, how far up it looks (10 m away)
const soft = (s, k) => (Math.sqrt(s * s + k * k) + s) / 2
const H = (x, z) => .06 * Math.min(z, 12) + .362 * soft(z - 1.5, 2) - .85 * soft(z - ZR, 1.2) + (.32 * sin(x * .3 + .9) + .14 * sin(x * .8 + z * .12)) * ease((z - 9) / 18)
const N = 470, K = 10, NEAR = 150, X1 = .05, Z1 = 7.4   // people, different faces, how many finely modelled, where number 1 stands in the end
const hill = w => { const geo = new T.PlaneGeometry(64, 60, 128, 150).rotateX(-PI / 2).translate(0, 0, 28), a = geo.attributes.position, col = new Float32Array(a.count * 3), A = new T.Color('#b79c78'), B = new T.Color('#fff3dd'), k = new T.Color()
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, H(x, z)); k.copy(A).lerp(B, ease((z + .3 + sin(x * .9) * .5) / 3.4)); col.set([k.r, k.g, k.b], i * 3) } geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.computeVertexNormals()
  const m = w.beach.children[0].material.clone(); m.map = m.map.clone(); m.map.repeat.set(16, 15); m.vertexColors = true; const q = w.add(new T.Mesh(geo, m)); q.receiveShadow = true; q.castShadow = false }

// after "Listen." (seconds after its end): everybody listens, his board has fallen, the teacher shouts, all of them drop
const EAR = .4, FELL = 1.2, SHOUT = 1.95, DROP = SHOUT + .78, CLICK = .62, WATER = .5

// ================= the people. One figure in one pose = one geometry; four poses, the same person each time
const ARMS = [   // arriving, listening (one hand behind the ear), pizza, phone
  i => ({ aL: [.05, .16, .2], aR: [.05, .16, .2] }),
  i => { const e = [1.15, .95, 2.35], o = [.05, .14, .15], l = i % 2; return { aL: l ? e : o, aR: l ? o : e, t: [.1, 0, l ? -.1 : .1], h: [0, 0, l ? -.3 : .3] } },
  i => ({ aL: [.75, .62, .75], aR: [.75, .62, .75], lL: [.62, .5, .95], lR: [.62, .5, .95], t: [.22, 0, 0] }),
  i => ({ aL: i % 3 ? [.05, .16, .2] : [2.15, .12, .75], aR: [2.15, .12, .75] })]
const phone = () => { const g = new T.Group(); bx(g, .19, .36, .03, '#15181c', 0, 0, 0); bx(g, .075, .11, .012, '#39424a', .042, .1, .02); for (const y of [.075, .125]) { const l = cy(g, .02, .02, .012, '#9fd4f2', .042, y, .028, 10); l.rotation.x = PI / 2 } return g }
const person = (i, k, q, skip) => { const f = beginner(i + 1); if (i % 2) bl(f.head, .305, '#ffd21f', 0, .11, -.03, .95, .98, 1); pose(f, { ...ARMS[k](i) }); f.mood(['normal', 'proud', 'normal', 'worried'][i % 4]); settle(f); f.look(null); f.update(0, .01, 0)
  if (k === 2) { f.j.fL.rotation.y = -.75; f.j.fR.rotation.y = .75 } f.root.updateMatrixWorld(true); const h = f.j.hR.getWorldPosition(V(0, 0, 0)); if (k === 3) { const p = phone(); f.root.add(p); p.position.copy(f.root.worldToLocal(h.clone())).add(V(0, .14, .06)) }
  const g = bake(f.root, q, skip); g.computeBoundingBox(); const d = -g.boundingBox.min.y; g.translate(0, d, 0); g.lens = h.add(V(.04, d + .24, .12)); return g }
const places = () => { const P = [], put = (x, z, s = 1) => P.push([x, z, (hs(P.length + 31) - .5) * .3, s * (.95 + hs(P.length + 77) * .13)])
  for (let z = 1.9, r = 0; z < ZR + .4 && P.length < N; z += .8 + z * .014, r++) { const D = z - ZC, W = D * .239 + .5, sp = .84, n = Math.ceil(W * 2 / sp); for (let c = 0; c < n; c++) { const x = (c - (n - 1) / 2) * sp + (r % 2 ? .2 : -.2) + (hs(P.length + 5) - .5) * .22, a = x / D, y = Math.abs(a - .005)
        if (z < Z1 + .5 && y < .078) continue                 // the gap between the two heads belongs to number 1
        if (Math.abs(z - Z1) < 1.5 && Math.abs(x - X1) < 1.0) continue
        if (z > ZR - 2.6 && Math.abs(x - X1) < 1.25) continue   // on the ridge: the teacher
        put(x, z + (hs(P.length + 300) - .5) * .35) } } return P }
const lineUp = i => { if (i < 4) return [[0, 0], [1.5, .1], [-1.45, .2], [2.75, 0]][i]; const c = i - 4, s = c % 2 ? 1 : -1, n = Math.floor(c / 2); return [s * (.75 + (n % 13) * .78 + (n > 12 ? .36 : 0) + hs(i) * .12) + X1, n > 12 ? 1.0 : 0] }   // the forty on the ridge
const crowd = w => { const p = w.add(new T.Group()), F = w.F = places(), n = F.length, far = n - NEAR; w.herds = [0, 1, 2, 3].map(k => { const g1 = Array.from({ length: K }, (_, i) => person(i, k, .42, .012)), g2 = Array.from({ length: K }, (_, i) => person(i, k, .22, .03)); return { a: herd(p, g1, NEAR, { shadow: true }), b: herd(p, g2, far, { shadow: true }), lens: g1.map(g => g.lens) } })
  w.brd = herd(p, [boardGeo(.6, 1.9)], n, { shadow: true, color: i => BOARDS[Math.floor(hs(i * 3 + 2) * 8)] }); w.fl = herd(p, [new T.SphereGeometry(1, 10, 8).toNonIndexed()], n, { mat: new T.MeshBasicMaterial({ color: '#ffffff', fog: false, toneMapped: false }) }); w.state = -9 }
// person i at time t: [x, y, z, yaw, scale, pitch, roll]. q = the four moments
const START = 41
const run = (i, F, t, q) => { const [xf, zf, yaw, s] = F[i], Df = zf - ZC, k0 = i < 39 ? (i < 3 ? q.t4 + i * .1 : q.t40 + hs(i) * .22) : 99, L = i < 39 ? lineUp(i + 1) : null; let x, z, mv = 0
  const S = q.ear - q.t400, lag = S * (i < 39 ? hs(i) * .08 : .06 + (i / F.length) * .42 + hs(i) * .06), dur = S * (.38 + .5 * (1 - Df / 40)), u = clamp((t - q.t400 - lag) / dur), e = u * (2 - u)
  if (L) { if (t < k0) return null; const r = ease((t - k0) / .28), zr = mix(ZR + 4.5, ZR + .1 + L[1] * 1.1, r); x = mix(L[0], xf, e); z = mix(zr, zf, e); mv = r < 1 ? 1 : 0 } else { if (u <= 0) return null; x = mix(xf * (START / Df) * .95, xf, e); z = mix(ZR + 5, zf, e) } if (u > 0 && u < 1) mv = 1
  return [x, H(x, z) + Math.abs(sin(t * 17 + i * 2)) * .12 * mv, z, PI + yaw * (1 - mv), s, 0, sin(t * 17 + i * 2) * .1 * mv] }
const crowdTick = (w, t, q) => { const F = w.F, n = F.length, busy = t > q.t4 - .1 && t < q.ear + .05, st = t < q.ear - .02 ? 0 : t < q.ear + .5 ? 1 : t < q.drop ? 2 : t < q.up ? 3 : t < q.click - .1 ? 4 : 5
  if (!busy && st === w.state && ![1, 5].includes(st)) return; const first = st !== w.state; w.state = st
  const k = i => st === 0 ? 0 : st === 1 ? (t > q.ear + (i / n) * .3 + hs(i + 3) * .12 ? 1 : 0) : st === 2 ? 1 : st === 3 ? 2 : 3
  const P = Array.from({ length: n }, (_, i) => run(i, F, t, q)); w.herds.forEach((h, m) => { const on = st === 1 ? m < 2 : m === k(0); for (const x of [...h.a.L, ...h.b.L]) x.visible = on && t > q.t4 - .1; if (on) { h.a.put(i => k(i) === m ? P[i] : null); h.b.put(i => k(i + NEAR) === m ? P[i + NEAR] : null) } })
  w.brd.L[0].visible = t > q.t4 - .1; w.brd.put(i => { const a = P[i]; if (!a || i % 4 !== 1) return null; const x = a[0] + (hs(i) > .5 ? .43 : -.43), z = a[2] + .12; return [x, a[1] + .98, z, 0, 1, -PI / 2 + .06, a[6]] })
  w.fl.L[0].visible = st === 5; if (st === 5) w.fl.put(i => { const a = P[i], L = w.herds[3].lens[i % K], s = a[4]; if (hs(i + 9) > (t - q.click + .1) / .2) return null; return [a[0] - L.x * s, a[1] + L.y * s, a[2] - L.z * s, 0, .075 + hs(i) * .05] }) }

// ================= everything with a time, from the real voices
const beats = i => { const L = i?.L ?? [], s = (n, d) => L[n]?.start ?? d, e = (n, d) => L[n]?.end ?? d, q = {}; q.show = s(0, .2); q.t1 = Math.max(3.6, e(1, 3.8)); q.soul = s(2, 4.3); q.soulE = e(2, 5.1); q.t4 = q.soul + .22; q.t40 = q.soul + .62; q.lis = s(3, 5.4); q.t400 = q.lis + .1; const le = e(3, 6); q.ear = le + EAR; q.fell = le + FELL; q.tip = q.fell - .42; q.piz = s(4, le + SHOUT); q.drop = le + DROP; q.ask = s(5, 9.2); q.askE = e(5, 10.3); q.no = s(6, 10.6); q.post = s(7, 11.6); q.up = q.post + .3; q.end = e(7, 12.4); q.click = q.end + CLICK; return q }

const BX = .57, GX = -.71, ZD = -1.0
const secret = w => { w.swell = .14; w.shadow = 21; w.T.lively = w.G.lively = false; w.scene.fog.near = 9; w.scene.fog.far = 150; const c = w.clouds, cm = c.children[0].material; cm.toneMapped = false; cm.opacity = 1; c.rotation.y = PI; c.position.set(6, 0, 0); w.temp.push({ removeFromParent() { c.rotation.y = 0; c.position.set(0, 0, 0) } })
  const sea = w.sea; sea.position.set(0, WATER, 2.3); w.temp.push({ removeFromParent() { sea.position.set(0, 0, 0) } })
  hill(w); for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, x = s * (5.4 + hs(i) * 3.4), g = props.grass(10, .8 + hs(i + 3) * .5); g.position.set(x, H(x, ZR - .4), ZR - .4 + hs(i + 9)); w.add(g, x, H(x, ZR - .4) - .05, ZR - .4 + hs(i + 9)) }
  w.kv = kevin(1); w.carry(w.T, w.kv, 'R'); w.bb = props.bodyboard(); w.carry(w.G, w.bb, 'L'); w.T.blinkAt = w.G.blinkAt = 1e9
  const hat = w.G.head.children.find(o => o.type === 'Group' && o.children.length === 2 && o.position.y > .1); hat.rotation.x = -.26; w.temp.push({ removeFromParent() { hat.rotation.x = -.08; w.G.neck.rotation.y = w.T.neck.rotation.y = 0 } })
  const fg = w.fg = new T.Group(); add(fg, new T.CapsuleGeometry(.021, .1, 6, 12), '#f4bda2', -.03, -.13, .005); w.G.j.hR.add(fg); fg.visible = false; w.temp.push(fg)
  crowd(w); const f = w.n1 = beginner(7); const no = plate('1', .34, .34, { bg: '#ffffff', fg: '#10212e' }); no.position.set(0, .34, .19); f.torso.add(no); w.extras.push(f); w.add(f); f.root.scale.setScalar(1); f.blinkAt = 1e9; w.b1 = w.add(foamie(2.1, '#ff5a4a')); w.b1.rotation.order = 'YXZ'
  const E = w.E = teacher(); w.extras.push(E); w.add(E); E.poles.forEach(p => { p.visible = false }); E.root.scale.multiplyScalar(1.35); E.blinkAt = 1e9 }

const secretTick = (w, t, i) => { const q = beats(i), B = w.T, G = w.G; crowdTick(w, t, q)
  // ---- the two in front. They never look back
  B.at(BX, H(BX, ZD), ZD, PI - .1); G.at(GX, H(GX, ZD), ZD, PI + .12); const cam = V(0, CH + .25, ZC), show = t < q.t1 - 1.15
  B.want.aR = [0, .2, .2]; B.want.aL = show ? [-.2, 1.42 + sin(t * 2.2) * .05, .25] : [0, .14, .15]; B.want.t = [0, 0, 0]; B.neck.rotation.y = 0
  if (t < q.t1 - 1.6) B.mood('proud').look(t < q.show + 1.9 ? cam : V(GX, 1.6, ZD - .8)); else if (t < q.lis + .1) { B.moodWant = [.04, .1, 1]; B.want.t = [-.1, 0, 0]; B.look(V(.2, 2.6, ZC)) } else if (t < q.ask) B.mood('proud').look(V(.35, 1.9, ZC)); else if (t < q.askE + .05) B.mood('normal').look(V(-.2, 1.65, ZC)); else if (t < q.no + .75) B.mood('normal').look(cam); else B.mood('worried').look(t < q.post ? V(1.6, 2.3, ZC + 1) : V(.5, .9, ZC + 1))
  G.want.aL = [0, .2, .15]; const fin = t > q.lis - .16 && t < q.drop + .1; w.fg.visible = fin; G.want.aR = fin ? [1.2, .0, 1.85] : [0, .16, .2]; const sl = ease((t - q.ask + .22) / .2)
  G.mood(t > q.show + 2.1 && t < q.lis - .3 ? 'proud' : 'dry').look(sl > 0 ? V(BX, 1.85, ZD - .75) : fin ? V(-.35, 1.9, ZC) : cam); G.neck.rotation.y = -(G.hR?.[1] ?? 0) * .82 * sl   // only his eyes go to Brody
  // ---- number 1: over the ridge, stops, later down into the gap. He stays in the middle
  const f = w.n1, up = ease((t - q.t1) / .34), dn = clamp((t - q.t400) / (q.ear - q.t400) / .85), e = dn * (2 - dn), z = mix(mix(ZR + 4.6, ZR - .1, up), Z1, e), mv = (up > 0 && up < 1) || (dn > 0 && dn < 1) ? 1 : 0, y = H(X1, z), on = t >= q.t1, ear = t > q.ear + .1 && t < q.drop, pz = t >= q.drop && t < q.up, wv = t > q.up + .12
  f.at(X1, y + Math.abs(sin(t * 17)) * .1 * mv, z, PI); f.root.visible = w.b1.visible = on; f.body.rotation.z = sin(t * 17) * .09 * mv; f.pose({ aL: [.12, .34, .75], aR: [.05, .16, .2] })
  if (ear) { f.pose({ aL: [1.15, .95, 2.35], aR: [.05, .14, .15], t: [.08, 0, -.1], h: [0, 0, -.28] }) } if (pz) { f.pose(ARMS[2](0), true); f.sink = .3; f.j.fL.rotation.y = -.75; f.j.fR.rotation.y = .75 } else f.j.fL.rotation.y = f.j.fR.rotation.y = 0
  if (wv) f.pose({ aL: [.05, .16, .2], aR: [2.75, .45 + sin(t * 15) * .32, .3] }); f.mood(wv ? 'proud' : 'normal').look(t > q.tip + .1 && t < q.fell + .35 ? V(X1 - .1, y - .5, z - 2.6) : cam)
  // his board: he lets go of it to put the hand behind the ear. It takes its time, then it falls towards us
  const a = clamp((t - q.tip) / (q.fell - q.tip)) ** 2.4, bn = t > q.fell ? Math.exp(-(t - q.fell) * 11) * Math.abs(sin((t - q.fell) * 22)) * .1 : 0, slope = .347, lean = a * (PI / 2 + slope) - bn, bx0 = X1 - .5, by = H(bx0, z - .1) + .05; w.b1.position.set(bx0, by + Math.cos(lean) * 1.05 + (y > 0 ? Math.abs(sin(t * 17)) * .1 * mv : 0), z - .1 - sin(lean) * 1.05); w.b1.rotation.set(lean, PI, 0)
  // ---- the teacher on the ridge
  const E = w.E, r = ease((t - q.piz + .3) / .25); E.at(X1, H(X1, ZR + .2) - (1 - r) * 4, ZR + .2, PI); E.root.visible = r > 0; const s = t > q.piz + .5; E.pose({ aL: s ? [2.6, .5, .25] : [2.5, .15, .5], aR: s ? [2.6, .5, .25] : [2.5, .15, .5] }); E.mood('proud').look(cam)
  // ---- the camera stands still. It jumps once
  const j = t - q.drop, hop = j > 0 && j < .4 ? Math.exp(-j * 11) * sin(j * 34) * .07 : 0; w.view([0, CH + hop, ZC], [0, AIM + hop * 2.2, ZC + 10], FOV); w.focus = [0, 4, 13]; w.cam.updateMatrixWorld(true) }

const say = (who, text, act, o) => [who, text, { act, ...o }]
export default {
  nr: 132, tight: true, loop: true, kind: 'meme', angle: 'relatable', feel: 'how beautiful -> somebody is there -> oh no, they are listening too -> he posted it',
  hook: '', title: 'The secret spot', tags: ['#secretspot', '#surfschool'],
  caption: 'Send this to the friend who posted it.', comment: 'It has a car park now. (Gary)',
  shots: [{
    id: '1', music: null, time: 'geheim', freecam: true, cam: [[0, CH, ZC], [0, AIM, ZC + 10], FOV], pre: .2, post: .78, push: 0, punch: 0,
    init: w => { secret(w); secretTick(w, 0); [w.T, w.G, w.n1, w.E].forEach(settle) }, tick: secretTick,
    // white only in the last three frames; frame 0 is clear at once
    over: (g, t, i) => { const k = [.45, .85, 1][Math.round((t - i.dur) * 30) + 3]; if (k) { g.save(); g.globalAlpha = k; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 1920); g.restore() } },
    // from "Listen." on: only the sea. Then his board, one thud, one click
    sfx: [{ n: 'plop', after: 3, at: FELL, vol: 1.1 }, { n: 'thud', after: 3, at: DROP, vol: 1.7 }, { n: 'shutter', after: 7, at: CLICK, vol: 1.1 }],
    lines: [
      say('T', "We've got the whole beach to ourselves.", 'an estate agent showing his very best property, hugely proud, beaming, quick, every word clear', { speed: 1.04, feel: .6, loud: 1.05 }),
      say('G', 'Nobody knows this place.', 'bone dry and flat, but quietly pleased, for once he has nothing to complain about', { speed: .98, feel: .2, loud: .92, beat: .22 }),
      say('T', 'Not a soul.', 'eyes closed, breathing in the sea air, blissful and soft, but every word clear', { speed: .98, feel: .5, loud: .95, beat: .5 }),
      say('G', 'Listen.', 'bone dry, hushed, one calm word, a bird watcher who wants everybody to be quiet', { speed: .93, feel: .2, loud: .92, beat: .25 }),
      say('E', 'Everybody, PIZZA!', 'ski instructor shouting a happy order across a whole slope, long, loud, every word clear', { say: 'Everybody, pizza!', speed: 1, feel: .8, loud: 1.2, far: 1, beat: SHOUT }),
      say('G', 'Did you tell anyone?', 'bone dry, quiet, without moving his head, he already knows the answer', { speed: .97, feel: .15, loud: .92, beat: .4 }),
      say('T', 'No.', 'honest and quick, a clear and completely innocent denial', { speed: 1, feel: .5, beat: .28 }),
      say('T', 'I posted it.', 'smaller and quieter, he only understands it while he is saying it, guilty, clearly spoken', { speed: .98, feel: .5, loud: .85, beat: .6 }),
    ],
  }],
}
