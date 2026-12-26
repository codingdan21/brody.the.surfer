import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { beginner, bake, herd, boardGeo, flat, wet, BOARDS } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, hit, M, B, add, bx, bl, cy, rod, span, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, DRY, mats, sea, beach, beachTick } from '../web/friend.js'
import { life, stands, walks, sits, lies, peel, tag, hump, amp, mouth, blink, stand, seat, SITL } from '../web/duo.js'
// "Surfing in my dreams / Surfing in real life" (Daniel, 25 Dec 2026, 15:05: "What's a surfer's dream? ... show reality", 15:07 "dead dry humour like bau.ronny", 15:26 "more relatable: expectations, or what you dream at night").
// He dreams in gold and in slow motion and whispers to himself; a hard cut shows the truth. The truth is grey, still, and answers in three words. At the end the dream is real, but it is Gary's.
// Everything here can really happen. No magic, no monsters.
// Second version, 26 Dec 2026 (Daniel, 10:00): clear ending, several camera angles in every scene, natural movement, Gary without a cup and with a normal voice, a beach song on the wave.
const say = (who, text, act, o) => [who, text, { act, ...o }]
const DREAM = 'whispering dreamily to himself, half asleep, slow and breathy, deeply moved by himself, completely serious'
const G1 = 'an older man talking to a friend, relaxed, natural rhythm, dry but warm, normal speed, clear', G2 = 'casual and conversational, a little amused, natural like in a real conversation, clear', NT = 'natural, like talking to a friend, clear'
const D0 = 'dreamy, blissful, slow, half asleep, deeply happy, every word clear', R0 = 'flat, tired, disappointed, dry, very matter of fact, every word clear'
const BEAT = 60 / 103
await new FontFace('Thin', 'url(/fonts/Poppins-Light.ttf)').load().then(f => document.fonts.add(f)).catch(() => 0)

const L = (sky, o) => ({ sky, fog: sky[1], sun: '#fff4dc', si: 2.4, hemi: 1.3, dir: [5, 10, 9], sea: ['#1d7f8f', '#7fd0cb'], ...o })
Object.assign(TIMES, { gold: L(['#e9803a', '#ffe0a0'], { sun: '#ffd09a', si: 2.5, hemi: 1.15, dir: [-5, 6, 8] }), frueh: L(['#4c5f7d', '#c3b3b4'], { sun: '#cdd6ea', si: 1.35, hemi: 1.35, dir: [-4, 9, 8] }),
  dunst: L(['#8fa3ae', '#d2dadb'], { sun: '#f2f4f5', si: 1.5, hemi: 1.6, dir: [4, 12, 8] }), kerze: L(['#1a0c12', '#2b131b'], { sun: '#ffb46e', si: 1.7, hemi: .62, dir: [0, 3, 6] }), mittag: L(['#7fb6d4', '#d9eaec'], { sun: '#fffaf0', si: 2.1, hemi: 1.45, dir: [3, 12, 7] }) })

// ---- people
const sponge = (s = [1.25, 1.12, 1.2]) => { const b = props.bodyboard(); b.scale.set(...s); return b }
// a point the camera looks at: gives the turn of the camera
const at = ([x, , z], tx, tz) => Math.atan2(x - tx, z - tz)
const cam = (w, pos, hor, fov, [tx, ty, tz], roll = 0) => eye(w, pos, hor, fov, { yaw: at(pos, tx, tz), roll, focus: [tx, ty, tz] })
// a surfboard under the right arm (k -1) or the left one (k 1)
const carry = (b, f, k = -1, y = .98, fwd = .05, tilt = .10) => { const q = f.root.rotation.y, c = V(k * .36 * cos(q) + fwd * sin(q), y, -k * .36 * sin(q) + fwd * cos(q)); b.position.set(f.root.position.x + c.x, f.root.position.y + c.y, f.root.position.z + c.z); b.quaternion.setFromEuler(new T.Euler(0, q, 0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(PI / 2 - tilt, 0, 0))).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, PI / 2, 0))) }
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
const t1 = (w, t, i) => { const f = w.T, k = ramp(t, .1, 1.7), u = t * .5; beachTick(w.bc, u); { const c = [mix(.75, -.25, ramp(t, 0, 2.2)), 1.42, 4.5 - .12 * t]; cam(w, c, 1130, 34, [-.02, 1.6, 0], .012 * sin(t * 1.1)) }
  pose(f, { x: -.2, z: 0, yaw: mix(.42, .20, k), lL: [.04, .12, .05], lR: [.04, .12, .05], aL: [.12, .62, .05, .1], aR: [.05, .16, .22], t: [-.05, 0, 0], h: [mix(-.34, -.05, k), mix(.22, -.17, k), mix(-.16, .05, k)], lid: mix(1, .46, ramp(t, .45, 1.1)), brow: [.005, .06] }); mouth(f, 0); stand(f, .0)
  w.kb.position.set(.42, 1.02, -.12); w.kb.rotation.set(.04, -.25, -.07)
  const h = f.head.getWorldPosition(V(0, 0, 0)); w.dr.put(q => { const s = t - .12 - hs(q) * .9; if (s < 0 || s > 2.4) return; const a = mix(.2, 2.5, hs(q + 3)), v = .35 + .75 * hs(q + 5); return [h.x + cos(a) * (.25 + v * s * .8), h.y + .2 + sin(a) * (.15 + v * s * .55) - .16 * s * s, h.z + .1 + (hs(q + 7) - .4) * s * .6, .010 + .016 * hs(q + 9)] }) }

