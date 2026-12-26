import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { foamie } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, M, B, add, bx, bl, cy, rod, span, hs, mod, canvas, many, stage, eye, pose, reach, mixA, mats, sea, beach, beachTick } from '../web/friend.js'
import { light, life, stands, walks, lies, peel, dale, swing, newBoard, walt, carry, cam, title, hump, amp, mouth, blink, stand } from '../web/duo.js'
// "First time surfing" (Daniel, 26 Dec 2026, 11:05: "Build in similar vibes characters like borat", 16:26: "Yes start filming. But dale should wear kook clothes, a loose wetsuit with holes. Blue sun screen protection all over his face").
// Everybody has taken a friend surfing for the first time, or was that friend. Brody says what everybody says. Dale does exactly what was said. He is never stupid, he is polite and thorough, and at the end he is right.
// Every scene from another side: front, down at his feet, close, from the side, low over the water, long lens to the land, next to him on the wave, from above, out of the kiosk.
Object.assign(TIMES, { tag1: light(['#62b2de', '#e3f0e8'], { sun: '#fff5e0', si: 2.4, hemi: 1.35, dir: [4, 11, 8] }), tag2: light(['#5aaee0', '#dff0ee'], { sun: '#fffaf0', si: 2.45, hemi: 1.4, dir: [-4, 12, 5] }), land1: light(['#5fb1df', '#e6f1e8'], { sun: '#fff6e4', si: 2.4, hemi: 1.4, dir: [3, 11, -8] }) })
const say = (who, text, act, o) => [who, text, { act, ...o }]
const DAY = { near: '#6fd0cc', far: '#2790a6', lite: '#e8faf6', haze: '#a9d6dc' }, WAVE = { deep: '#15707f', mid: '#2ba7a6', glow: '#c4f2dc', foam: '#ffffff', shade: '#b4dde4', flat0: '#3f9fae' }

// ---- parts
const strand = (w, shore, sh = 5) => { const p = w.P = stage(w, sh); w.scene.fog = null; w.bc = beach(w, p, { shore, ...DAY }); w.kb = kevin(1); p.add(w.kb); w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.nb = newBoard(); p.add(w.nb)
  w.le = [0, 1].map(() => { const q = add(p, new T.TorusGeometry(.10, .017, 8, 26), '#ff4d3d'); q.rotation.x = PI / 2; return q }); w.ln = Array.from({ length: 5 }, () => cy(p, .010, .010, 1, '#ff4d3d', 0, 0, 0, 8)); w.le.concat(w.ln).forEach(q => { q.visible = false }) }
const surfWaves = (w, o = {}) => { w.wv = peel(w.P, { H: 2.2, L: 3.4, W: 30, z0: -30, y0: .02, ...WAVE, ...o }); return w.wv }
const clock1 = (w, t) => { beachTick(w.bc, t); swing(w.d, t) }
// the leash: once round BOTH ankles, then to the tail of the board
const foot = (f, k) => f.j['f' + k].getWorldPosition(V(0, 0, 0))
const tied = (w, to) => { const a = foot(w.d, 'L'), b = foot(w.d, 'R'), c = a.clone().lerp(b, .5), r = a.distanceTo(b) / 2 + .105; w.le.forEach((q, i) => { q.visible = true; q.position.set(c.x, c.y + .10 + i * .034, c.z); q.rotation.set(PI / 2, 0, Math.atan2(-(b.z - a.z), b.x - a.x)); q.scale.set(r / .10, 1.12, 1) }); if (to) { const P = i => { const u = i / 5; return c.clone().add(V(0, .12, 0)).lerp(to, u).add(V(0, -.22 * sin(u * PI), 0)) }; w.ln.forEach((q, i) => { q.visible = true; span(q, P(i), P(i + 1)) }) } }
const tail = (b, d = -1.0) => b.localToWorld(V(0, d, 0))
const DL = { n: 4, lid: .13, brow: [.02, .04] }, STR = [[.03, .10, .10, 0], [.03, .10, .10, 0]]                // Dale stands to attention, more or less
const daleS = (w, t, i, o) => { const l = stands(w.d, t, { ...DL, say: [i, 'Z'], rest: STR, sway: .5, ...o }); return l }
const brody = (w, t, i, o) => stands(w.T, t, { n: 1, say: [i, 'T'], lid: .34, ...o })
const splash = (w, n = 260) => { w.dr = many(w.P, n, M('#ffffff', .45, { emissive: '#ffffff', emissiveIntensity: .28 }), 8) }

