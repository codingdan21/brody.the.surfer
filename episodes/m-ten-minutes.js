import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { beginner, bake, herd, foamie, boardGeo, BOARDS } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, M, B, add, bx, bl, cy, rod, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, DRY, mats, sea } from '../web/friend.js'
import { light, life, stands, walks, sits, lies, peel, jo, hang, carry, cam, title, tag, hump, amp, mouth, blink, stand, sponge } from '../web/duo.js'
// "Let's give it ten minutes" (Daniel, 26 Dec 2026, 09:55: "Great, but make dale a different person"). Two surfers check the waves. The viewer sees perfect waves, they see reasons.
// Jo, 74, goes in every morning. Sister of the empty beach: there "Two people. Must be a good spot.", here "Nobody out. Must be a reason."
// Every scene from another side: from the front, from behind, close, the windscreen, from the sea, long lens, next to her on the wave, dusk.
Object.assign(TIMES, { frueh10: light(['#69b4dc', '#e6f0e6'], { sun: '#fff4de', si: 2.3, hemi: 1.35, dir: [4, 10, 9] }), mittag10: light(['#5fb0df', '#dcedf0'], { sun: '#fffdf2', si: 2.5, hemi: 1.4, dir: [2, 13, 7] }), abend10: light(['#e8853f', '#ffe2a6'], { sun: '#ffcf96', si: 2.3, hemi: 1.15, dir: [-5, 6, 8] }) })
const say = (who, text, act, o) => [who, text, { act, ...o }]
const DAY = { near: '#5cc4c4', far: '#2b8ea3', lite: '#e6f8f4', haze: '#a9d6dc', d0: 26, d1: 330, rip: .75 }, EVE = { near: '#d9813c', far: '#e99a52', lite: '#ffeebc', haze: '#ffd08c', d0: 30, d1: 300, rip: .35 }
const WAVE = { deep: '#15707f', mid: '#2ba7a6', glow: '#c4f2dc', foam: '#ffffff', shade: '#b4dde4', flat0: '#3f9fae' }

// ---- the car park above the beach: a railing, a wind sock that hangs, the sea right behind it
const SEA = -1.25
const place = (w, { eve = 0, sh = 6 } = {}) => { const p = w.P = stage(w, sh); w.scene.fog = null
  const g = add(p, new T.PlaneGeometry(90, 34).rotateX(-PI / 2), M('#7d8288', .95), 0, 0, 16.15); g.castShadow = false; for (let i = -9; i < 10; i++) { const l = add(p, new T.PlaneGeometry(.10, 4.6).rotateX(-PI / 2), M('#eef1f2', .9), i * 2.5 + 1.25, .006, 4.9); l.castShadow = false }
  const e = add(p, new T.PlaneGeometry(90, .55).rotateX(-PI / 2), M('#8fae5a', .95), 0, .004, -.60); e.castShadow = false; for (let i = 0; i < 46; i++) { const q = add(p, new T.ConeGeometry(.05 + .03 * hs(i), .16 + .16 * hs(i + 5), 5), M(['#7d9d52', '#9db565', '#6f8f48'][i % 3], .9), (i - 23) * .42 + .2 * hs(i + 9), .06, -.82 - .06 * hs(i + 3)); q.rotation.z = .3 * (hs(i + 1) - .5); q.castShadow = false }
  add(p, new T.BoxGeometry(90, 1.5, .3), M('#b99c6c', .95), 0, -.77, -.75).castShadow = false
  const s = add(p, new T.PlaneGeometry(200, 13).rotateX(-PI / 2), M(eve ? '#f0b98a' : '#efd9a6', .97), 0, SEA + .01, -7); s.castShadow = false
  w.se = sea(p, { z0: -5, shore: -9.5, sh: 1, ...(eve ? EVE : DAY) }); w.se.position.y = SEA + .03
  const W = ['#a27d54', '#8f6c46']; for (let i = -7; i < 8; i++) { const q = cy(p, .055, .06, 1.06, W[(i + 8) % 2], i * 1.55 + .3, .53, -.45, 12); q.rotation.z = .02 * (hs(i + 20) - .5) } for (const y of [.50, .94]) { const q = cy(p, .042, .042, 24, W[0], 0, y, -.42, 12); q.rotation.z = PI / 2 }
  const k = w.sock = new T.Group(); p.add(k); cy(k, .022, .026, 2.5, '#e9ecee', 0, 1.25, 0, 10); const sk = w.skk = new T.Group(); sk.position.set(0, 2.42, 0); k.add(sk); for (let i = 0; i < 5; i++) cy(sk, .085 - i * .010, .095 - i * .010, .13, i % 2 ? '#ffffff' : '#ff5a3c', .03 + .006 * i, -.07 - i * .128, .02, 18); k.position.set(1.62, 0, -.45)
  w.kb = kevin(1); p.add(w.kb); w.bb = sponge(); p.add(w.bb); w.j = jo(); p.add(w.j.root); p.add(w.j.bag); w.temp.push(w.j.root); w.jb = foamie(1.85, '#ff7fb0'); p.add(w.jb); w.j.root.visible = w.j.bag.visible = w.jb.visible = false }
