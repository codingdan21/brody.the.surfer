import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { V, PI, sin, cos, ramp, lin, pop, hit, M, B, add, bx, bl, cy, rod, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, mats } from '../web/friend.js'
// "Nice sponge, Gary." nr 1: the sea freezes (studio/brief-nice-sponge.md, 25 Dec 2026). Never laugh at a boogie boarder.
// He laughs -> the sea freezes in the middle of his word -> the sponge is a sledge -> the wave is a ski resort, he is the slalom pole -> "Nice board." -> it thaws, and he finishes his word. That is frame 1 again.
// No lines in here: the sound is mixed by hand (tools/mix_sponge.py), the mouths move with the loudness of the real voices (ENV).
// Everything hangs on beats, 130 a minute: freeze 4, hat 10, he tips over 12 (the bass comes in), jump 15 to 16, "Nice board." 26, thaw 29.
export const BPM = 130
const CUT = [0, 4, 8, 12, 18, 24, 29, 32], F = CUT.map(n => Math.round(n * 1800 / BPM)), LEN = F.slice(1).map((f, i) => f - F[i])
const clock = i => ({ b: t => (F[i] + t * 30) * BPM / 1800 + 1e-6, u: t => F[i] / 30 + t })
const ENV = await fetch('/cbx/sponge-env.json').then(r => r.ok ? r.json() : 0).catch(() => 0) || { a: [], g: [], b: [], at: { a: .08, g: 13.4, b: 12.2 } }
const amp = (k, u) => { const e = ENV[k][Math.floor((u - ENV.at[k]) * 30)]; return e || 0 }

const SKY = (sky, o) => ({ sky, fog: sky[1], sun: '#fff4dc', si: 2.5, hemi: 1.3, dir: [5, 10, 9], sea: ['#1d7f8f', '#7fd0cb'], ...o })
Object.assign(TIMES, { welle: SKY(['#3a9ade', '#c9ecf4']), eis: SKY(['#7db7e2', '#eaf6fc'], { sun: '#ffffff', si: 2.2, hemi: 1.75 }) })

// ---- the wave: one surface, water or ice. H high, L from the crest to the foot, crest on z 0, it falls towards us
const FACE = `uniform float H, fz, run, runz; uniform vec3 deep, mid, glow; void main(){ float h = clamp(wp.y / H, 0., 1.), x = wp.x + run, z = wp.z + runz, c = wp.y - z * .55, up = clamp(normalize(n).y, 0., 1.);
  float s1 = fb(vec2(x * .5, (c - t * 1.1) * .9 + 3.)), s2 = fb(vec2(x * 1.9 + c * .4, (c - t * 1.5) * 2.4)), s3 = fb(vec2(x * 5.5 + c * 2., (c - t * 1.9) * 4.6));
  vec3 w = mix(deep, mid, smoothstep(.0, .7, h + (s1 - .5) * .7)); w = mix(w, glow, smoothstep(.45, 1., h + (s2 - .5) * .4) * .85); w = mix(w, vec3(1.), smoothstep(.60, .74, s2) * .42 + smoothstep(.65, .74, s3) * .28); w = mix(w, vec3(1.), smoothstep(.9, 1., h + (s2 - .5) * .12) * .8);
  float i1 = fb(vec2(x * .55, c * .5 + 3.)), i2 = fb(vec2(x * 2.6 + c * .3, c * 1.3)), k1 = abs(fb(vec2(x * .55 + 7., c * .75)) - .5), k2 = abs(fb(vec2(x * 1.3 + 31., c * 1.5 + 4.)) - .5);
  vec3 e = mix(vec3(.45, .74, .90), vec3(.80, .94, .99), smoothstep(.25, .75, i1 * .6 + h * .45)); e = mix(e, vec3(.95, .99, 1.), smoothstep(.52, .72, i2) * .75); e = mix(e, vec3(.30, .62, .82), smoothstep(.010, .0, k1) * .75 + smoothstep(.006, .0, k2) * .4);
  float sn = smoothstep(.90, .985, up + (i2 - .5) * .10); vec3 snow = mix(vec3(.83, .91, .97), vec3(.985, .995, 1.), smoothstep(.25, .6, i1 * .5 + i2 * .5)); e = mix(e, snow, sn); e = mix(e, vec3(1.), smoothstep(.93, 1., h + (i2 - .5) * .1) * .9);
  gl_FragColor = vec4(mix(w, e, fz), 1.); }`