// ================= truth 1: 5:40, the car park. Brody leans out of the van, Gary has been here for a while
const VC = ['#e0893a', '#d8d3c4', '#5f8f6a', '#b9483c', '#6d7fa6', '#d9b14a', '#8a96a0', '#3f6f8c']
const park = w => { const p = w.P = stage(w, 4); w.scene.fog = new T.Fog('#b9b0b6', 14, 60); const g = add(p, new T.PlaneGeometry(200, 200).rotateX(-PI / 2), M('#5b6068', .95), 0, 0, 0); g.receiveShadow = true; g.castShadow = false
  const vg = VC.slice(0, 5).map((c, i) => { const v = props.van(c, i % 2 ? '#f4efe2' : '#efe6d2', i % 3 ? 2 + i % 2 : 0); v.rotation.y = -PI / 2; const h = new T.Group(); h.add(v); return bake(h, .5, 0) }); w.vans = herd(p, vg, 60); w.vans.put(i => { const row = Math.floor(i / 12), c = i % 12 - 5.5; return [c * 2.12 + (row % 2) * .5, 0, -5.2 - row * 5.6, (hs(i) - .5) * .05] })
  const v = w.van = props.van('#3fa7b5', '#f4efe2', 2); p.add(v); w.gl = v.children.filter(o => Math.abs(o.position.y - 1.56) < .01 && Math.abs(o.position.x - .65) < .01 && o.position.z > 0)[0]; w.gl.visible = false
  bx(v, .85, .52, .02, B('#141a20'), .65, 1.56, .866).castShadow = false; for (const [a, b, x, y] of [[.95, .05, .65, 1.83], [.95, .06, .65, 1.29], [.05, .58, .2, 1.56], [.05, .58, 1.1, 1.56]]) bx(v, a, b, .05, '#c9d2d6', x, y, .88)
  { const s = M('#efb487', .7), m = w.am = {}; m.up = cy(p, .062, .056, 1, s, 0, 0, 0, 16); m.lo = cy(p, .046, .056, 1, s, 0, 0, 0, 16); m.el = bl(p, .060, s, 0, 0, 0); m.ha = new T.Group(); p.add(m.ha); bl(m.ha, .060, s, 0, .045, 0, 1, 1.15, .62); m.fi = new T.Group(); m.fi.position.y = .08; m.ha.add(m.fi); for (let i = 0; i < 4; i++) bl(m.fi, .017, s, -.040 + i * .027, .045, 0, 1, 2.6, 1); bl(m.ha, .018, s, .062, .05, .01, 1, 2.0, 1).rotation.z = -.6 }
  const hid = w.T.torso.children.filter(o => o !== w.T.neck && o.visible); hid.forEach(o => { o.visible = false }); for (const k of ['lL', 'lR', 'aL', 'aR']) w.T.j[k].visible = false; w.temp.push({ removeFromParent() { hid.forEach(o => { o.visible = true }); for (const k of ['lL', 'lR', 'aL', 'aR']) w.T.j[k].visible = true } }) }
const VX = -1.08
const GPARK = { x: .62, z: 1.15, yaw: -.55, n: 2, lid: .36, rest: [[-.18, .62, 1.55, .1], [.06, .16, .22, 0]] }   // left hand on his hip
const thumb = [[-.18, .62, 1.55, .1], [.55, .45, 2.05, .25]]                                                     // over his shoulder: back there
const garyParks = (w, t, i, K, o = {}) => stands(w.G, t, { ...GPARK, K, say: [i, 'G'], ...o })
const leans = (w, t, i, K, o = {}) => { const f = w.T, l = life(t, { K, n: 1, say: [i, 'T'], lid: .34, shift: 0, ...o }), e = [.9 + .05 * sin(t * 1.3), .35, 1.3]; pose(f, { ...l, x: w.van.position.x + .60, y: 0, z: .52, yaw: .45, pitch: .42 + .02 * sin(t * 1.6), aL: e, aR: [e[0] + .25 * l.g, .35, 1.3 - .2 * l.g], neck: -.2, h: [l.h[0] - .08, l.h[1], l.h[2]] }); mouth(f, amp(i, 'T', t)); f.root.position.y = -.24; f.root.updateMatrixWorld(true); armOut(w, t, l.g, l.a) }
const armOut = (w, t, g, a) => { const x = w.van.position.x, m = w.am, E = V(x + .50, 1.325, .93), up = g, tap = Math.max(0, sin(t * 15)) * (sin(t * 2.1 + .6) > .2 ? 1 : 0) * (1 - g), H = V(x + mix(.60, .73, up) + .02 * sin(t * 1.3), mix(1.03, 1.14, up) + .012 * tap + .08 * a * up, mix(.99, 1.13, up)); span(m.up, V(x + .44, 1.40, .72), E); m.el.position.copy(E); span(m.lo, E, H); m.ha.position.copy(H); m.ha.quaternion.copy(m.lo.quaternion); m.fi.rotation.x = -.35 * tap + .3 * up }
const engine = (w, t, x = VX) => { w.van.position.set(x, .004 * sin(t * 70), 0) }
// a: from above: a full car park, one more van rolls in
const tPark0 = (w, t, i) => { const e = 1 - (1 - lin(t, -.4, 1.0)) ** 2; engine(w, t, mix(-5.4, VX, e)); w.van.rotation.z = .03 * hump(t, .75, .9, .12); w.van.wheels.forEach(q => { q.rotation.z = -w.van.position.x / .36 }); eye(w, [1.6, 5.6 - .25 * t, 10.5], 90, 40, { yaw: .10, focus: [0, 0, 1] }); garyParks(w, t, i, [[-9, -.9], [.25, -.35]]); leans(w, t, i, [[-9, .2]]) }
// b: the two of them. c: only Brody. d: only Gary, behind him all the vans
const tPark1 = (w, t, i) => { engine(w, t); eye(w, [.12, 1.5, 7.4 - .05 * t], 970, 30, { focus: [0, 1.4, 1] }); const [a, b] = i.L; leans(w, t, i, [[-9, .25], [b.start - .12, .42]]); garyParks(w, t, i, [[-9, .1], [a.start + .25, -.15], [b.end + .15, .15, .05]], { fid: [[.15, 'R', 'belly', 1.1]] }) }
const tPark2 = (w, t, i) => { engine(w, t); cam(w, [.38, 1.62, 3.95], 1050, 32, [-.36, 1.5, .7]); const [a] = i.L; leans(w, t, i, [[-9, .35], [a.start + .55, .10, .06], [a.end - .1, .38]], { lid: .22, brow: [.03, .04] }); garyParks(w, t, i, [[-9, -.15]]) }
const tPark3 = (w, t, i) => { engine(w, t); cam(w, [-.60, 1.42, 4.75 - .06 * t], 960, 34, [.60, 1.2, 1.1]); const [a] = i.L; leans(w, t, i, [[-9, .4]]); garyParks(w, t, i, [[-9, -.12], [a.start - .05, .35], [a.end + .12, -.10]], { talk: thumb, lid: .42 }) }