const waves = (w, o = {}) => { w.wv = peel(w.P, { H: 2.7, L: 3.7, W: 34, z0: -34, y0: SEA, ...WAVE, ...o }); return w.wv }
const sock = (w, t) => { w.skk.rotation.z = .02 * sin(t * .9); w.skk.rotation.x = .015 * sin(t * .7 + 1) }
const tick0 = (w, t) => { w.se.material.uniforms.t.value = t; sock(w, t) }
// boards stand at the railing the whole time
const boards = (w, bx0 = -1.22, gx = 1.18) => { w.kb.position.set(bx0, 1.0, -.26); w.kb.rotation.set(-.12, .10, .05); w.bb.position.set(gx, .56, -.24); w.bb.rotation.set(-.14, -.12, -.06) }

// ---- the two at the railing
const ELB = [[-.62, .42, 1.62, .15], [-.62, .42, 1.62, .15]]            // both elbows on the rail behind him
const FOLD = G => [reach(G, 'L', -.13, .33, .40, 1, [.5, .1, 1.7, .5]), reach(G, 'R', .15, .27, .42, 1, [.5, .1, 1.7, .5])]
const OPEN = [[-.62, .42, 1.62, .15], [.62, .55, 1.15, .1]]
const brody = (w, t, i, o = {}) => stands(w.T, t, { x: -.58, z: .06, yaw: .10, n: 1, say: [i, 'T'], rest: ELB, talk: OPEN, lean: -.05, lid: .38, ...o })
const gary = (w, t, i, o = {}) => stands(w.G, t, { x: .16, z: .10, yaw: -.04, n: 2, say: [i, 'G'], rest: FOLD(w.G), talk: [FOLD(w.G)[0], [.55, .42, 1.55, .15]], lid: .42, ...o })
// Jo: handbag on the left arm, board under the right one
const BAG = [.36, .20, 1.50, 0], UNDER = [.10, .36, .58, .1]
const show = w => { w.j.root.visible = w.j.bag.visible = w.jb.visible = true }
const joan = (w, t, i, o = {}) => { show(w); const l = stands(w.j, t, { x: .98, z: .42, yaw: -.42, n: 3, say: [i, 'JO'], rest: [BAG, UNDER], lid: .16, brow: [.02, .03], ...o }); hang(w.j); if (!o.free) carry(w.jb, w.j, -1, .72, -.34, .03, .33); return l }
const joWalks = (w, t, i, o) => { show(w); const l = walks(w.j, t, { n: 3, lid: .16, brow: [.02, .03], stride: .85, aL: BAG, aR: UNDER, ...o }); hang(w.j); carry(w.jb, w.j, -1, .72, -.34, .03, .33); return l }

// ================= 1: from the front. Morning. Behind them the best wave of the week, and it goes on and on
const F1 = [.22, 2.5, 6.8]
const t1 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); eye(w, [F1[0], F1[1], F1[2] - .05 * t], 640, 34, { focus: [.1, .9, 0] }); boards(w); w.wv.set(t, -4.6 + 2.9 * t)
  brody(w, t, i, { K: [[-9, -.15], [.42, .55, .06], [b.end - .15, .10]] }); gary(w, t, i, { K: [[-9, .05], [.55, .60, .02], [b.start + .3, -.40]] })
  const s = .85 * Math.min(t, .55), k = 1 - ramp(t, .40, .62), x = 1.36 - 1.0 * s; if (k > .02) joWalks(w, t, i, { x, z: .42, yaw: mix(-PI / 2 + .25, -.42, 1 - k), s: s + .2, amt: k, say: [i, 'JO'], K: [[-9, .1], [.3, -.2]] }); else joan(w, t, i, { x, K: [[-9, -.20], [a.end + .1, -.42]] }) }

