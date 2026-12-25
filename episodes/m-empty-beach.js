import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { beginner, bake, herd, boardGeo, foamie, wet, BOARDS } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, M, B, add, bx, bl, cy, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, DRY, mats, sea } from '../web/friend.js'
// "Two miles of empty beach" (Daniel, 25 Dec 2026, 20:51: "It's the humor but rental is more relevant for people that lend boards. Do another situation", 20:52: "Yes great. Produce for tonight").
// An empty bay, and one man sits down right next to you. Humour: studio/humour.md. Nobody needs to know anybody: Brody wants to be alone, Dale is happy, that is all.
// One camera, one idea: the picture stays still and fills up. Only at the very end do we see it from above.
const L = (sky, o) => ({ sky, fog: sky[1], sun: '#fff4dc', si: 2.4, hemi: 1.3, dir: [5, 10, 9], sea: ['#1d7f8f', '#7fd0cb'], ...o })
Object.assign(TIMES, { morgen: L(['#6fb7da', '#e3eee6'], { sun: '#fff6e2', si: 2.2, hemi: 1.4, dir: [4, 11, 8] }) })
const amp = (i, who, t) => { for (const l of i.L) if (l.who === who) { const e = l.env[Math.floor((t - l.start) * 30)]; if (t >= l.start && e) return clamp(e * 1.05) } return 0 }
const mouth = (f, o) => { f.hole.scale.set(mix(1, .85, o), mix(.06, .85, o), .35); f.lips.scale.set(mix(1, .86, o), mix(.1, .88, o), 1); f.tongue.visible = o > .25; f.tongue.position.y = -.03 * o }
const blink = (t, ...at) => at.reduce((a, b) => a + sin(clamp((t - b) / .2) * PI), 0)
const seat = f => f.d.leg * 2 + f.d.foot
const SITL = { lL: [1.18, .55, 1.25], lR: [1.18, .55, 1.25] }
const LAY = { prone: 1, pitch: 1.27, aL: [1.9, .3, .95, .3], aR: [1.9, .3, .95, .3], neck: -.85 }
const lie = (f, bd, { x, y, z, yaw, u = 0, h = [-.26, 0, 0], eye: e = [0, 0], lid = .42, kick = .1, brow = [-.01, 0], pit = 1.27 }) => { const ar = [pit < 1.2 ? 1.62 : 1.9, .3, pit < 1.2 ? 1.15 : .95, .3]; const fw = V(sin(yaw), 0, cos(yaw)); pose(f, { ...LAY, pitch: pit, neck: -.85 * pit / 1.27, aL: ar, aR: ar, x, y: y + .16, z, yaw, lL: [-.12, .12, .25 + kick * sin(u * 7)], lR: [-.12, .12, .25 - kick * sin(u * 7)], h, eye: e, lid, brow }); bd.position.set(x + fw.x * .42, y - .01, z + fw.z * .42); bd.rotation.set(-PI / 2 - .05, yaw + PI, 0, 'YXZ') }
const sponge = (s = [1.25, 1.12, 1.2]) => { const b = props.bodyboard(); b.scale.set(...s); return b }

// ---- the wave
const FACE = `uniform float H, run; uniform vec3 deep, mid, glow, foam; void main(){ float h = clamp(wp.y / H, 0., 1.), x = wp.x + run, z = wp.z, c = wp.y - z * .55;
  float s1 = fb(vec2(x * .5, (c - t * 1.1) * .9 + 3.)), s2 = fb(vec2(x * 1.9 + c * .4, (c - t * 1.5) * 2.4)), s3 = fb(vec2(x * 5.5 + c * 2., (c - t * 1.9) * 4.6));
  vec3 w = mix(deep, mid, smoothstep(.0, .7, h + (s1 - .5) * .7)); w = mix(w, glow, smoothstep(.45, 1., h + (s2 - .5) * .4) * .85); w = mix(w, foam, smoothstep(.60, .74, s2) * .42 + smoothstep(.65, .74, s3) * .28); w = mix(w, foam, smoothstep(.9, 1., h + (s2 - .5) * .12) * .8); gl_FragColor = vec4(w, 1.); }`
