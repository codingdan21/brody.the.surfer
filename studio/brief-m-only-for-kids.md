# m-only-for-kids, "Bodyboards are only for kids", brief (consultant, 24 Dec 2026)

**FILM IT.** Written at the desk: text width and layout measured, no 3D picture tested, no music heard.
**Binding (owner, 24 Dec, 12:54): keep it simple.** Every shot = one rider, one wave, one light, at most ONE thing for scale. Empty sky, empty sea. No birds, no crowd, no second joke in the background. One claim, one song, only the scenes change.

## 1. Who sends it to whom
**The bodyboarder sends it to the surfer who says this sentence at every barbecue: "It's true. You're too old for it."**
Claim, five words: **"Bodyboards are only for kids"**

**In one sentence:** the claim is proved, then torn apart by the biggest waves we have ever built, and then the rider lifts the goggles and the claim was true: it is a toddler with a pacifier.

**What I changed in your starting point**
1. **Gary is not the man with the towel, he is the next pupil.** In the last shot the kid pushes her armbands onto his arms. In the strip at the beginning he is already wearing them. First time you see a silly man in children's water. Second time you see her beginner.
2. **The strip is a crop.** The last shot uses the same camera as the strip, only without the black. Above the "harmless" picture stands the giant wave. Then the black closes over it again and we are back at the claim. The loop needs no trick, it is the same picture.
3. **Pacifier.** Armbands alone can be missed, a pacifier is understood in half a second.

**Honest warning:** m-what-surfers-think (19 Dec) had the same idea: Gary mocked in shallow water, then the barrel. 33.5 % skipped, the highest of all our Instagram films, 1.6 shares per 1,000. So this time: no mocker, no duck, no words, no Gary face-on in a turquoise tube.
**Two rules collide:** STUDIO.md 5a wants Brody in every film, the owner's newest sentence wants empty pictures. The newer one wins: no Brody here.

## 2. Timing: two numbers at the top
```js
const BPM = 142, DROP = 0          // DROP = second IN THE SONG FILE where the bass comes in
const CUT = [0, 8, 12, 16, 22, 26, 32]              // in beats, picture drop = beat 8
const F = CUT.map(n => Math.round(n * 1800 / BPM))  // frames at 30 fps
const LEN = F.slice(1).map((f, i) => f - F[i])      // min: LEN[i] / 30, pre/post/push/punch 0
```
32 beats = 8 bars: 13.7 s at 140, 13.5 at 142, 13.2 at 145. Every movement hangs on a beat (`clock(i)`, `at(n)`, `b(t)` as in m-gary-edit), never on a second.
The song starts at `START = DROP - 8 * 60 / BPM`. If START is below 0, the quiet part is too short: another song.

## 3. Shots
| # | Beats (s at 142) | What | Light |
|---|---|---|---|
| 0 | 0-8 (3.4) | **the claim**, strip on black | plain day |
| 1 | 8-12 (1.7) | far away: wave and lighthouse | gold, sun behind the crest |
| 2 | 12-16 (1.7) | beside her: a roll in the air, ship on the wave | deep blue, sun through the wall |
| 3 | 16-22 (2.5) | in front of her: inside the tube, plane | almost black, one round light |
| 4 | 22-26 (1.7) | **the turn**: goggles up on beat 24 | pale, soft, quiet |
| 5 | 26-32 (2.5) | the strip without the black, armband, black closes | plain day, as in 0 |

### 0 · The claim
Gary lies on his bodyboard in ankle-deep water, facing us at an angle, hat on, dry face, **two tiny orange armbands squeezed onto his arms**. Beside him, standing, the kid: dark suit, pigtails, pink goggles on her forehead, pacifier. Sea, a bit of sand. Nothing else.
- Beat 2: a ripple of 8 cm lifts him and carries him 25 cm. Beat 4: he runs aground. Stop.
- Beat 6: the kid slowly looks up, over the edge of the strip. Beats 7 to 8: nothing moves, Gary blinks once.
- Camera: does not move at all.
- **Second viewing (competes with nothing):** the dark blue stripe on the horizon is not the sea. It is the foot of the wave.

### 1 · Lighthouse
- **Wave: 150 m.** Crest at y 430, foot at y 1330. **The lighthouse (170 px, x about 850) reaches one fifth of it.** Rider: a black dot of 40 px with a clean white track 600 px long. The track leads the eye.
- She already comes down the face at an angle in frame 1, about 260 px in the whole shot. The crest moves 60 px at most.
- Camera: on the water, long lens (fov 24), 1.5 % drift sideways, no zoom.
- Exaggerated: only the size. Second viewing: nothing.

### 2 · Ship
- **Wave: 600 m, the crest is not in the picture any more.** Wall from edge to edge. On it, far behind her, a container ship climbs the face like a lorry on a mountain pass, 260 px long, crawling, perfectly fine.
- She is close: 380 px wide, dark outline with a bright rim. In frame 1 she is already leaving the lip: **one El Rollo**, a full turn round her long axis, belly always on the deck, slow motion 0.4 from beat 12.5 to 14.5, lands flat on the face at beat 15. Her spray fills the lower third by beat 16: that is the cut.
- Camera: at water height, wide (fov 60), travels at her speed, tilts 8 degrees with her.
- Exaggerated: the ship. Second viewing: the board is much too long for her. A clue.