const uni = (H, fz) => ({ t: 0, H, fz, run: 0, runz: 0, deep: '#0c6e94', mid: '#1fb3c6', glow: '#8ff2e4' })
const surf = (p, { H = 3.6, L = 6.4, fz = 0, W = 15, pow = 1.9, cx = 0 } = {}) => { const NX = 90, NZ = 90, g = new T.PlaneGeometry(1, 1, NX, NZ), P = g.attributes.position, o = new T.Group(); p.add(o)
  o.y = (x, z) => { const e = 1 - .22 * clamp(Math.abs(x - cx) / 14) ** 2 + .02 * sin(x * .9); return H * e * (z < 0 ? Math.exp(-((z / 1.2) ** 2)) : z < L ? (1 - z / L) ** pow : 0) }
  for (let i = 0; i < P.count; i++) { const x = mix(-W, W, (i % (NX + 1)) / NX), v = Math.floor(i / (NX + 1)) / NZ, z = v < .12 ? mix(-4, 0, v / .12) : v < .72 ? mix(0, L, (v - .12) / .6) : mix(L, L + 26, ((v - .72) / .28) ** 1.6); P.setXYZ(i, x, o.y(x, z), z) } g.computeVertexNormals()
  o.m = add(o, g, mats(uni(H, fz), FACE)); o.m.frustumCulled = false; o.m.castShadow = false; const U = o.m.material.uniforms
  // the lip: foam, or the same foam as snow with icicles
  o.lip = many(o, 210, M('#ffffff', .9, { emissive: fz ? '#b9dff2' : '#a8dfe2', emissiveIntensity: .4 }), 12); if (fz) { const n = 64, ic = new T.InstancedMesh(new T.ConeGeometry(1, 1, 7).translate(0, -.5, 0), new T.MeshStandardMaterial({ color: '#d9f3ff', roughness: .15, emissive: '#7cc4e6', emissiveIntensity: .45, transparent: true, opacity: .92 }), n), q = new T.Object3D(); for (let i = 0; i < n; i++) { const x = mix(-W * .62, W * .62, (i + hs(i) * .8) / n), l = .22 + .62 * hs(i + 5) ** 2; q.position.set(x, o.y(x, 0) + .02, .3 + .1 * hs(i + 2)); q.scale.set(.045 + .05 * hs(i + 7), l * H / 3.6, .06); q.updateMatrix(); ic.setMatrixAt(i, q.matrix) } ic.frustumCulled = false; o.add(ic) }
  o.set = (t, run = 0) => { U.t.value = t; U.run.value = run; o.lip.put(i => { const x0 = mix(-W * .66, W * .66, (i + .5) / 210), x = x0, r = (.09 + .13 * hs(i)) * H / 3.6, w = fz ? 0 : t; return [x, o.y(x, 0) + .02 + .05 * sin(i * 3 + w * 9), .12 + .22 * hs(i + 3) + .05 * sin(i + w * 7), r * 1.25, r * .8, r] }) }; o.set(0); return o }
const blob = (p, r, a = .3) => { const q = add(p, new T.PlaneGeometry(r * 2, r * 2).rotateX(-PI / 2), B('#ffffff', { map: canvas(128, 128, (g, W) => { const l = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); l.addColorStop(0, `rgba(20,70,110,${a})`); l.addColorStop(.6, `rgba(20,70,110,${a * .55})`); l.addColorStop(1, 'rgba(20,70,110,0)'); g.fillStyle = l; g.fillRect(0, 0, W, W) }), transparent: true, depthWrite: false })); q.renderOrder = 2; return q }

// ---- people
const stand = (f, y) => { let m = 9; for (const k of ['fL', 'fR']) m = Math.min(m, f.j[k].getWorldPosition(V(0, 0, 0)).y); f.root.position.y += y + .062 - m; f.root.updateMatrixWorld(true) }
const mouth = (f, o) => { f.hole.scale.set(mix(1, .85, o), mix(.06, .85, o), .35); f.lips.scale.set(mix(1, .86, o), mix(.1, .88, o), 1); f.tongue.visible = o > .25; f.tongue.position.y = -.03 * o }
// Brody's laugh: a big open grin, teeth on top
const grin = w => { const f = w.T, g = new T.Group(); g.position.set(0, -.15, .222); g.rotation.x = .3; f.head.add(g); w.temp.push(g)
  const half = (W, H, k = .16) => { const s = new T.Shape(); s.moveTo(-W, 0); s.quadraticCurveTo(0, -H * k, W, 0); s.bezierCurveTo(W * .92, -H * .75, W * .45, -H, 0, -H); s.bezierCurveTo(-W * .45, -H, -W * .92, -H * .75, -W, 0); const e = new T.ExtrudeGeometry(s, { depth: .012, bevelEnabled: false, curveSegments: 14 }), P = e.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, P.getZ(i) - P.getX(i) ** 2 * 2.6); e.computeVertexNormals(); return e }
  const red = add(g, half(.142, .12), M('#7a2f28', .7), 0, .012, .004); add(g, half(.125, .048), M('#ffffff', .35, { emissive: '#8a8a86', emissiveIntensity: .5 }), 0, .003, .012); const tg = bl(g, .05, '#d5606a', 0, -.082, .004, 1.15, .5, .4)
  const old = [f.lips, f.hole, f.tongue]; for (const q of old) q.visible = false; w.temp.push({ removeFromParent() { for (const q of old) q.visible = true } }); f.open = o => { g.visible = true; for (const q of old) q.visible = false; red.scale.y = mix(.55, 1.25, o); tg.position.y = -.06 - .055 * o; tg.visible = o > .3 }; return f }
const LAY = { prone: 1, pitch: 1.27, aL: [1.9, .3, .95, .3], aR: [1.9, .3, .95, .3], neck: -.85 }
const lie = (f, bd, { x, y, z, yaw, u = 0, h = [-.26, 0, 0], eye: e = [0, 0], lid = .42, kick = .1, k = 1, neck = -.85, brow = [-.01, 0] }) => { const fw = V(sin(yaw), 0, cos(yaw)); pose(f, { ...LAY, x, y: y + .16, z, yaw, neck, lL: [-.12, .12, .25 + kick * sin(u * 7)], lR: [-.12, .12, .25 - kick * sin(u * 7)], h, eye: e, lid, brow }); bd.position.set(x + fw.x * .42 * k, y - .01, z + fw.z * .42 * k); bd.rotation.set(-PI / 2 - .05, yaw + PI, 0, 'YXZ') }
const sponge = (c, s = [1.25, 1.12, 1.2]) => { const b = props.bodyboard(); b.scale.set(...s); if (c) b.children[0].material = M(c, .6); return b }
const wool = (a = '#e8483f', b = '#ffffff', s = 1) => { const g = new T.Group(), q = add(g, new T.SphereGeometry(.2, 28, 14, 0, PI * 2, 0, PI / 2), a, 0, 0, 0); q.scale.set(1, 1.25, 1); const r = add(g, new T.TorusGeometry(.195, .042, 10, 32), b, 0, .01, 0); r.rotation.x = PI / 2; for (const y of [.09, .16]) { const t = add(g, new T.TorusGeometry(.2 * Math.sqrt(1 - (y / .25) ** 2) + .004, .016, 8, 30), b, 0, y, 0); t.rotation.x = PI / 2 } g.pom = bl(g, .085, b, 0, .3, 0); g.scale.setScalar(s); return g }
const mug = (s = 1.3) => { const g = new T.Group(), W = M('#ffffff', .3, { side: T.DoubleSide }), BL = M('#2456b0', .3); add(g, new T.CylinderGeometry(.115, .092, .2, 36, 1, true), W); cy(g, .092, .09, .01, '#ffffff', 0, -.098, 0); cy(g, .11, .108, .01, M('#5b2f16', .3), 0, .07, 0, 32); const r = add(g, new T.TorusGeometry(.115, .011, 8, 36), BL, 0, .1, 0); r.rotation.x = PI / 2; g.hd = new T.Group(); add(g.hd, new T.TorusGeometry(.056, .017, 10, 22), BL, .14, 0, 0); g.add(g.hd); for (const [x, z] of [[-.03, .02], [.04, -.02], [.01, .05]]) bl(g, .028, '#fff6ee', x, .08, z); g.scale.setScalar(s); return g }