// ================= 2: from behind. She points at it
const back = (w, t, i, o = {}, g = {}) => { stands(w.T, t, { x: -.60, z: .02, yaw: PI, n: 1, say: [i, 'T'], lid: .38, rest: [[.62, .30, 1.10, .1], [.62, .30, 1.10, .1]], lean: .10, ...o }); stands(w.G, t, { x: .14, z: .02, yaw: PI, n: 2, say: [i, 'G'], lid: .42, rest: [[.10, .30, .35, .1], [.10, .30, .35, .1]], ...g }) }
const t2 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); eye(w, [.16, 2.35, 5.5 - .08 * t], 660, 38, { focus: [.1, .9, -1] }); boards(w, -1.32, 1.9); w.wv.set(t + 3, -3.6 + 2.6 * t)
  back(w, t, i, { K: [[-9, .05], [a.start + .5, -.35], [b.start + .25, .10]] }, { K: [[-9, 0], [a.start + .7, -.55], [b.start - .05, -.30], [b.end + .1, 0]] })
  const pt = hump(t, a.start - .12, a.end + .15, .22); joan(w, t, i, { x: .88, z: .06, yaw: PI, K: [[-9, .1], [a.end + .05, .62]], rest: [mixA(BAG, [2.05, .30, .10, 0], pt), UNDER], talk: [mixA(BAG, [2.05, .30, .10, 0], pt), UNDER] }) }
// close: Jo tests the wind with a wet finger. The wind sock hangs
const t3 = (w, t, i) => { const [a] = i.L; tick0(w, t); cam(w, [.35, 1.62, 3.35 - .04 * t], 800, 34, [1.02, 1.2, .1]); boards(w, -1.3, 2.6); w.wv.set(t + 6, 3 + 2.6 * t); w.sock.position.x = 1.42; w.sock.scale.setScalar(.80); const up = ramp(t, -.1, .22) * (1 - ramp(t, a.end + .1, a.end + .4))
  joan(w, t, i, { x: .98, z: .20, yaw: -.30, K: [[-9, .1, -.30], [a.start + .05, -.30, .02]], rest: [mixA(BAG, [2.05, .30, .85, 0], up), UNDER], talk: [mixA(BAG, [2.05, .30, .85, 0], up), UNDER], lid: .14 }); gary(w, t, i, { K: [[-9, .5]] }) }
// close: Gary knows better
const t4 = (w, t, i) => { const [a] = i.L; tick0(w, t); cam(w, [.72, 1.42, 3.6], 1000, 34, [.14, 1.15, .1]); boards(w, -1.3, 1.9); w.wv.set(t + 8, -2 + 2.4 * t); gary(w, t, i, { K: [[-9, .55], [a.start - .2, .30, .02], [a.end + .05, .05, .05]], lid: .46, brow: [-.01, 0] }); brody(w, t, i, { K: [[-9, .5], [a.end - .1, .15]], x: -.70 }) }

// ================= 3: along the railing. How long?
const t5 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); cam(w, [2.45, 1.60, 3.9], 930, 36, [.05, 1.15, .1]); boards(w, -1.5, -2.1); w.wv.set(t + 11, -9 + 2.8 * t); brody(w, t, i, { K: [[-9, .75], [b.end + .05, .35, .05]], x: -.72 }); gary(w, t, i, { x: .02, K: [[-9, .7], [b.start + .1, -.7], [b.end + .15, .4]] }); joan(w, t, i, { x: .92, z: .55, yaw: -1.05, K: [[-9, .15], [b.end + .1, .55, .02]] }) }
// the windscreen
const TICK = Array.from({ length: 15 }, (_, i) => [mix(-.62, .62, (i % 5 + .5) / 5) + .10 * (hs(i) - .5), .16 + .24 * Math.floor(i / 5) + .07 * (hs(i + 4) - .5), (hs(i + 8) - .5) * .7])
const tkT = c => canvas(160, 240, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = '#d8352a'; g.fillRect(0, 0, W, 54); g.fillStyle = '#ffffff'; g.font = '800 36px Fredoka'; g.textAlign = 'center'; g.fillText('TICKET', W / 2, 40); g.fillStyle = '#39424a'; for (let k = 0; k < 6; k++) g.fillRect(18, 78 + k * 24, W - 36 - (k % 3) * 26, 9) })
const vanSet = w => { place(w); w.T.root.visible = w.G.root.visible = false; const v = w.van = props.van('#3fa7b5', '#f4efe2', 2); v.rotation.y = -PI / 2; v.position.set(0, 0, -.2 - 2.0); w.P.add(v); w.ws = new T.Group(); w.P.add(w.ws); const m = [M('#ffffff', .9, { map: tkT('#fffdf3'), side: T.DoubleSide }), M('#ffffff', .9, { map: tkT('#ffef9e'), side: T.DoubleSide })]; w.tk = TICK.map((_, i) => add(w.ws, new T.PlaneGeometry(.20, .30), m[i % 2], 0, 0, 0)); for (const s of [-1, 1]) { const q = rod(w.ws, V(s * .12, -.02, .04), V(s * .55, .42, .05), .014, '#14181b'); q.castShadow = false }
  const a = w.arm = new T.Group(); w.P.add(a); cy(a, .075, .085, .9, '#22324a', 0, .45, 0, 20).castShadow = true; cy(a, .088, .088, .07, '#ffd23c', 0, .10, 0, 20); bl(a, .075, '#f0b79a', 0, -.05, 0, .9, 1.15, .7); for (let i = 0; i < 4; i++) bl(a, .022, '#f0b79a', -.045 + i * .03, -.13, .01, 1, 1.9, 1); w.sprig = [0, 1, 2].map(i => { const g = new T.Group(); w.P.add(g); for (let k = 0; k < 7; k++) { const l = bl(g, .05, ['#6f9a48', '#8fb85c'][k % 2], .05 * sin(k * 2.2), .06 + k * .055, .04 * cos(k * 2.2), .5, 1.3, .3); l.rotation.z = .9 * sin(k * 2.2) } return g }) }