const surf = (p, { H = 3.6, L = 6.4, W = 15, pow = 1.9, z0 = 0, foot = 26, deep = '#2f6468', mid = '#c98d4e', glow = '#ffe9ae', foam = '#fffbea' } = {}) => { const NX = 90, NZ = 90, g = new T.PlaneGeometry(1, 1, NX, NZ), P = g.attributes.position, o = new T.Group(); p.add(o); o.position.z = z0
  o.y = (x, z) => { const e = 1 - .22 * clamp(Math.abs(x) / 14) ** 2 + .02 * sin(x * .9); return H * e * (z < 0 ? Math.exp(-((z / 1.2) ** 2)) : z < L ? (1 - z / L) ** pow : 0) }
  for (let i = 0; i < P.count; i++) { const x = mix(-W, W, (i % (NX + 1)) / NX), v = Math.floor(i / (NX + 1)) / NZ, z = v < .12 ? mix(-4, 0, v / .12) : v < .72 ? mix(0, L, (v - .12) / .6) : mix(L, L + foot, ((v - .72) / .28) ** 1.6); P.setXYZ(i, x, o.y(x, z), z) } g.computeVertexNormals()
  o.m = add(o, g, mats({ t: 0, H, run: 0, deep, mid, glow, foam }, FACE)); o.m.frustumCulled = false; const U = o.m.material.uniforms; o.lip = many(o, 210, M(foam, .9, { emissive: '#e8a860', emissiveIntensity: .45 }), 12)
  o.set = (t, run = 0) => { U.t.value = t; U.run.value = run; o.lip.put(i => { const x = mix(-W * .66, W * .66, (i + .5) / 210), r = (.09 + .13 * hs(i)) * H / 3.6; return [x, o.y(x, 0) + .02 + .05 * sin(i * 3 + t * 9), .12 + .22 * hs(i + 3) + .05 * sin(i + t * 7), r * 1.25, r * .8, r] }) }; return o }