// ---- Brody in a block of ice. A hand sticks out on each side
const ICE = () => new T.MeshStandardMaterial({ color: '#7cc9f4', roughness: .06, emissive: '#2f8fc6', emissiveIntensity: .22, transparent: true, opacity: .42, depthWrite: false })
const cube = (W = 1.28, H = 2.24, D = .95) => { const g = new T.Group(), b = add(g, new T.BoxGeometry(W, H, D), B('#3fa6e6', { transparent: true, opacity: .34, depthWrite: false }), 0, H / 2, 0); b.castShadow = true; b.renderOrder = 6; const e = B('#f4fdff', { transparent: true, opacity: .8, depthWrite: false }), a = W / 2, d = D / 2, C = [[-a, -d], [a, -d], [a, d], [-a, d]]
  C.forEach(([x, z], i) => { const [x2, z2] = C[(i + 1) % 4]; for (const y of [0, H]) rod(g, V(x, y, z), V(x2, y, z2), .014, e).renderOrder = 7; rod(g, V(x, 0, z), V(x, H, z), .014, e).renderOrder = 7 })
  const st = new T.Shape(); st.moveTo(0, 0); st.lineTo(.13, 0); st.lineTo(.43, .75); st.lineTo(.3, .75); const sm = B('#ffffff', { transparent: true, opacity: .34, depthWrite: false }); for (const [x, y, s] of [[-a + .06, H * .5, .95], [-a + .3, H * .52, .55], [a - .5, H * .06, .7]]) { const q = add(g, new T.ShapeGeometry(st), sm, x, y, d + .006); q.scale.setScalar(s); q.renderOrder = 8 }
  for (let i = 0; i < 26; i++) { const x = mix(-a, a, hs(i)), z = mix(-d, d, hs(i + 9)), r = .06 + .09 * hs(i + 4); bl(g, r, M('#ffffff', .95, { emissive: '#cfe8f5', emissiveIntensity: .3 }), x, H + .01, z, 1.3, .55, 1.1) }
  for (let i = 0; i < 9; i++) { const l = .12 + .24 * hs(i + 3), c = add(g, new T.ConeGeometry(.032, l, 7), M('#dff5ff', .15, { emissive: '#8fd0ec', emissiveIntensity: .4 }), mix(-a + .06, a - .06, (i + hs(i) * .6) / 9), H - l / 2, d + .02); c.rotation.x = PI } return g }
const flag = () => { const g = new T.Group(); cy(g, .016, .016, 1.0, '#e8483f', 0, .3, 0, 10); const s = add(g, new T.PlaneGeometry(.42, .28, 8, 1), M('#e8483f', .7, { side: T.DoubleSide, emissive: '#5a0f0a', emissiveIntensity: .4 }), .22, .64, 0); g.cl = s; return g }

// ================= set A: the two on the water. Pictures 1, 2, 6 and 7
const AX = .34, AZ = 5.0, GX = -.52, GZ = 6.15, GY = .78, WA = { H: 3.7, L: 5.4 }
const camA = (w, dx = 0) => eye(w, [0, 1.35, 11.4], 1080, 38, { focus: [0, .9, 5.4] })
const setA = fz => w => { const p = w.P = stage(w, 3.2); w.scene.fog = null; w.wv = surf(p, { ...WA, fz }); grin(w); w.kb = kevin(1); w.kb.scale.setScalar(1.12); p.add(w.kb); w.bb = sponge(); p.add(w.bb); w.dr = many(p, 260, M('#ffffff', .8, { emissive: '#bfeef2', emissiveIntensity: .45 }), 7); w.wk = many(p, 130, M('#ffffff', .9, { emissive: '#bfeef2', emissiveIntensity: .45 }), 8)
  w.s1 = blob(p, .95, .34); w.s2 = blob(p, .8, .34); w.s1.scale.set(1.15, 1, .45); w.s2.scale.set(.8, 1, .9); if (fz) { w.cb = cube(); p.add(w.cb) } }