// ================= the line-up: advert 2 and truth 2 have the same camera. Only the people are new
const camSea = (w, t) => eye(w, [0, 2.0, 6.6 - .05 * t], 610, 36, { focus: [0, .8, 0] })
const brodySits = (w, t, o) => sits(w.T, w.kb, t, { n: 1, ...o })
const ad2 = w => { const p = w.P = stage(w, 4); w.scene.fog = null; w.se = sea(p, GOLDSEA); w.sd = disc(p, 0, 9.5, -120, 6.4); w.kb = kevin(1); p.add(w.kb) }
const t2 = (w, t) => { w.se.material.uniforms.t.value = t * .5; const u = t * .6, c = [mix(-.9, .2, ramp(t, -.3, 2.6)), mix(2.3, 1.75, ramp(t, -.3, 2.6)), 7.0 - .45 * t]; cam(w, c, 610, 36, [0, .8, 0]); const sw = sin(t * 1.5 - .6); brodySits(w, u, { lid: .78, K: [[-9, .25, -.14], [.9, .05, -.20]], brow: [.005, .05], rest: [[.50 + .30 * sw, .42 + .12 * cos(t * 1.5), .35, 0], [.55, .20, .62]] }) }

// thirty people. Body and right arm are separate, so that everybody can raise a hand
const N = 30, PEOPLE = Array.from({ length: N }, (_, i) => { const row = [0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4][i], in_ = [[-.98, -.60, .60, .98], 5, 6, 6, 9][row], k = [0, 4, 9, 15, 21][row], j = i - k
  const x = row ? (j - (in_ - 1) / 2) * [.0, .56, .54, .62, .5][row] + (hs(i) - .5) * .10 : in_[j] * 1.02, z = [-.35, -1.25, -2.3, -3.5, -4.9][row] - (row ? .3 * hs(i + 3) : Math.abs(in_[j]) > .8 ? -.35 : .25); return { x, z, yaw: clamp(-x * .22, -.4, .4) + (hs(i + 5) - .5) * .12, s: .96 + .1 * hs(i + 8), at: .10 + .28 * hs(i + 11) } })
const lineup = w => { const p = w.P = stage(w, 6); w.scene.fog = null; w.se = sea(p, { near: '#6f8b8f', far: '#a9bcbd', lite: '#dfe8e8', haze: '#cfd8d9', z0: 30, d0: 26, d1: 200, rip: .8 }); w.kb = kevin(1); p.add(w.kb)
  const geo = [], arm = [], off = []; for (let i = 0; i < 8; i++) { const f = beginner(i, { hair: false }); f.v.visible = false; wet(f, ['#26323b', '#2b4a6b', '#37414a', '#24504c', '#1d2731', '#3c4b5c', '#31383e', '#2a3a4a'][i]); f.pose({ aL: [.55, .15, .6], aR: [0, .05, .1], ...SITL }, true); f.now = structuredClone(f.want); f.moodNow = [0, 0, .45]; f.moodWant = [0, 0, .45]; f.update(0, .01, 0); f.update(0, .01, 0); f.root.updateMatrixWorld(true)
    const a = f.j.aR, s = f.root.scale.x; off.push(f.root.worldToLocal(a.getWorldPosition(V(0, 0, 0))).multiply(f.root.scale).add(V(0, -(seat(f) - .1) * f.root.scale.y, 0))); const r = a.rotation.clone(); a.rotation.set(0, 0, 0); arm.push(bake(a, .5, .02)); a.rotation.copy(r); a.visible = false; const g = bake(f.root, .6, .012), c = new T.Group(); g.translate(0, -(seat(f) - .1), 0); geo.push(g); a.visible = true; f.root.scale.setScalar(1) }
  w.body = herd(p, geo, N); w.arm = herd(p, arm, N); w.off = off; w.brd = herd(p, [boardGeo(.6, 2.0)], N, { color: i => BOARDS[i % 8] }) }
const people = (w, t, T0) => { const S = 1.02; w.body.put(q => { const a = PEOPLE[q]; return [a.x, .10 + .02 * sin(t * 2 + q), a.z, a.yaw + .05 * sin(t * .9 + q), a.s * S] }); w.brd.put(q => { const a = PEOPLE[q]; return [a.x, .02 + .02 * sin(t * 2 + q), a.z + .1, a.yaw, 1, -.12] })
  const ob = new T.Object3D(); ob.rotation.order = 'YXZ'; w.arm.L.forEach(m => { m.instanceMatrix.needsUpdate = true }); PEOPLE.forEach((a, q) => { const k0 = lin(t, T0 + a.at, T0 + a.at + .26), k = k0 <= 0 ? 0 : k0 >= 1 ? 1 : ease(k0) + .10 * sin(k0 * PI), yw = a.yaw + .05 * sin(t * .9 + q), c = w.off[q % 8].clone().multiplyScalar(a.s * S).applyAxisAngle(V(0, 1, 0), yw), s = a.s * S; ob.position.set(a.x + c.x, .10 + .02 * sin(t * 2 + q) + c.y, a.z + c.z); ob.rotation.set(mix(-.45, -3.02 + .16 * (hs(q + 2) - .5) + .05 * sin(t * 5 + q), k), yw, mix(.05, .10 * (hs(q + 6) - .5) + .05 * sin(t * 4 + q * 2), k)); ob.scale.set(s, s * mix(1, 2.05, k), s); ob.updateMatrix(); w.arm.L[q % 8].setMatrixAt(Math.floor(q / 8), ob.matrix) }) }
// a: he asks. b: what he sees. c: what he thinks of it
const t2b = (w, t, i) => { const l = i.L[0]; w.se.material.uniforms.t.value = t; eye(w, [.1, 2.0, 6.5 - .1 * t], 610, 36, { focus: [0, .8, 0] }); people(w, t, 99); brodySits(w, t, { say: [i, 'T'], K: [[-9, .1], [.05, -.95], [l.end - .05, .95]], lid: .32, talk: [[.55, .16, .62], [1.05, .45, .75]] }) }
const t2c = (w, t) => { w.se.material.uniforms.t.value = t + 2; w.T.root.visible = false; w.kb.visible = false; eye(w, [.12, 1.62, 2.75 - .10 * t], 800, 46, { focus: [0, 1, -1] }); people(w, t, .16) }
const t2d = (w, t) => { w.se.material.uniforms.t.value = t + 4; cam(w, [.55, 1.35, 3.0], 760, 40, [-.05, 1.0, 0]); people(w, t, -9); brodySits(w, t, { K: [[-9, -1.05], [.25, .20, .05]], lid: mix(.30, .52, ramp(t, .5, .8)), blinks: [.95] }) }

