import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, kevinHalf } from '../web/travel.js'
import { V, PI, sin, cos, ramp, lin, M, B, add, bx, bl, cy, rod, hs, mod, canvas, many, stage, pose, reach, mixA, sea } from '../web/friend.js'
import { light, life, stands, kook, sponge, cam, title, hump, amp, mouth, stand } from '../web/duo.js'
import { soft, glass, rings, wetSkin, drops } from '../web/lens.js'
// "CAN YOU MAKE IT LONGER?" (Daniel, 28 Dec 2026, 12:47: "produce one video that is really close to the cutting, story telling, puns, stereotypes, dialogue to bau ronny").
// The grammar (studio/style-ronny.md): the camera never moves, one line = one close-up, he looks past the lens, the cut sits on the last word, no music, one ritual with a new reason every time, the accuser is guilty, hard cut at the end.
// Story, men and jokes are ours. The type every surfer knows: he bought a tiny pro board, because the champion rides it. The ritual: zinc. With every answer there is more of it on Brody's face, and in the end that gives him away.
Object.assign(TIMES, { lo: light(['#58ace0', '#e2f0ee'], { sun: '#fff8ea', si: 2.35, hemi: 1.45, dir: [4, 13, 4] }), lo2: light(['#58ace0', '#dff1ee'], { sun: '#fffaf0', si: 2.4, hemi: 1.4, dir: [3, 11, 8] }) })
const say = (who, text, act, o) => [who, text, { act, ...o }]
const CRIT = { n: 1, lid: .50, brow: [-.012, -.006] }, GAR = { n: 2, lid: .42, lean: -.03 }, DL = { n: 4, lid: .12, brow: [.02, .04] }, HANG = [[.06, .13, .22, .05], [.06, .13, .22, .05]]
const DAY = { near: '#38aeb8', far: '#1d86a0', lite: '#e6f8f4', haze: '#8fcbdc', d0: 30, d1: 330, rip: .8 }