// Brody on his board. turn 0: he looks where he is going, proud. 1: he looks back at Gary, points and laughs
const POINT = [.5, 1.02, .04], BAL = [.25, 1.28, .35], SQ = [.12, .40, .52]
const brodyA = (w, { u = 0, turn = 1, open = .5, eyes = [0, 0], yw = 0, lid = .24, still = 0, dip = 0 }) => { const f = w.T, k = still ? 0 : 1, y0 = .1 + .035 * sin(u * 3.2) * k - dip, sq = SQ.map((v, i) => v + (i === 1 ? 0 : .05 * sin(u * 3.2) * k))
  pose(f, { x: AX, z: AZ, yaw: .16 + yw, lL: sq, lR: sq, aR: mixA([.3, 1.15, .5], POINT, turn), aL: BAL.map((v, i) => v + (i === 1 ? .08 * sin(u * 4) * k : 0)), t: [.1, mix(.1, -.12, turn), .06 * sin(u * 3.2) * k + .05], h: [mix(-.12, .2, turn), mix(.55, -.72, turn), mix(0, .1, turn)], lid, brow: [mix(.0, .03, turn), 0], eye: eyes }); f.open(open); stand(f, y0 + .05)
  w.kb.position.set(AX, y0, AZ); w.kb.rotation.set(-PI / 2 + .04, PI / 2 + PI, .03 * sin(u * 3.2) * k, 'YXZ'); w.s1.position.set(AX, .03, AZ + .05) }
const garyA = (w, { u = 0, h = [-.2, -.1, 0], e = [0, 0], lid = .42, still = 0, brow }) => { const k = still ? 0 : 1; lie(w.G, w.bb, { x: GX, y: .12 + .03 * sin(u * 3.2 + 1.3) * k, z: GZ, yaw: GY, u: u * k, kick: .1 * k, h, eye: e, lid, brow }); w.s2.position.set(GX + .25, .035, GZ + .25) }
// spray: from the rail of his board and from under the sponge. Everything flies to the left, because they ride to the right
const spray = (w, u, a = 1) => { w.dr.put(i => { const q = mod(hs(i) + u * (1.6 + hs(i + 2)), 1), b = i % 5 < 3, x0 = b ? AX - .55 + .9 * hs(i + 9) : GX - .1, z0 = b ? AZ + .2 : GZ + .1, r = (.012 + .03 * hs(i + 5)) * a * (1 - q * .6); return [x0 - q * (1.0 + 1.4 * hs(i + 1)), .08 + (b ? 1.5 : .8) * q * (1 - q) * (.4 + 1.2 * hs(i + 3)) * 1.6, z0 + (hs(i + 7) - .35) * .9 * q, r] }); w.wk.put(i => { const q = mod(hs(i + 40) + u * .9, 1), b = i % 2, s = q * 2.6; return [(b ? AX - .5 : GX - .3) - s, .05, (b ? AZ + .12 : GZ + .05) + (hs(i) - .5) * (.2 + s * .35), (.05 + .09 * hs(i + 1)) * a * sin(Math.min(1, q * 1.2) * PI), .025, .07] }) }

const C1 = clock(0), s1 = (w, t) => { const u = C1.u(t); camA(w); w.wv.set(u, u * 5.5); const a = amp('a', u), tn = ramp(u, -.12, .22); brodyA(w, { u, turn: tn, open: clamp(.32 + a * .9), lid: .3 + .1 * a, yw: 0 }); garyA(w, { u, h: [-.2, .05, 0], e: [0, .1] }); spray(w, u) }
const C2 = clock(1), s2 = (w, t) => { const b = C2.b(t), u0 = C1.u(LEN[0] / 30); camA(w); w.wv.set(0, u0 * 5.5); const jolt = .03 * hit(b, 4, 5) * sin((b - 4) * 40)
  brodyA(w, { u: u0, turn: 1, open: .85, lid: .16, still: 1, eyes: [0, 0] }); w.cb.position.set(AX, .02, AZ); w.cb.rotation.y = .1 + jolt; w.T.root.updateMatrixWorld(true)
  // Gary: nothing. A blink. He looks at Brody. He looks at us
  const l1 = ramp(b, 5.0, 5.4), l2 = ramp(b, 6.4, 6.9), bk = sin(clamp((b - 4.5) / .55) * PI) + sin(clamp((b - 7.45) / .5) * PI); garyA(w, { u: 0, still: 1, h: [-.2, .05, 0] }); const L = toLens(w, w.G, l2, [mix(-.2, -.5, l1), mix(.05, -.18, l1), 0]); garyA(w, { u: 0, still: 1, h: L, e: [-.18 * l1 * (1 - l2), -.12 * l1 * (1 - l2)], lid: mix(.42, 1, clamp(bk)) })
  w.dr.put(i => { if (i > 46) return; const q = mod(hs(i) + b * .07, 1); return [mix(-1.6, 1.6, hs(i + 3)) + .1 * sin(b + i), 3.4 - q * 3.4, AZ + mix(-1, 2.6, hs(i + 6)), .012 + .012 * hs(i)] }); w.wk.put(() => 0) }