const t6 = (w, t) => { tick0(w, t); const c = [.10 + .10 * t, 1.72, 2.75 - .10 * t]; cam(w, c, 820, 34, [0, 1.45, 0]); w.kb.visible = w.bb.visible = false; w.sock.visible = false; w.wv.visible = false; w.ws.position.set(0, 1.13, .02); w.ws.rotation.x = -.50; const T0 = .42
  w.tk.forEach((q, i) => { const last = i === 12, [x, y, r] = last ? [-.02, .30, .12] : TICK[i], k = last ? ramp(t, .10, T0) : 1; q.position.set(x, y + (1 - k) * .55, .045 + i * .004 + (1 - k) * .6); q.rotation.set((last ? .10 : .16) * hs(i + 3) + .03 * sin(t * 2 + i), 0, r); if (last) { q.renderOrder = 2; w.arm.visible = t < 1.0 } })
  const k = ramp(t, .08, T0), o = ramp(t, T0 + .08, T0 + .42), h = w.tk[12].getWorldPosition(V(0, 0, 0)); w.arm.position.set(h.x + .10 + .9 * o, h.y + .12 + .5 * o, h.z + .10 + .5 * o); w.arm.rotation.set(-.75, 0, -.55); w.sprig.forEach((g, i) => { g.position.set([-.78, .80, .92][i], .02, [.55, .50, .40][i]); g.scale.setScalar([2.2, 1.6, 2.6][i]); g.rotation.z = .05 * sin(t + i) }) }

// ================= 4: she goes
const t7 = (w, t, i) => { const [a] = i.L; tick0(w, t); cam(w, [-.55, 1.55, 5.4], 830, 34, [.18, 1.1, .2]); boards(w, -1.7, 2.2); w.wv.set(t + 16, -3 + 2.6 * t); const go = Math.max(0, t - a.end + .10), s = 1.1 * go, k = ramp(t, a.end - .10, a.end + .15)
  if (k < .02) joan(w, t, i, { K: [[-9, -.15], [a.start + .4, -.38]] }); else joWalks(w, t, i, { x: .98 + s * .75, z: .42 - s * .15, yaw: mix(-.42, 1.75, ramp(t, a.end - .10, a.end + .35)), s, amt: k, K: [[-9, 0]] })
  brody(w, t, i, { K: [[-9, .5], [a.end + .15, .85], [a.end + .75, .35, .02]] }); gary(w, t, i, { K: [[-9, .5], [a.end + .25, .9], [a.end + .85, -.45, .02]] }) }