// the ice cream kiosk. It looks at -z (towards the sea); the counter is at z 0
const sprinkle = ['#ff6f91', '#ffd23c', '#4fc3c7', '#b98cff']
const cone = (s = 1, c = '#fff3d6') => { const g = new T.Group(); cy(g, .052, .008, .17, '#d79b52', 0, 0, 0, 18); for (let i = 0; i < 3; i++) { const q = add(g, new T.TorusGeometry(.044 - i * .003, .004, 6, 18), '#b97b38', 0, .05 - i * .04, 0); q.rotation.x = PI / 2; q.scale.setScalar(1 - i * .25) } bl(g, .068, c, 0, .115, 0, 1, .92, 1); bl(g, .050, c, .004, .185, 0, 1, .9, 1); bl(g, .024, c, .010, .235, 0, .9, 1.3, .9); g.scale.setScalar(s); return g }
const kiosk = p => { const g = new T.Group(); p.add(g); const W = '#fff7ea', R = '#ff6b88'; bx(g, 3.0, 1.02, .08, W, 0, .51, .06); for (let i = 0; i < 10; i++) bx(g, .15, 1.0, .02, i % 2 ? '#ffd9e0' : '#ffb7c5', -1.35 + i * .30, .5, .01); bx(g, 3.24, .07, .42, '#e9c79a', 0, 1.05, .02)
  for (const s of [-1, 1]) { bx(g, .12, 2.5, .12, R, s * 1.46, 1.25, .06); bx(g, .08, 2.5, 1.9, W, s * 1.48, 1.25, 1.0) } g.back = bx(g, 3.0, 2.5, .08, '#f3e2c8', 0, 1.25, 1.95); bx(g, 3.4, .10, 2.3, '#ffffff', 0, 2.54, .95)
  for (let i = 0; i < 11; i++) { const q = bx(g, .30, .02, .86, i % 2 ? '#ffffff' : R, -1.5 + i * .30, 2.33, -.34); q.rotation.x = -.42; const e = bl(g, .15, i % 2 ? '#ffffff' : R, -1.5 + i * .30, 2.15, -.735, 1, .55, .10); e.rotation.x = 0 }
  const sg = g.sign = bx(g, 2.5, .62, .08, '#ffffff', 0, 2.95, .06); const f = add(g, new T.PlaneGeometry(2.44, .56), B('#ffffff', { map: canvas(976, 224, (c, X, Y) => { c.fillStyle = R; c.fillRect(0, 0, X, Y); c.strokeStyle = '#ffffff'; c.lineWidth = 12; c.strokeRect(14, 14, X - 28, Y - 28); c.fillStyle = '#ffffff'; c.font = '150px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ICE CREAM', X / 2, Y / 2 + 8) }) }), 0, 2.95, .012); f.rotation.y = PI
  const big = g.big = cone(5.6); g.add(big); big.position.set(0, 3.72, .35); for (let i = 0; i < 26; i++) { const a = hs(i) * PI * 2, h = hs(i + 5); const q = bx(big, .006, .022, .006, sprinkle[i % 4], cos(a) * .070 * (1 - h * .4), .10 + h * .10, sin(a) * .070 * (1 - h * .4)); q.rotation.set(hs(i + 2) * 3, 0, hs(i + 3) * 3) }
  for (let i = 0; i < 3; i++) { const q = cone(.95, ['#ff9fc0', '#fff3d6', '#8b5a3c'][i]); g.add(q); q.position.set(-.98 + i * .17, 1.19, -.02); cy(g, .045, .045, .05, '#c9d2d6', -.98 + i * .17, 1.11, -.02, 16) } g.bell = new T.Group(); g.add(g.bell); g.bell.position.set(.66, 1.09, -.06); const bh = add(g.bell, new T.SphereGeometry(.075, 24, 12, 0, PI * 2, 0, PI / 2), M('#ffd23c', .25, { metalness: .5 }), 0, .012, 0); cy(g.bell, .085, .085, .014, '#2b2f33', 0, .004, 0); bl(g.bell, .014, '#2b2f33', 0, .092, 0); return g }
// the land behind the beach: dunes, green, nothing else
const dunes = (p, z, s = 1) => { const G = ['#93b35e', '#aabc6c', '#7fa056']; for (let i = 0; i < 26; i++) { const q = add(p, new T.SphereGeometry(1, 20, 12), M(G[i % 3], .95), (i - 13) * 7 + 3 * hs(i), -.4, z + s * (4 + 7 * hs(i + 9))); q.scale.set(8 + 5 * hs(i + 3), 2.4 + 2.6 * hs(i + 5), 5); q.castShadow = false } }
// people on towels
const SUN = [['#c98d62', '#2a1d15', '#ff8a1f', '#4fc3c7'], ['#f1c6a8', '#7a4a2a', '#8a5bd6', '#ffd23c'], ['#8a5a3c', '#17110d', '#19b8ac', '#ff6f91']]
const sunner = (w, k, x, z, yaw) => { const [s, h, c, tw] = SUN[k], f = dude({ skin: s, lid: s, hair: h, suit: c, name: 'S' + k }); w.P.add(f.root); w.temp.push(f.root); bl(f.head, .285, h, 0, .11, -.04, .90, 1.0, .95); const q = bx(w.P, 1.0, .02, 2.2, tw, x, .012, z); q.rotation.y = yaw; const r = bx(w.P, 1.0, .021, .18, '#ffffff', x, .013, z); r.rotation.y = yaw; return { f, x, z, yaw } }
const suns = (s, t, turn, n) => { const l = life(t, { n, shift: 0, lid: .30, K: [[-9, 0], ...turn] }); pose(s.f, { prone: 1, pitch: -PI / 2 + .62, x: s.x, y: .20, z: s.z, yaw: s.yaw, lL: [.55, .10, .35], lR: [.55, .10, .08], aL: [-.75, .30, .10], aR: [-.75, .30, .10], neck: .20, h: [l.h[0] + .20, l.h[1] * 1.3, l.h[2]], lid: l.lid, brow: [.02, .02] }); mouth(s.f, 0) }

// ================= 1: on the sand. The first sentence of every surf lesson
const F0 = w => { strand(w, -4.4); surfWaves(w); w.nb.position.set(1.18, 1.03, -.35); w.nb.rotation.set(-.10, -.16, -.05) }
const t0 = (w, t, i) => { const [a] = i.L; clock1(w, t); w.wv.set(t, -6 + 2.6 * t); cam(w, [.16, 1.62, 6.35 - .12 * t], 850, 34, [.10, 1.1, 0])
  brody(w, t, i, { x: -.50, z: .05, yaw: .34, K: [[-9, .10], [a.start + .55, .28, .26], [a.end + .18, .42, .02]], rest: [[.10, .15, .28, 0], [.12, .34, .55, .1]], talk: [[.72, .26, .55, .1], [.12, .34, .55, .1]], beat: 1.3 }); carry(w.kb, w.T, -1, .96, .10)
  daleS(w, t, i, { x: .46, z: .05, yaw: -.22, K: [[-9, -.55], [a.end + .02, -.10, .52]] }) }