// ================= 3: the top of the wave. The hat, and over the edge
const C3 = clock(2), HT = 3.7, top3 = w => { const p = w.P = stage(w, 3); w.scene.fog = null; w.wv = surf(p, { H: HT, L: 5.4, fz: 1 }); const g = w.sl = new T.Group(); p.add(g); g.add(w.G.root); w.bb = sponge(); g.add(w.bb); w.wh = wool(); w.G.head.add(w.wh); w.temp.push(w.wh); w.sn = many(p, 90, M('#ffffff', .95, { emissive: '#cfe8f5', emissiveIntensity: .4 }), 8) }
const s3 = (w, t) => { const b = C3.b(t), tip = ramp(b, 10.7, 12.05), G = w.G; eye(w, [0, HT + .35, 5.0], 1225, 34, { focus: [0, HT, .4] }); w.wv.set(0, 2)
  w.sl.position.set(0, HT + .2, .1); w.sl.rotation.x = mix(-.02, .42, tip * tip) + .02 * sin(b * 5) * (1 - tip); const dn = ramp(b, 8.1, 8.6) * (1 - ramp(b, 9.2, 9.6)); const lk = ramp(b, 10.3, 10.6) * (1 - ramp(b, 11.2, 11.5)), jig = .05 * hit(b, 10, 6)
  const P = { x: 0, y: 0, z: -.62 + .25 * tip * tip, yaw: 0, u: 0, kick: 0, h: [mix(-.3, .12, dn) + jig, 0, 0], eye: [.25 * dn, 0], lid: mix(.42, 1, sin(clamp((b - 9.85) / .5) * PI)) }; lie(G, w.bb, P); if (lk > 0) { P.h = toLens(w, G, lk, P.h); lie(G, w.bb, P) }
  const q = pop(lin(b, 10, 10.3)); w.wh.visible = b >= 10; w.wh.position.set(0, .33 + .5 * (1 - q) * (b < 10.3 ? 1 : 0), -.02); w.wh.rotation.x = -.12; w.wh.scale.set(1.05 * (2 - q), 1.05 * q, 1.05 * (2 - q)); w.wh.pom.position.x = .03 * sin((b - 10) * 12) * hit(b, 10, 2)
  w.sn.put(i => { const s = (b - 10.7 - hs(i) * 1.1) * .46; if (s < 0 || s > .6) return; const k = i % 2 ? 1 : -1; return [k * (.25 + hs(i + 1) * .3 + s * .5), HT + .12 + .5 * s - 2.6 * s * s, .5 + s * (.8 + hs(i + 4)), .02 + .03 * hs(i + 2)] }) }

// ================= 4: down. The camera runs in front of him
const C4 = clock(3), SA = .40, TA = Math.tan(SA)
const TRACK = FACE.replace('smoothstep(.90, .985, up + (i2 - .5) * .10)', '(.25 + .6 * smoothstep(.45, .62, fb(vec2(x * .8, z * .35))))').replace('smoothstep(.93, 1., h + (i2 - .5) * .1) * .9', '0.')
const down4 = w => { const p = w.P = stage(w, 3); w.scene.fog = null; const g = new T.PlaneGeometry(70, 90, 1, 1).rotateX(-PI / 2); g.translate(0, 0, -30); const s = w.pl = add(p, g, mats(uni(9, 1), TRACK)); s.rotation.x = SA; s.castShadow = false; s.frustumCulled = false
  w.lp = many(p, 120, M('#ffffff', .95, { emissive: '#cfe8f5', emissiveIntensity: .45 }), 12); const d = 27; w.lp.put(i => { const x = mix(-20, 20, (i + .5) / 120), r = .55 + .5 * hs(i); return [x, d * TA + .1 + .3 * sin(x * .4), -d + .5, r * 1.3, r * .8, r] })
  const sl = w.sl = new T.Group(); p.add(sl); sl.add(w.G.root); w.bb = sponge(); sl.add(w.bb); w.wh = wool(); w.G.head.add(w.wh); w.temp.push(w.wh); w.sh = blob(p, .9, .4); w.sh.rotation.x = SA; w.sh.scale.set(.8, 1, 1.2); w.sn = many(p, 420, M('#ffffff', .95, { emissive: '#d9eefa', emissiveIntensity: .5 }), 8)
  w.gt = Array.from({ length: 8 }, (_, i) => { const q = new T.Group(); cy(q, .03, .03, 1.7, i % 2 ? '#2456b0' : '#e8483f', 0, .8, 0, 10); const c = add(q, new T.PlaneGeometry(.55, .36), M(i % 2 ? '#2456b0' : '#e8483f', .7, { side: T.DoubleSide }), .3, 1.4, 0); c.rotation.y = .2; p.add(q); return q }) }
const s4 = (w, t) => { const b = C4.b(t), u = t, G = w.G, V0 = 15, go = V0 * u, j = lin(b, 15, 16.3), air = b > 15 && b < 16.3 ? 4 * j * (1 - j) : 0, land = hit(b, 16.3, 3), sway = .38 * sin(b * 1.15 - .5) * (1 - ramp(b, 14.7, 15) * (1 - ramp(b, 16.3, 16.9)))
  eye(w, [.0, -5.1 * TA + 1.3 + .02 * sin(u * 47) , 5.1], 1800, 36, { focus: [0, .3, 0] }); w.pl.material.uniforms.runz.value = -go / cos(SA); w.pl.material.uniforms.run.value = 0
  w.sl.position.set(sway, .16 + .95 * air + .012 * sin(u * 61) * (air ? 0 : 1) - .05 * land, 0); w.sl.rotation.set(SA - .28 * air, 0, -.32 * cos(b * 1.15 - .5) * (air ? 0 : .6)); w.sh.position.set(sway, .06, .05 + .1); w.sh.scale.set(.8 * (1 - .45 * air), 1, 1.2 * (1 - .45 * air))
  lie(G, w.bb, { x: 0, y: 0, z: -.35, yaw: 0, u, kick: .25, h: [-.34 + .05 * land, -.12 * cos(b * 1.15 - .5), 0], lid: mix(.44, 1, sin(clamp((b - 15.45) / .55) * PI)), neck: -.9 })
  w.wh.position.set(0, .33 + .1 * air, -.02); w.wh.rotation.x = -.2; w.wh.scale.setScalar(1.05); w.wh.pom.position.set(.03 * sin(u * 23), .3 + .03 * sin(u * 31), -.06)
  w.gt.forEach((q, i) => { const z = mod(i * 5.2 + go, 41.6) - 34, x = (i % 2 ? 1 : -1) * (1.35 + .25 * hs(i)); q.position.set(x, -z * TA, z); q.visible = z < 4.2; q.rotation.z = (i % 2 ? -1 : 1) * .06 })
  w.sn.put(i => { if (air && i > 40) return; const s = i % 2 ? 1 : -1, q = mod(hs(i) + u * (2.0 + hs(i + 1)), 1), e = 1 + .5 * land, z = .35 - q * 3.4, x = sway + s * (.24 + q * (.35 + 1.1 * hs(i + 2)) * e); return [x, -z * TA + .06 + (1.5 * q * (1 - q)) * (.25 + 1.2 * hs(i + 3)) * e, z, (.02 + .055 * hs(i + 4)) * sin(Math.min(1, q * 1.3 + .1) * PI) * e] }) }