// ---- Dale. Farmer from Nebraska, first time at the sea. Checked shirt, cap, brand-new board with the price tag still on it
const plaid = () => { const t = canvas(256, 256, (g, W, H) => { g.fillStyle = '#c23a2e'; g.fillRect(0, 0, W, H); for (const [c, a, w, o] of [['#3a1512', .55, 38, 0], ['#f3e2c8', .5, 7, 58]]) { g.fillStyle = c; g.globalAlpha = a; for (let i = 0; i < 2; i++) { g.fillRect(i * 128 + o, 0, w, H); g.fillRect(0, i * 128 + o, W, w) } } g.globalAlpha = 1 }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(2, 1.5); return t }
const dale = () => { const f = dude({ skin: '#f0ae90', lid: '#d8907a', hair: '#a08458', brow: '#8d7348', suit: '#34507c', bald: true, name: 'Z' }); wet(f, '#c23a2e'); const m = M('#ffffff', .85, { map: plaid() }); f.torso.children[0].material = m; for (const k of ['aL', 'aR']) f.j[k].children.forEach(o => { if (o.isMesh) o.material = m }); const sk = M('#f0ae90', .7); for (const k of ['eL', 'eR']) f.j[k].children.forEach(o => { if (o.isMesh) o.material = sk })
  const C = M('#2f7d4a', .8); const c = add(f.head, new T.SphereGeometry(.315, 36, 20, 0, PI * 2, 0, PI * .5), C, 0, .165, -.035); c.scale.set(.93, .92, .98); c.rotation.x = -.10; const b = add(f.head, new T.CylinderGeometry(.2, .2, .022, 36), C, 0, .215, .25); b.scale.set(1.15, 1, .95); b.rotation.x = -.16; bl(f.head, .03, C, 0, .46, -.06); const p = bl(f.head, .08, '#ffd84a', 0, .325, .195, 1.15, .85, .35); p.rotation.x = -.62
  for (const s of [-1, 1]) bl(f.head, .062, '#ef8f78', s * .155, -.075, .225, 1, .8, .5)
  const q = f.lips.position, sm = f.sm = add(f.lips.parent, new T.TorusGeometry(.098, .013, 10, 30, PI * .72), '#8f322d', q.x, q.y + .052, q.z + .012); sm.rotation.z = PI + PI * .14; sm.scale.y = .8; return f }
const tagT = () => canvas(256, 160, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#e8483f'; g.fillRect(0, 0, W, 46); g.font = '800 40px Fredoka'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('NEW', W / 2, 37); g.fillStyle = '#10212e'; g.font = '800 78px Fredoka'; g.fillText('$99', W / 2, 128) })
const newBoard = () => { const g = new T.Group(), b = foamie(2.15, '#2f8fe0'); g.add(b); const t = g.tg = add(g, new T.PlaneGeometry(.26, .165), B('#ffffff', { map: tagT(), side: T.DoubleSide }), .0, .74, .12); return g }

// ---- the bay: open water, far behind it a beach without a soul
const bay = (p, far = 0) => { const o = { se: sea(p, { near: '#2f97a8', far: '#7cc3cb', lite: '#d6f1ee', haze: '#b9dedd', z0: 60, d0: 40, d1: 260, rip: .6 }) }, z = -62
  const g = new T.PlaneGeometry(420, 24, 60, 6).rotateX(-PI / 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const k = (12 - P.getZ(i)) / 24, x = P.getX(i); P.setY(i, mix(-.05, 3.0, k ** 1.2) + .25 * sin(x * .11) * k) } g.computeVertexNormals(); const s = add(p, g, M('#ecd29c', .95), 0, 0, z - 12); s.castShadow = false
  const f = add(p, new T.PlaneGeometry(420, .9).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .9 }), 0, .06, z + .3); f.renderOrder = 3; const G = ['#8fae5a', '#a9b868', '#7d9d52']; for (let i = 0; i < 46; i++) { const q = add(p, new T.SphereGeometry(1, 18, 12), M(G[i % 3], .95), (i - 23) * 7.5 + 3 * hs(i), 2.0, z - 25 - 5 * hs(i + 9)); q.scale.set(8 + 5 * hs(i + 3), 2.0 + 2.4 * hs(i + 5), 5); q.castShadow = false }
  return o }
const cast = w => { w.kb = kevin(1); w.P.add(w.kb); w.nb = newBoard(); w.P.add(w.nb); w.d = dale(); w.P.add(w.d.root); w.temp.push(w.d.root) }
const S1 = { near: [0, 1.32, 5.6] }
const base = (w, n = 3) => { const p = w.P = stage(w, n); w.scene.fog = null; w.by = bay(p); cast(w) }

// somebody sits on his board. o: mouth, n: nose up, l: lift of the swell
const sits = (f, bd, { x, z = 0, u = 0, yaw = 0, h = [0, 0, 0], lid = .4, eyes = [0, 0], o = 0, brow = [0, 0], arms = [.55, .16, .62], aL, aR, t = [.12, 0, 0], l = 0, roll = 0, up = .1 }) => { const y = up + l + .02 * sin(u * 2 + x * 3); pose(f, { x, y, z, yaw, sink: seat(f), ...SITL, aL: aL || arms, aR: aR || arms, t: [t[0], t[1], t[2] + roll], h, lid, eye: eyes, brow }); mouth(f, o); if (f.sm) { const q = o < .07; f.sm.visible = q; f.lips.visible = f.hole.visible = !q } bd.position.set(x, y - .1, z + .1); bd.rotation.set(-PI / 2 + .12, yaw + PI, .02 * sin(u * 2 + 1) - roll, 'YXZ') }
const tock = (t, ...at) => at.reduce((a, b) => a + (t < b ? 0 : .10 * Math.exp(-(t - b) * 5) * sin((t - b) * 16)), 0)   // both boards rock when they touch
const time = (w, t) => { w.by.se.material.uniforms.t.value = t }