// what he sees: two feet, exactly next to each other
const FX = w => { strand(w, -9, 2); const p = w.P, H = M('#5a9fe8', .5); w.hn = new T.Group(); p.add(w.hn); bl(w.hn, .062, H, 0, 0, 0, .9, 1.1, .7); for (let i = 0; i < 4; i++) bl(w.hn, .021, H, -.036 + i * .024, -.055, .025, 1, 1.5, 1); w.cf = add(p, new T.TorusGeometry(.078, .015, 8, 24), '#c7e23a'); w.cf.rotation.x = PI / 2; w.sv = cy(p, .085, .075, 1, '#353b49', 0, 0, 0, 20); w.lp = add(p, new T.TorusGeometry(.082, .015, 8, 30), '#ff4d3d'); w.st = bx(p, .05, .10, .02, '#c9362a', 0, 0, 0) }
const t1 = (w, t) => { clock1(w, t); w.T.root.visible = false; w.nb.visible = w.kb.visible = false; daleS(w, t, { L: [] }, { x: 0, z: 0, yaw: 0, K: [[-9, 0]], shift: 0 }); w.d.torso.visible = false; cam(w, [.10, .52, 2.35 - .10 * t], 610, 34, [0, .2, 0])
  for (const [k, s] of [['L', 1], ['R', -1]]) { const e = hump(t, k === 'L' ? .42 : .86, k === 'L' ? .56 : 1.0, .10); w.d.j['f' + k].rotation.x = -.40 * e; w.d.j['f' + k].rotation.y = s * .10 * sin(t * 2.4) }
  // his hand with the leash: this one? That one?
  const a = foot(w.d, 'L'), b = foot(w.d, 'R'), k = ramp(t, .36, .60) - .5 * ramp(t, .92, 1.12), x = mix(b.x, a.x, k), lift = .05 * sin(clamp((t - .36) / .24) * PI) + .03 * sin(t * 5), P = V(x, .46 + lift, .26 + .02 * sin(t * 3)); w.hn.position.copy(P); span(w.sv, V(x * .4 - .06, 1.35, .30), P.clone().add(V(0, .07, 0))); w.cf.position.copy(P).add(V(-.004, .10, .0)); w.lp.position.set(P.x, P.y - .145, P.z + .01); w.lp.rotation.set(.10 * sin(t * 6), .35, .12 * sin(t * 5)); w.st.position.set(P.x, P.y - .05, P.z + .03) }
// close: the result of his examination
const t2 = (w, t, i) => { const [a] = i.L; clock1(w, t); w.wv.set(t + 4, 2 + 2.4 * t); cam(w, [.86, 1.62, 3.70 - .05 * t], 985, 34, [.36, 1.35, 0]); daleS(w, t, i, { x: .46, z: .05, yaw: .06, K: [[-9, 0, .50], [a.start - .20, -.62, .02], [a.start + .42, -.35, .30], [a.end - .30, -.62, 0]], beat: .8, talk: [[.62, .22, .62, .1], [.03, .10, .10, 0]] }); brody(w, t, i, { x: -.46, z: -.10, yaw: .50, K: [[-9, .25], [a.end - .05, .30, .26], [a.end + .42, .30, 0]], rest: [[.10, .15, .28, 0], [.12, .34, .55, .1]] }); carry(w.kb, w.T, -1, .96, .10) }

// ================= 2: to the water. He has found a solution: once round both. From the side; the sea is on the right
const hop = (f, t, { x, z, yaw, v0 = 1.75, h = .20, say: sy, ...o }) => { const ph = mod(t * v0, 1), air = clamp((ph - .24) / .62), up = air > 0 && air < 1 ? 4 * air * (1 - air) : 0, sq = 1 - clamp(Math.min(ph, 1 - ph) / .24), l = life(t, { ...DL, n: 4, shift: 0, say: sy, ...o }), k = .10 + .50 * sq + .28 * up; pose(f, { ...l, x, y: 0, z, yaw, lL: [k * .52, -.045, k], lR: [k * .52, -.045, k], aL: [2.62 - .10 * sq, .34, .92 + .22 * sq], aR: [2.62 - .10 * sq, .34, .92 + .22 * sq], t: [.06 + .16 * sq - .05 * up, l.t[1], l.t[2]], h: [l.h[0] - .10 * sq, l.h[1], l.h[2]] }); mouth(f, sy ? amp(sy[0], 'Z', t) : 0); stand(f, up * h); return { up, sq, ph, air } }
const onHead = (w, t, yaw, q) => { const h = w.d.head.getWorldPosition(V(0, 0, 0)); w.nb.position.set(h.x + .06 * sin(yaw), h.y + .455 + .03 * q.up, h.z + .06 * cos(yaw)); w.nb.rotation.set(-PI / 2 + .05 * sin(t * 11) * .6 - .03, yaw + PI, .04 * sin(t * 5.5), 'YXZ') }
const D1 = 1.75, metres = t => { const n = Math.floor(t * D1), ph = t * D1 - n, a = clamp((ph - .24) / .62); return (n + a) * .62 }
const t3 = (w, t, i) => { const [a] = i.L; clock1(w, t); const z = 1.30 - metres(t), zb = 2.05 - 1.06 * t; w.wv.set(t + 7, -2 + 2.4 * t); cam(w, [8.3, 1.50, 1.55 - 1.0 * t], 900, 34, [0, 1.1, 1.50 - 1.0 * t]); swing(w.d, t, .22)
  const q = hop(w.d, t, { x: .15, z, yaw: PI, K: [[-9, 0]] }); onHead(w, t, PI, q); tied(w, tail(w.nb, -1.0))
  walks(w.T, t, { x: -.75, z: zb, yaw: PI, s: 1.02 * t, n: 1, say: [i, 'T'], lid: .34, K: [[-9, .0], [a.start + .05, .40], [a.end + .45, .10]] }); carry(w.kb, w.T, 1, .96, .10) }