// ================= 5: the wave is a ski resort now. He is the slalom pole
const C5 = clock(4), H5 = 6.9, L5 = 11.5, CREW = [['#14b8b0', '#ffd23a', '#7a4fd0'], ['#ff3d8b', '#ffffff', '#2456b0'], ['#ffb02e', '#2456b0', '#e8483f'], ['#6fd35a', '#ff7a1c', '#1d2731'], ['#7a4fd0', '#ffe14d', '#14b8b0'], ['#2f9ad8', '#ff5f55', '#ffb02e'], ['#e8483f', '#ffffff', '#2f9e6e'], ['#ff9fd0', '#5a3b22', '#2f9ad8']]
const SK = ['#c98d62', '#f1c6a8', '#8a5a3c', '#f2b09a', '#5e3a26', '#e8b48a', '#f1c6a8', '#c98d62']
const resort = w => { const p = w.P = stage(w, 9); w.scene.fog = null; w.wv = surf(p, { H: H5, L: L5, fz: 1, pow: 1.35, W: 20 }); const Y = w.wv.y
  w.crew = CREW.slice(0, 6).map(([su, a, b], i) => { const f = dude({ skin: SK[i], lid: SK[i], hair: '#3a2417', suit: su, name: 'P' + i }), h = wool(a, b, 1.25); h.position.set(0, .12, -.02); f.head.add(h); f.bd = sponge([null, '#14b8b0', '#ff3d8b', '#ffd23a'][i % 4]); p.add(f.root); p.add(f.bd); w.temp.push(f.root); return f })
  // the lift: two pylons, one rope, chairs
  const a = w.la = V(-3.3, 0, 4.6), c = w.lb = V(2.75, 0, .6); a.y = Y(a.x, a.z) + 1.5; c.y = Y(c.x, c.z) + .85; for (const q of [a, c]) { rod(p, V(q.x, q.y - 4.2, q.z), V(q.x, q.y + .1, q.z), .09, M('#39444d', .5)); bx(p, .9, .1, .12, M('#39444d', .5), q.x, q.y + .1, q.z); for (const s of [-1, 1]) { const k = cy(p, .13, .13, .06, '#e8483f', q.x + s * .38, q.y + .1, q.z + .08, 20); k.rotation.x = PI / 2 } } rod(p, a.clone().lerp(c, -.6), a.clone().lerp(c, 1.5), .022, M('#1d2126', .5))
  w.ch = [3, 4, 5].map(() => { const g = new T.Group(); rod(g, V(0, 0, 0), V(0, -1.0, -.12), .025, M('#39444d', .5)); bx(g, .9, .06, .42, M('#e8483f', .6), 0, -1.45, .08); bx(g, .9, .5, .05, M('#e8483f', .6), 0, -1.2, -.14); rod(g, V(-.45, -1.45, -.12), V(0, -1, -.12), .02, M('#39444d', .5)); rod(g, V(.45, -1.45, -.12), V(0, -1, -.12), .02, M('#39444d', .5)); p.add(g); return g })
  grin(w); w.kb = kevin(1); p.add(w.kb); w.cb = cube(); p.add(w.cb); w.fg = flag(); p.add(w.fg); w.bb = sponge(); p.add(w.bb); w.wh = wool('#e8483f', '#ffffff', 1.05); w.wh.position.set(0, .33, -.02); w.G.head.add(w.wh); w.temp.push(w.wh)
  w.sd = Array.from({ length: 4 }, () => blob(p, .75, .34)); w.sn = many(p, 420, M('#ffffff', .95, { emissive: '#d9eefa', emissiveIntensity: .5 }), 7) }
