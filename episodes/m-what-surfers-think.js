import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme, built so the picture tells it before anyone reads: Gary mocked in ankle-deep water next to a toddler and a duck, then the barrel, then the mocker's face.
// Who feels it: every bodyboarder who has been laughed at (seen, vindicated) and every surfer who laughed (caught). Why send: tag the surfer friend.
const V = (x, y, z) => new T.Vector3(x, y, z)
const LIE = { aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }
const shore = (w, laugh = true) => {
  w.swell = .02; w.b = w.add(props.bodyboard(), 0, 0, 0); w.G.pose(LIE, true).mood('dry')
  w.d = w.add(props.duck(), -.15, 0, -.35); w.d.scale.setScalar(2.4)
  w.stand(w.T, -.72, 1.9, .9).mood(laugh ? 'proud' : 'shock'); w.carry(w.T, kevin(1), 'L')
}
const shoreTick = (w, t) => {
  w.spongeride(w.G, w.b, .35, w.seaY(.35, -.5, t) - .02, -.5, t, -.25); w.d.position.y = w.seaY(-.15, -.35, t); w.d.rotation.y = Math.sin(t * .8) * .5
}
const CS = [[.2, 1.45, 7.1], [-.15, .9, -.1], 36]
export default {
  nr: 119, kind: 'meme', angle: 'relatable', tags: ['#bodyboarding', '#bodyboarder'], title: 'What surfers think we do', caption: 'Send this to the surfer who still says "boogie board". 🟧', comment: 'Bodyboarders: what is the worst thing a surfer ever said to you?',
  shots: [
    { meme: 'What surfers think we do:', music: 'sneaky', time: 'tag', cam: CS, push: .06, pre: .05, post: .25, lines: [['T', 'HAHA! Boogie board!', { say: 'Haha! Boogie board!', speed: 1.08 }]], sfx: [{ n: 'boing', at: 0, vol: .7 }],
      init: w => shore(w), tick: (w, t) => { shoreTick(w, t); w.T.want.aR = [1.6, -.2, .35]; w.T.look(V(.35, .3, -.5)); w.T.body.rotation.x = Math.abs(Math.sin(t * 9)) * .12 } },
    { meme: 'What surfers think we do:', time: 'tag', cam: [[.4, .95, 2.9], [.36, .2, -.7], 40], push: .1, pre: .1, post: .45, lines: [['T', 'Careful! It is DEEP!', { say: 'Careful! It is deep!', speed: 1.05 }]],
      init: w => shore(w), tick: (w, t) => { shoreTick(w, t) } },
    { wipe: 1, meme: 'What we actually do:', music: 'dream', set: 'none', time: 'tropen', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], min: 3.6, pre: 3.4, post: .2, lines: [], sfx: [{ n: 'boom', at: 0 }, { n: 'rumble', at: 0, vol: .9 }, { n: 'whoosh', at: .4 }],
      init: w => { w.bar = w.add(props.barrel()); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose(LIE, true).mood('proud') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .12; w.spongeride(w.G, w.b2, x, -.78 + Math.sin(t * 2) * .03, -.6, t, .12); w.trail(t, x, -.85, -1.3, 5) } },
    { wipe: 1, meme: 'The surfer:', music: 'none', time: 'tag', cam: [[-.5, 1.8, 6.7], [-.62, 1.62, 2.7], 30], push: .12, pre: 1.3, post: .5, lines: [['T', '...Can you teach me?', { say: 'Can you teach me?', speed: .9, gap: .5 }], ['G', 'No.', { speed: .86 }]], sfx: [{ n: 'clunk', at: .75 }],
      init: w => { w.swell = .03; w.stand(w.T, -.62, 2.7, .2).mood('shock'); w.kv = w.put(kevin(1), -.2, 2.9, .2); w.kv.position.y = .92 }, tick: (w, t) => { w.T.look(V(.4, 1.2, -2)); const a = ease((t - .45) / .3); w.kv.rotation.z = -a * 1.5; w.kv.position.y = mix(.92, .12, a); w.kv.position.x = mix(-.2, .45, a) } },
  ],
}