// ================= advert 3: "Live in the moment." His face, eyes closed
const ad3 = w => { const p = w.P = stage(w, 2); w.scene.fog = null; w.se = sea(p, GOLDSEA); w.sd = disc(p, 9, 5.0, -90, 6) }
const t3 = (w, t) => { w.se.material.uniforms.t.value = t * .5; const f = w.T, c = [mix(.5, -.12, ramp(t, -.2, 2.6)), 1.72, 3.0 - .16 * t], l = life(t * .6, { n: 1, K: [[-9, .12, mix(-.30, -.18, ramp(t, 0, 1.8))]] }); cam(w, c, 1130, 34, [0, 1.7, 0], .01 * sin(t)); pose(f, { x: 0, y: -.03 + .035 * ramp(t, .0, 1.1) - .025 * ramp(t, 1.3, 2.0), z: 0, yaw: -.45, aL: [.05, .15 + .16 * hump(t, .1, 1.0, .7), .1], aR: [.05, .15 + .16 * hump(t, .1, 1.0, .7), .1], t: [l.t[0] - .07 * hump(t, .1, 1.0, .7), l.t[1], l.t[2]], h: l.h, lid: 1, brow: [.008, .08] }); mouth(f, 0) }

// ================= truth 3: dinner. She says it. He reads the forecast
const lady = () => { const f = dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a2b1a', brow: '#5a2b1a', suit: '#a81f3a', bun: true, name: 'Y' }); wet(f, '#b3203a'); f.lips.material = M('#c4283c', .5); for (const s of [-1, 1]) bl(f.head, .1, '#5a2b1a', s * .215, -.10, -.07, .55, 2.5, 1.0); bl(f.head, .17, '#5a2b1a', 0, -.12, -.17, 1.35, 1.9, .75); for (const s of [-1, 1]) bl(f.head, .024, '#ffd76a', s * .235, -.24, .06); return f }
const glow = (p, c, s) => add(p, new T.PlaneGeometry(s, s), B('#ffffff', { map: canvas(128, 128, (g, W) => { const l = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); l.addColorStop(0, `rgba(${c},.9)`); l.addColorStop(.3, `rgba(${c},.35)`); l.addColorStop(1, `rgba(${c},0)`); g.fillStyle = l; g.fillRect(0, 0, W, W) }), transparent: true, depthWrite: false }))
const dinner = w => { const p = w.P = stage(w, 3); w.scene.fog = null; add(p, new T.PlaneGeometry(30, 20), M('#5a1f2c', .95), 0, 4, -2.6).castShadow = false; bx(p, 30, .08, .1, '#7a4a2a', 0, .95, -2.55)
  for (const [x, y, s] of [[-1.35, 3.05, .55], [1.2, 3.25, .65], [.1, 2.95, .4]]) { const g = glow(p, '255,190,110', s * 1.8); g.position.set(x, y, -2.4); bl(p, .05 + s * .04, B('#ffe7b4'), x, y, -2.42) }
  const cl = M('#f3ead9', .9); cy(p, .56, .56, .05, cl, 0, .93, 0, 48); cy(p, .56, .64, .9, M('#e6dac4', .95), 0, .46, 0, 48); cy(p, .045, .055, .09, '#c9a24a', 0, 1.0, .1); cy(p, .022, .024, .22, '#fff8ea', 0, 1.14, .1); w.fl = bl(p, .022, B('#ffe9a8'), 0, 1.285, .1, 1, 1.9, 1); w.gw = glow(p, '255,200,120', 1.1); w.gw.position.set(0, 1.29, .12)
  for (const x of [-.27, .27]) { cy(p, .15, .13, .015, '#ffffff', x, .965, .22, 36); cy(p, .012, .012, .13, '#dfeaf0', x * 1.05, 1.04, -.22, 10); const g = cy(p, .055, .035, .11, M('#a01530', .15, { transparent: true, opacity: .85 }), x * 1.05, 1.155, -.22, 24); g.castShadow = false }
  w.y = lady(); p.add(w.y.root); w.temp.push(w.y.root); const bt = w.bt = new T.Group(); for (const s of [-1, 1]) { const q = add(bt, new T.ConeGeometry(.055, .11, 4), '#16181c', s * .055, 0, 0); q.rotation.z = s * PI / 2; q.scale.z = .4 } bl(bt, .022, '#16181c', 0, 0, .012); bt.position.set(0, .545, .125); w.T.torso.add(bt); w.temp.push(bt)
  w.ph = props.phone(); w.ph.scale.setScalar(1.7); w.T.j.hR.add(w.ph); w.temp.push(w.ph); w.pl = new T.PointLight('#9fd8ff', 1.6, 2.2, 1.6); p.add(w.pl); w.cl = new T.PointLight('#ffb35c', 2.2, 4.5, 1.5); w.cl.position.set(0, 1.45, .5); p.add(w.cl) }
const dine = (w, t, i, { K, KY, lidY = .16, browY = [.02, 0] }) => { const f = w.T, y = w.y, H = .56; w.fl.scale.y = 1.9 + .2 * sin(t * 17); w.gw.material.opacity = .85 + .1 * sin(t * 13); const a = life(t, { K: KY, n: 3, say: [i, 'Y'], shift: 0, lid: lidY, brow: browY, rest: [[.62, .1, 1.35], [.62, .1, 1.35]], talk: [[.72, .02, 1.25], [.62, .1, 1.35]] }), b = life(t, { K, n: 1, say: [i, 'T'], shift: 0, lid: .50, brow: [0, .02], rest: [[.5, .08, 1.0], [.78, -.12, 1.62]] })
  pose(y, { ...a, x: -.66, y: H, z: -.12, yaw: 1.02, sink: seat(y), lL: [1.5, .08, 1.5], lR: [1.5, .08, 1.5], t: [.14 + a.t[0], a.t[1], 0] }); mouth(y, amp(i, 'Y', t))
  pose(f, { ...b, x: .66, y: H, z: -.12, yaw: -.92, sink: seat(f), lL: [1.5, .08, 1.5], lR: [1.5, .08, 1.5], t: [.12 + b.t[0], b.t[1], 0], eye: [.2, b.eye[1]] }); mouth(f, amp(i, 'T', t))
  const h = f.j.hR; h.updateWorldMatrix(true, false); const q = h.getWorldQuaternion(new T.Quaternion()).invert(), g = new T.Quaternion().setFromEuler(new T.Euler(-.55, .95, 0, 'YXZ')); w.ph.quaternion.copy(q.clone().multiply(g)); w.ph.position.copy(h.worldToLocal(h.getWorldPosition(V(0, 0, 0)).add(V(0, .07, .02)))); const c = h.getWorldPosition(V(0, 0, 0)); w.pl.position.set(c.x + .06, c.y + .22, c.z + .14) }