const BX5 = .12, BZ5 = 7.5
const run5 = (Y, k, i, side) => { const z = mix(.4, 13.6, k), A = .75 + .35 * hs(i), x = BX5 + side * (.95 + .5 * hs(i + 2)) * sin(clamp((z - 1) / 12.5) * PI) ** .8 * (1 + .0 * A) + .5 * sin(z * .9 + i * 2) * clamp(Math.abs(z - BZ5) / 3), e = .05, dy = (Y(x, z + e) - Y(x, z - e)) / (2 * e); return [x, Y(x, z), z, Math.atan(-dy)] }
const slide = (f, bd, sh, Y, k, i, side, u, lid) => { const [x, y, z, sl] = run5(Y, k, i, side), [x2, , z2] = run5(Y, k + .01, i, side), yaw = Math.atan2(x2 - x, z2 - z); lie(f, bd, { x, y: y + .06, z, yaw, u, kick: .25, h: [-.3, 0, 0], lid }); const q = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), sl * .9), c = V(x, y, z); for (const o of [f.root, bd]) { o.position.sub(c).applyQuaternion(q).add(c); o.quaternion.premultiply(q); o.updateMatrixWorld(true) } sh.position.set(x, y + .05, z + .1); sh.rotation.x = sl; return [x, y, z] }
const s5 = (w, t) => { const b = C5.b(t), u = t, Y = w.wv.y, tr = []; eye(w, [0, 3.0, 20.5], 1255, 30, { focus: [0, 2.6, 6] }); w.wv.set(0, 2)
  // Gary comes down closest to him, on the left, and is past him on beat 22
  const kg = lin(b, 18.6, 24.6) * .98 + .02; tr.push(slide(w.G, w.bb, w.sd[0], Y, kg, 7, -1, u, .44))
  w.crew.slice(0, 3).forEach((f, i) => { const k = mod([.50, .14, .80][i] + u * .27, 1), s = [1, 1, -1][i]; tr.push(slide(f, f.bd, w.sd[i + 1], Y, k, i, s, u + i, .2)) })
  w.crew.slice(3).forEach((f, i) => { const k = mod([.10, .43, .76][i] + u * .05, 1) * 1.1 - .05, q = w.la.clone().lerp(w.lb, k), g = w.ch[i], sw = .05 * sin(u * 2 + i); g.position.copy(q); g.rotation.z = sw; const s = f.d.leg * 2 + f.d.foot; pose(f, { x: q.x + 1.4 * sw, y: q.y - 1.42, z: q.z + .1, sink: s, yaw: .1, lL: [1.4, .14, 1.25 + .15 * sin(u * 3 + i)], lR: [1.4, .14, 1.25 - .15 * sin(u * 3 + i)], aL: [.7, .1, 1.1], aR: [.7, .1, 1.1], h: [.05, .25 * sin(u + i * 2), 0], lid: .2 }); f.bd.position.set(q.x + 1.4 * sw, q.y - 1.24, q.z + .42); f.bd.rotation.set(-.35, 0, PI / 2) })
  // Brody, the pole
  const y = Y(BX5, BZ5), f = w.T, wob = .05 * hit(b, 21.6, 3) * sin((b - 21.6) * 22); pose(f, { x: BX5, z: BZ5, yaw: .16, lL: SQ, lR: SQ, aR: POINT, aL: BAL, t: [.1, -.12, .05], h: [.2, -.72, .1], lid: .1, eye: [0, .5 * sin(b * 1.4)] }); f.open(.85); stand(f, y + .12); w.kb.position.set(BX5, y + .08, BZ5); w.kb.rotation.set(-PI / 2, PI / 2 + PI, 0, 'YXZ'); w.cb.position.set(BX5, y + .02, BZ5); w.cb.rotation.set(0, .1, wob)
  const h = f.j.hR.getWorldPosition(V(0, 0, 0)); w.fg.position.copy(h).add(V(-.02, .1, .02)); w.fg.rotation.z = .12 + wob * 2; w.fg.cl.rotation.y = .25 * sin(u * 9)
  w.sn.put(i => { const c = tr[i % tr.length], q = mod(hs(i) + u * 2.2, 1), s = i % 2 ? 1 : -1; return [c[0] + s * (.2 + q * .8 * hs(i + 2)), c[1] + .1 + 1.2 * q * (1 - q) * (.3 + hs(i + 3)) + q * .8, c[2] - q * 1.9, (.03 + .05 * hs(i + 4)) * sin(Math.min(1, q * 1.3 + .1) * PI)] }) }

// ================= 6: "Nice board."
const C6 = clock(5), SX = -.80, SZ = 5.75, setB = w => { setA(1)(w); const p = w.P; w.wh = wool(); w.wh.position.set(0, .33, -.02); w.wh.rotation.x = -.12; w.wh.scale.setScalar(1.05); w.G.head.add(w.wh); w.temp.push(w.wh); w.mg = mug(); w.G.j.hR.add(w.mg); w.temp.push(w.mg); w.st = Array.from({ length: 8 }, () => bl(p, .05, B('#ffffff', { transparent: true, opacity: .4, depthWrite: false }), 0, 0, 0)); w.s2.scale.set(.75, 1, .5) }
const level = (f, c, off, yaw) => { const h = f.j.hR; h.updateWorldMatrix(true, false); const q = h.getWorldQuaternion(new T.Quaternion()).invert(); c.quaternion.copy(q); c.hd.rotation.y = yaw; c.position.copy(h.worldToLocal(h.getWorldPosition(V(0, 0, 0)).add(V(...off)))); c.updateMatrixWorld(true) }
const s6 = (w, t) => { const b = C6.b(t), u = C6.u(t), G = w.G; eye(w, [-.2, 1.2, 11.7], 1110, 35, { focus: [0, .9, 5.3] }); w.wv.set(0, C1.u(LEN[0] / 30) * 5.5)
  const e1 = ramp(b, 24.3, 24.6), e2 = ramp(b, 27.7, 27.95); brodyA(w, { u: 1.85, turn: 1, open: .85, lid: .08, still: 1, eyes: [mix(.1, 0, e2), mix(-.45 * e1, .62, e2)] }); w.cb.position.set(AX, .02, AZ); w.cb.rotation.y = .1; 
  // a sip, then he looks at the board in the ice, says it, and looks away again
  const sip = ramp(b, 24.0, 24.35) * (1 - ramp(b, 25.0, 25.45)), lk = ramp(b, 25.1, 25.55) * (1 - ramp(b, 27.9, 28.4)), a = amp('b', u); const P = { x: SX, z: SZ, yaw: .3, lL: [0, .12, 0], lR: [0, .12, 0], aL: [.05, .2, .35], aR: mixA(reach(G, 'R', -.05, .30, .40), reach(G, 'R', -.03, .55, .35), sip), t: [-.06 * sip, 0, 0], h: [mix(mix(-.02, -.2, sip), .30, lk), mix(-.1, .62, lk), 0], lid: mix(.42, .85, sip), brow: [mix(-.01, .02, lk), 0], eye: [.12 * lk, .1 * lk] }; pose(G, P); stand(G, .05); mouth(G, clamp(a * 1.1)); level(G, w.mg, [0, .08, .09], PI)
  w.bb.position.set(SX - .42, .56, SZ + .3); w.bb.rotation.set(-.1, .35, .16); w.s2.position.set(SX, .05, SZ); const c = w.mg.getWorldPosition(V(0, 0, 0)); w.st.forEach((q, i) => { const k = mod(u * .6 + i / 8, 1); q.position.set(c.x - .12 - .22 * k + .03 * sin(i * 2 + u * 2), c.y + .15 + k * .42, c.z); q.scale.setScalar(.35 + .8 * k); q.material.opacity = .3 * sin(k * PI) })
  w.dr.put(i => { if (i > 40) return; const q = mod(hs(i) + b * .07, 1); return [mix(-1.6, 1.6, hs(i + 3)), 3.4 - q * 3.4, AZ + mix(-1, 2.6, hs(i + 6)), .012 + .012 * hs(i)] }); w.wk.put(() => 0) }