// they stop. Through the hole you see what he waxed
const t4 = (w, t, i) => { const [a] = i.L; clock1(w, t); w.wv.set(t + 10, 4 + 2.2 * t); cam(w, [.40, 1.52, 4.55 - .10 * t], 1010, 34, [.14, 1.25, 0])
  stands(w.d, t, { ...DL, x: .46, z: .05, yaw: .10, say: [i, 'Z'], K: [[-9, -.62], [a.start + .50, -.15, .44], [a.end - .30, -.62, .0], [a.end + .75, -.10, .0]], sway: .3, rest: [[2.58, .34, .95, 0], [2.58, .34, .95, 0]] }); onHead(w, t, .10, { up: 0 }); tied(w)
  brody(w, t, i, { x: -.44, z: -.05, yaw: .46, K: [[-9, .34], [a.end + .10, .36, .26], [a.end + .72, -.40, -.02]], lid: mix(.34, .20, ramp(t, a.end, a.end + .3)), rest: [[.10, .15, .28, 0], [.12, .34, .55, .1]] }); carry(w.kb, w.T, -1, .96, .10) }

// ================= 3: in the water, very low. The wave comes. He should paddle
const SW = -.50
const inSea = w => { strand(w, 3.2); w.bc.sand.position.y = -3; surfWaves(w, { H: 1.9, L: 3.2, W: 26, z0: -30 }); splash(w) }
const float1 = (w, t, i, o) => { const l = lies(w.d, w.nb, t, { x: .16, y: .06, z: .2, yaw: .04, pit: 1.02, kick: .08, ...DL, say: [i, 'Z'], ...o }); return l }
const t5 = (w, t, i) => { const [a, b] = i.L; clock1(w, t); w.wv.position.z = mix(-27, -8.5, lin(t, 0, i.dur || 5)); w.wv.set(t + 2, -7 + 1.6 * t, mix(.8, 1, ramp(t, 0, 3))); cam(w, [.24, .70, 4.55 - .06 * t], 960, 34, [.02, .6, 0])
  float1(w, t, i, { K: [[-9, .10], [a.end - .10, -1.05, .06], [b.end + .22, .02]] })
  const wv = hump(t, a.start - .1, a.end + .1, .25), p1 = sin(t * 9); stands(w.T, t, { n: 1, x: -.86, z: -1.55, y: SW - .32, yaw: .22, say: [i, 'T'], lid: mix(.10, .34, ramp(t, a.end, a.end + .4)), brow: [.01, .06], K: [[-9, .15], [a.end + .20, .32, .12], [b.end + .10, .30, .20]], sway: 1.2, rest: [mixA([.35, .55, .60, 0], [1.75 + .55 * p1, .35, .70, 0], wv), mixA([.35, .55, .60, 0], [1.75 - .55 * p1, .35, .70, 0], wv)] }) ; w.kb.visible = false
  w.dr.put(q => { if (q > 60) return; const s = mod(hs(q) + t * 1.4, 1), k = q % 2 ? 1 : -1; return [-.86 + k * (.20 + .25 * hs(q + 3)), .02 + .22 * s * (1 - s) * 4 * hs(q + 5) * wv, -1.45 + .3 * hs(q + 7), .012 + .02 * hs(q + 9)] }) }
// the white water takes him. From the side, he goes towards the land (to the left)
const bore = (w, t, x0, z, k = 1) => w.dr.put(q => { const a = hs(q), b = hs(q + 50), c = mod(hs(q + 20) + t * (1.6 + hs(q + 30)), 1), W = 7; const x = x0 + (a - .5) * W, h = .78 * k * (1 - .35 * Math.abs(a - .5) * 2); return q % 5 ? [x, .02 + h * b ** .8 * (.75 + .25 * sin(t * 9 + q)), z - .55 + .75 * (1 - b) + .12 * sin(t * 7 + q * 2), .13 + .13 * hs(q + 60)] : [x, .1 + h * (.5 + 1.0 * c * (1 - c) * 4 * hs(q + 70)), z + .2 + .9 * c, .02 + .05 * hs(q + 80)] })
const slam = w => { inSea(w); w.dr.removeFromParent(); splash(w, 620) }
const t6 = (w, t, i) => { const [a] = i.L; clock1(w, t); const z = -4 + 3.6 * t, b1 = .05 * sin(t * 13); w.wv.visible = false; bore(w, t, .2, z - .95, ramp(t, -.2, .25)); cam(w, [6.6, 1.25, z + .62], 850, 34, [.2, .75, z + .58 - .20 * t])
  lies(w.d, w.nb, t, { x: .16, y: .16 + b1, z, yaw: 0, pit: .98, kick: .25, roll: .10 * sin(t * 8), ...DL, say: [i, 'Z'], K: [[-9, .0], [a.start + .35, 1.15, .02], [a.end + .02, .10]] }); w.kb.visible = false
  walks(w.T, t, { x: -2.1, z: z - 2.0 - .5 * t, y: -.42, yaw: 0, s: 3.0 * t, n: 1, say: [i, 'T'], lid: .10, brow: [.01, .06], K: [[-9, 1.0]], aL: [2.3 + .4 * sin(t * 12), .45, .35, 0], aR: [2.3 - .4 * sin(t * 12), .45, .35, 0] }) }
// "Stand up." He stands up. The board goes on alone
const shin = w => { strand(w, .9); w.bc.sand.position.y = -.42; surfWaves(w, { z0: -34 }); splash(w, 420) }
const t7 = (w, t, i) => { const [a] = i.L; clock1(w, t); w.wv.set(t + 5, -3 + 2.2 * t); cam(w, [-.10, 1.50, 4.6 - .08 * t], 800, 34, [.06, 1.1, 0]); w.nb.position.set(.92 + .08 * t, .02 + .02 * sin(t * 6), -1.5 + 2.2 * t); w.nb.rotation.set(-PI / 2 + .04 * sin(t * 5), PI + .10 * sin(t * 2) + .12, .05 * sin(t * 6), 'YXZ')
  daleS(w, t, i, { x: .10, z: .1, y: -.40, yaw: 0, sway: .3, K: [[-9, .02, -.03], [a.end + .30, -.55]], lid: .10 }); tied(w); w.kb.visible = false
  const hd = ramp(t, a.end - .15, a.end + .35), A = k => mixA([2.35, .62, 1.95, .1], [.10, .15, .22, 0], hd); stands(w.T, t, { n: 1, x: -1.05, z: -3.1, y: -.85, yaw: .25, lid: mix(.12, .75, hd), K: [[-9, .10], [a.end, .10, .38]], rest: [A(0), A(1)], sway: 1.2 })
  w.dr.put(q => { const s = t + .35 - hs(q) * .55, x = .10 + (hs(q + 3) - .5) * 3.6, f = Math.exp(-t * 1.1); return q % 3 ? [x, -.02 + .05 * hs(q + 9), .9 * hs(q + 5) + 1.9 * t * (.4 + hs(q + 7)) - .9, (.05 + .09 * hs(q + 11)) * f + .012] : s < 0 || s > .8 ? 0 : [.10 + (hs(q + 3) - .5) * (.4 + 1.2 * s), 1.2 * s * (1 + hs(q + 4)) - 2.6 * s * s, .15 + (hs(q + 6) - .3) * s, .014 + .02 * hs(q + 8)] }) }