const READ = [-9, .10, .42]
const tDin1 = (w, t, i) => { eye(w, [0, 1.62, 5.6 - .06 * t], 960, 32, { focus: [0, 1.4, 0] }); dine(w, t, i, { K: [READ], KY: [[-9, .12, .02]] }) }
const tDin2 = (w, t, i) => { cam(w, [-.55, 1.60, 2.7], 930, 34, [.50, 1.4, -.1]); const l = i.L[0]; dine(w, t, i, { K: [READ, [l.end + .02, .02, .30]], KY: [[-9, .12, .02]] }) }
const tDin3 = (w, t, i) => { cam(w, [.52, 1.60, 2.6 - .05 * t], 930, 34, [-.52, 1.42, -.1]); dine(w, t, i, { K: [READ], KY: [[-9, .14, .02], [.42, .16, .30], [.98, -.62, .02]], lidY: mix(.18, .46, ramp(t, .35, .6)), browY: [0, 0] }) }

// ================= truth 4 and 5: Thursday. Flat. Gary stands
const flatSea = w => { const p = w.P = stage(w, 6); w.scene.fog = null; w.se = sea(p, { near: '#4fa7b5', far: '#8fc6d0', lite: '#d9f0f2', haze: '#cfe6ea', z0: 30, d0: 26, d1: 200, rip: .5 }); w.kb = kevin(1); p.add(w.kb); w.bb = sponge(); p.add(w.bb)
  w.rg = [0, 1, 2, 3, 4, 5].map(() => { const r = add(p, new T.RingGeometry(.975, 1, 70).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .3, depthWrite: false }), 0, .012, 0); r.renderOrder = 3; return r }) }
const flatPose = (w, t, i, KB, KG, o = {}, g = {}) => { w.se.material.uniforms.t.value = t * .7; brodySits(w, t, { x: -.50, z: 0, yaw: .16, say: [i, 'T'], K: KB, lid: .36, ...o }); lies(w.G, w.bb, t, { x: .62, y: .03, z: .10, yaw: -.42, pit: .98, kick: .14, n: 2, say: [i, 'G'], K: KG, lid: .38, ...g }); w.rg.forEach((r, k) => { const s = mod(t * .30 + (k % 3) / 3, 1), b = k < 3; r.position.set(b ? -.50 : .55, .012, b ? .05 : .2); r.scale.setScalar(.45 + s * 1.3); r.material.opacity = .30 * (1 - s) }) }
// a: from far above. b: the two. c: only him
const tFlat1 = (w, t, i) => { eye(w, [.05, 7.6, 11.4 - .15 * t], -760, 34, { yaw: .02, focus: [0, 0, 0] }); flatPose(w, t, i, [[-9, .05]], [[-9, .1]]) }
const tFlat2 = (w, t, i) => { const [l] = i.L; eye(w, [.05, 1.12, 5.4 - .04 * t], 830, 33, { focus: [0, .7, 0] }); const pat = hump(t, l.start + .45, l.end + .05, .18); flatPose(w, t, i, [[-9, .05], [.12, .72, .05], [l.end + .25, .55, .32]], [[-9, .15, -.02], [.10, -.30, -.12], [l.start + .42, .12, .16], [l.end - .1, -.42, -.14]], {}, { arms: [mixA([1.62, .3, 1.15, .3], [1.25 + .20 * sin(t * 16) * pat, .75, .35, 0], pat), [1.62, .3, 1.15, .3]] }) }
const tFlat3 = (w, t, i) => { const [l] = i.L; cam(w, [.25, 1.30, 3.15], 800, 34, [-.46, 1.0, 0]); const sigh = hump(t, .02, .22, .22); flatPose(w, t, i, [[-9, .55, .28], [l.start - .12, .28, -.02], [l.end - .02, .45, .22]], [[-9, -.3]], { up: .1 + .012 * sigh, lean: .04 - .06 * sigh, lid: .46, talk: [[.80, .50, .95, .1], [.80, .50, .95, .1]], beat: 1.4 }) }