// ================= 7: it thaws, and he finishes his word
const C7 = clock(6), setC = w => { setA(0)(w); w.chip = Array.from({ length: 34 }, (_, i) => { const q = add(w.P, new T.BoxGeometry(.1 + .2 * hs(i), .1 + .24 * hs(i + 3), .08 + .12 * hs(i + 6)), ICE()); q.material.opacity = .7; return q }) }
const s7 = (w, t) => { const b = C7.b(t), u = C7.u(t), s = t, back = ramp(b, 30.5, 31.5); camA(w); w.wv.set(u, u * 5.5 + 3); const a = amp('g', u); brodyA(w, { u, turn: 1 - back, open: clamp(.35 + a * .9 - .1 * back), lid: .26, dip: .1 * hit(b, 29, 4) }); garyA(w, { u, h: [-.2, .05, 0], e: [0, .1], lid: mix(.42, 1, sin(clamp((b - 29.9) / .6) * PI)) }); spray(w, u, 1 + 1.2 * hit(b, 29, 2))
  w.chip.forEach((q, i) => { const c = hs(i + 20) * 6.28, v = 1.6 + 2.6 * hs(i + 6), y = .4 + 1.5 * hs(i + 8) + (1.0 + 3.2 * hs(i + 1)) * s - 6.5 * s * s; q.visible = y > .02; q.position.set(AX + cos(c) * (.45 + v * s) - 1.2 * s, y, AZ + .3 + Math.abs(sin(c)) * (.3 + v * s)); q.rotation.set(s * 9 * hs(i), s * 7 + i, s * 11 * (hs(i + 2) - .5)) }); }

// ---- his words on the picture. The word freezes with him
const word = (g, s, x, y, size, ice = 0, k = 1, ink = '#7df3e6') => { g.save(); g.translate(x, y); g.scale(k, k); g.font = `${size}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (ice) { const w = g.measureText(s).width; g.fillStyle = '#eafaff'; g.strokeStyle = '#2b7fae'; g.lineWidth = 7; for (let i = 0; i < 13; i++) { const px = -w / 2 + 14 + (w - 28) * i / 12, l = 26 + 62 * hs(i + 2) ** 1.5; g.beginPath(); g.moveTo(px - 11, size * .28); g.lineTo(px + 11, size * .28); g.lineTo(px, size * .28 + l * ice); g.closePath(); g.stroke(); g.fill() } } g.lineWidth = size * .24; g.strokeStyle = ice ? '#2b7fae' : '#10212e'; g.strokeText(s, 0, 4); g.fillStyle = ice ? '#e3f7ff' : ink; g.fillText(s, 0, 0); if (ice) { g.fillStyle = '#ffffff'; g.beginPath(); g.rect(-900, -size, 1800, size * .72); g.clip(); g.fillText(s, 0, 0) } g.restore() }
const two = (g, a, b, ice, k, kb = k) => { word(g, a, 262, 672, 138, ice, k); if (b) word(g, b, 262, 822, 138, ice, kb) }
const overs = [
  (g, t) => { const u = t, n = ENV.at.n ?? .72; const m = ENV.at.m ?? n + .3; if (u > .03 && u < n) word(g, 'GARY!', 262, 745, 150, 0, pop(lin(u, .03, .16))); else if (u >= n) two(g, 'NICE', u >= m ? 'SPON–' : 0, 0, pop(lin(u, n, n + .12)), pop(lin(u, m, m + .12))) },
  (g, t) => two(g, 'NICE', 'SPON–', pop(lin(t, 0, .3)), 1 + .05 * Math.exp(-t * 9) * sin(t * 60)),
  0, 0, 0,
  (g, t) => { const u = C6.u(t), a = ENV.at.b; if (u > a - .03 && u < a + (ENV.b.length || 24) / 30 + .35) word(g, 'NICE BOARD.', 560, 1745, 142, 0, pop(lin(u, a - .03, a + .1)), '#ffe14d') },
  (g, t) => { if (t > .06 && t < .85) word(g, '–GE!', 262, 745, 170, 0, pop(lin(t, .06, .2))) },
]
const S = (i, o) => ({ time: 'eis', freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], set: 'none', music: 'none', pre: 0, post: 0, push: 0, punch: 0, sea: 0, min: LEN[i] / 30, lines: [], ...(overs[i] ? { over: overs[i] } : {}), ...o })
export default {
  nr: 133, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'he laughs at the sponge -> the sea freezes, and he with it -> the sponge is a sledge -> he is the slalom pole -> nice board -> he has learned nothing',
  hook: '', title: 'Nice sponge, Gary.', caption: 'Never laugh at a boogie boarder.', comment: 'The lift is free. For sponges. (Gary)', tags: ['#bodyboarding'], tag: '',
  shots: [
    S(0, { time: 'welle', init: setA(0), tick: s1 }),
    S(1, { init: setA(1), tick: s2 }),
    S(2, { init: top3, tick: s3 }),
    S(3, { init: down4, tick: s4 }),
    S(4, { init: resort, tick: s5 }),
    S(5, { init: setB, tick: s6 }),
    S(6, { time: 'welle', init: setC, tick: s7 }),
  ],
}
