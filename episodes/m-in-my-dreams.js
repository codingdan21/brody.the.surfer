import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { beginner, bake, herd, boardGeo, flat, wet, BOARDS } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, hit, M, B, add, bx, bl, cy, rod, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, DRY, mats, sea, beach, beachTick } from '../web/friend.js'
// "Surfing in my dreams / Surfing in real life" (Daniel, 25 Dec 2026, 15:05: "What's a surfer's dream? ... show reality", 15:07 "dead dry humour like bau.ronny", 15:26 "more relatable: expectations, or what you dream at night").
// He dreams in gold and in slow motion and whispers to himself; a hard cut shows the truth. The truth is grey, still, and answers in three words. At the end the dream is real, but it is Gary's.
// Everything here can really happen. No magic, no monsters.
const say = (who, text, act, o) => [who, text, { act, ...o }]
const DREAM = 'whispering dreamily to himself, half asleep, slow and breathy, deeply moved by himself, completely serious'
const DR = 'bone dry, flat, no emotion at all, matter of fact, clear'
await new FontFace('Thin', 'url(/fonts/Poppins-Light.ttf)').load().then(f => document.fonts.add(f)).catch(() => 0)

const L = (sky, o) => ({ sky, fog: sky[1], sun: '#fff4dc', si: 2.4, hemi: 1.3, dir: [5, 10, 9], sea: ['#1d7f8f', '#7fd0cb'], ...o })
Object.assign(TIMES, { gold: L(['#e9803a', '#ffe0a0'], { sun: '#ffd09a', si: 2.5, hemi: 1.15, dir: [-5, 6, 8] }), frueh: L(['#4c5f7d', '#c3b3b4'], { sun: '#cdd6ea', si: 1.35, hemi: 1.35, dir: [-4, 9, 8] }),
  dunst: L(['#8fa3ae', '#d2dadb'], { sun: '#f2f4f5', si: 1.5, hemi: 1.6, dir: [4, 12, 8] }), kerze: L(['#1a0c12', '#2b131b'], { sun: '#ffb46e', si: 1.7, hemi: .62, dir: [0, 3, 6] }), mittag: L(['#7fb6d4', '#d9eaec'], { sun: '#fffaf0', si: 2.1, hemi: 1.45, dir: [3, 12, 7] }) })

// ---- people
const amp = (i, who, t) => { for (const l of i.L) if (l.who === who) { const e = l.env[Math.floor((t - l.start) * 30)]; if (t >= l.start && e) return clamp(e * 1.05) } return 0 }
const mouth = (f, o) => { f.hole.scale.set(mix(1, .85, o), mix(.06, .85, o), .35); f.lips.scale.set(mix(1, .86, o), mix(.1, .88, o), 1); f.tongue.visible = o > .25; f.tongue.position.y = -.03 * o }
const stand = (f, y) => { let m = 9; for (const k of ['fL', 'fR']) m = Math.min(m, f.j[k].getWorldPosition(V(0, 0, 0)).y); f.root.position.y += y + .062 - m; f.root.updateMatrixWorld(true) }
const blink = (t, ...at) => at.reduce((a, b) => a + sin(clamp((t - b) / .2) * PI), 0)
const seat = f => f.d.leg * 2 + f.d.foot
const SITL = { lL: [1.18, .55, 1.25], lR: [1.18, .55, 1.25] }
const LAY = { prone: 1, pitch: 1.27, aL: [1.9, .3, .95, .3], aR: [1.9, .3, .95, .3], neck: -.85 }
const lie = (f, bd, { x, y, z, yaw, u = 0, h = [-.26, 0, 0], eye: e = [0, 0], lid = .42, kick = .1, brow = [-.01, 0] }) => { const fw = V(sin(yaw), 0, cos(yaw)); pose(f, { ...LAY, x, y: y + .16, z, yaw, lL: [-.12, .12, .25 + kick * sin(u * 7)], lR: [-.12, .12, .25 - kick * sin(u * 7)], h, eye: e, lid, brow }); bd.position.set(x + fw.x * .42, y - .01, z + fw.z * .42); bd.rotation.set(-PI / 2 - .05, yaw + PI, 0, 'YXZ') }
const sponge = (s = [1.25, 1.12, 1.2]) => { const b = props.bodyboard(); b.scale.set(...s); return b }
const mug = (s = 1.3) => { const g = new T.Group(), W = M('#ffffff', .3, { side: T.DoubleSide }), BL = M('#2456b0', .3); add(g, new T.CylinderGeometry(.115, .092, .2, 36, 1, true), W); cy(g, .092, .09, .01, '#ffffff', 0, -.098, 0); cy(g, .11, .108, .01, M('#5b2f16', .3), 0, .07, 0, 32); const r = add(g, new T.TorusGeometry(.115, .011, 8, 36), BL, 0, .1, 0); r.rotation.x = PI / 2; g.hd = new T.Group(); add(g.hd, new T.TorusGeometry(.056, .017, 10, 22), BL, .14, 0, 0); g.add(g.hd); g.scale.setScalar(s); return g }
const level = (f, c, off, yaw) => { const h = f.j.hR; h.updateWorldMatrix(true, false); const q = h.getWorldQuaternion(new T.Quaternion()).invert(); c.quaternion.copy(q); c.hd.rotation.y = yaw; c.position.copy(h.worldToLocal(h.getWorldPosition(V(0, 0, 0)).add(V(...off)))); c.updateMatrixWorld(true) }
const ownMug = w => { w.mg = mug(); w.G.j.hR.add(w.mg); w.temp.push(w.mg) }
const HOLD = [-.05, .30, .40], SIP = [-.03, .55, .35]
const disc = (p, x, y, z, r, c = '#fff6d8') => { const g = add(p, new T.CircleGeometry(r, 64), B(c), x, y, z), k = add(p, new T.PlaneGeometry(r * 9, r * 9), B('#ffffff', { map: canvas(256, 256, (q, W) => { const l = q.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); l.addColorStop(0, 'rgba(255,240,190,.75)'); l.addColorStop(.25, 'rgba(255,225,150,.35)'); l.addColorStop(1, 'rgba(255,210,130,0)'); q.fillStyle = l; q.fillRect(0, 0, W, W) }), transparent: true, depthWrite: false }), x, y, z - .5); k.renderOrder = -2; g.renderOrder = -1; return g }
const GOLDSEA = { near: '#c8662a', far: '#f3a551', lite: '#ffe9b0', haze: '#ffcf86', z0: 30, d0: 26, d1: 220, rip: 1.1 }