// ================= 1: he is alone. Then he is not
const BX = -.40, DX = .40
const t1 = (w, t, i) => { const [a, b] = i.L, hit = .95, x = t < hit ? mix(2.2, DX, lin(t, 0, hit)) : DX + .05 * Math.exp(-(t - hit) * 4) * sin((t - hit) * 9), k = tock(t, hit), wake = ramp(t, hit + .06, hit + .16), turn = ramp(t, a.start + .15, a.start + .6), back = ramp(t, b.end + .05, b.end + .4); time(w, t); eye(w, S1.near, 850, 34, { focus: [0, .7, 0] })
  sits(w.T, w.kb, { x: BX - .04 * k, u: t, yaw: .06, h: [mix(-.20, .0, wake), mix(.0, .78, turn * (1 - .75 * back)), 0], lid: mix(1, .34, wake) + .5 * blink(t, b.start - .22), eyes: [0, .16 * turn * (1 - back)], o: amp(i, 'T', t), roll: k, brow: [mix(.01, 0, wake), 0] })
  const pd = t < hit ? 1 : 0; sits(w.d, w.nb, { x, u: t + 1, yaw: -.08, h: [-.03, mix(-.25, -.62, ramp(t, hit, hit + .3)) * (1 - .55 * back), 0], lid: .14 + .8 * blink(t, a.end + .3), o: amp(i, 'Z', t), roll: -k, aL: [mix(.55, .75 + .5 * sin(t * 13), pd), .25, .5], aR: [mix(.55, .75 - .5 * sin(t * 13), pd), .25, .5], brow: [.02, .04] }) }

// ================= 2: Dale explains it. Close
const t2 = (w, t, i) => { const [a, b] = i.L; time(w, t + 6); eye(w, [DX - .02, 1.30, 3.35], 930, 32, { focus: [DX, 1.0, 0] }); const pt = hump(t, a.start + .35, a.end + .1)
  sits(w.T, w.kb, { x: BX - .1, u: t, yaw: .06, h: [0, .55, 0], lid: .36, eyes: [0, .16] })
  sits(w.d, w.nb, { x: DX, u: t + 1, yaw: -.08, h: [-.02, mix(-.46, .0, ramp(t, a.start + .3, a.start + .6)) + mix(0, -.5, ramp(t, b.start - .15, b.start + .15)), 0], lid: .14 + .8 * blink(t, a.end + .1, b.end + .25), o: amp(i, 'Z', t), aR: mixA([.55, .16, .62], [1.35, .55 + .5 * sin(clamp((t - a.start - .35) / 1.1) * PI), .15], pt), brow: [.02, .05] }) }
const hump = (t, a, b) => ramp(t, a, a + .25) * (1 - ramp(t, b, b + .25))

// ================= 3: they wait
const t3 = (w, t, i) => { const [a, b, c, d] = i.L, k = tock(t, .25), q1 = hump(t, a.start, b.start), q2 = hump(t, c.start, d.start), wise = ramp(t, d.start - .1, d.start + .35); time(w, t + 11); eye(w, S1.near, 850, 34, { focus: [0, .7, 0] })
  sits(w.T, w.kb, { x: BX - .03 * k, u: t, yaw: .06, h: [mix(.0, -.12, Math.max(ramp(t, b.start, b.start + .3) * (1 - ramp(t, b.end, b.end + .3)), wise)), .10 + .12 * q1, 0], lid: mix(.38, 1, wise) + .5 * blink(t, .75), eyes: [0, .16 * hump(t, .25, a.end) + .1 * q2], o: amp(i, 'T', t), roll: k })
  sits(w.d, w.nb, { x: DX, u: t + 1, yaw: -.08, h: [-.02, mix(.06, -.58, Math.max(q1, q2, hump(t, d.start, d.end + .3))), 0], lid: .14 + .8 * blink(t, .3, b.start + .4, d.end + .15), o: amp(i, 'Z', t), roll: -k, brow: [.02, .05] }) }