// ================= 4: the last advice
const t8 = (w, t, i) => { const [a] = i.L; clock1(w, t); w.wv.set(t + 9, 3 + 2.0 * t); cam(w, [.30, 1.42, 4.05 - .12 * t], 1010, 34, [.06, 1.2, 0]); w.nb.visible = w.kb.visible = w.dr.visible = false; const tn = a.end + .28
  daleS(w, t, i, { x: .44, z: .05, y: -.40, yaw: mix(-.42, .02, ramp(t, tn + .1, tn + .7)), sway: .3, K: [[-9, -.50], [a.end - .05, -.50, .10], [tn, .0, .0]], lid: mix(.13, .02, ramp(t, tn + .35, tn + .6)), brow: [.02, mix(.04, .08, ramp(t, tn + .3, tn + .6))] })
  const H = reach(w.T, 'L', .50, .56, .30, 1, [1.1, .5, .5, .1]); brody(w, t, i, { x: -.44, z: 0, y: -.40, yaw: .50, K: [[-9, .10, .30], [a.start - .10, .36], [a.end + .45, .30, .10]], lid: .56, brow: [-.01, .01], rest: [mixA([.3, .3, .5, 0], H, ramp(t, -.1, .35)), [.06, .14, .18, 0]], talk: [H, [.06, .14, .18, 0]], fid: [[-.45, 'R', 'nose', .75]], beat: .5, lean: .05 }) }
// where he wants to go: far away on the land
const LZ = 0, coast = (w, near1 = 0, shore = -17) => { const p = w.P = stage(w, near1 ? 6 : 8); w.scene.fog = null; w.bc = beach(w, p, { shore, ...DAY }); w.ki = kiosk(p); dunes(p, 9); w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.nb = newBoard(); p.add(w.nb); w.kb = kevin(1); p.add(w.kb); w.d.root.visible = w.nb.visible = w.kb.visible = false }
const t9 = (w, t) => { beachTick(w.bc, t); const z = ease(clamp(t / 1.25)); cam(w, [0, 1.45, -33], mix(980, 1040, z), mix(34, 9.2, z), [0, 1.5, 0]); w.ki.big.rotation.y = t * .5 }

// ================= 5: he looks at it. The rest happens by itself
const ocean = w => { const p = w.P = stage(w, 4); w.scene.fog = null; w.se = sea(p, { z0: 40, near: '#5cc4c4', far: '#2b8ea3', lite: '#e6f8f4', haze: '#a9d6dc', d0: 26, d1: 330, rip: .75 }); w.wv = peel(p, { H: 2.9, L: 3.9, W: 24, z0: 0, y0: .03, dir: 1, ...WAVE }); w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.nb = newBoard(); p.add(w.nb); splash(w, 240); w.le = [0, 1].map(() => add(p, new T.TorusGeometry(.10, .017, 8, 26), '#ff4d3d')); w.ln = [] }
const post1 = (f, t, o) => { const l = life(t, { ...DL, n: 4, shift: 0, still: .5, ...o }), b = .05 * sin(t * 2.6); pose(f, { ...l, x: o.x, y: 0, z: o.z, yaw: o.yaw, roll: o.roll || 0, lL: [.04 + b, -.045, .10 + b], lR: [.04 + b, -.045, .10 + b], aL: [.02, .07, .05, 0], aR: [.02, .07, .05, 0], h: [l.h[0], o.hy, .03 * sin(t * 1.7)], lid: .04, brow: [.02, .07] }); mouth(f, o.o || 0); stand(f, o.y) }   // like a post
const spray = (w, u, x, y, z, dir, k = 1) => w.dr.put(q => { const s = mod(hs(q) + u * (1.6 + hs(q + 2)), 1), r = (.014 + .03 * hs(q + 5)) * (1 - s * .6) * k; return [x - dir * (.1 + s * (1.0 + 1.6 * hs(q + 1))) * k, y + 2.0 * s * (1 - s) * (.4 + 1.2 * hs(q + 3)) * k, z + .1 + (hs(q + 7) - .35) * s, r] })
const t10 = (w, t) => { const u = t + 4; w.se.material.uniforms.t.value = t; w.T.root.visible = w.G.root.visible = false; w.wv.set(u, -3 + 3.8 * t); const q = w.wv.at(2.3 + .30 * sin(t * 2.2), .26 + .09 * sin(t * 2.9)); post1(w.d, t, { x: q.x, z: q.z, yaw: PI / 2, y: q.y + .13, hy: -1.42, roll: -.04 + .04 * sin(t * 2.1) }); swing(w.d, t, .5); w.nb.position.set(q.x, q.y + .08, q.z); w.nb.rotation.set(-PI / 2 + .14, PI / 2 + PI, .05 * sin(t * 2.1), 'YXZ'); tied(w); const e = w.wv.at(2.3, .26), k = clamp(t / 2.4) ** 1.5; cam(w, [e.x + mix(3.3, 1.35, k), e.y + mix(.85, 1.75, k), e.z + mix(6.9, 2.75, k)], mix(1120, 1010, k), 38, [e.x + mix(.25, .0, k), e.y + mix(.95, 1.6, k), e.z], mix(-.05, .02, k)); spray(w, u, q.x - .5, q.y + .02, q.z, 1) }
// from above: one straight line
const TOP = `uniform vec3 deep, mid, shal, sand, wet; uniform float zk; void main(){ float x = wp.x, z = wp.z, s = -17. + .5 * sin(x * .35) + .35 * sin(t * 1.4 + x * .2), d = s - z; vec3 c = mix(shal, mid, smoothstep(0., 9., d)); c = mix(c, deep, smoothstep(7., 26., d + 4. * (fb(vec2(x * .12, z * .16)) - .5)));
  c = mix(c, vec3(1.), smoothstep(.55, .78, fb(vec2(x * .8 + t * .2, z * 1.4 - t * .5))) * .30); for (int i = 0; i < 3; i++) { float q = 1.6 + float(i) * 4.2 - mod(t * 1.5, 4.2) + .8 * sin(x * .22 + float(i) * 2.), n = fb(vec2(x * .5 + float(i) * 7., t * .3)); c = mix(c, vec3(1.), smoothstep(.75, .12, abs(d - q)) * smoothstep(.34, .54, n) * .9); }
  float tr = smoothstep(.55, .25, abs(x)) * step(z, zk); vec3 b = mix(sand, wet, smoothstep(-2.6, -.4, d)); b *= .94 + .10 * fb(vec2(x * 1.1, z * 1.1)) + .05 * fb(vec2(x * .2, z * .3)); b = mix(b, b * .80, tr * (.75 + .25 * step(.5, fract(z * .9)))); c = mix(c, vec3(1.), tr * (1. - smoothstep(6., 0., zk - z)) * .0 + smoothstep(.75, .3, abs(x)) * step(z, zk) * .85); c = mix(b, c, smoothstep(-.12, .12, d)); c = mix(c, vec3(1.), smoothstep(.7, .15, abs(d - .2))); gl_FragColor = vec4(c, 1.); }`