// from the sea: she paddles out. Behind her the whole railing is full of people who wait
const N = 23, row = () => Array.from({ length: 8 }, (_, i) => { const f = beginner(i, { hair: true }); f.v.visible = false; f.pose(i % 3 === 0 ? { aL: [.55, .25, 1.5, .5], aR: [.55, .25, 1.6, .5], lL: [0, .1, 0], lR: [0, .1, 0] } : i % 3 === 1 ? { aL: [.75, .3, .95], aR: [.75, .3, .95], lL: [0, .12, 0], lR: [.1, .05, .1], t: [.14, 0, 0] } : { aL: [.1, .16, .2], aR: [1.9, .35, 1.55, .2], lL: [0, .12, 0], lR: [0, .12, 0] }, true); f.now = structuredClone(f.want); f.update(0, .01, 0); f.update(0, .01, 0); f.root.updateMatrixWorld(true); return bake(f.root, .6, .012) })
const seaSet = w => { place(w, { sh: 9 }); w.rw = herd(w.P, row(), N, { shadow: true }); w.sb = herd(w.P, [boardGeo(.6, 2.0)], N, { color: i => BOARDS[(i * 3 + 1) % 8] }); const vg = ['#e0893a', '#d8d3c4', '#5f8f6a', '#b9483c'].map((c, i) => { const v = props.van(c, '#efe6d2', i % 2 ? 2 : 0); v.rotation.y = PI / 2; const h = new T.Group(); h.add(v); return bake(h, .5, 0) }); w.vs = herd(w.P, vg, 9); w.dr = many(w.P, 90, M('#ffffff', .5), 8) }
const crawl = ph => [0, PI].map(k => [1.45 + 1.15 * sin(ph + k), .26, .30 + .40 * Math.max(0, cos(ph + k)), 0])
const t8 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); w.sock.position.x = -3.2; eye(w, [-.15, SEA + .78, -15.2 - .55 * t], 1120, 36, { yaw: PI, focus: [0, -.5, -8] }); w.wv.visible = false; w.kb.visible = w.bb.visible = false
  const X = q => (q - (N - 1) / 2) * .62 + .10 * (hs(q) - .5); w.rw.put(q => q === 10 || q === 11 ? null : [X(q), 0, -.02 + .10 * hs(q + 3), PI + .22 * (hs(q + 5) - .5) + .05 * sin(t * .8 + q), 1 + .06 * hs(q + 9)]); w.sb.put(q => q % 2 || (q > 8 && q < 14) ? null : [X(q) + .30, .98, -.20, 0, 1, -PI / 2 + .10]); w.vs.put(q => [(q - 4) * 2.5, 0, 4.4, 0])
  // the two of them in the middle, they talk
  stands(w.T, t, { x: X(11) + .02, z: -.08, yaw: PI, n: 1, say: [i, 'T'], K: [[-9, .1], [a.end, -.6]], rest: [[.62, .30, 1.10, .1], [.62, .30, 1.10, .1]] }); stands(w.G, t, { x: X(10) - .02, z: -.08, yaw: PI, n: 2, say: [i, 'G'], K: [[-9, 0], [b.start - .1, .6], [b.end, 0]], rest: FOLD(w.G) }); w.rw.L.forEach(() => 0)
  show(w); const z = -10.3 - .75 * t, ph = t * 7, f = w.j, y = SEA + .04; lies(f, w.jb, t, { x: .22, y, z, yaw: PI, pit: 1.10, kick: .22, arms: crawl(ph), n: 3, K: [[-9, 0]], lid: .16, brow: [.02, .03] }); w.jb.position.y = y + .02; f.bag.position.set(.22, y + .20, z - 1.02); f.bag.rotation.set(0, PI, 0)
  w.dr.put(q => { const s = mod(hs(q) + t * 1.6, 1), sd = q % 2 ? .42 : -.42; return [.22 + sd + (hs(q + 2) - .5) * .25, y + .9 * s * (1 - s) * hs(q + 4), z - .35 + s * .7 + (hs(q + 6) - .5) * .4, (.010 + .022 * hs(q + 7)) * (1 - s)] }) }