### 3 · Tube
- **Wave: a tube 200 m across.** Round daylight at the end, 380 px, everything else nearly black green with a wet shine. She comes at us, low, board nose first, 420 px wide, black goggles, one hand trailing in the wall.
- **One passenger plane flies through the tube behind her,** landing lights on, 90 px growing to 260 px, passes calmly over us and is out of the picture at beat 20.
- Beats 20 to 21: slow motion 0.3, drops hang in the air, only she and the light. Beat 21: the tube breathes out, a pale cloud rolls over the lens until beat 22.
- Camera: 1.5 m in front of her, going backwards, 20 cm above the water, fov 50.
- The plane never touches water and never dips. **If the still looks like a crash for even a moment, the plane goes.** The tube is enough.

### 4 · The turn
- Flat, empty water, pale light. Out of the clearing cloud: black hood, mirrored goggles, 600 px high in the middle (y 560 to 1230). **The wave is only visible as a reflection in the lenses.** The board's nose covers her mouth.
- **Beat 24, the one:** one hand pushes the goggles up in 3 frames. The arm brings an **orange armband** into the picture, the hood slips back, two pigtails pop out, huge eyes. She lifts herself a little: **pacifier.**
- Beat 25: the pacifier bobs once. Beat 25.5: she blinks. Then still. She is not proud, she is just two.
- Camera: stands still. No smile, no wink, no thumbs up.

### 5 · The same picture without the black
- Same camera as shot 0, full screen. **Above them stands the wave,** crest at y 230, foot at y 745, far out, hazy, spray blowing back out to sea. In front, small and calm: Gary on the board, the kid beside him.
- He wears one armband. **Beat 28: she pushes the second one onto his arm**, it squeezes on with a small overshoot. Beat 29: he looks at it. Beat 30: he looks at us. One eyebrow.
- Beats 31 to 32: black closes from above and below until only the strip is left (y 690 and 1190). Next frame is frame 0, with the claim.
- **The wave stands far out and never comes towards them.** They are safe, the water at their feet is flat. Not a wall falling on a beach.

**If the turn is not understood in one second in the still, make the pacifier bigger, add nothing.**

## 4. How a wave looks 200 m high and not like a bathtub
1. **Do not enlarge the wave, shrink the world.** Keep the geometry, build rider, lighthouse and ship tiny.
2. **Big is slow.** A lip needs about 5.5 s to fall 150 m. In no shot may it fall through. Texture speed at most a quarter of the Gary edit.
3. **Small drops, many of them.** No foam ball larger than 1/300 of the wave height. The round white balls from the Gary edit and the sleigh film are what makes a wave look like a toy. For spray use soft veils (`halo` sprites, stretched, 5 to 15 % opacity) torn off the crest, away from us.
4. **Light only from behind.** Body nearly black green, the top 15 % glows where the sun shines through, a thin bright line on the edge. Never even, bright turquoise.
5. **Haze.** The crest is paler and softer than the foot. The camera stays at water height, the horizon in the lower third (shots 1 and 2).
6. **Crop.** 1: whole wave. 2: crest cut off. 3: we are inside. That is how it grows.
7. **Fine lines.** Streak texture repeated 5 to 6 times instead of once, running up the face.
8. **Slow motion before the hit, never after it:** 12.5 to 14.5 and 20 to 21.

## 5. Layout of part 1 (1080 x 1920)
- Everything black `#000000`. Strip: **full width, y 690 to 1190** (500 px, 26 %). No frame, no shadow, no rounded corners.
- Claim: **Poppins Light, 58 px, white, one line, centred on y 560**, curly quotation marks. Measured: 853 px, so x 113 to 967; about 21 points on a phone. Not smaller than 56, no outline, no colour, no animation.
- In the strip: Gary x 430 to 900, head at least 130 px wide. Kid x 200 to 340, at least 260 px tall, pacifier at least 34 px, armbands at least 60 px. Horizon at y 745. Nothing important right of x 930.
- Safe zone kept: nothing important above y 210 or below y 1560. Our channel name stays where it always is (y 212).
- The strip is not a second render: draw the whole picture of shot 5, then two black rectangles and the text in `over`. In shot 5 the same rectangles close.
- Font: copy `/usr/share/fonts/truetype/google-fonts/Poppins-Light.ttf` to `fonts/` (open licence, Poppins Bold is already there). Load it at the top of the episode with `new FontFace(...)`, `await load()`, `document.fonts.add(...)`: player.js only waits for Lilita and Fredoka. `hook: ''`, no `meme`.