const above = w => { const p = w.P = stage(w, 14); w.scene.fog = null; w.gr = add(p, new T.PlaneGeometry(120, 120).rotateX(-PI / 2), mats({ t: 0, deep: '#1d7f94', mid: '#36a9b0', shal: '#93e0d6', sand: '#efd29a', wet: '#cfa96f', zk: -99 }, TOP), 0, 0, 0); w.ki = kiosk(p); w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.nb = newBoard(); p.add(w.nb); splash(w, 200); w.su = [sunner(w, 0, 1.75, -9.6, -.25), sunner(w, 1, -1.9, -6.4, .3), sunner(w, 2, 2.0, -4.6, .15)]
  const um = (x, z, a, b) => { const g = new T.Group(); p.add(g); g.position.set(x, 1.75, z); for (let i = 0; i < 10; i++) { const q = add(g, new T.ConeGeometry(1.15, .42, 3, 1, true, i * PI / 5, PI / 5), M(i % 2 ? a : b, .85, { side: T.DoubleSide }), 0, 0, 0); q.castShadow = true } cy(g, .025, .025, 1.8, '#ffffff', 0, -.9, 0, 8) }; um(3.3, -8.8, '#ff6b88', '#ffffff'); um(-3.4, -5.6, '#4fc3c7', '#ffffff') }
const glide = (w, t, x, z, y = .10, hy = 0) => { post1(w.d, t, { x, z, y: y + .06, yaw: 0, hy, roll: .02 * sin(t * 9) }); w.nb.position.set(x, y, z + .05); w.nb.rotation.set(-PI / 2, PI, 0, 'YXZ'); swing(w.d, t, .4) }
const t11 = (w, t) => { w.T.root.visible = w.G.root.visible = false; const z = -24 + 13.8 * t, U = w.gr.material.uniforms; U.t.value = t; U.zk.value = z; glide(w, t, 0, z); const c = z * .42 - 4.4; w.view([0, 23, c + .02], [0, 0, c], 38); w.focus = [0, 0, c]; w.su.forEach((s, k) => suns(s, t, [[(s.z + 24) / 13.8 - .15, 0]], k + 5))
  w.dr.put(q => { const s = mod(hs(q) + t * (1.6 + hs(q + 2)), 1), k = q % 2 ? 1 : -1, wet = z < -17; return [k * (.25 + s * (.5 + 1.0 * hs(q + 3))), .1 + .8 * s * (1 - s), z - 1.0 - 1.4 * s * hs(q + 5), (wet ? .05 : .018) * (1 - s) * (.6 + hs(q + 7))] }); w.dr.material.color.set(z < -17 ? '#ffffff' : '#f0d6a0') }