// ================= the perfect wave: in his dream he rides it. Then the same wave, the same light, and it is Gary
const GOLD = { deep: '#2c6a72', mid: '#c98d4e', glow: '#ffe9ae', foam: '#fffaf0', shade: '#eab583', flat0: '#dd8744' }
const kelp = () => { const g = new T.Group(); for (let i = 0; i < 4; i++) { const c = new T.CatmullRomCurve3([V(-.02 + i * .05, .02, .02), V(.10 + i * .05, -.06, .10), V(.13 + i * .05, -.20 - .06 * i, .12), V(.10 + i * .055, -.34 - .05 * i, .10)]); const q = add(g, new T.TubeGeometry(c, 14, .016, 6), M(i % 2 ? '#3f7a35' : '#5c9440', .5)); q.scale.z = .8 } return g }
const drops = w => { w.dr = many(w.P, 220, M('#fff8e4', .5, { emissive: '#ffd48a', emissiveIntensity: .6 }), 8) }
// spray behind somebody at x y z who moves along +x
const spray = (w, u, x, y, z, k = 1) => w.dr.put(q => { const s = mod(hs(q) + u * (1.6 + hs(q + 2)), 1), r = (.012 + .03 * hs(q + 5)) * (1 - s * .6) * k; return [x - .1 - s * (1.0 + 1.6 * hs(q + 1)) * k, y + 2.0 * s * (1 - s) * (.4 + 1.2 * hs(q + 3)) * 1.1 * k, z + .1 + (hs(q + 7) - .35) * 1.0 * s, r] })
const wave = w => { const p = w.P = stage(w, 5); w.scene.fog = null; w.se = sea(p, { ...GOLDSEA, z0: 40 }); w.sd = disc(p, 5, 9.4, -90, 6); w.wv = peel(p, { H: 3.5, L: 4.4, ...GOLD }); w.kb = kevin(1); w.kb.scale.setScalar(1.12); p.add(w.kb); w.bb = sponge(); p.add(w.bb); w.G.root.visible = w.bb.visible = false; drops(w) }
// he rides, in slow motion, eyes closed; the camera glides with him
const tDream = (w, t) => { const u = t * .45, f = w.T, px = u * 4.2 - 2; w.se.material.uniforms.t.value = u; w.wv.set(u, px); const e = w.wv.at(2.5, .30), q = w.wv.at(2.5 + .25 * sin(u * 2.2), .30 + .05 * sin(t * 2.4 + 1)), c = [e.x + mix(2.6, .6, ramp(t, 0, 3)), 1.35, e.z + 7.6 - .3 * t]; cam(w, c, 1090, 38, [e.x + .15, e.y + .8, e.z], -.03)
  const c1 = sin(t * 2.4 + 1), c2 = sin(t * 2.4), b = .15 * c2, sq = k => [.12, .40, .58].map((v, j) => v + (j === 1 ? 0 : b * k)); pose(f, { x: q.x, z: q.z, yaw: .30, roll: -.05 + .06 * c2, lL: sq(1), lR: sq(.6), aL: [.25 + .20 * c2, 1.26 - .22 * c1, .34 + .1 * c1], aR: [.30 - .18 * c2, 1.20 + .22 * c1, .35 - .1 * c1], t: [.10 + .6 * b, .06 + .09 * c1, -.10 * c2], h: [-.22 + .03 * sin(u * 2), .32, .03 * sin(u * 2.6)], lid: .82, brow: [.006, .06] }); mouth(f, 0); stand(f, q.y + .12); w.kb.position.set(q.x, q.y + .07, q.z); w.kb.rotation.set(-PI / 2 + .20, PI / 2 + PI, -.08 * c2, 'YXZ'); spray(w, u, q.x - .3, q.y, q.z) }

// the very first picture (Daniel, 26 Dec, 11:06: "Improve the first seconds"): he comes out of the golden barrel, and says what this film is about
const tOpen = (w, t) => { const u = t * .55 + 1.2, f = w.T, px = u * 4.4; w.se.material.uniforms.t.value = u; w.wv.set(u, px); const c1 = sin(t * 2.7 + .5), c2 = sin(t * 2.7 - .5), q = w.wv.at(2.75 - .12 * t, .21 + .05 * c1), b = .16 * c2, sq = k => [.16, .40, .66].map((v, j) => v + (j === 1 ? 0 : b * k)); cam(w, [q.x + 3.9 - .9 * t, 1.25, q.z + 6.4 - .35 * t], 1165, 38, [q.x - .22, q.y + .6, q.z], -.045)
  pose(f, { x: q.x, z: q.z, yaw: .62, roll: -.05 + .07 * c2, lL: sq(1), lR: sq(.6), aL: [.35 + .22 * c2, 1.20 - .24 * c1, .34 + .12 * c1], aR: [.30 - .20 * c2, 1.34 + .22 * c1, .30 - .10 * c1], t: [.12 + .6 * b, .02 + .10 * c1, -.11 * c2], h: [-.22 + .05 * c1, .10 + .10 * sin(t * 1.1), .07 * c2], lid: .84, brow: [.006, .06] }); mouth(f, .10); stand(f, q.y + .12); w.kb.position.set(q.x, q.y + .07, q.z); w.kb.rotation.set(-PI / 2 + .20, PI / 2 + PI, -.10 * c2, 'YXZ'); spray(w, u * 1.3, q.x - .3, q.y, q.z, 1.2) }

// ================= real life: he walks home. Behind him comes the perfect wave
const shoreAt = -5.2, evening = w => { const p = w.P = stage(w, 6); w.scene.fog = null; w.bc = beach(w, p, { shore: shoreAt, near: '#d97a34', far: '#f0a04c', lite: '#ffeebc', haze: '#ffcf86' }); w.bc.sand.material.color.set('#ffcf9c'); w.sd = disc(p, 9, 8.5, -120, 7); w.kb = kevin(1); w.kb.scale.setScalar(1.05); p.add(w.kb); w.bb = sponge(); p.add(w.bb) }
const home = w => { evening(w); w.wv = peel(w.P, { H: 3.3, L: 4.2, z0: -17, y0: .02, W: 30, ...GOLD }); drops(w) }
const strolls = (w, t, s0, x, K, o = {}) => { const s = s0 + 1.25 * t; const l = walks(w.T, t, { x, z: -2.6 + s, yaw: .05, s, n: 1, K, lid: .46, aR: [.12, .34, .55, .1], ...o }); carry(w.kb, w.T, -1, .93 + .02 * Math.abs(cos(s / 1.15 * PI)), .10); return l }
const rider = (w, t, px, s = 1.7, a = .22, K = [[-9, 0]]) => { const q = w.wv.at(s, a); lies(w.G, w.bb, t, { x: q.x, y: q.y + .04, z: q.z, yaw: PI / 2 - .34, pit: 1.10, kick: .1, roll: -.10, K, n: 2, lid: .44 }); return q }
// a: he walks towards us and complains to himself; behind him Gary flies through the best wave of the year. b: Gary, close. c: Gary comes out of the barrel. d: Brody, still walking
const tHome1 = (w, t) => { beachTick(w.bc, t); eye(w, [.42, 1.55, 6.2], 760, 36, { focus: [0, .9, 0] }); const px = -2.6 + 2.0 * t; w.wv.set(t, px); const q = rider(w, t, px, 2.0, .26); spray(w, t, q.x - .4, q.y + .05, q.z, 1.2); strolls(w, t, .75, -.34, [[-9, .10, .16], [.9, -.15, .22]]) }
const tHome2 = (w, t) => { beachTick(w.bc, t); const px = -3 + 4.6 * t, u = t + 3; w.wv.set(u, px); const q = rider(w, u, px, 1.25 + .15 * sin(t * 1.7), .24, [[-9, .1], [t > 9 ? 9 : 3.75, .55, .1]]); cam(w, [q.x + 2.9, q.y + .62, q.z + 3.1], 1000, 38, [q.x + .28, q.y + .45, q.z], -.05); w.T.root.visible = w.kb.visible = false; spray(w, u, q.x - .35, q.y + .02, q.z) }
const tHome3 = (w, t) => { beachTick(w.bc, t); const px = 2 + 4.6 * t, u = t + 6; w.wv.set(u, px); const q = rider(w, u, px, .75 + .35 * t, .20); eye(w, [q.x + 4.6, q.y + .75, q.z + 1.15], 930, 40, { yaw: PI / 2 - .20, roll: .04, focus: [q.x, q.y, q.z] }); w.T.root.visible = w.kb.visible = false; spray(w, u, q.x - .35, q.y + .02, q.z) }
const tHome4 = (w, t) => { beachTick(w.bc, t + 8); w.wv.visible = false; w.G.root.visible = w.bb.visible = false; w.dr.put(() => null); const s = Math.min(t, .75) - .18 * clamp((t - .55) / .2), z = 1.25 + s * 1.25, k = 1 - ramp(t, .5, .8); cam(w, [.35, 1.62, 5.8], 1000, 36, [-.05, 1.35, 2]); const l = walks(w.T, t, { x: -.12, z, yaw: .05 + 1.1 * ramp(t, .85, 1.35), s: z, n: 1, amt: k, K: [[-9, .05, .12], [.62, 1.05, -.05]], lid: mix(.46, .22, ramp(t, .6, .8)), aR: [.12, .34, .55, .1] }); carry(w.kb, w.T, -1, .93, .10) }