## 6. What exists, what is new (45 minutes)
| Exists | Where |
|---|---|
| wave with profile, crest, thin lip | `giant()`, `lipSheet()`, `PRO`, `LIP`, `waveY()` in episodes/m-naughty-list.js: copy, new dark colours |
| tube seen from inside | `tube()`, `barrel()` in episodes/m-gary-edit.js: without Gary's set, darker, slower |
| empty set, water, glow, many drops | `stage()`, `water()`, `halo()`, `many()`, `lens()` there |
| lighthouse | `props.lighthouse()` in web/travel.js (without its rock and house if they distract) |
| the kid | `seven()` in web/school.js: **without vest and number**, goggles pushed up. Same girl in every shot |
| goggles, bodyboard, lying on it | `goggles()` in web/school.js; `props.bodyboard()`; `spongeride()` in web/travel.js |

Not from m-spots / m-spots-short: `props.wave()` with jet skis is too coarse for this. Nothing from m-shark-scroll.
**New:** (a) dark colours, haze and spray veils for `giant()`, 10 min; (b) pacifier (disc, ring, ball), armband (short thick orange torus pair), black hood (sphere, slides back), 5 min; (c) ship: one long box, one white box, 12 coloured boxes, 4 min; (d) plane: capsule, two wings, tail, two lights, 4 min; (e) lenses with the wave as a small canvas picture, 3 min; (f) black bars and text, 4 min. The rest is camera and beats, 15 min.
In shots 1 to 3 scale her head down to about 1.2 instead of 1.5 and keep her against the light: outline yes, child no.
**If time runs out:** plane first, then the ship (then she alone in front of the wall). Never save on 4 and 5.
**Order:** stills of 4 and 5 first, then 1. If 4 does not make you laugh without sound, stop and tell me.

**Sound:** `music: 'none'`, no effects, no voices. The song goes under the finished film: from START, exactly 32 beats, volume only. **No loudness normaliser:** it would lift the quiet beginning and kill the drop. Then check: the first loud bass hit lies on frame `F[1]`, at most one frame off.

## 7. The song (for whoever chooses on SoundCloud)
- **140 to 145 beats a minute, half-time**: heavy, slow nod, not dance. Cold, dark, proud. Trap or phonk without the clownish side, a deep bass that slides.
- **Before the drop at least 8 beats (3.5 s), better 16,** thin: one melody, a bell, a distant choir, no bass, no kick. The last beat almost silent.
- **The drop on one single hit:** bass and kick together, no roll that runs over it, no riser that starts at full volume.
- After it at least 24 beats at full force without a new part. If the melody has a small answer on every fourth bar, even better: that is the goggles.
- **Must not have:** talking or rap over the first 14 s, swearing, a producer's voice tag, known samples or film music, a happy melody, siren, gunshots, a slow fade-in. Not the song from the reel and no copy of it.
- **Rights, said once:** "free download" on SoundCloud is not permission. We need a written licence for use in videos on commercial platforms: CC BY or CC0, or the artist's "free to use with credit". Not NC (no commercial use), not ND (putting music to pictures counts as a change), and SA only if somebody has clarified it. Save link, licence and date next to the film. Otherwise the platforms can mute it, and then nothing is left of this film.

## 8. Texts for studio/posts.json
```json
"m-only-for-kids": {
 "cta": "send",
 "instagram": {
  "text": "It's true. The adults are too scared. 🟧 Send this to the surfer who keeps saying it.\n\n🎵 [TITLE] by [ARTIST], [LICENCE], [LINK]",
  "comment": "She starts kindergarten next year. I'm in her beginners' group. (Gary)"
 },
 "youtube": {
  "title": "“Bodyboards are only for kids”",
  "text": "Correct. 🟧\n\n🎵 [TITLE] by [ARTIST], [LICENCE], [LINK]",
  "comment": "The armbands are a loan. (Gary)"
 },
 "tiktok": {
  "text": "It's true. The adults are too scared. 🟧\n\n🎵 [TITLE] by [ARTIST], [LICENCE], [LINK]",
  "comment": "She starts kindergarten next year. I'm in her beginners' group. (Gary)"
 }
}
```
Do not post while a square bracket is left. Call to action only on Instagram and only in the text, nothing in the film. Episode: nr 128, title "Only for kids", tags #bodyboarding #bodyboarder, `loop: true, tight: true, end: false, kind: 'meme'`.
**When:** never on 26 December (giant wave, anniversary of the tsunami), and not right after the Gary edit on the 27th (giant wave, tube and ship there too). My proposal: 30 December in place of m-slang, or 3 January. The studio head decides.

## 9. Bet after 7 days (also in studio/bets.json)
Instagram: **2.2 shares per 1,000 views, 27 % skipped.** What Surfers Think had 1.6 and 33.5 %, our best film 3.0. YouTube: **4.5 likes per 1,000**, like our other short clips.
On the side: more than 1.6 plays per person, otherwise the loop did not work (What Surfers Think 1.55).
**Wrong if** the first 3.4 s of black with a small picture are a reason to leave. The original comes from a real surfer, people watch him anyway; nobody owes us that. **One test if it is over 30 %:** the same film with only 4 beats of claim (1.7 s), the song starts 4 beats later.