// ---- the wave (from "Nice sponge"), here only as water. H high, L from the crest to the foot, crest on z 0, it falls towards us
const FACE = `uniform float H, run; uniform vec3 deep, mid, glow, foam; void main(){ float h = clamp(wp.y / H, 0., 1.), x = wp.x + run, z = wp.z, c = wp.y - z * .55;
  float s1 = fb(vec2(x * .5, (c - t * 1.1) * .9 + 3.)), s2 = fb(vec2(x * 1.9 + c * .4, (c - t * 1.5) * 2.4)), s3 = fb(vec2(x * 5.5 + c * 2., (c - t * 1.9) * 4.6));
  vec3 w = mix(deep, mid, smoothstep(.0, .7, h + (s1 - .5) * .7)); w = mix(w, glow, smoothstep(.45, 1., h + (s2 - .5) * .4) * .85); w = mix(w, foam, smoothstep(.60, .74, s2) * .42 + smoothstep(.65, .74, s3) * .28); w = mix(w, foam, smoothstep(.9, 1., h + (s2 - .5) * .12) * .8); gl_FragColor = vec4(w, 1.); }`
const surf = (p, { H = 3.6, L = 6.4, W = 15, pow = 1.9, z0 = 0, foot = 26, deep = '#2f6468', mid = '#c98d4e', glow = '#ffe9ae', foam = '#fffbea' } = {}) => { const NX = 90, NZ = 90, g = new T.PlaneGeometry(1, 1, NX, NZ), P = g.attributes.position, o = new T.Group(); p.add(o); o.position.z = z0
  o.y = (x, z) => { const e = 1 - .22 * clamp(Math.abs(x) / 14) ** 2 + .02 * sin(x * .9); return H * e * (z < 0 ? Math.exp(-((z / 1.2) ** 2)) : z < L ? (1 - z / L) ** pow : 0) }
  for (let i = 0; i < P.count; i++) { const x = mix(-W, W, (i % (NX + 1)) / NX), v = Math.floor(i / (NX + 1)) / NZ, z = v < .12 ? mix(-4, 0, v / .12) : v < .72 ? mix(0, L, (v - .12) / .6) : mix(L, L + foot, ((v - .72) / .28) ** 1.6); P.setXYZ(i, x, o.y(x, z), z) } g.computeVertexNormals()
  o.m = add(o, g, mats({ t: 0, H, run: 0, deep, mid, glow, foam }, FACE)); o.m.frustumCulled = false; const U = o.m.material.uniforms; o.lip = many(o, 210, M(foam, .9, { emissive: '#e8a860', emissiveIntensity: .45 }), 12)
  o.set = (t, run = 0) => { U.t.value = t; U.run.value = run; o.lip.put(i => { const x = mix(-W * .66, W * .66, (i + .5) / 210), r = (.09 + .13 * hs(i)) * H / 3.6; return [x, o.y(x, 0) + .02 + .05 * sin(i * 3 + t * 9), .12 + .22 * hs(i + 3) + .05 * sin(i + t * 7), r * 1.25, r * .8, r] }) }; return o }

