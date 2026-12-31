// STILL ONLY, NOT A FILM (31 Dec 2026). The first second of studio/scripts/m-invite.md. Not in episodes/, so nothing can film or post it.
// Load it with load('../studio/scripts/m-invite-still')
import { T } from '../../web/world.js'
import { V, PI, sin, M, B, add, bx, canvas, hs, pose, reach, mod } from '../../web/friend.js'
import { life, stands, stand, carry } from '../../web/duo.js'
import { soft, glass, wetSkin } from '../../web/lens.js'
import { cuts, CRIT, GAR } from '../../web/lineup.js'
import { foamie } from '../../web/school.js'
import { coast, water, WL } from '../../web/shore.js'
const LOWP = { lL: [.62, .50, 1.05], lR: [.62, .44, 1.05] }, WZ = -3.55
const paper = () => canvas(768, 512, (g, W, H) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? '#e8362d' : '#2f8fe0'; g.fillRect(i * 32, 0, 32, 34); g.fillRect(i * 32, H - 34, 32, 34) } g.fillStyle = '#e8362d'; g.fillRect(0, 0, 30, H); g.fillStyle = '#2f8fe0'; g.fillRect(W - 30, 0, 30, H); g.fillStyle = '#10212e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '178px Lilita'; g.fillText('HAWAII', W / 2, 262) })
const WX = -.50, WHALF = 1.04, WH = .40, WY = -.035, bump = x => Math.max(0, 1 - ((x - WX) / WHALF) ** 2) ** .7
const set = w => { coast(w, { dunes: 0, wave: { H: WH, L: .62, W: 3.4, z0: WZ, tail: 7, fs: 1 } }); w.wv.position.set(0, WY, WZ); w.wetsuit(w.T, '#22303c'); w.wt = wetSkin(w, w.T, .5); w.kb.visible = false; w.sb = foamie(2.1, '#fbfaf4', .27); bx(w.sb, .026, 1.90, .004, '#e8362d', 0, 0, .062); w.P.add(w.sb); w.env = add(w.P, new T.PlaneGeometry(.66, .44), B('#ffffff', { map: paper(), side: T.DoubleSide }), 0, 0, 0) }
const tick = (w, t) => { water(w, t); const X = WX + .02 + .10 * t, f = w.T, g = w.wv; g.set(t + 4, X - .75, 1); g.mist.put(() => 0)
  // twenty inches of water, and you see where it begins and where it ends
  const P = g.m.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const e = bump(P.getX(i)); P.setY(i, P.getY(i) * e); P.setZ(i, P.getZ(i) * (.35 + .65 * e)) } P.needsUpdate = true; g.m.geometry.computeVertexNormals()
  g.foam.put(n => { if (n > 230) return 0; const x = WX + (hs(n) - .5) * 2 * WHALF, e = bump(x), k = x < X - .1 ? 1 : .35; return [x, WH * e * (k > .5 ? .25 + .8 * hs(n + 1) : .98), .02 + .42 * e * hs(n + 3) * k, (.022 + .050 * hs(n + 7) ** 2) * e * k] })
  const zz = WZ + .66, YB = .95; pose(f, { ...life(t, { ...CRIT, shift: 0, still: .3, K: [[-9, .95, .04]] }), x: X, y: 0, z: zz, yaw: YB - PI / 2 + .25, ...LOWP, aL: [.70, .75, 1.35, .2], aR: [.30, 1.30, .25, .1], t: [.24, .15, 0], roll: 0 }); stand(f, .115); f.root.visible = true; w.sb.position.set(X + .05, .055, zz + .02); w.sb.rotation.set(-PI / 2 - .05, YB + PI, 0, 'YXZ'); w.wt.run(t)
  w.fo.put(n => { const v = mod(hs(n) + t * 1.4, 1), sd = n % 2 ? 1 : -1; if (n < 110) return [X + .5 * (hs(n + 2) - .8) + sd * .22 - v * .3, .04 + .55 * v * (1 - v) * hs(n + 3), zz + (hs(n + 7) - .35) * .7, (.010 + .020 * hs(n + 5)) * (1 - v * .6)]; if (n < 300) return [(hs(n + 1) - .5) * 7, .02, WL - .22 + .32 * hs(n + 6), .06 + .12 * hs(n + 3), .022, .05 + .08 * hs(n + 5)]; return 0 })
  // Gary on the sand, the letter in both hands in front of his belly
  const G = w.G, A = k => reach(G, k, k === 'L' ? .29 : -.29, .17, .50, 1, [.9, .3, 1.2, .2]), R = [A('L'), A('R')]; stands(G, t, { ...GAR, x: .80, z: -1.15, yaw: -.12, sway: .3, K: [[-9, -.42, .05]], rest: R, talk: R, beat: 0 }); G.root.visible = true; w.bb.visible = false
  const a = G.j.hL.getWorldPosition(V(0, 0, 0)), b = G.j.hR.getWorldPosition(V(0, 0, 0)); w.env.position.set((a.x + b.x) / 2 - .02, (a.y + b.y) / 2 + .10, (a.z + b.z) / 2 + .05); w.env.rotation.set(-.08, -.12, (a.y - b.y) * .8)
  cuts(w, t, [[-9, 'L', [.10, 1.20, 5.0], [.08, 1.40, -2.2], 40, [6.1, 80, 3]]]) }
const words = (g, w) => { if (w.sf) soft(g, w, ...w.sf); glass(g, .5) }
export default { nr: 0, tight: true, loop: true, end: false, kind: 'test', hook: '', title: 'still', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'sho', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: 0, post: 0, min: 1.2, lines: [], sfx: [], init: set, tick, over: (g, t, i, w) => words(g, w) }] }