// ================= 4: the best wave of the year goes through under them
const t4 = (w, t, i) => { const [a, b] = i.L, U = 1.45, l = .46 * Math.exp(-(((t - U) / .38) ** 2)), lb = l, zc = -3 - 8.5 * Math.max(0, t - U - .1), k = ramp(zc, -2.2, -8), on = t > U + .32; time(w, t + 20); w.by.se.position.y = l; eye(w, S1.near, 850, 34, { focus: [0, .7, 0] })
  w.wv.visible = on; w.wv.position.set(0, -.05, zc); w.wv.scale.set(1, mix(.10, 1, clamp((-4.5 - zc) / 5.5)), 1); w.wv.set(t, t * 1.4)
  w.sp.put(q => { if (!on || zc > -5) return; const s = mod(hs(q) + t * (1.1 + .5 * hs(q + 1)), 1), x = mix(-9, 9, hs(q + 2)); return [x, 1.6 + 1.5 * s * (1 - .6 * s), zc + .2 + s * 2.6, (.05 + .08 * hs(q + 4)) * (1 - s)] })
  const ta = ramp(t, U + .30, U + .85), tb = ramp(t, U + .42, U + .97), ba = ramp(t, a.start + .35, a.start + .9), bb = ramp(t, a.start - .35, a.start + .1), sulk = ramp(t, b.end + .05, b.end + .4)
  sits(w.T, w.kb, { x: BX, u: t, yaw: .06, l, h: [mix(mix(-.12, .0, ramp(t, U - .1, U + .15)), .16, sulk), mix(.06, 1.75, ta * (1 - ba)), 0], t: [.12, .55 * ta * (1 - ba), 0], lid: mix(mix(1, .16, ramp(t, U - .1, U + .1)), .46, ba) + .45 * blink(t, b.start - .3), o: amp(i, 'T', t), roll: -.10 * sin(clamp((t - U + .4) / .8) * PI * 2) })
  const fe = ramp(t, .12, .42) * (1 - ramp(t, U + .25, U + .6)), pat = .10 * Math.max(0, sin((t - .42) * 7.5)) * (t < U - .1 ? 1 : 0), op = ramp(t, U - .12, U + .06)
  sits(w.d, w.nb, { x: DX, u: t + 1, yaw: -.08, l: lb, h: [mix(-.02, .12, fe * (1 - op)), mix(mix(-.1, .34, fe * (1 - op)), -1.75, tb * (1 - bb)) - .55 * bb, .10 * fe * (1 - op)], t: [.12, -.55 * tb * (1 - bb), -.10 * fe], lid: mix(.14, .06, op) + .8 * blink(t, a.end + .3), eyes: [-.28 * fe * (1 - op), 0], o: amp(i, 'Z', t), roll: .10 * sin(clamp((t - U + .35) / .8) * PI * 2), brow: [mix(.02, .05, op), .05], aL: mixA([.55, .16, .62], [.10 + pat, .62, .05], fe) })
  w.rg.forEach((q, n) => { const s = mod(t * .9 + n / 3, 1); q.visible = fe > .4 && t < U; q.position.set(DX + .60, .012 + l, .12); q.scale.setScalar(.05 + .32 * s); q.material.opacity = .7 * (1 - s) }) }