// ================= advert 1: "Surfing. Pure freedom." He turns his head to us, very slowly. Drops fly
const ad1 = w => { const p = w.P = stage(w, 3); w.scene.fog = null; w.bc = beach(w, p, { shore: -2.6, near: '#d97a34', far: '#f0a04c', lite: '#ffeebc', haze: '#ffcf86' }); w.bc.sand.material.color.set('#ffcf9c'); w.sd = disc(p, -1.1, 3.0, -40, 2.6); w.kb = kevin(1); w.kb.scale.setScalar(1.08); p.add(w.kb); w.dr = many(p, 90, M('#fff6dc', .2, { emissive: '#ffd890', emissiveIntensity: .7 }), 8) }
const t1 = (w, t, i) => { const f = w.T, k = ramp(t, .1, 1.7), u = t * .5; beachTick(w.bc, u); eye(w, [0, 1.42, 4.5 - .1 * t], 1130, 34, { focus: [0, 1.6, 0] })
  pose(f, { x: -.2, z: 0, yaw: mix(.75, .22, k), lL: [.04, .12, .05], lR: [.04, .12, .05], aL: [.12, .62, .05, .1], aR: [.05, .16, .22], t: [-.05, 0, 0], h: [mix(-.42, -.06, k), mix(.75, -.18, k), mix(-.2, .05, k)], lid: mix(.95, .5, ramp(t, .7, 1.5)), brow: [.005, .06] }); mouth(f, 0); stand(f, .0)
  w.kb.position.set(.42, 1.02, -.12); w.kb.rotation.set(.04, -.25, -.07)
  const h = f.head.getWorldPosition(V(0, 0, 0)); w.dr.put(q => { const s = t - .12 - hs(q) * .9; if (s < 0 || s > 2.4) return; const a = mix(.2, 2.5, hs(q + 3)), v = .35 + .75 * hs(q + 5); return [h.x + cos(a) * (.25 + v * s * .8), h.y + .2 + sin(a) * (.15 + v * s * .55) - .16 * s * s, h.z + .1 + (hs(q + 7) - .4) * s * .6, .010 + .016 * hs(q + 9)] }) }

// ================= truth 1: 5:40, the car park. Brody leans out of the van, Gary has been here for a while
const VC = ['#e0893a', '#d8d3c4', '#5f8f6a', '#b9483c', '#6d7fa6', '#d9b14a', '#8a96a0', '#3f6f8c']
const park = w => { const p = w.P = stage(w, 4); w.scene.fog = new T.Fog('#b9b0b6', 14, 60); const g = add(p, new T.PlaneGeometry(200, 200).rotateX(-PI / 2), M('#5b6068', .95), 0, 0, 0); g.receiveShadow = true; g.castShadow = false
  const vg = VC.slice(0, 5).map((c, i) => { const v = props.van(c, i % 2 ? '#f4efe2' : '#efe6d2', i % 3 ? 2 + i % 2 : 0); v.rotation.y = -PI / 2; const h = new T.Group(); h.add(v); return bake(h, .5, 0) }); w.vans = herd(p, vg, 60); w.vans.put(i => { const row = Math.floor(i / 12), c = i % 12 - 5.5; return [c * 2.12 + (row % 2) * .5, 0, -5.2 - row * 5.6, (hs(i) - .5) * .05] })
  const v = w.van = props.van('#3fa7b5', '#f4efe2', 2); p.add(v); w.gl = v.children.filter(o => Math.abs(o.position.y - 1.56) < .01 && Math.abs(o.position.x - .65) < .01 && o.position.z > 0)[0]; w.gl.visible = false
  bx(v, .85, .52, .02, B('#141a20'), .65, 1.56, .866).castShadow = false; for (const [a, b, x, y] of [[.95, .05, .65, 1.83], [.95, .06, .65, 1.29], [.05, .58, .2, 1.56], [.05, .58, 1.1, 1.56]]) bx(v, a, b, .05, '#c9d2d6', x, y, .88)
  ownMug(w); for (const k of ['lL', 'lR']) w.T.j[k].visible = false; w.temp.push({ removeFromParent() { for (const k of ['lL', 'lR']) w.T.j[k].visible = true } }) }
const VX = -1.08
const tPark = (w, t, i) => { const f = w.T, G = w.G; eye(w, [0, 1.5, 7.3], 960, 30, { focus: [0, 1.4, 1] }); w.van.position.set(VX, 0, 0); w.van.position.y = .004 * sin(t * 70)
  const a = amp(i, 'T', t), b = amp(i, 'G', t), l1 = i.L[0], l2 = i.L[1], after = ramp(t, l2.end + .1, l2.end + .4)
  pose(f, { x: VX + .60, y: .0, z: .52, yaw: .45, pitch: .42, aL: [.9, .35, 1.3], aR: [.9, .35, 1.3], neck: -.2, h: [mix(-.10, .16, after), mix(.30, -.25, after), 0], lid: mix(.42, .6, after) + .5 * blink(t, l2.end + .15), brow: [0, 0], eye: [0, mix(.15, 0, after)] }); mouth(f, a); f.root.position.y = -.24; f.root.updateMatrixWorld(true)
  const lk = ramp(t, l1.start, l1.start + .35) * (1 - ramp(t, l2.end + .15, l2.end + .5)), sip = ramp(t, l2.end + .35, l2.end + .7)
  pose(G, { x: .60, z: 1.15, yaw: -.35, lL: [0, .12, 0], lR: [0, .12, 0], aL: [.05, .2, .3], aR: mixA(reach(G, 'R', ...HOLD), reach(G, 'R', ...SIP), sip), h: [mix(-.02, -.14, sip), mix(.25, -.55, lk), 0], lid: mix(.42, .75, sip) + .5 * blink(t, .25), eye: [0, -.12 * lk] }); mouth(G, b); stand(G, 0); level(G, w.mg, [0, .08, .09], PI) }