// ================= 5: one o'clock. They talk about the tide. Behind them somebody has the time of her life
const ride = (w, wv, t, s, a, dir, o = {}) => { show(w); const q = wv.at(s, a), f = w.j, l = life(t, { n: 3, shift: 0, lid: .16, brow: [.02, .03], ...o }), b = .05 * sin(t * 2.4); pose(f, { ...l, x: q.x, y: 0, z: q.z, yaw: dir * (PI / 2 - .62), lL: [.10, .16, .14 + b], lR: [-.06, .16, .10 + b], aL: BAG, aR: o.arm || [.20 + .06 * sin(t * 2), .42, .35], roll: -.03 * dir }); mouth(f, 0); stand(f, q.y + .13); hang(f); w.jb.position.set(q.x, q.y + .08, q.z); w.jb.rotation.set(-PI / 2 + .16, dir * PI / 2 + PI, dir * .05 * sin(t * 2.1), 'YXZ'); return q }
const spray = (w, u, x, y, z, dir, k = 1) => w.dr.put(q => { const s = mod(hs(q) + u * (1.6 + hs(q + 2)), 1), r = (.014 + .03 * hs(q + 5)) * (1 - s * .6) * k; return [x - dir * (.1 + s * (1.0 + 1.6 * hs(q + 1))) * k, y + 2.0 * s * (1 - s) * (.4 + 1.2 * hs(q + 3)) * k, z + .1 + (hs(q + 7) - .35) * s, r] })
const longSet = dir => w => { place(w); waves(w, { z0: -25, H: 2.9, L: 3.9, W: 24, dir, y0: SEA + .05 }); w.dr = many(w.P, 220, M('#ffffff', .4, { emissive: '#ffffff', emissiveIntensity: .25 }), 8) }
const LONG = [0, 2.62, 12.4]
const two = (w, t, i, o, g) => { boards(w, -1.75, 1.95); w.sock.position.x = 2.6; brody(w, t, i, { x: -.74, ...o }); gary(w, t, i, { x: .72, ...g }) }
const t9 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); eye(w, LONG, 600, 20, { focus: [0, .9, 0] }); w.wv.set(t, -5.4 + 2.7 * t); const q = ride(w, w.wv, t, 2.3, .34, 1, { K: [[-9, -.5]] }); spray(w, t, q.x - .3, q.y + .05, q.z, 1); two(w, t, i, { K: [[-9, .55], [a.end - .05, .30, .06], [b.start + .15, .62]] }, { K: [[-9, -.25], [a.start + .3, -.70], [b.end + .05, -.35, .05]] }) }
// next to her
const t10 = (w, t) => { tick0(w, t); w.T.root.visible = w.G.root.visible = w.kb.visible = w.bb.visible = w.sock.visible = false; const u = t + 4; w.wv.set(u, -2 + 3.6 * t); const q = ride(w, w.wv, u, 1.45 + .12 * sin(t * 1.6), .28, 1, { K: [[-9, .05], [4.55, .62, .02]], arm: mixA([.22, .45, .35], [1.55, .22, 1.95, .2], hump(t, .45, 1.05, .28)) }); cam(w, [q.x + 2.9, q.y + .95, q.z + 4.5], 1080, 38, [q.x + .20, q.y + .85, q.z], -.04); spray(w, u, q.x - .35, q.y + .02, q.z, 1) }
const t11 = (w, t, i) => { const [a] = i.L; tick0(w, t + 9); eye(w, LONG, 600, 20, { focus: [0, .9, 0] }); w.wv.set(t + 9, 6.7 - 2.9 * t); const q = ride(w, w.wv, t + 9, 2.0, .36, -1, { K: [[-9, .5]], arm: [2.6 + .12 * sin(t * 9), .35, .35, 0] }); spray(w, t, q.x + .3, q.y + .05, q.z, -1); two(w, t, i, { K: [[-9, .62], [a.end + .15, .10, .10], [a.end + 1.0, -.25, .02]] }, { K: [[-9, -.65], [a.end + .3, -.10, .12], [a.end + 1.2, .30, .02]] }) }

// ================= 6: seven o'clock in the evening. He is ready
const duck = () => { const g = new T.Group(); bl(g, .15, '#8a6a48', 0, .07, 0, 1, .62, 1.45); bl(g, .075, '#2f7a4a', 0, .22, .15); bl(g, .05, '#ffffff', 0, .15, .14, 1.05, .35, 1.05); const b = bl(g, .035, '#f2a531', 0, .205, .235, 1.1, .45, 1.3); bl(g, .012, '#111111', .05, .245, .20); bl(g, .012, '#111111', -.05, .245, .20); const q = bl(g, .05, '#6f5436', 0, .13, -.20, .8, .5, 1.4); q.rotation.x = .5; return g }
const evening = w => { place(w, { eve: 1 }); w.wetsuit(w.T, '#26333d'); const g = add(w.P, new T.CircleGeometry(7, 60), B('#fff3cf'), 9, 7.5, -150); g.renderOrder = -1; w.dk = duck(); w.P.add(w.dk); w.dk.scale.setScalar(2.3); w.dk.visible = false; w.rg = [0, 1, 2].map(() => { const r = add(w.P, new T.RingGeometry(.96, 1, 60).rotateX(-PI / 2), B('#fff2d0', { transparent: true, opacity: .4, depthWrite: false }), 0, SEA + .06, 0); r.renderOrder = 3; r.visible = false; return r }) }
const t12 = (w, t, i) => { const [a] = i.L; tick0(w, t); eye(w, [-.18, 1.75, 5.6 - .05 * t], 850, 34, { focus: [-.2, .9, 0] }); boards(w, -1.25, 1.02); const tn = ramp(t, a.end + .02, a.end + .55), zip = ramp(t, .05, .42); stands(w.T, t, { x: -.62, z: .12, yaw: mix(.10, PI - .15, tn), n: 1, say: [i, 'T'], K: [[-9, .05, .32], [.46, .05, -.03], [a.start - .12, .50], [a.end, .3]], lid: mix(.36, .16, ramp(t, .4, .6)), rest: [[.10, .15, .28, 0], mixA([1.05, -.05, 1.70, .1], [1.75, -.02, 1.85, .1], zip).map((v, k) => mix(v, [.10, .15, .28, 0][k], ramp(t, .5, .8)))] }); gary(w, t, i, { yaw: mix(-.04, -PI + .2, ramp(t, a.end + .12, a.end + .65)), K: [[-9, -.4], [a.start - .05, -.65]], rest: mixAA(FOLD(w.G), [[.10, .30, .35, .1], [.10, .30, .35, .1]], tn) }) }
const mixAA = (a, b, k) => a.map((v, i) => mixA(v, b[i], k))
const t13 = (w, t, i) => { const [a] = i.L; tick0(w, t); eye(w, [-.05, 2.25, 4.9 - .07 * t], 660, 38, { focus: [-.1, .9, -1] }); boards(w, -1.5, 1.25); w.sock.position.x = 1.45; back(w, t, i, { x: -.74, K: [[-9, .02], [a.end + .10, -.55, .02]] }, { x: .64, K: [[-9, 0], [a.start - .25, .48], [a.end + .2, .05]] }); const x = -1.35 + .55 * t; w.dk.visible = true; w.dk.position.set(x, SEA + .05 + .02 * sin(t * 4), -13); w.dk.rotation.y = PI / 2; w.rg.forEach((r, k) => { const s = mod(t * .5 + k / 3, 1); r.visible = true; r.position.set(x - .3 * s, SEA + .06, -13); r.scale.setScalar(.35 + 1.5 * s); r.material.opacity = .5 * (1 - s) }) }