// ================= 5: fifty yards further. The same picture again
const t5 = (w, t, i) => { const [a] = i.L, hit = 1.25, x = t < hit ? mix(2.6, .80, lin(t, .15, hit)) : .80, k = tock(t, hit), wake = ramp(t, hit + .06, hit + .16); time(w, t + 40); eye(w, [.2, 1.32, 5.9], 850, 34, { focus: [.2, .7, 0] })
  sits(w.T, w.kb, { x: -.04 * k, u: t, yaw: .04, h: [mix(-.20, .02, wake), 0, 0], lid: mix(1, .46, wake), o: 0, roll: k }); const pd = t < hit ? 1 : 0
  sits(w.d, w.nb, { x, u: t + 1, yaw: -.08, h: [-.03, mix(-.25, .05, ramp(t, hit, hit + .4)) - .5 * hump(t, a.start, a.end), 0], lid: .14 + .8 * blink(t, a.end + .15), o: amp(i, 'Z', t), roll: -k, aL: [mix(.55, .75 + .5 * sin(t * 13), pd), .25, .5], aR: [mix(.55, .75 - .5 * sin(t * 13), pd), .25, .5], brow: [.02, .05] }) }

// ================= 6: and from the other side: Gary
const t6 = (w, t, i) => { const [a, b] = i.L, hit = .5, x = t < hit ? mix(-2.4, -.82, lin(t, 0, hit)) : -.82, k = tock(t, hit), turn = ramp(t, hit + .1, hit + .5), back = ramp(t, b.end + .1, b.end + .45); time(w, t + 45); eye(w, [0, 1.32, 7.9], 850, 34, { focus: [0, .7, 0] })
  const P = { x: .10 + .04 * k, u: t, yaw: 0, h: [.02, -.78 * turn, 0], lid: .44, eyes: [0, -.14 * turn], o: amp(i, 'T', t), roll: -k }; sits(w.T, w.kb, P); if (back > 0) { P.h = toLens(w, w.T, back, P.h); P.eyes = [0, -.14 * (1 - back)]; P.lid = mix(.44, DRY + .06, back); sits(w.T, w.kb, P) }
  sits(w.d, w.nb, { x: .90, u: t + 1, yaw: -.08, h: [-.03, -.55 * ramp(t, hit, hit + .4) * (1 - .8 * back), 0], lid: .14 + .8 * blink(t, a.end), brow: [.02, .05] })
  // a bodyboarder: flat on his board, elbows on the nose, legs behind him, fins kicking. He glides in, stops kicking, looks up at the two
  const G = w.G, yw = .62, s = t < hit ? 1 - lin(t, -.35, hit) : 0, gx = -.96 - 3.2 * s, gz = .34 - 3.2 * s * cos(yw) / sin(yw) * .55, rest = ramp(t, hit, hit + .35), kk = mix(.42, .05, rest), GP = { x: gx - .05 * k, y: .02 + .015 * sin(t * 2.2), z: gz, yaw: yw, u: t * mix(2.6, .5, rest), kick: kk, pit: mix(1.27, .98, rest), h: [mix(-.22, -.46, rest), mix(0, .30, hump(t, b.start - .2, b.end + .1)) - .1, 0], lid: mix(.42, .52, back) + .5 * blink(t, a.start + .3) }
  lie(G, w.bb, GP); if (back > 0) { GP.h = toLens(w, G, back, GP.h); lie(G, w.bb, GP) } mouth(G, amp(i, 'G', t)); G.root.rotation.z = -.06 * k
  w.fs.put(q => { const p0 = mod(hs(q) + t * 2.2, 1), pw = mix(1, .0, rest); if (pw < .05) return; const d = 1.15 + .5 * hs(q + 2) + .5 * p0; return [gx - sin(yw) * d + (hs(q + 5) - .5) * .5, .05 + 1.5 * p0 * (1 - p0) * (.4 + hs(q + 3)), gz - cos(yw) * d + (hs(q + 6) - .5) * .5, (.02 + .045 * hs(q + 4)) * pw] }) }