// ================= the line-up: advert 2 and truth 2 have the same camera. Only the people are new
const camSea = (w, t) => eye(w, [0, 2.0, 6.6 - .05 * t], 610, 36, { focus: [0, .8, 0] })
const brodySits = (w, { x = 0, z = 0, u = 0, yaw = 0, h = [0, 0, 0], lid = .4, eyes = [0, 0], o = 0, brow = [0, 0], arms = [.55, .16, .62], t = [.12, 0, 0] }) => { const f = w.T, y = .10 + .02 * sin(u * 2); pose(f, { x, y, z, yaw, sink: seat(f), ...SITL, aL: arms, aR: arms, t, h, lid, eye: eyes, brow }); mouth(f, o); w.kb.position.set(x, y - .1, z + .1); w.kb.rotation.set(-PI / 2 + .12, yaw + PI, .02 * sin(u * 2 + 1), 'YXZ') }
const ad2 = w => { const p = w.P = stage(w, 4); w.scene.fog = null; w.se = sea(p, GOLDSEA); w.sd = disc(p, 0, 9.5, -120, 6.4); w.kb = kevin(1); p.add(w.kb) }
const t2 = (w, t) => { w.se.material.uniforms.t.value = t * .5; camSea(w, t); brodySits(w, { u: t * .6, h: [-.16, .35, 0], lid: .7, t: [.02, 0, 0], brow: [.005, .05] }) }

// thirty people. Body and right arm are separate, so that everybody can raise a hand
const N = 30, PEOPLE = Array.from({ length: N }, (_, i) => { const row = [0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4][i], in_ = [[-.98, -.60, .60, .98], 5, 6, 6, 9][row], k = [0, 4, 9, 15, 21][row], j = i - k
  const x = row ? (j - (in_ - 1) / 2) * [.0, .56, .54, .62, .5][row] + (hs(i) - .5) * .10 : in_[j] * 1.02, z = [-.35, -1.25, -2.3, -3.5, -4.9][row] - (row ? .3 * hs(i + 3) : Math.abs(in_[j]) > .8 ? -.35 : .25); return { x, z, yaw: clamp(-x * .22, -.4, .4) + (hs(i + 5) - .5) * .12, s: .96 + .1 * hs(i + 8), at: .10 + .28 * hs(i + 11) } })
const lineup = w => { const p = w.P = stage(w, 6); w.scene.fog = null; w.se = sea(p, { near: '#6f8b8f', far: '#a9bcbd', lite: '#dfe8e8', haze: '#cfd8d9', z0: 30, d0: 26, d1: 200, rip: .8 }); w.kb = kevin(1); p.add(w.kb)
  const geo = [], arm = [], off = []; for (let i = 0; i < 8; i++) { const f = beginner(i, { hair: false }); f.v.visible = false; wet(f, ['#26323b', '#2b4a6b', '#37414a', '#24504c', '#1d2731', '#3c4b5c', '#31383e', '#2a3a4a'][i]); f.pose({ aL: [.55, .15, .6], aR: [0, .05, .1], ...SITL }, true); f.now = structuredClone(f.want); f.moodNow = [0, 0, .45]; f.moodWant = [0, 0, .45]; f.update(0, .01, 0); f.update(0, .01, 0); f.root.updateMatrixWorld(true)
    const a = f.j.aR, s = f.root.scale.x; off.push(f.root.worldToLocal(a.getWorldPosition(V(0, 0, 0))).multiply(f.root.scale).add(V(0, -(seat(f) - .1) * f.root.scale.y, 0))); const r = a.rotation.clone(); a.rotation.set(0, 0, 0); arm.push(bake(a, .5, .02)); a.rotation.copy(r); a.visible = false; const g = bake(f.root, .6, .012), c = new T.Group(); g.translate(0, -(seat(f) - .1), 0); geo.push(g); a.visible = true; f.root.scale.setScalar(1) }
  w.body = herd(p, geo, N); w.arm = herd(p, arm, N); w.off = off; w.brd = herd(p, [boardGeo(.6, 2.0)], N, { color: i => BOARDS[i % 8] }) }