// ================= 7: she comes back
const towel = w => { const g = w.tw = new T.Group(), q = add(g, new T.TorusGeometry(.20, .075, 12, 30, PI * 1.25), '#ffd23c', 0, 0, 0); q.rotation.set(PI / 2 + .25, 0, -PI * .125 + PI); q.scale.set(1.25, 1.0, 1); for (const s of [-1, 1]) { const e = bx(g, .13, .34, .04, '#ffd23c', s * .20, -.17, .15); e.rotation.x = -.12; bx(g, .134, .035, .044, '#ffffff', s * .20, -.27, .165).rotation.x = -.12 } g.position.set(0, .56, 0); w.j.torso.add(g); w.temp.push(g) }
const eve2 = w => { evening(w); towel(w); w.dp = many(w.P, 34, M('#ffffff', .2, { transparent: true, opacity: .8 }), 6) }
const drip = (w, t) => { const h = w.j.head.getWorldPosition(V(0, 0, 0)); w.dp.put(q => { const s = mod(hs(q) + t * (.9 + .4 * hs(q + 1)), 1), a = hs(q + 2) * 6.28; return [h.x + .30 * cos(a), h.y - .10 - 1.0 * s * s, h.z + .28 * sin(a), .011 * (1 - .5 * s)] }) }
const t14 = (w, t, i) => { const [a, b] = i.L; tick0(w, t); eye(w, [F1[0] + .02, 2.1, 6.4 - .05 * t], 700, 34, { focus: [.1, .9, 0] }); boards(w); brody(w, t, i, { K: [[-9, .45], [.2, .60, .03], [b.end - .1, .30, .10]], lid: .34 }); gary(w, t, i, { K: [[-9, .5], [b.end + .05, -.35]] }); const s = .85 * Math.min(t, .5), k = 1 - ramp(t, .34, .56), x = 1.38 - 1.05 * s; if (k > .02) joWalks(w, t, i, { x, z: .42, yaw: mix(-PI / 2 + .25, -.42, 1 - k), s, amt: k, K: [[-9, .1]] }); else joan(w, t, i, { x, K: [[-9, -.35], [b.start + .5, .25, -.05], [b.start + 1.1, -.35]], lid: .10, brow: [.03, .05] }); drip(w, t) }
const t15 = (w, t, i) => { const [a] = i.L; tick0(w, t); cam(w, [.70, 1.60, 4.5 - .03 * t], 950, 34, [-.22, 1.25, .1]); boards(w, -1.5, 1.6); brody(w, t, i, { K: [[-9, .62], [a.start + 1.15, .20, -.06], [a.start + 1.9, .66]], lid: .36 }); gary(w, t, i, { K: [[-9, .4], [a.start + .8, -.35, .03], [a.end - .2, -.15, .12]], x: .30 }) }

// ================= 8: tomorrow. Exactly the same picture, exactly the same wave
const t16 = (w, t, i) => { tick0(w, t); eye(w, [F1[0], F1[1], F1[2]], 640, 34, { focus: [.1, .9, 0] }); boards(w); const D = i.D || 1.3; w.wv.set(t, -4.6 + 2.9 * (t - 1.3)); brody(w, t, i, { K: [[-9, .35], [.35, -.15]] }); gary(w, t, i, { K: [[-9, -.35], [.5, .05]] }) }