// ================= 7: from above. Two miles of beach, and one pile
const N = 15, SPOT = Array.from({ length: N }, (_, i) => { const r = i ? .62 * Math.sqrt(i) + .28 : 0, a = i * 2.399; return { x: r * cos(a), z: r * sin(a) * 1.05, yaw: (hs(i) - .5) * .7, s: .96 + .1 * hs(i + 4) } })
const air = w => { const p = w.P = stage(w, 14); w.scene.fog = null; w.by = bay(p); const ld = add(p, new T.PlaneGeometry(900, 420).rotateX(-PI / 2), M('#93b160', .95), 0, .5, -300); ld.castShadow = false; cast(w); w.bb = sponge(); p.add(w.bb); const geo = []; for (let i = 0; i < 8; i++) { const f = beginner(i, { hair: true }); f.v.visible = false; f.pose({ aL: [.55, .15, .6], aR: [.55, .15, .6], ...SITL }, true); f.now = structuredClone(f.want); f.update(0, .01, 0); f.update(0, .01, 0); f.root.updateMatrixWorld(true); const g = bake(f.root, .6, .012); g.translate(0, -(seat(f) - .1) * f.root.scale.y, 0); geo.push(g) }
  w.hd = herd(p, geo, N, { shadow: true }); w.brd = herd(p, [boardGeo(.6, 2.0)], N, { color: i => BOARDS[(i * 3 + 1) % 8] }); w.nb2 = foamie(2.0, '#ff8a1f'); p.add(w.nb2); w.last = beginner(9); p.add(w.last.root); w.last.v.visible = false; w.temp.push(w.last.root); w.wk = many(p, 60, M('#ffffff', .9), 8) }
const t7 = (w, t, i) => { const [a] = i.L, e = ease(clamp(t / 1.5)), cx = 0; time(w, t + 60); eye(w, [0, mix(9.5, 18.5, e), mix(15.5, 30.5, e)], -438, 34, { focus: [0, 0, 0] })
  const DD = SPOT.reduce((a, s, q) => s.x - Math.abs(s.z - .5) * .6 > SPOT[a].x - Math.abs(SPOT[a].z - .5) * .6 ? q : a, 0), GG = SPOT.reduce((a, s, q) => q !== DD && s.z - .3 * s.x > SPOT[a].z - .3 * SPOT[a].x ? q : a, 0), own = q => q === 0 || q === DD || q === GG, up1 = ramp(t, a.start - .05, a.start + .2)
  sits(w.T, w.kb, { x: SPOT[0].x, z: SPOT[0].z, u: t, h: [.02, 0, 0], lid: .5 }); sits(w.d, w.nb, { x: SPOT[DD].x, z: SPOT[DD].z, u: t, yaw: .5, h: [0, .5, 0], lid: .1, o: amp(i, 'Z', t), aL: mixA([.55, .16, .62], [1.45, .45, .1], up1), brow: [.02, .05] }); lie(w.G, w.bb, { x: SPOT[GG].x, y: .03, z: SPOT[GG].z + .1, yaw: -.35, u: t * .5, pit: 1.0, kick: .06, h: [-.45, 0, 0] }); w.G.root.visible = w.T.root.visible = true
  w.hd.put(q => { const s = SPOT[q]; return own(q) ? null : [s.x, .06 + .03 * sin(t * 2 + q), s.z, s.yaw, s.s] }); w.brd.put(q => { const s = SPOT[q]; return own(q) ? null : [s.x, 0 + .03 * sin(t * 2 + q), s.z + .1, s.yaw, 1, -.10] })
  const go = lin(t, 0, a.start + .15), x = mix(9.5, 4.0, go), u = t * 1.6, st = ramp(t, a.start, a.start + .2); lie(w.last, w.nb2, { x, y: .02, z: .6, yaw: -PI / 2, u, kick: .1 * (1 - st), lid: .3 }); w.wk.put(q => { const s = mod(hs(q) + t * 1.1, 1); return st > .9 ? null : [x + .9 + s * 2.6, .04, .6 + (hs(q + 1) - .5) * (.3 + s * .8), .09 * (1 - s) + .02, .03, .09] }) }