const t2b = (w, t, i) => { const l = i.L[0], f = w.T, T0 = l.end + .22, turn = ramp(t, .0, .3) * (1 - ramp(t, T0 + 1.15, T0 + 1.5)), o = amp(i, 'T', t); w.se.material.uniforms.t.value = t; camSea(w, t)
  const P = { u: t, h: [.02, mix(-.05, -.85, turn), 0], lid: .36, o, eyes: [0, -.25 * turn], t: [.10, -.25 * turn, 0] }; brodySits(w, P); const lk = ramp(t, T0 + 1.15, T0 + 1.5); if (lk > 0) { P.h = toLens(w, f, lk, P.h); P.lid = mix(.36, DRY + .06, lk) + .5 * blink(t, T0 + 1.75); brodySits(w, P) }
  const S = 1.02; w.body.put(q => { const a = PEOPLE[q]; return [a.x, .10 + .02 * sin(t * 2 + q), a.z, a.yaw, a.s * S] }); w.brd.put(q => { const a = PEOPLE[q]; return [a.x, .02 + .02 * sin(t * 2 + q), a.z + .1, a.yaw, 1, -.12] })
  const ob = new T.Object3D(); ob.rotation.order = 'YXZ'; w.arm.L.forEach(m => { m.instanceMatrix.needsUpdate = true }); PEOPLE.forEach((a, q) => { const k = ease(lin(t, T0 + a.at, T0 + a.at + .22)), c = w.off[q % 8].clone().multiplyScalar(a.s * S).applyAxisAngle(V(0, 1, 0), a.yaw), s = a.s * S; ob.position.set(a.x + c.x, .10 + .02 * sin(t * 2 + q) + c.y, a.z + c.z); ob.rotation.set(mix(-.45, -3.02 + .16 * (hs(q + 2) - .5), k), a.yaw, mix(.05, .10 * (hs(q + 6) - .5), k)); ob.scale.set(s, s * mix(1, 2.05, k), s); ob.updateMatrix(); w.arm.L[q % 8].setMatrixAt(Math.floor(q / 8), ob.matrix) }) }

// ================= advert 3: "Live in the moment." His face, eyes closed
const ad3 = w => { const p = w.P = stage(w, 2); w.scene.fog = null; w.se = sea(p, GOLDSEA); w.sd = disc(p, 9, 5.0, -90, 6) }
const t3 = (w, t) => { w.se.material.uniforms.t.value = t * .5; const f = w.T; eye(w, [0, 1.72, 2.75 - .06 * t], 1130, 34, { focus: [0, 1.7, 0] }); pose(f, { x: 0, y: -.02, z: 0, yaw: -.45, aL: [.05, .15, .1], aR: [.05, .15, .1], h: [mix(-.30, -.20, ramp(t, 0, 1.8)), .12, .04], lid: 1, brow: [.008, .08] }); mouth(f, 0) }

// ================= truth 3: dinner. She says it. He reads the forecast
const lady = () => { const f = dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a2b1a', brow: '#5a2b1a', suit: '#a81f3a', bun: true, name: 'Y' }); wet(f, '#b3203a'); f.lips.material = M('#c4283c', .5); for (const s of [-1, 1]) bl(f.head, .1, '#5a2b1a', s * .215, -.10, -.07, .55, 2.5, 1.0); bl(f.head, .17, '#5a2b1a', 0, -.12, -.17, 1.35, 1.9, .75); for (const s of [-1, 1]) bl(f.head, .024, '#ffd76a', s * .235, -.24, .06); return f }
const glow = (p, c, s) => add(p, new T.PlaneGeometry(s, s), B('#ffffff', { map: canvas(128, 128, (g, W) => { const l = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); l.addColorStop(0, `rgba(${c},.9)`); l.addColorStop(.3, `rgba(${c},.35)`); l.addColorStop(1, `rgba(${c},0)`); g.fillStyle = l; g.fillRect(0, 0, W, W) }), transparent: true, depthWrite: false }))
const dinner = w => { const p = w.P = stage(w, 3); w.scene.fog = null; add(p, new T.PlaneGeometry(30, 20), M('#5a1f2c', .95), 0, 4, -2.6).castShadow = false; bx(p, 30, .08, .1, '#7a4a2a', 0, .95, -2.55)
  for (const [x, y, s] of [[-1.35, 3.05, .55], [1.2, 3.25, .65], [.1, 2.95, .4]]) { const g = glow(p, '255,190,110', s * 1.8); g.position.set(x, y, -2.4); bl(p, .05 + s * .04, B('#ffe7b4'), x, y, -2.42) }
  const cl = M('#f3ead9', .9); cy(p, .56, .56, .05, cl, 0, .93, 0, 48); cy(p, .56, .64, .9, M('#e6dac4', .95), 0, .46, 0, 48); cy(p, .045, .055, .09, '#c9a24a', 0, 1.0, .1); cy(p, .022, .024, .22, '#fff8ea', 0, 1.14, .1); w.fl = bl(p, .022, B('#ffe9a8'), 0, 1.285, .1, 1, 1.9, 1); w.gw = glow(p, '255,200,120', 1.1); w.gw.position.set(0, 1.29, .12)
  for (const x of [-.27, .27]) { cy(p, .15, .13, .015, '#ffffff', x, .965, .22, 36); cy(p, .012, .012, .13, '#dfeaf0', x * 1.05, 1.04, -.22, 10); const g = cy(p, .055, .035, .11, M('#a01530', .15, { transparent: true, opacity: .85 }), x * 1.05, 1.155, -.22, 24); g.castShadow = false }
  w.y = lady(); p.add(w.y.root); w.temp.push(w.y.root); const bt = w.bt = new T.Group(); for (const s of [-1, 1]) { const q = add(bt, new T.ConeGeometry(.055, .11, 4), '#16181c', s * .055, 0, 0); q.rotation.z = s * PI / 2; q.scale.z = .4 } bl(bt, .022, '#16181c', 0, 0, .012); bt.position.set(0, .545, .125); w.T.torso.add(bt); w.temp.push(bt)
  w.ph = props.phone(); w.ph.scale.setScalar(1.7); w.T.j.hR.add(w.ph); w.temp.push(w.ph); w.pl = new T.PointLight('#9fd8ff', 1.6, 2.2, 1.6); p.add(w.pl); w.cl = new T.PointLight('#ffb35c', 2.2, 4.5, 1.5); w.cl.position.set(0, 1.45, .5); p.add(w.cl) }