// ================= 6: out of the kiosk. He comes straight to us, he never looks anywhere else
const inside = (w, shore = -17) => { coast(w, 1, shore); w.d.root.visible = w.nb.visible = true; w.ki.sign.visible = true; surfWaves(w, { z0: -40, H: 2.6 }); splash(w, 200); w.su = [sunner(w, 0, 1.9, -8.2, PI - .5), sunner(w, 1, -2.1, -6.2, PI + .5)] }
const STOP = 1.58, comes = t => t < STOP ? -25 + (25 - 1.30) * (1 - (1 - t / STOP) ** 1.35) : -1.30
const kcam = (w, t) => cam(w, [.05, 1.36, 1.72 - .02 * t], 985, 38, [0, 1.35, -1.2])
const bellRing = (w, t, at) => { const e = t < at ? 0 : Math.exp(-(t - at) * 3.2); w.ki.bell.rotation.z = .16 * e * sin((t - at) * 46) }
const t12 = (w, t, i) => { const [a] = i.L; w.T.root.visible = w.G.root.visible = false; beachTick(w.bc, t); w.wv.set(t, 3 + 2.2 * t); kcam(w, t); const z = comes(t), hit = t > STOP ? .10 * Math.exp(-(t - STOP) * 6) * sin((t - STOP) * 20) : 0; bellRing(w, t, STOP); w.ki.big.rotation.y = .3
  if (t < STOP + .12) { glide(w, t, 0, z, .10, 0); w.d.body.rotation.x += .16 * ramp(t, STOP - .10, STOP + .04) } else { stands(w.d, t, { ...DL, x: 0, z: z, y: .16, yaw: 0, sway: .25, say: [i, 'Z'], rest: STR, talk: [[.95, .20, 1.30, .1], [.03, .10, .10, 0]], beat: .7, K: [[-9, 0, .0], [a.start - .42, .42, .02], [a.start - .06, -.02, .02], [a.end + .15, .30, .16]], lid: mix(.04, .13, ramp(t, STOP + .1, STOP + .5)) }); swing(w.d, t, .6 * Math.exp(-(t - STOP) * 2)) } w.nb.position.set(0, .10, z + .05 + hit); w.nb.rotation.set(-PI / 2, PI, 0, 'YXZ')
  w.su.forEach((s, k) => { const at = (k ? 1.02 : .88); suns(s, t, [[at, k ? -.9 : .9], [at + .35, k ? .5 : -.5]], k + 5) })
  w.dr.material.color.set(z < -17 ? '#ffffff' : '#f0d6a0'); w.dr.put(q => { if (t > STOP + .4) return; const s = mod(hs(q) + t * (2.2 + hs(q + 2)), 1), k = q % 2 ? 1 : -1, f = 1 - ramp(t, STOP - .1, STOP + .3); return [k * (.28 + s * (.4 + .9 * hs(q + 3))), .06 + (.9 + .5 * hs(q + 8)) * s * (1 - s) * 2 * f, z - .3 - 1.2 * s * hs(q + 5), (z < -17 ? .07 : .022) * (1 - s) * (.6 + hs(q + 7)) * f] }) }

// ================= 7: at the counter, from the side. The teacher has a question
const side = w => { coast(w, 1); w.d.root.visible = w.nb.visible = w.kb.visible = true; w.ki.back.visible = true; w.wa = walt(); w.P.add(w.wa.root); w.temp.push(w.wa.root); cy(w.wa.head, .20, .175, .16, '#ffffff', 0, .33, -.02, 26); bx(w.wa.head, .30, .02, .30, '#ff6b88', 0, .26, -.02).visible = false; w.co = cone(1.15); w.P.add(w.co) }
const licks = (w, t, l, at) => { const h = hump(t, at, at + .5, .22); return h }
const holdCone = (w, f, k = 'L') => { const h = f.j['h' + k].getWorldPosition(V(0, 0, 0)), q = f.root.rotation.y; w.co.position.set(h.x + .03 * sin(q), h.y + .07, h.z + .03 * cos(q)); w.co.rotation.set(.10 * cos(q), 0, -.10 * sin(q)) }
const t13 = (w, t, i) => { const [a, b] = i.L; beachTick(w.bc, t); swing(w.d, t); cam(w, [-.72 + .05 * t, 1.50, -7.4 + .06 * t], 930, 34, [-.68, 1.2, -.75])
  stands(w.wa, t, { n: 7, x: -.58, z: .92, yaw: PI, lid: .42, K: [[-9, .1], [.7, -.45], [b.start, .1], [b.end + .2, -.35]], rest: [[.95, .30, 1.0, .1], [.95, .30, 1.0, .1]] })
  w.nb.position.set(.10, .10, -1.35); w.nb.rotation.set(-PI / 2, PI, 0, 'YXZ'); const lk = hump(t, .05, .42, .2) + hump(t, b.end + .22, b.end + .62, .2), face = [1.42, -.02, 1.62, .1]
  stands(w.d, t, { ...DL, x: .10, z: -1.05, y: .10, yaw: mix(.0, -1.95, ramp(t, a.start + .25, a.start + .95)), sway: .3, say: [i, 'Z'], K: [[-9, -.10, .10], [a.start + .05, -.55, 0], [a.start + .9, .10, 0], [b.end + .12, .0, .12]], rest: [mixA([1.02, .06, 1.35, .1], face, lk), STR[1]], beat: .4 }); holdCone(w, w.d)
  const s = Math.min(t, .62) * 2.5, k = 1 - ramp(t, .42, .72), x = -2.92 + s, pant = .05 * sin(t * 13) * (1 - ramp(t, b.start, b.end)); if (k > .02) walks(w.T, t, { x, z: -1.15, yaw: PI / 2 + .10, s, n: 1, say: [i, 'T'], amt: k, lid: .2, K: [[-9, 0]] }); else stands(w.T, t, { x: -2.92 + .62 * 2.5, z: -1.15, yaw: PI / 2 + .30, n: 1, say: [i, 'T'], lid: mix(.18, .36, ramp(t, b.end, b.end + .3)), brow: [.02, .04], lean: .10 + pant, sway: .8, K: [[-9, 0], [b.end + .28, -1.15, -.06], [b.end + 1.05, -1.15, -.26]], talk: [[.80, .35, .95, .1], [.62, .30, .80, .1]], fid: [[b.start + .2, 'R', 'neck', .9]] }); w.kb.visible = false }

