import { T, TIMES } from '../web/world.js'
import { M, stage, sea, V } from '../web/friend.js'
import { light, cam } from '../web/duo.js'
import { rex } from '../web/rex.js'
Object.assign(TIMES, { loc: light(['#46aee6', '#e4f5f2'], { sun: '#fff6e2', si: 2.5, hemi: 1.35, dir: [4, 10, 9] }) })
const CAMS = [[[0, 2.2, 9], 900, 34, [0, 2.0, 0]], [[7, 2.4, 6], 900, 34, [0, 1.9, -.6]], [[.4, 2.6, 4.2], 900, 34, [0, 3.2, .4]], [[4.6, 1.6, 6], 900, 34, [0, 1.0, 0]], [[0, 1.6, 7], 900, 34, [0, 1.2, 0]]]
export default { nr: 0, hook: '', kind: 'meme', title: 'x', caption: '', comment: '', tags: [], shots: CAMS.map((c, i) => ({ music: null, set: 'none', time: 'loc', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, min: 1, lines: [], sfx: [], init: w => { w.P = stage(w, 6); w.scene.fog = null; w.se = sea(w.P, { z0: 60, near: '#3fc3c4', far: '#1d8fb0', lite: '#eafaf6', haze: '#a9dbe4', d0: 30, d1: 330, rip: .8 }); w.r1 = rex({ lie: i > 2 }); w.P.add(w.r1) }, tick(w, t) { w.se.material.uniforms.t.value = t; w.r1.set(t, { o: i === 2 ? .7 : 0 }); cam(w, ...c) } })) }