const tDin = (w, t, i) => { const f = w.T, y = w.y, l1 = i.L[0], l2 = i.L[1]; eye(w, [0, 1.62, 5.5], 960, 32, { focus: [0, 1.4, 0] }); w.fl.scale.y = 1.9 + .2 * sin(t * 17); w.gw.material.opacity = .85 + .1 * sin(t * 13)
  const a = amp(i, 'Y', t), b = amp(i, 'T', t), dead = ramp(t, l2.end + .15, l2.end + .45), H = .56
  pose(y, { x: -.66, y: H, z: -.12, yaw: 1.02, sink: seat(y), lL: [1.5, .08, 1.5], lR: [1.5, .08, 1.5], aL: [.62, .1, 1.35], aR: [.62, .1, 1.35], t: [.14, 0, 0], h: [.04, mix(.12, -.45, dead), mix(.10, 0, dead)], lid: mix(.16, .40, dead) + .5 * blink(t, .22, l2.end + .5), brow: [mix(.02, 0, dead), 0] }); mouth(y, a)
  pose(f, { x: .66, y: H, z: -.12, yaw: -.92, sink: seat(f), lL: [1.5, .08, 1.5], lR: [1.5, .08, 1.5], aL: [.5, .08, 1.0], aR: [.78, -.12, 1.62], t: [.12, 0, 0], h: [.42, .10, 0], eye: [.2, 0], lid: .52, brow: [0, .02] }); mouth(f, b)
  const h = f.j.hR; h.updateWorldMatrix(true, false); const q = h.getWorldQuaternion(new T.Quaternion()).invert(), g = new T.Quaternion().setFromEuler(new T.Euler(-.55, .95, 0, 'YXZ')); w.ph.quaternion.copy(q.clone().multiply(g)); w.ph.position.copy(h.worldToLocal(h.getWorldPosition(V(0, 0, 0)).add(V(0, .07, .02)))); const c = h.getWorldPosition(V(0, 0, 0)); w.pl.position.set(c.x + .06, c.y + .22, c.z + .14) }

// ================= truth 4 and 5: Thursday. Flat. Gary stands
const FX = -.50, GX = .45, WET = -1.22
const flatSea = (eve = 0) => w => { const p = w.P = stage(w, 3); w.scene.fog = null; w.se = sea(p, eve ? { ...GOLDSEA, rip: .6 } : { near: '#4fa7b5', far: '#8fc6d0', lite: '#d9f0f2', haze: '#cfe6ea', z0: 30, d0: 26, d1: 200, rip: .5 }); if (eve) disc(p, 26, 13, -90, 5); w.kb = kevin(1); p.add(w.kb); w.bb = sponge(); p.add(w.bb); ownMug(w)
  w.rg = [0, 1, 2].map(() => { const r = add(p, new T.RingGeometry(.96, 1, 60).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .3, depthWrite: false }), 0, .012, 0); r.renderOrder = 3; return r }) }
const camFlat = w => eye(w, [0, 1.12, 5.9], 850, 33, { focus: [0, .7, 0] })
const flatPose = (w, t, { bh, bl = .42, bo = 0, be = [0, 0], gh, gl = .42, go = 0, ge = [0, 0], sip = 0 }) => { camFlat(w); w.se.material.uniforms.t.value = t * .7; brodySits(w, { x: FX, z: 0, u: t, yaw: .12, h: bh, lid: bl, o: bo, eyes: be }); const G = w.G
  pose(G, { x: GX, y: WET, z: .1, yaw: -.12, aL: [.05, .35, .3], aR: mixA(reach(G, 'R', -.06, .46, .36), reach(G, 'R', ...SIP), sip), h: gh, lid: gl, eye: ge }); mouth(G, go); level(G, w.mg, [0, .08, .09], PI); w.bb.position.set(GX + .62, .03, -.55); w.bb.rotation.set(-PI / 2 + .03, 0, .9 + .03 * sin(t)); w.rg.forEach((r, k) => { const s = mod(t * .35 + k / 3, 1); r.position.set(GX, .012, .1); r.scale.setScalar(.36 + s * .5); r.material.opacity = .32 * (1 - s) }) }
