import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { cast, kevin, kevinHalf } from '../web/travel.js'
// A board, a coat, a love story.
const V = (x, y, z) => new T.Vector3(x, y, z)
const desk = (w, o = {}) => {
  w.hall(); const c = w.put(props.counter(), .62, -.35, -.5); c.scale.set(.62, 1, .9)
  w.d = w.actor(cast.clerk(), 1.28, -.55, -1.0); w.d.mood('dry')
  if (!o.noT) { w.stand(w.T, -.35, .1, 1.05).mood('proud') } if (!o.noG) { w.stand(w.G, -1.32, -.25, 1.1).mood('dry'); w.carry(w.G, props.bodyboard(), 'R') }
  if (o.bag) { w.bg = w.put(props.boardbag(), -.82, -.35, .5, 1.1); w.bg.rotation.z = .05 }
}
const dress = (w, x, z, ry, y = 0) => { // Kevin, incognito
  const g = new T.Group(), b = kevin(0); b.position.y = .95; g.add(b); const c = props.coat(); c.position.y = .0; g.add(c); const h = props.fedora('#4a3524'); h.scale.setScalar(1.7); h.position.set(0, 1.68, 0); g.add(h); const s = props.shades(); s.scale.setScalar(2.1); s.position.set(0, 1.5, .07); g.add(s); const m = box2(g); w.put(g, x, z, ry, y); return g
}
const box2 = g => { const t = ball(.03, '#8d8883', 0, 1.37, .05, g, 3.2, .7, .6); return t }
const ALL = [[-.1, 2.0, 11.0], [-.06, 1.42, -.2], 33]
export default {
  comment: "What did your airline charge for the board? Worst number wins.",
  nr: 7, title: 'Excess Baggage', caption: "It's not a surfboard. It's ONE golf club.", tag: 'NEXT STOP: PORTUGAL',
  shots: [
    { music: 'sneaky', set: 'none', time: 'drinnen', sea: 0, cam: ALL, push: .08, pre: .35, post: .3, lines: [['T', 'Good morning. One small bag.', { gap: .75 }], ['D', "What's in it?", { gap: .5 }], ['T', 'Golf clubs.', { speed: .9 }]], sfx: [{ n: 'ding', at: .05 }], init: w => desk(w, { bag: 1 }), tick: (w, t, s) => { w.T.look(w.d); w.G.look(w.T); w.d.look(t > s.L[0].end + .1 && t < s.L[1].start ? V(-.8, 2.6, -.3) : w.T); w.T.mood(t > s.L[1].end ? 'suspicious' : 'proud') } },
    { set: 'none', time: 'drinnen', sea: 0, cam: [[.15, 1.8, 8.6], [.42, 1.5, -.3], 30], push: .1, pre: .9, post: .25, lines: [['D', 'Sir. That is a surfboard.', { gap: .25 }], ['T', "It's ONE golf club.", { say: "It's one golf club.", gap: .3 }], ['D', 'Surfboards are four hundred euros.', { gap: .12 }], ['T', 'The FLIGHT was ninety!', { say: 'The flight was ninety!', speed: 1.08 }]], init: w => desk(w, { bag: 1 }), tick: (w, t, s) => { w.T.look(w.d); w.d.look(w.T); w.T.mood(t > s.L[2].end - .3 ? 'shock' : 'proud') } },
    { set: 'none', time: 'drinnen', sea: 0, cam: ALL, push: .1, pre: .35, post: .5, lines: [['D', 'And you, sir?', { gap: .55 }], ['G', 'Laptop.', { speed: .9, gap: .35 }], ['D', 'Lovely. Have a nice flight.']], sfx: [{ n: 'stamp', after: 2, at: -.4 }], init: w => { desk(w, { bag: 1, noT: 1, noG: 1 }); w.bg.position.x = -1.2; w.bg.position.z = -.7; w.stand(w.G, -.32, .1, 1.05).mood('dry'); w.carry(w.G, props.bodyboard(), 'R'); w.stand(w.T, -1.2, -.2, .9).mood('shock') }, tick: (w, t, s) => { w.G.look(w.d); w.d.look(w.G); if (t > s.L[2].start) w.d.mood('normal'); w.T.look(t > s.L[1].end ? w.G : w.d).mood(t > s.L[1].end ? 'shock' : 'angry') } },
  ],
}
const World0 = z => z * .06