// ---- things
const signT = () => canvas(1100, 300, (g, W, H) => { g.fillStyle = '#fbf3e2'; g.fillRect(0, 0, W, H); g.strokeStyle = '#e8483f'; g.lineWidth = 16; g.strokeRect(20, 20, W - 40, H - 40); g.fillStyle = '#17304a'; g.font = '142px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BOARD REPAIR', W / 2, H / 2 + 8) })
const decal = (s, bg, fg, w = 256, h = 128, f = 74) => canvas(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `${f}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, H / 2 + 4) })
// the board: a pro board, thin as a ruler, stickers on both sides
const LB = 1.50, proBoard = () => { const g = new T.Group(), b = props.shortboard(LB, '#fdfdfb'); b.scale.set(.56, 1, .8); b.traverse(o => { if (o.isMesh && o.position.y < -.3 && o.material.color && o.material.color.r < .1 && o.material.color.g < .1) o.visible = false }); g.add(b); for (const s of [-1, 1]) for (const [t, bg, fg, y, w, h] of [['TURBO', '#e8362d', '#ffffff', .40, .16, .080], ['PRO', '#17304a', '#ffd23c', .27, .13, .075], ['88', '#ffd23c', '#17304a', -.08, .12, .10], ['FAST', '#19b8ac', '#ffffff', -.24, .15, .070]]) { const q = add(g, new T.PlaneGeometry(w, h), B('#ffffff', { map: decal(t, bg, fg) }), 0, y, s * .040); if (s < 0) q.rotation.y = PI } return g }
// zinc: 0 = as always, 1 nose, 2 cheeks, 3 forehead and chin, 4 everything
const zinc = w => { const h = w.T.head, g = new T.Group(), Z = M('#f7fbff', .72), L = [0, 1, 2, 3, 4].map(() => { const q = new T.Group(); g.add(q); return q }); h.add(g); const S = (n, r, x, y, z, sx, sy, sz) => { const q = bl(L[n], r, Z, x, y, z, sx, sy, sz); q.castShadow = false; return q }
  S(1, .066, 0, -.045, .335, 1.0, .95, 1.05); S(1, .040, 0, .030, .285, .95, 1.5, .8); for (const s of [-1, 1]) { const a = S(2, .080, s * .148, -.065, .190, .95, .62, .62); a.rotation.y = s * .7; const b = S(2, .048, s * .175, -.140, .150, .8, .9, .6); b.rotation.y = s * .8; const c = S(3, .070, s * .062, .215, .205, 1.2, .55, .55); c.rotation.x = -.35; const d = S(3, .050, s * .080, -.235, .180, 1.0, .75, .7); d.rotation.y = s * .4 }
  const m = add(L[4], new T.SphereGeometry(.292, 40, 30, 0, PI * 2, 0, PI * .40), Z, 0, .0, .0); m.rotation.x = PI / 2; m.scale.set(.80, .985, 1.13); m.castShadow = false; w.temp.push(g); g.set = n => L.forEach((q, i) => { q.visible = i > 0 && i <= n }); g.set(0); return w.zn = g }
const stick = () => { const g = new T.Group(); cy(g, .024, .024, .085, '#2f7fd6', 0, 0, 0, 16); cy(g, .020, .020, .035, '#f7fbff', 0, .058, 0, 16); bl(g, .020, '#f7fbff', 0, .076, 0, 1, .6, 1); return g }
const at = (o, f, k, dx = 0, dy = 0, dz = 0, r = [0, 0, 0]) => { const p = f.j['h' + k].getWorldPosition(V(0, 0, 0)); o.position.set(p.x + dx, p.y + dy, p.z + dz); o.rotation.set(...r) }

// ================= THE PLACE: behind the two the van with the sign, behind the customer the beach
const PB = [-.40, 0, 0], PG = [.46, 0, -.04], PD = [.06, 0, 2.35]
const shop = w => { const p = w.P = stage(w, 6); w.scene.fog = null; const gr = add(p, new T.PlaneGeometry(90, 22).rotateX(-PI / 2), M('#858b91', .95), 0, 0, -5.2); gr.castShadow = false; for (let i = -9; i < 10; i++) { const l = add(p, new T.PlaneGeometry(.10, 4.6).rotateX(-PI / 2), M('#eef1f2', .9), i * 2.6 + 1.3, .006, -3.0); l.castShadow = false }
  const v = w.van = props.van('#3fa7b5', '#f4efe2', 2); p.add(v); v.position.set(.25, 0, -2.9); add(p, new T.PlaneGeometry(2.35, .64), B('#ffffff', { map: signT() }), .05, 2.46, -2.06); for (const x of [-.85, .95]) cy(p, .025, .025, .4, '#8f6c46', x, 2.22, -2.09, 8)
  const G = ['#8fae5a', '#a9b868', '#7d9d52']; for (let i = 0; i < 26; i++) { const q = add(p, new T.SphereGeometry(1, 18, 12), M(G[i % 3], .95), (i - 13) * 4.2 + 2 * hs(i), .1, -19 - 4 * hs(i + 9)); q.scale.set(5 + 4 * hs(i + 3), 2.0 + 1.6 * hs(i + 5), 4); q.castShadow = false }
  // the customer's side
  const s = add(p, new T.PlaneGeometry(120, 26).rotateX(-PI / 2), M('#efd9a6', .97), 0, -.02, 18.6); s.castShadow = false; const e = add(p, new T.PlaneGeometry(90, .6).rotateX(-PI / 2), M('#8fae5a', .95), 0, .004, 5.9); e.castShadow = false; for (let i = 0; i < 60; i++) { const q = add(p, new T.ConeGeometry(.05 + .03 * hs(i), .22 + .22 * hs(i + 5), 5), M(['#7d9d52', '#9db565', '#6f8f48'][i % 3], .9), (i - 30) * .34 + .2 * hs(i + 9), .08, 5.9 + .3 * hs(i + 3)); q.castShadow = false }
  const o = new T.Group(); p.add(o); o.rotation.y = PI; w.se = sea(o, { z0: -31, ...DAY, near: '#4fb9c2', far: '#4fb9c2' }); w.se.position.y = .02; const f = add(p, new T.PlaneGeometry(160, .7).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .92 }), 0, .05, 31); f.renderOrder = 3; for (const [x, z, c] of [[-4.2, 15, '#ff6b5a'], [5.4, 18, '#ffd23c']]) { cy(p, .04, .04, 2.2, '#e9ecee', x, 1.1, z, 8); const q = add(p, new T.ConeGeometry(1.25, .55, 16), c, x, 2.3, z); q.castShadow = false }
  // the bench: two trestles, tape, a saw
  const b = w.bench = new T.Group(); p.add(b); b.position.set(.02, 0, .62); for (const x of [-.52, .52]) for (const s2 of [-1, 1]) { const q = rod(b, V(x, .80, 0), V(x + .02 * s2, 0, s2 * .26), .022, '#b98d5e'); q.castShadow = true } bx(b, 1.32, .05, .16, '#c99a63', 0, .82, 0); const tp = add(b, new T.TorusGeometry(.062, .026, 12, 28), '#c3c9cd', -.42, .872, .02); tp.rotation.x = PI / 2
  w.kb = kevin(1); p.add(w.kb); w.kb.position.set(-1.28, 1.0, -1.86); w.kb.rotation.set(-.10, .1, .06); w.bb = sponge(); p.add(w.bb); w.bb.position.set(1.52, .56, -1.84); w.bb.rotation.set(-.12, -.12, -.06)
  w.d = kook('pro'); p.add(w.d.root); w.temp.push(w.d.root); w.pb = proBoard(); p.add(w.pb); w.zs = stick(); p.add(w.zs); w.zs.visible = false; zinc(w) }
// the cameras. They stand still
const CB = [[-.12, 1.62, 3.20], 1160, 32, [-.36, 1.50, 0]], CG = [[.20, 1.42, 3.02], 1125, 32, [.42, 1.24, 0]], CBG = [[.02, 1.35, 5.0], 1010, 38, [.04, 1.20, 0]], CD = [[.02, 1.60, -.72], 1175, 33, [.05, 1.36, 2.35]], CDM = [[-.06, 1.30, -1.85], 1070, 42, [-.02, 1.05, 2.35]], CDC = CD
// one line, one cut. The picture belongs to whoever speaks. X = [[time, camera], ...] for everything that is not a line
const play = (w, t, i, X = [], P = .10) => { const C = [...i.L.map((l, k) => [k ? l.start - P : -9, l.who === 'T' ? CB : l.who === 'G' ? CG : CD]), ...X].sort((a, b) => a[0] - b[0]), c = C.filter(q => t >= q[0]).pop() || C[0], q = c[1]; cam(w, q[0], q[1], q[2], q[3]); const side = q[0][2] > 0 && q[3][2] < 1 ? 'A' : 'D'; w.side = side; w.shot = q; return side }
// Brody, Gary and the customer: K = where they look
const br = (w, t, i, o = {}) => stands(w.T, t, { ...CRIT, x: PB[0], z: PB[2], yaw: .10, say: [i, 'T'], rest: HANG, talk: HANG, sway: .35, beat: .15, K: [[-9, .10, .02]], ...o })
const ga = (w, t, i, o = {}) => stands(w.G, t, { ...GAR, x: PG[0], z: PG[2], yaw: -.12, say: [i, 'G'], rest: [[.55, .10, 1.55, .3], [.62, .05, 1.62, .3]], talk: [[.55, .10, 1.55, .3], [.62, .05, 1.62, .3]], sway: .35, beat: .1, K: [[-9, -.02, -.10]], ...o })
const HB = w => reach(w.d, 'L', .40, .52, .12, 1, [.4, .8, .4, .1])
const da = (w, t, i, o = {}) => stands(w.d, t, { ...DL, x: PD[0], z: PD[2], yaw: PI, say: [i, 'Z'], rest: [HB(w), HANG[1]], talk: [HB(w), [.45, .20, .85, .1]], sway: .5, beat: .5, K: [[-9, .14, .02]], ...o })
const show = w => { const A = w.side === 'A'; w.T.root.visible = w.G.root.visible = A; w.d.root.visible = w.pb.visible = !A; w.bench.visible = A && w.shot === CBG; if (!A) w.zs.visible = false }
// the board stands next to him, his hand on it. a = turned: 0 you see only the edge, 1 the whole board
const held = (w, a = 1, dx = 0) => { w.pb.position.set(PD[0] - .43 + dx, LB / 2 + .02, PD[2] - .10); w.pb.rotation.set(0, mix(PI / 2, .06, a), -.03) }
// he puts it on: T0 = when, n = how much there is afterwards
const SP = { 1: [.0, -.05, .37], 2: [-.13, -.07, .27], 3: [-.03, .20, .29], 4: [-.05, .02, .34] }
const smear = (w, t, T0, n) => { const f = w.T, H = f.d.torsoH + f.d.headY, q = SP[n], e = hump(t, T0, T0 + .62, .22), r = reach(f, 'R', q[0] - .02 + .045 * sin((t - T0) * 21), H + q[1], q[2] + .02, 1, [1.6, .2, 2.0, .3]); w.zn.set(t > T0 + .34 ? n : n - 1); return [HANG[0], mixA(HANG[1], r, e)] }
const inHand = (w, on) => { w.zs.visible = on && w.side === 'A'; if (on) at(w.zs, w.T, 'R', .012, .055, .035, [-.5, 0, .25]) }

// ================= 0: "The customer brought his own board." ... "He did the math."
const t0 = (w, t, i) => { const [a, b, c, d, e, f, g, h, j] = i.L, TURN = c.end + .16; play(w, t, i, [[-9, CBG], [b.end + .06, CDM], [c.end + .04, CDM], [g.start - .10, CDM], [h.start - .10, CDM]]); w.se.material.uniforms.t.value = t
  br(w, t, i, { K: [[-9, .75, .02], [b.start - .12, .12, .10], [d.start - .3, .14, .16], [f.start - .1, .13, .0]] }); ga(w, t, i, { K: [[-9, -.70, -.06], [a.end + .02, .02, -.10], [c.start - .1, -.45, -.08], [c.end, .0, -.10], [j.start - .1, -.04, -.08]] })
  const HH = w.d.d.torsoH + w.d.d.headY, GAP = hump(t, g.start + .55, h.end + .30, .22), UP = ramp(t, h.start + .10, h.start + .55), LV = mixA(HB(w), reach(w.d, 'L', .42, mix(.72, HH + .16, UP), .14, 1, [1.9, .9, .5, .1]), GAP); const l = da(w, t, i, { K: [[-9, .12, .02], [g.start + .5, .50, .10], [h.start + .1, .48, -.12], [h.end - .1, .14, .02]], rest: [LV, HANG[1]], talk: [LV, [.45, .20, .85, .1]] }); held(w, ramp(t, TURN, TURN + .28) * 1); show(w); w.zn.set(0) }

// ================= 1: liters, weight, breakfast
const t1 = (w, t, i) => { const [a, b, c, d, e, f, g, h, j, k, l, m, n] = i.L; play(w, t, i, [[b.end + .10, CB], [m.end + .06, CB]]); w.se.material.uniforms.t.value = t + 20; const r1 = t < m.start ? smear(w, t, b.end + .22, 1) : smear(w, t, m.end + .16, 2); inHand(w, t > b.end + .12)
  br(w, t, i, { rest: r1, talk: r1, K: [[-9, .12, .12], [b.end, .13, .0], [c.end, .10, .0], [f.start - .1, .13, .0], [j.start - .05, .12, .10], [m.start - .4, .13, .0]], lid: mix(.50, .62, ramp(t, b.end + .1, b.end + .3)) }); ga(w, t, i, { K: [[-9, .0, -.10], [d.start, -.02, -.10], [e.start - .1, -.05, -.10], [e.end, -.45, -.08], [m.start - .15, -.02, .16], [m.end - .15, -.02, -.10]] })
  da(w, t, i, { K: [[-9, .12, .02], [b.start + .1, .02, .16], [b.end, .13, .02], [d.start - .05, .16, .0], [d.start + .5, -.14, .0], [g.start - .05, .13, .0], [h.end, .13, .0], [k.start - .05, .13, .02]] }); held(w); show(w) }

// ================= 2: fins, videos, "Show me."
const t2 = (w, t, i) => { const [a, b, c, d, e, f, g, h] = i.L; play(w, t, i, [[-9, CDM], [a.start + .35, CB], [b.end + .06, CB]]); w.se.material.uniforms.t.value = t + 40; const r = smear(w, t, b.end + .12, 3); inHand(w, t > b.end)
  br(w, t, i, { rest: r, talk: r, K: [[-9, .10, .22], [b.start, .13, .0], [d.start - .1, .12, .0], [h.start - .1, .13, .0], [h.end, .13, .0]] }); ga(w, t, i, { K: [[-9, .0, -.02], [e.end, .02, -.10], [f.start - .05, .02, -.10], [f.end + .2, -.30, -.10]] }); da(w, t, i, { K: [[-9, .12, .0], [a.start, .0, .22], [b.start - .05, .13, .02], [e.start - .05, .15, .0], [g.start - .1, -.14, .0], [h.start, .14, .0]] }); held(w); show(w) }

// ================= 3: the test. He stands on it. You see him down to the chest
const water = w => { const p = w.P = stage(w, 4); w.scene.fog = null; w.se = sea(p, { z0: 40, ...DAY }); w.d = kook('pro'); p.add(w.d.root); w.temp.push(w.d.root); w.rg = rings(p, 3); w.bu = many(p, 46, M('#ffffff', .2, { transparent: true, opacity: .85, emissive: '#ffffff', emissiveIntensity: .3 }), 7); w.pr = new T.Group(); w.T.root.visible = w.G.root.visible = false }
const CW = [[.0, 1.05, 4.9], 880, 34, [.0, .7, 0]]
const t3 = (w, t, i) => { const [a] = i.L; w.se.material.uniforms.t.value = t; cam(w, ...CW); const y = mix(-.86, -1.06, clamp(t / (a.end + .5))), T_ = [[1.05, .95, .35, .1], [1.05, .95, .35, .1]]; stands(w.d, t, { ...DL, x: 0, z: 0, yaw: .10, y: y + .02 * sin(t * 2.2), say: [i, 'Z'], rest: T_, talk: T_, sway: 1.4, beat: .3, K: [[-9, .0, .0]] }); w.rg.set(t, [[0, 0, .36, .5]]); w.bu.put(() => 0) }
const t3b = (w, t) => { w.se.material.uniforms.t.value = t + 4; cam(w, ...CW); const y = mix(-1.10, -1.76, ease(clamp(t / 1.25))), T_ = [[1.05, .95, .35, .1], [1.05, .95, .35, .1]]; stands(w.d, t, { ...DL, x: 0, z: 0, yaw: .10, y, rest: T_, sway: .6, K: [[-9, .0, .0]] }); w.rg.set(t, [[0, 0, .36, .6]]); w.bu.put(n => { const s = mod(hs(n) + t * (1.1 + hs(n + 1)), 1), a = hs(n + 2) * 2 * PI, r = .34 * hs(n + 3); return t > .35 ? [r * cos(a), .02 + .05 * s, r * sin(a) + .1, (.018 + .03 * hs(n + 4)) * (1 - s)] : 0 }) }

// ================= 4: the two on the shore, one look each. "What does?" "Like a fridge on a popsicle stick."
const t4 = (w, t, i) => { const [a, b] = i.L; play(w, t, i); br(w, t, i, { K: [[-9, .16, -.04]] }); ga(w, t, i, { K: [[-9, .0, -.12], [a.end + .1, -.30, -.08]] }); w.zn.set(3); inHand(w, false); w.d.root.visible = w.pb.visible = false; show(w) }

// ================= 5: who sold him that? "White stuff on his nose." "Sensitive skin." "It's a very good board."
const wetShop = w => { shop(w); w.wt = wetSkin(w, w.d, .8) }
const t5 = (w, t, i) => { const [a, b, c, d, e, f, g, h] = i.L, WI = e.start - 1.05; play(w, t, i, [[-9, CDM], [a.start - .10, CB], [b.start + 2.22, CG], [c.end + .10, CB], [d.start - .10, CG], [d.end + .12, CB]]); w.se.material.uniforms.t.value = t + 60; const H = w.T.d.torsoH + w.T.d.headY, wp = hump(t, WI, WI + .75, .22), sw = .13 * sin((t - WI) * 11), WP = reach(w.T, 'R', -.02 + sw, H - .02, .33, 1, [1.6, .5, 2.0, .2]), r = [HANG[0], mixA(HANG[1], WP, wp)]; w.zn.set(t < WI + .30 ? 4 : t < WI + .55 ? 2 : t < WI + .75 ? 1 : 0)
  br(w, t, i, { rest: r, talk: r, K: [[-9, .12, .0], [b.end + .2, .10, .0], [c.end + .15, .06, -.02], [c.end + .60, .66, -.02], [d.end + .15, .10, .02], [e.start - .1, .13, .0], [g.start - .1, .13, .0]], lid: t > c.end + .12 && t < WI ? .16 : .48, brow: t > c.end + .12 && t < WI ? [.022, .02] : [-.012, -.006] })
  ga(w, t, i, { K: [[-9, .0, -.10], [b.start + 2.45, -.38, -.13], [c.end + .35, -.72, -.14], [d.end + .3, -.72, -.12]] }); da(w, t, i, { K: [[-9, .12, .02], [b.start - .05, .05, -.10], [b.start + .9, .13, .0], [c.end, .13, .02], [f.start - .1, .13, .02], [h.start - .05, .12, .04]] }); held(w); show(w); w.zs.visible = false; w.wt.run(t) }

// ================= 6: one hour later. It is longer now
const LEN = 6.6, long = w => { shop(w); const g = w.lg = new T.Group(); w.P.add(g); const Y = 1.02, X = [-1.0]; const tape = x => { for (const q of [-.03, .03]) { const c = bx(g, .10, .075, .44, '#c3c9cd', x + q, 0, 0); c.rotation.y = q * 6 } }
  // from Brody's end to the customer's end: the pro board, a door with a handle, half of Kevin, an ironing board, a road sign, a piece of a surf school board
  const a = proBoard(); a.rotation.set(-PI / 2, 0, PI / 2); a.position.set(.0, 0, 0); g.add(a); tape(.72)
  const d = new T.Group(); g.add(d); d.position.set(1.72, 0, 0); bx(d, 1.95, .05, .62, '#f4efe2', 0, 0, 0); for (const x of [-.45, .45]) bx(d, .70, .056, .40, '#e3dac6', x, 0, 0); bl(d, .040, '#d9b23c', .82, .055, .20); tape(2.72)
  const k = kevinHalf(0); k.rotation.set(-PI / 2, 0, PI / 2); k.position.set(2.72, .01, 0); g.add(k); tape(3.60)
  const ir = new T.Group(); g.add(ir); ir.position.set(4.25, .0, 0); bx(ir, 1.15, .045, .36, '#7fb3e0', 0, 0, 0); cy(ir, .18, .18, .045, '#7fb3e0', .57, 0, 0, 24); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) bl(ir, .030, '#ffffff', -.45 + i * .19, .020, -.08 + j * .16, 1, .2, 1); tape(4.98)
  const rs = new T.Group(); g.add(rs); rs.position.set(5.45, 0, 0); const pl = add(rs, new T.BoxGeometry(.90, .035, .52), [M('#c9ced2'), M('#c9ced2'), M('#ffffff', .6, { map: decal('NO SURFING', '#ffd23c', '#17304a', 512, 300, 92) }), M('#c9ced2'), M('#c9ced2'), M('#c9ced2')]); pl.castShadow = true; tape(5.94); const nose = props.shortboard(1.1, '#ff8a1f'); nose.scale.set(.8, 1, .9); nose.rotation.set(-PI / 2, 0, PI / 2 + PI); nose.position.set(6.45, 0, 0); g.add(nose)
  g.rotation.y = -PI / 2; g.position.set(0, .92, .55); for (const x of [-.1, 1.7, 3.3, 5.0, 6.3]) for (const s of [-1, 1]) rod(g, V(x, -.03, 0), V(x + .03 * s, -.92, s * .26), .024, '#b98d5e'); w.bench.visible = false }
const CL1 = [[.0, 2.10, -1.85], 660, 46, [.0, .9, 4]], CL2 = [[.95, 2.05, 9.6], 700, 44, [.0, .9, 3]], CZ = [[.02, 1.60, 4.55], 1175, 33, [.03, 1.36, 7.6]]
const t6 = (w, t, i) => { const [a, b] = i.L, c = [[-9, CL1], [1.65, CL2], [a.start - .10, CZ], [b.start - .10, CB]].filter(q => t >= q[0]).pop()[1]; cam(w, c[0], c[1], c[2], c[3]); w.shot = c; w.side = 'A'; w.se.material.uniforms.t.value = t + 80; const F = c === CL1 || c === CL2
  br(w, t, i, F ? { x: .74, z: 2.6, yaw: -PI / 2 - .5, K: [[-9, -.35, .20], [.9, .15, .02]] } : { K: [[-9, .13, .0]] }); ga(w, t, i, F ? { x: -.78, z: 2.5, yaw: PI / 2 + .5, K: [[-9, .30, .10], [.7, -.10, -.05]] } : {}); const WV = [2.55 + .18 * sin(t * 9), .55 + .20 * sin(t * 9), .30, .1]
  stands(w.d, t, { ...DL, x: .02, z: 7.75, yaw: PI, say: [i, 'Z'], rest: [HANG[0], F ? WV : HANG[1]], talk: [HANG[0], [.45, .20, .85, .1]], sway: .4, beat: .5, K: [[-9, .0, .06]] }); w.pb.visible = false; w.zn.set(0); w.zs.visible = false; w.bench.visible = false; w.T.root.visible = c !== CZ; w.G.root.visible = F; w.d.root.visible = c !== CB; w.lg.visible = c !== CB }

const TT = title([['\u201cCan you make'], ['it longer?\u201d', '#ffd98a']], 292, 108)
const CUq = c => c === CB || c === CG || c === CD || c === CDC || c === CZ
const HD = (g, t, i, w) => { soft(g, w, CUq(w.shot) ? 3.3 : 5.6, CUq(w.shot) ? 8 : 15, CUq(w.shot) ? 10 : 7); glass(g, .8); TT(g) }
const card = (g, a, b) => { g.save(); g.fillStyle = '#17304a'; g.globalAlpha = .0; g.restore(); g.save(); g.font = '118px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [s, y] of [[a, 1430], [b, 1560]]) { g.lineWidth = 28; g.strokeStyle = '#0c1c2e'; g.strokeText(s, 540, y + 3); g.fillStyle = '#ffffff'; g.fillText(s, 540, y) } g.restore() }
const HL = (g, t, i, w) => { HD(g, t, i, w); if (t < 1.25) card(g, 'ONE HOUR', 'LATER') }
const HW = (g, t, i, w) => { soft(g, w, 6.5, 22, 7); glass(g, .8); TT(g) }
const S = o => ({ music: null, set: 'none', time: 'lo', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: 0, post: 0, subY: 1590, over: HD, ...o })
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, tired craftsman who has seen everything, slow, monotone, clear', DQ = 'dry, short question, like a police interview, quiet, clear', D3 = 'dry, tired, slightly annoyed, natural, talking to a customer, clear'
const G1 = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, completely serious, like a man reading out a timetable, every word easy to understand'
const S1 = 'warm, happy, very polite, sincere, talking to a craftsman, natural, clear', S2 = 'proud, friendly, sincere, natural, clear', S3 = 'calm, kind, matter of fact, sincere, explaining something simple, clear'
const o = (feel, beat) => ({ speed: 1, feel, beat })
export default {
  nr: 149, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'the customer brought his own board -> eight inches missing -> it came empty -> zinc, zinc, zinc -> a nice man, white stuff on his nose -> fifty an inch -> shorter',
  hook: '', title: 'Can you make it longer?', caption: 'He bought it online. Half price.', comment: 'It came empty. (Dale)', tags: ['#surfing', '#surfhumor', '#surfboard'], tag: '',
  shots: [
    S({ pre: .12, post: .16, init: shop, tick: t0, lines: [say('G', 'The customer brought his own board.', G1, o(.15, 0)), say('T', 'Where?', DQ, o(.2, .22)), say('G', 'Under his arm.', G1, o(.15, .95)), say('T', "That's a bookmark.", D1, o(.2, .95)), say('Z', 'Can you make it longer?', S1, o(.4, .32)), say('T', 'Longer.', D1, o(.2, .25)), say('Z', "It's five foot six. I'm six foot two.", S3, o(.35, .25)), say('Z', "There's eight inches missing.", S3, o(.35, .20)), say('G', 'He did the math.', G2, o(.15, .28))] }),
    S({ pre: .14, post: .16, init: shop, tick: t1, lines: [say('T', 'How many liters?', DQ, o(.2, 0)), say('Z', 'It came empty.', S3, o(.35, .28)), say('T', "That's for the liters.", D1, o(.2, 1.05)), say('Z', 'Is he all right?', S3, o(.35, .28)), say('G', 'Sensitive skin.', G1, o(.15, .25)), say('T', 'What do you weigh?', D3, o(.3, .30)), say('Z', 'Before or after breakfast?', S2, o(.4, .25)), say('T', 'After.', D1, o(.2, .30)), say('Z', 'Two twenty.', S1, o(.4, .22)), say('T', 'It carries one thirty.', D1, o(.2, .28)), say('Z', "Then I'll skip breakfast.", S3, o(.35, .30)), say('G', 'And a leg.', G1, o(.15, .25)), say('T', "That's for the breakfast.", D1, o(.2, .95))].map((l, k) => l) }),
    S({ pre: .50, post: .12, init: shop, tick: t2, lines: [say('T', 'Where are the fins?', D3, o(.3, 0)), say('Z', 'I took them off. They were sharp.', S1, o(.4, .25)), say('T', "That's for the fins.", D3, o(.3, .75)), say('T', 'Can you surf?', DQ, o(.2, .45)), say('Z', "I've watched two hundred videos.", S2, o(.4, .25)), say('G', "I've watched the moon landing.", G2, o(.15, .28)), say('Z', 'Then you know what I mean.', S1, o(.4, .28)), say('T', 'Show me.', D2, o(.3, .35))] }),
    S({ time: 'lo2', over: HW, pre: .75, post: .35, init: water, tick: t3, lines: [say('Z', 'It works!', S2, o(.4, 0))] }),
    S({ pre: .14, post: .14, init: shop, tick: t4, lines: [say('G', 'What does?', G2, o(.15, 0)), say('T', 'Like a fridge on a popsicle stick.', D1, o(.2, .30))] }),
    S({ time: 'lo2', over: HW, min: 1.55, init: water, tick: t3b, lines: [] }),
    S({ pre: .70, post: .16, init: wetShop, tick: t5, lines: [say('T', 'Who sold you that?', DQ, o(.2, 0)), say('Z', 'A nice man. Blond. Little bun.', S1, o(.4, .25)), say('Z', 'White stuff on his nose.', S3, o(.35, .22)), say('G', 'Sensitive skin.', G2, o(.15, 1.15)), say('T', "It's a very good board.", D1, o(.2, 1.35)), say('Z', 'So can you make it longer?', S1, o(.4, .28)), say('T', 'Fifty an inch.', D1, o(.2, .28)), say('Z', "That's fair.", S3, o(.35, .25))] }),
    S({ over: HL, pre: 2.75, post: .05, init: long, tick: t6, lines: [say('Z', 'Can you make it shorter?', S1, o(.4, 0)), say('T', 'Fifty an inch.', D2, o(.3, .38))] }),
  ],
}