const tFlat = (w, t, i) => { const [l1, l2] = i.L, turn = ramp(t, l1.end + .15, l1.end + .45), down = ramp(t, l2.end + .25, l2.end + .5) * (1 - ramp(t, l2.end + .85, l2.end + 1.1)), gt = ramp(t, l1.end + .25, l1.end + .6) * (1 - ramp(t, l2.end + .1, l2.end + .4))
  flatPose(w, t, { bh: [mix(-.02, .34, down), mix(.05, .75, turn * (1 - ramp(t, l2.end + .85, l2.end + 1.1))), 0], bo: amp(i, 'T', t), bl: .38 + .5 * blink(t, .5, l2.end + .7), be: [.2 * down, .15 * turn], gh: [mix(-.02, .02, gt), mix(.06, -.5, gt), 0], go: amp(i, 'G', t), gl: .42 + .5 * blink(t, .25, l1.end + .2), ge: [0, -.12 * gt] }) }
const tEnd = (w, t, i) => { const [l1, l2] = i.L, sip = ramp(t, l2.end + .15, l2.end + .5), lk = ramp(t, l2.end + .2, l2.end + .5), bh = [.03, .55, 0]
  const o = { bh, bo: amp(i, 'T', t), bl: .40 + .5 * blink(t, l2.end + .1), be: [0, .15], gh: [mix(-.02, -.14, sip), .04, 0], go: amp(i, 'G', t), gl: mix(.42, .8, sip) + .5 * blink(t, .3) * (1 - sip), sip }; flatPose(w, t, o); if (lk > 0) { o.bh = toLens(w, w.T, lk, bh); o.be = [0, .15 * (1 - lk)]; o.bl = mix(.40, DRY + .08, lk); flatPose(w, t, o) } }

// ================= the perfect wave: in his dream he rides it. Then the same wave, the same light, and it is Gary
const wave = who => w => { const p = w.P = stage(w, 3.2); w.scene.fog = null; w.sd = disc(p, 5, 9.4, -60, 4.6); w.wv = surf(p, { H: 3.7, L: 5.4 }); if (who) { w.bb = sponge(); p.add(w.bb) } else { w.kb = kevin(1); w.kb.scale.setScalar(1.12); p.add(w.kb) } w.dr = many(p, 300, M('#fff8e4', .5, { emissive: '#ffd48a', emissiveIntensity: .6 }), 8); w.wk = many(p, 110, M('#fff8e4', .9, { emissive: '#ffd48a', emissiveIntensity: .5 }), 8) }
const spray = (w, u, x, z) => { w.dr.put(q => { const s = mod(hs(q) + u * (1.6 + hs(q + 2)), 1), r = (.012 + .03 * hs(q + 5)) * (1 - s * .6); return [x - .1 - s * (1.0 + 1.6 * hs(q + 1)), .08 + 2.0 * s * (1 - s) * (.4 + 1.2 * hs(q + 3)) * 1.3, z + .1 + (hs(q + 7) - .35) * 1.0 * s, r] }); w.wk.put(q => { const s = mod(hs(q + 40) + u * .9, 1), d = s * 2.8; return [x - .3 - d, .05, z + .05 + (hs(q) - .5) * (.2 + d * .35), (.05 + .09 * hs(q + 1)) * sin(Math.min(1, s * 1.2) * PI), .025, .07] }) }
const camWave = (w, t) => eye(w, [0, 1.35, 11.4 - .06 * t], 1080, 38, { focus: [0, .6, 5.6] })
const tDream = (w, t) => { const u = t * .42, f = w.T, x = mix(-.45, .05, ramp(t, 0, 2.2)), z = 4.3, y0 = w.wv.y(x, z) + .08 + .035 * sin(u * 3.2), sq = [.12, .40, .52].map((v, k) => v + (k === 1 ? 0 : .05 * sin(u * 3.2))); camWave(w, t); w.wv.set(u, u * 5.5)
  pose(f, { x, z, yaw: .30, lL: sq, lR: sq, aL: [.25, 1.28 + .10 * sin(u * 4), .30], aR: [.30, 1.20, .35], t: [.08, .06, .06 * sin(u * 3.2)], h: [-.22, .32, .02], lid: .78, brow: [.006, .06] }); mouth(f, 0); stand(f, y0 + .05); w.kb.position.set(x, y0, z); w.kb.rotation.set(-PI / 2 + .04, PI / 2 + PI, .03 * sin(u * 3.2), 'YXZ'); spray(w, u, x - .3, z) }
const tGary = (w, t) => { const u = t * .42 + 1.4, G = w.G, x = mix(-.55, -.05, ramp(t, -.6, 2.4)), z = 5.7, lk = ramp(t, 1.35, 1.85); camWave(w, t); w.wv.set(u, u * 5.5); const y = .20 + .04 * sin(u * 3.2), P = { x, y, z, yaw: .66, u, kick: .1, h: [-.24, .1, 0], lid: .40 + .6 * blink(t, 2.15) }; lie(G, w.bb, P); if (lk > 0) { P.h = toLens(w, G, lk, P.h); lie(G, w.bb, P) } mouth(G, 0); spray(w, u, x, z) }