// ================= 8: he tries it himself. Out of the kiosk, Dale in front, far behind him the sea
const last = w => { inside(w, -9.6); w.su.forEach(s => { s.f.root.visible = false }); w.wv.removeFromParent(); w.wv = peel(w.P, { H: 3.4, L: 4.6, W: 26, z0: -14.6, y0: .02, dir: 1, ...WAVE }); w.co = cone(1.15); w.P.add(w.co); w.kb.visible = true; w.T.root.visible = true }
const t14 = (w, t, i) => { const [a] = i.L, F = .98; beachTick(w.bc, t); swing(w.d, t); const pn = ramp(t, a.start - .75, a.start - .10); cam(w, [mix(.08, .30, pn), 1.44, mix(1.78, 1.62, pn)], 930, 38, [mix(-.04, .36, pn), 1.35, -1.2]); w.wv.set(t + 3, -5.5 + 3.4 * t); w.ki.big.rotation.y = .3; w.nb.visible = false
  const lk = hump(t, .10, .48, .2), face = [1.42, -.02, 1.62, .1]; stands(w.d, t, { ...DL, x: .39, z: -1.2, y: .06, yaw: -.08, sway: .3, say: [i, 'Z'], K: [[-9, .0, .10], [F + .18, -2.1, 0], [a.start - .38, 0, .02], [a.end + .1, .10, .05]], rest: [mixA([1.02, .06, 1.35, .1], face, lk), STR[1]], beat: .5 }); holdCone(w, w.d)
  // far away: he rides, he looks at the ice cream, he does not look at the wave
  const s0 = mix(3.6, -.4, ramp(t, .50, F + .12)), q = w.wv.at(s0, mix(.26, .5, ramp(t, .5, F))), fall = ramp(t, F - .12, F + .22), f = w.T, l = life(t, { n: 1, shift: 0, lid: .05 }); f.root.visible = t < F + .30; pose(f, { ...l, x: q.x, y: 0, z: q.z, yaw: PI / 2 - .5, roll: 1.5 * fall, lL: [.35, .30, .55], lR: [-.25, .30, .55], aL: [.3 + 2 * fall, 1.1, .4], aR: [.3 + 2 * fall, 1.2, .4], h: [0, -1.0, 0], lid: .04 }); mouth(f, fall); stand(f, q.y + .12 + .3 * fall); f.root.updateMatrixWorld(true)
  const g = Math.max(0, t - F); w.kb.position.set(q.x + .5 * g, q.y + .10 + 5.2 * g - 6.5 * g * g, q.z + .8 * g); w.kb.rotation.set(-PI / 2 + 5 * g, PI / 2 + PI + 4 * g, 3 * g, 'YXZ'); w.kb.visible = w.kb.position.y > -.6
  w.dr.material.color.set('#ffffff'); w.dr.put(p => { const s = t - F - .25 * hs(p); if (s < 0 || s > 1.1) return; return [q.x + (hs(p + 1) - .5) * 3.4 * (.3 + s), .4 + (3.4 + 3.4 * hs(p + 2)) * s - 5.4 * s * s, q.z + .8 + (hs(p + 3) - .3) * 2 * s, .08 + .13 * hs(p + 4)] }) }

const head = title([['First time'], ['surfing']], 292, 112), none = () => {}   // once he looks where he wants to go, the picture stays free: only the kiosk has a sign
const S = o => ({ music: null, set: 'none', time: 'tag1', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: .2, post: .2, subY: 1590, lines: [], sfx: [], over: head, init: w => { strand(w, -4.4); surfWaves(w) }, ...o })
const Z1 = 'calm, polite, completely serious, states a plain fact, natural, clear', Z2 = 'warm, unhurried, sincere, a little proud, never joking, clear', T2 = 'relaxed, a bit dry, like he says it every day, clear', SH = 'loud, fast, urgent, outdoors, clear'
export default {
  nr: 137, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'I have said this -> oh no, he takes it literally -> he is right',
  hook: '', title: 'First time surfing.', caption: 'He did everything I said.', comment: 'The vanilla was very good. (Dale)', tags: ['#surfing', '#surflesson', '#learntosurf'], tag: '',
  shots: [
    S({ pre: .30, post: .55, init: F0, tick: t0, lines: [say('T', 'Put the leash on your back foot.', T2, { speed: 1, feel: .5 })] }),
    S({ min: 1.10, init: FX, tick: t1 }),
    S({ pre: .55, post: .55, tick: t2, lines: [say('Z', "They're next to each other.", Z1, { speed: 1, feel: .35 })] }),
    S({ pre: .85, post: .75, init: w => { strand(w, -4.4); surfWaves(w) }, tick: t3, lines: [say('T', 'Did you wax?', T2, { speed: 1, feel: .5 })] }),
    S({ pre: .30, post: 1.15, tick: t4, lines: [say('Z', 'Yes. It hurt.', Z1, { speed: 1, feel: .35 })] }),
    S({ time: 'tag2', pre: .35, post: .60, init: inSea, tick: t5, lines: [say('T', 'Paddle! Paddle! Paddle!', SH, { speed: 1, feel: .85 }), say('Z', "I didn't bring one.", Z1, { speed: 1, feel: .35, beat: .42 })] }),
    S({ time: 'tag2', pre: .30, post: .30, init: slam, tick: t6, lines: [say('T', 'Stand up! Stand up!', SH, { speed: 1, feel: .85 })] }),
    S({ time: 'tag2', pre: .60, post: .70, init: shin, tick: t7, lines: [say('Z', "I'm standing.", Z2, { speed: 1, feel: .35 })] }),
    S({ time: 'tag2', pre: .80, post: 1.10, init: shin, tick: t8, lines: [say('T', 'Just look where you want to go.', 'exhausted, flat, almost gives up, clear', { speed: 1, feel: .5 })] }),
    S({ over: none, time: 'land1', min: 1.70, init: w => coast(w), tick: t9 }),
    S({ over: none, time: 'tag2', min: 2.37, init: ocean, tick: t10 }),
    S({ over: none, time: 'tag2', min: 1.58, init: above, tick: t11 }),
    S({ over: none, time: 'tag2', pre: 2.35, post: .55, init: w => inside(w), tick: t12, lines: [say('Z', 'One vanilla, please.', Z2, { speed: 1, feel: .35 })] }),
    S({ over: none, time: 'land1', pre: .95, post: 1.55, init: side, tick: t13, lines: [say('T', 'How did you do that?', 'out of breath, stunned, quiet, natural, clear', { speed: 1, feel: .5 }), say('Z', 'I looked where I wanted to go.', Z2, { speed: 1, feel: .45, beat: .45 })] }),
    S({ over: none, time: 'tag2', pre: 2.45, post: .65, init: last, tick: t14, lines: [say('Z', 'Make it two.', 'dry, kind, turns back to the counter, matter of fact, clear', { speed: 1, feel: .45 })] }),
  ],
}