// ---- words
const head = title([["“Let's give it"], ['ten minutes”']], 292, 104), at = s => g => { head(g); tag(g, s, 486) }
const S = o => ({ music: null, set: 'none', time: 'frueh10', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: .2, post: .2, subY: 1590, lines: [], sfx: [], over: head, init: w => { place(w); waves(w) }, ...o })
const J = 'cheerful, brisk, polite, completely matter of fact, clear', TT = 'relaxed, sure of himself, dry, quiet, like an expert, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear'
const near = w => { place(w); waves(w, { z0: -25, H: 3.0, L: 4.0, W: 26 }) }
export default {
  nr: 136, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'that is me every Saturday -> look behind you -> no, really, look behind you -> tomorrow again',
  hook: '', title: "Let's give it ten minutes.", caption: "It's getting better.", comment: 'We go in when it gets good. (Gary)', tags: ['#surfing', '#surfcheck'], tag: '',
  shots: [
    S({ pre: .34, post: .42, tick: t1, over: at('7:00 am'), lines: [say('JO', 'Morning, boys. Going in?', J, { speed: 1, feel: .45 }), say('T', "Let's give it ten minutes.", TT, { speed: 1, feel: .4, beat: .22 })] }),
    S({ pre: .32, post: .40, init: near, tick: t2, lines: [say('JO', "What's wrong with that one?", 'honestly curious, polite, clear', { speed: 1, feel: .4 }), say('G', 'Wind.', GG, { speed: 1, feel: .2, beat: .5 })] }),
    S({ pre: .50, post: .28, tick: t3, lines: [say('JO', 'There is no wind.', 'polite, matter of fact, a little puzzled, clear', { speed: 1, feel: .4 })] }),
    S({ pre: .42, post: .50, tick: t4, lines: [say('G', 'Not yet.', GG, { speed: 1, feel: .2 })] }),
    S({ pre: .20, post: .26, tick: t5, lines: [say('JO', 'How long have you been here?', 'friendly, interested, polite, clear', { speed: 1, feel: .4 }), say('T', 'Ten minutes.', 'casual, honest, believes it completely, dry, clear', { speed: 1, feel: .4, beat: .34 })] }),
    S({ min: 1.45, init: w => { vanSet(w); waves(w) }, tick: t6 }),
    S({ pre: .18, post: 1.05, tick: t7, lines: [say('JO', "Well, I'll pop in.", J + ', already on her way', { speed: 1, feel: .45 })] }),
    S({ pre: .75, post: .55, init: w => { seaSet(w); waves(w) }, tick: t8, lines: [say('T', 'Nobody out.', 'suspicious, quiet, thoughtful, clear', { speed: 1, feel: .4 }), say('G', 'Must be a reason.', 'dry, grave, like a detective, clear', { speed: 1, feel: .25, beat: .45 })] }),
    S({ time: 'mittag10', pre: .35, post: .55, over: at('1:00 pm'), init: longSet(1), tick: t9, lines: [say('T', "Tide's too high.", TT, { speed: 1, feel: .4 }), say('G', "It's dropping.", GG, { speed: 1, feel: .2, beat: .35 })] }),
    S({ time: 'mittag10', min: 2.24, over: at('1:00 pm'), init: longSet(1), tick: t10 }),
    S({ time: 'mittag10', pre: .25, post: 1.55, over: at('1:00 pm'), init: longSet(-1), tick: t11, lines: [say('T', "Then it's too low.", 'instantly, sure of himself, dry, clear', { speed: 1, feel: .4 })] }),
    S({ time: 'abend10', pre: .85, post: .58, over: at('7:00 pm'), init: evening, tick: t12, lines: [say('T', 'Okay. Now.', 'determined, calm, like before a big moment, clear', { speed: 1, feel: .45 })] }),
    S({ time: 'abend10', pre: 1.45, post: .75, over: at('7:00 pm'), init: evening, tick: t13, lines: [say('G', 'Good thing we waited.', 'dry, satisfied, completely serious, clear', { speed: 1, feel: .2 })] }),
    S({ time: 'abend10', pre: .50, post: .35, over: at('7:00 pm'), init: eve2, tick: t14, lines: [say('T', 'How was it?', 'casual, pretending not to care, clear', { speed: 1, feel: .4 }), say('JO', 'Lovely. I had it all to myself.', 'happy, a little out of breath, matter of fact, clear', { speed: 1, feel: .5, beat: .30 })] }),
    S({ time: 'abend10', pre: .30, post: .30, over: at('7:00 pm'), init: evening, tick: t15, lines: [say('T', "You should come tomorrow. It's going to be really good.", 'friendly, giving expert advice, completely sure of himself, dry, clear', { speed: 1, feel: .4 })] }),
    S({ min: 1.30, tick: t16, over: at('7:00 am') }),
  ],
}