// ---- words on the picture. The title in our own letters, the advert in thin ones
const head = k => g => { g.save(); g.font = '112px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; [['Surfing', 292, '#ffffff'], k ? ['in real life', 410, '#ffffff'] : ['in my dreams', 410, '#ffe58a']].forEach(([s, y, c]) => { g.lineWidth = 25; g.strokeStyle = '#0c1c2e'; g.strokeText(s, 540, y + 3); g.fillStyle = c; g.fillText(s, 540, y) }); g.restore() }
const thin = (g, s, y, size, k, gap = .26) => { g.save(); g.globalAlpha = clamp(k); g.font = `${size}px Thin`; g.letterSpacing = `${size * gap}px`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(60,20,0,.8)'; g.shadowBlur = 30; g.fillStyle = '#ffffff'; g.fillText(s.toUpperCase(), 540 + size * gap / 2, y); g.fillText(s.toUpperCase(), 540 + size * gap / 2, y); g.restore() }
const tag = (g, s) => { g.save(); g.font = '700 58px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 60; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(540 - w / 2, 500, w, 86, 24); g.fill(); g.fillStyle = '#10212e'; g.fillText(s, 540, 546); g.restore() }
// parts: [text, line on the picture, size]; shown from the moment the voice reaches it
const promise = (...parts) => (g, t, i) => { head(0)(g); parts.forEach(([s, n, at, y, size]) => { const l = i.L[n]; thin(g, s, y, size, (t - l.start - (l.end - l.start) * at + .05) / .22) }) }

const S = o => ({ music: null, set: 'none', time: 'gold', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: .2, post: .2, lines: [], sfx: [], ...o }), A = o => S({ subY: 5000, ...o })   // the advert writes its own words
export default {
  nr: 134, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'so beautiful -> that is me -> that is me too -> the dream is real, but it is the bodyboarder who lives it',
  hook: '', title: 'Surfing in my dreams. Surfing in real life.', caption: 'Nobody told me about the car park.', comment: "There was one in 2003, but it was raining. (Gary)", tags: ['#surfing', '#bodyboarding'], tag: '',
  shots: [
    A({ pre: .2, post: .22, init: ad1, tick: t1, over: promise(['Freedom', 0, 0, 1560, 92]), lines: [say('T', 'Freedom.', DREAM, { speed: .9, feel: .35 })], min: 1.75 }),
    S({ time: 'frueh', pre: .45, post: .8, subY: 1490, init: park, tick: tPark, over: g => { head(1)(g); tag(g, '5:40 am') }, lines: [say('T', 'Is there a space?', 'tired, early in the morning, quiet, hopeful but flat, talking out of a car window', { speed: 1, feel: .3 }), say('G', 'There was. In nineteen ninety-eight.', DR + ', a pause after the first sentence', { speed: .95, feel: .15, beat: .45 })] }),
    A({ pre: .12, post: .16, init: ad2, tick: t2, over: promise(['Just me', 0, 0, 690, 74], ['and the ocean', 0, .4, 780, 50]), lines: [say('T', 'Just me. And the ocean.', DREAM, { speed: .92, feel: .35 })] }),
    S({ time: 'dunst', pre: .3, post: 2.2, subY: 1560, init: lineup, tick: t2b, over: head(1), lines: [say('T', "Who's next?", 'polite, a little careful, asking a big silent group', { speed: 1, feel: .35 })] }),
    A({ pre: .12, post: .16, init: ad3, tick: t3, over: promise(['Living', 0, 0, 1560, 92], ['in the moment', 0, .3, 1670, 54]), lines: [say('T', 'Living in the moment.', DREAM, { speed: .92, feel: .35 })] }),
    S({ time: 'kerze', pre: .4, post: .7, subY: 1560, init: dinner, tick: tDin, over: head(1), lines: [say('Y', 'I love you.', 'tender, sincere, a little nervous, quiet, across a table', { speed: .98, feel: .45 }), say('T', 'Six foot on Thursday.', 'absent-minded, flat, reading it from his phone, not looking up, quietly satisfied', { speed: .98, feel: .3, beat: .7 })] }),
    S({ time: 'mittag', pre: .9, post: 1.15, subY: 1590, init: flatSea(), tick: tFlat, over: g => { head(1)(g); tag(g, 'Thursday') }, lines: [say('T', 'They said six foot.', 'flat, disappointed, staring at the horizon, dry, quiet', { speed: .98, feel: .25 }), say('G', "Four. I'm standing.", DR + ', a pause after the first word', { speed: .95, feel: .15, beat: .65 })] }),
    A({ pre: .3, post: .3, init: wave(0), tick: tDream, over: promise(['The perfect wave', 0, 0, 1630, 60]), lines: [say('T', 'The perfect wave.', DREAM, { speed: .9, feel: .35 })], min: 2.2 }),
    S({ min: 2.77, init: wave(1), tick: tGary, over: head(1) }),
    S({ pre: .45, post: .95, subY: 1590, init: flatSea(1), tick: tEnd, over: head(1), lines: [say('T', "That doesn't count.", 'flat, stubborn, a sore loser who stays calm, dry, final', { speed: 1, feel: .3 }), say('G', "Nobody's counting.", DR + ', calm, content, the last word on the matter', { speed: .95, feel: .15, beat: .6 })] }),
  ],
}