// ---- words
const head = g => { g.save(); g.font = '112px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; [['Two miles of', 292], ['empty beach', 410]].forEach(([s, y]) => { g.lineWidth = 25; g.strokeStyle = '#0c1c2e'; g.strokeText(s, 540, y + 3); g.fillStyle = '#ffffff'; g.fillText(s, 540, y) }); g.restore() }
const tag = (g, s) => { g.save(); g.font = '700 58px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 60; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(540 - w / 2, 500, w, 86, 24); g.fill(); g.fillStyle = '#10212e'; g.fillText(s, 540, 546); g.restore() }
const S = o => ({ music: null, set: 'none', time: 'morgen', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: .2, post: .2, subY: 1560, lines: [], sfx: [], over: head, init: base, ...o })
export default {
  nr: 135, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'peace -> oh no, not here -> he has a point -> it was me who started it',
  hook: '', title: 'Two miles of empty beach.', caption: 'He looked at all of it.', comment: 'I only came because there were two people. (Gary)', tags: ['#surfing', '#bodyboarding'], tag: '',
  shots: [
    S({ pre: 1.2, post: .35, tick: t1, lines: [["Z", "Morning. Is this seat taken?", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, like a man in a cinema", "speed": 1, "feel": 0.4}], ["T", "There's two miles of beach.", {"act": "quiet, controlled, trying to stay polite, dry", "speed": 1, "feel": 0.35, "beat": 0.3}]] }),
    S({ pre: .3, post: .75, tick: t2, lines: [["Z", "I know. I looked at all of it.", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, helpful", "speed": 1, "feel": 0.35}], ["Z", "There was nobody there.", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, as if this explained everything", "speed": 1, "feel": 0.3, "beat": 0.8}]] }),
    S({ pre: .6, post: .3, tick: t3, lines: [["Z", "What are we waiting for?", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, curious, quiet, like a neighbour on a bench", "speed": 1, "feel": 0.35}], ["T", "The right wave.", {"act": "calm, a little superior, like an expert", "speed": 0.98, "feel": 0.3, "beat": 0.3}], ["Z", "How do you know which one?", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, really interested", "speed": 1, "feel": 0.35, "beat": 0.7}], ["T", "You feel it.", {"act": "calm, superior, wise, eyes half closed, slow", "speed": 0.93, "feel": 0.3, "beat": 0.3}]] }),
    S({ pre: 3.15, post: .8, tick: t4, init: w => { base(w); w.wv = surf(w.P, { H: 1.9, L: 3.4, W: 26, foot: .5, deep: '#62bcc6', mid: '#2b93a6', glow: '#a9e2de', foam: '#eefcf9' }); w.wv.rotation.y = PI; w.sp = many(w.P, 160, M('#ffffff', .6), 8); w.rg = [0, 1, 2].map(() => { const q = add(w.P, new T.RingGeometry(.88, 1, 48).rotateX(-PI / 2), B('#ffffff', { transparent: true, depthWrite: false }), 0, 0, 0); q.renderOrder = 4; return q }) }, lines: [["Z", "Did you feel that one?", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, honest question", "speed": 1, "feel": 0.35}], ["T", "No.", {"act": "very small, dry, defeated, one short word", "speed": 0.95, "feel": 0.25, "beat": 0.9}]] }),
    S({ pre: 1.55, post: .5, tick: t5, over: g => { head(g); tag(g, '50 yards further') }, lines: [["Z", "You're right. It's better here.", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, content, settling down", "speed": 1, "feel": 0.4}]] }),
    S({ pre: 1.0, post: .9, tick: t6, init: w => { base(w); w.bb = sponge(); w.P.add(w.bb); w.fs = many(w.P, 130, M('#ffffff', .6), 8) }, lines: [["T", "What are you doing here?", {"act": "tired, flat, giving up, quiet", "speed": 1, "feel": 0.35}], ["G", "Looked like something was going on.", {"act": "bone dry, flat, no emotion at all, matter of fact, clear", "speed": 0.97, "feel": 0.15, "beat": 0.7}]] }),
    S({ pre: 1.75, post: 1.1, subY: 1660, tick: t7, init: air, lines: [["Z", "Sorry. This seat's taken.", {"act": "friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, polite but firm, like a regular", "speed": 1, "feel": 0.35}]] }),
  ],
}