// ================= the end: the sea is flat again. Gary comes out of the water
const drip = w => { evening(w); const k = w.kp = kelp(); k.position.set(.10, .20, .16); w.G.head.add(k); w.temp.push(k); w.dp = many(w.P, 40, M('#ffffff', .2, { transparent: true, opacity: .8 }), 6) }
const wet1 = (w, t) => { const h = w.G.head.getWorldPosition(V(0, 0, 0)); w.dp.put(q => { const s = mod(hs(q) + t * (.9 + .4 * hs(q + 1)), 1), a = hs(q + 2) * 6.28; return [h.x + .40 * cos(a) * (q % 2 ? 1 : .7), h.y + .10 - (q % 2 ? 0 : .35) - 1.1 * s * s, h.z + .34 * sin(a), .011 * (1 - .5 * s)] }) }
const holds = (w, y = .86) => carry(w.bb, w.G, 1, y, .02, .22)
const GE = { n: 2, lid: .40, rest: [[.12, .36, .50, .1], [.08, .16, .25, 0]] }
const tEnd1 = (w, t, i) => { beachTick(w.bc, t + 12); const [a] = i.L; cam(w, [.95, 1.72, 4.7 - .05 * t], 760, 36, [.02, 1.2, -1]); stands(w.T, t, { x: -.38, z: .6, yaw: PI - .22, n: 1, say: [i, 'T'], K: [[-9, .1], [a.start + .3, -.35]], lid: .3, rest: [[.1, .15, .25], [.12, .34, .55, .1]] }); carry(w.kb, w.T, -1, .93, .10)
  const s = 1.15 * Math.min(t, 1.15), k = 1 - ramp(t, .95, 1.25), z = -5.6 + s; walks(w.G, t, { x: .55, z, yaw: -.12, s, n: 2, amt: k, K: [[-9, -.05]], lid: .4, stride: .9, aL: [.12, .36, .50, .1] }); holds(w); wet1(w, t) }
const tEnd2 = (w, t, i) => { beachTick(w.bc, t + 15); const [a] = i.L; w.T.root.visible = w.kb.visible = false; cam(w, [-.35, 1.40, -.35 - .08 * t], 940, 34, [.52, 1.16, -4.2]); stands(w.G, t, { x: .55, z: -4.3, yaw: -.20, say: [i, 'G'], K: [[-9, -.05], [.28, 1.35, 0], [1.02, -.05, .02]], ...GE, fid: [[.10, 'R', 'nose', .70]] }); holds(w); wet1(w, t) }
const tEnd3 = (w, t, i) => { beachTick(w.bc, t + 18); const [a] = i.L, go = Math.max(0, t - a.end - .02), s = 1.2 * Math.max(0, go - .1), kk = ramp(t, a.end, a.end + .35), Y = mix(PI - .9, .35, ramp(t, a.end - .15, a.end + .55)); eye(w, [.15, 1.50, 5.5], 860, 36, { focus: [0, .9, 0] })
  walks(w.T, t, { x: -.42 - s * .9, z: .9 + s * .9, yaw: Y - 1.1 * kk, s, amt: kk, n: 1, say: [i, 'T'], K: [[-9, .15], [a.end, -.1, .05]], lid: .42, aR: [.12, .34, .55, .1] }); carry(w.kb, w.T, -1, .93, .10)
  const lk = ramp(t, a.end + .55, a.end + .95), o = { x: .50, z: .55, yaw: -.35, K: [[-9, -.45], [a.end + .1, -.75]], ...GE }, l = stands(w.G, t, o); if (lk > 0) { const h = toLens(w, w.G, lk, l.h); stands(w.G, t, { ...o, lid: mix(.40, DRY, lk), over: () => ({ h }) }) } holds(w); wet1(w, t) }

// ---- words on the picture. The title in our own letters, the advert in thin ones
const head = k => g => { g.save(); g.font = '112px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; [['Surfing', 292, '#ffffff'], k ? ['in real life', 410, '#ffffff'] : ['in my dreams', 410, '#ffe58a']].forEach(([s, y, c]) => { g.lineWidth = 25; g.strokeStyle = '#0c1c2e'; g.strokeText(s, 540, y + 3); g.fillStyle = c; g.fillText(s, 540, y) }); g.restore() }
// the first two pictures: only the title, bigger. s: how big
const big = (k, s) => (g, t, i) => { g.save(); const z = s(t, i); g.translate(540, 351); g.scale(z, z); g.translate(-540, -351); head(k)(g); g.restore() }
const thin = (g, s, y, size, k, gap = .26) => { g.save(); g.globalAlpha = clamp(k); g.font = `${size}px Thin`; g.letterSpacing = `${size * gap}px`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(60,20,0,.8)'; g.shadowBlur = 30; g.fillStyle = '#ffffff'; g.fillText(s.toUpperCase(), 540 + size * gap / 2, y); g.fillText(s.toUpperCase(), 540 + size * gap / 2, y); g.restore() }
// parts: [text, line on the picture, size]; shown from the moment the voice reaches it
const promise = (...parts) => (g, t, i) => { head(0)(g); parts.forEach(([s, n, at, y, size]) => { const l = i.L[n]; thin(g, s, y, size, (t - l.start - (l.end - l.start) * at + .05) / .22) }) }

const early = g => { head(1)(g); tag(g, '5:40 am') }, thursday = g => { head(1)(g); tag(g, 'Thursday') }
const S = o => ({ music: null, set: 'none', time: 'gold', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: .2, post: .2, lines: [], sfx: [], ...o }), A = o => S({ subY: 5000, ...o })   // the advert writes its own words
export default {
  nr: 134, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'so beautiful -> that is me -> that is me too -> the dream is real, but it is the bodyboarder who lives it',
  hook: '', title: 'Surfing in my dreams. Surfing in real life.', caption: 'Nobody told me about the car park.', comment: "He asked. I said no. (Gary)", tags: ['#surfing', '#bodyboarding'], tag: '',
  shots: [
    A({ pre: .12, post: .22, init: wave, tick: tOpen, over: big(0, () => 1.26), lines: [say('T', 'Surfing in my dreams.', D0, { speed: .97, feel: .4 })] }),
    A({ time: 'frueh', pre: .16, post: .26, init: park, tick: tPark0, over: big(1, (t, i) => mix(1.26, 1, ramp(t, i.L[0].end + .05, i.L[0].end + .24)) + .22 * Math.exp(-t * 14)), lines: [say('T', 'Surfing in real life.', R0, { speed: 1, feel: .3 })] }),
    S({ time: 'frueh', pre: .10, post: .22, subY: 1490, init: park, tick: tPark1, over: early, lines: [say('T', 'Morning. Any space left?', 'tired, early in the morning, friendly, hopeful, ' + NT, { speed: 1, feel: .45 }), say('G', "You're late.", G1, { speed: 1.05, feel: .35, beat: .28 })] }),
    S({ time: 'frueh', pre: .14, post: .10, subY: 1490, init: park, tick: tPark2, over: early, lines: [say('T', "It's five forty in the morning.", 'surprised, a little annoyed, ' + NT, { speed: 1, feel: .5 })] }),
    S({ time: 'frueh', pre: .26, post: .50, subY: 1490, init: park, tick: tPark3, over: early, lines: [say('G', 'They came yesterday.', G1, { speed: 1.05, feel: .35 })] }),
    A({ pre: .12, post: .16, init: ad2, tick: t2, over: promise(['Just me', 0, 0, 690, 74], ['and the ocean', 0, .4, 780, 50]), lines: [say('T', 'Just me. And the ocean.', DREAM, { speed: .92, feel: .35 })] }),
    S({ time: 'dunst', pre: .25, post: .22, subY: 1560, init: lineup, tick: t2b, over: head(1), lines: [say('T', "Who's next?", 'polite, a little careful, asking a big silent group', { speed: 1, feel: .35 })] }),
    S({ time: 'dunst', min: 1.12, init: lineup, tick: t2c, over: head(1) }),
    S({ time: 'dunst', min: 1.30, init: lineup, tick: t2d, over: head(1) }),
    A({ pre: .12, post: .16, init: ad3, tick: t3, over: promise(['Living', 0, 0, 1560, 92], ['in the moment', 0, .3, 1670, 54]), lines: [say('T', 'Living in the moment.', 'soft, dreamy, slow, deeply moved by himself, every word clear, a full voiced L at the start', { speed: .92, feel: .35 })] }),
    S({ time: 'kerze', pre: .3, post: .30, subY: 1560, init: dinner, tick: tDin1, over: head(1), lines: [say('Y', 'I love you.', 'tender, sincere, a little nervous, quiet, across a table', { speed: .98, feel: .45 })] }),
    S({ time: 'kerze', pre: .28, post: .16, subY: 1560, init: dinner, tick: tDin2, over: head(1), lines: [say('T', 'Six foot on Thursday.', 'absent-minded, flat, reading it from his phone, not looking up, quietly satisfied', { speed: .98, feel: .3 })] }),
    S({ time: 'kerze', min: 1.45, init: dinner, tick: tDin3, over: head(1) }),
    S({ time: 'mittag', pre: .50, post: .20, subY: 1590, init: flatSea, tick: tFlat1, over: thursday, lines: [say('T', 'They said six foot.', 'flat, disappointed, staring at the horizon, dry, quiet', { speed: .98, feel: .25 })] }),
    S({ time: 'mittag', pre: .36, post: .55, subY: 1590, init: flatSea, tick: tFlat2, over: thursday, lines: [say('G', "It's about six foot deep.", G2, { speed: 1.05, feel: .45 })] }),
    S({ time: 'mittag', pre: .42, post: .45, subY: 1590, init: flatSea, tick: tFlat3, over: thursday, lines: [say('T', "I'm going home.", 'disappointed, giving up, quiet, ' + NT, { speed: 1, feel: .45 })] }),
    A({ pre: .45, post: .3, init: wave, tick: tDream, over: promise(['The perfect wave', 0, 0, 1630, 60]), lines: [say('T', 'The perfect wave.', 'soft, dreamy, slow, deeply moved by himself, every word clear, the last word long and voiced', { speed: .9, feel: .35 })], min: 2.33 }),
    S({ min: BEAT * 4, init: home, tick: tHome1, over: head(1) }),
    S({ min: BEAT * 4, init: home, tick: tHome2, over: head(1) }),
    S({ min: BEAT * 2, init: home, tick: tHome3, over: head(1) }),
    S({ min: BEAT * 2.5, init: home, tick: tHome4, over: head(1) }),
    S({ pre: .55, post: .45, subY: 1590, init: drip, tick: tEnd1, over: head(1), lines: [say('T', 'Did I miss something?', 'casual, a little suspicious, ' + NT, { speed: 1, feel: .45 })] }),
    S({ pre: 1.22, post: .28, subY: 1590, init: drip, tick: tEnd2, over: head(1), lines: [say('G', 'No.', 'kind, a bit too quick, hiding something, natural, clear', { speed: 1, feel: .4 })] }),
    S({ pre: .22, post: 1.75, subY: 1590, init: drip, tick: tEnd3, over: head(1), lines: [say('T', 'Thought so.', 'content, relieved, sure of himself, ' + NT, { speed: 1, feel: .45 })] }),
  ],
}
