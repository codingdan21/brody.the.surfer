# Production, the next level (28 Dec 2026, Daniel, 11:49: "Think about how we can get our videos on the next level. Analyze our last, and come up with better production")

## What the comparison said (Instagram, skipped in the first 3 seconds)
| Film | Skipped | A cut every | Picture almost still | Movement in the first 3 s |
|---|---|---|---|---|
| Two miles of empty beach | 19.6 % | 3.3 s | 41 % | 3.5 |
| Let's give it ten minutes | 19.0 % | 1.9 s | 8 % | 3.7 |
| Surfing in my dreams | 34.5 % | 1.9 s | 12 % | 13.6 |
More movement and more cuts do not hold people (three films, a hint, no proof). A situation that everybody understands at once does.

## What looked cheap, and what we do now (web/lens.js, for every new film)
1. **The camera stood in front like in a theatre.** Now there is a cameraman: `float()` = he drifts, gets a kick when something hits; `line()` = he sits half in the water; `drops()` = water on the glass after a hit.
2. **Everything equally sharp.** `soft(g, w, near, far, px)` = the face sharp, the background soft. Costs about a quarter more filming time.
3. **We cut away from the big moment.** One big moment per film, in slow motion, fully shown, about 2 seconds.
4. **Nobody got wet.** `wetSkin()`, `rings()` on the water, wet hair (`mane` in m-first-wave), dripping.
5. **All voices equally close.** `far()` in tools/mix_first.py = somebody calls from ten metres away. Two places = two sounds; under water nearly nothing.
6. **No songs** (Daniel, 28 Dec: "they are annoying"). You hear the place: far beach, small water under the boards, a gull, and then the wave.
7. `glass()` = darker corners and light from one side, on every shot.
Order in `over`: soft, drops, line, glass, title.

## Finishing (after tools/shots.py --join)
A little glow and colour, in RGB (format=gbrp), never in YUV: there it turns the whole film pink (28 Dec, seen on the stills before sending).
`[0:v]format=gbrp,split[a][b];[b]scale=540:-1,curves=all='0/0 0.62/0 1/1',gblur=sigma=14,scale=1080:1920,format=gbrp[g];[a][g]blend=all_mode=screen:all_opacity=0.24,scale=out_color_matrix=bt601:out_range=tv,format=yuv420p,eq=contrast=1.03:saturation=1.05[v]`, then crf 20, then `-bsf:v h264_metadata=matrix_coefficients=5:video_full_range_flag=0`.

## Since 28 Dec, 14:14: made for Instagram (details: studio/style-ronny.md, second half)
- Second 0 to 2: something goes wrong that you SEE, at most two pictures, no word. Then the short friendly question.
- No title in the film. Title (yellow, two rows) and one line from the film (white) on the cover: tools/cover.py -> studio/covers/NAME.jpg.
- Subtitles at y 1400. Faces fill the picture (head about 40 % of the height), and in every scene one picture that is much closer or much wider.
- Caption: a dry report with numbers, last line a question about the viewer's own friends.

## Since 29 Dec, 14:36: you see that it is surfing, and the camera moves around
- **The first picture shows surfing** (Daniel: "Make it obvious that it's surfing. People won't get it."): a wave with somebody on it, or boards from above. Never only people sitting in water. Big words in the picture for the first 2 to 3 seconds that say what this is: "SURFING IN THE COLD / BE LIKE" (his wording, `words()`/`cold()` in m-warm, m-local, m-barrel). The film's title stays on the cover.
- **"Use different camera angles more often"** (14:40): never two cuts in a row from the same side. In `cuts` an entry `[time, 'L', position, target, fov, [near, far, blur], roll]` puts the camera anywhere (the old form only looks straight ahead). What worked: nose of the board looking back (m-warm 0), drone (m-warm 1, 4, m-local 0), low at the water looking up (m-local 4), over the nose of the T-Rex down to four people (m-local 6), from behind towards the beach (m-local 8), straight into the face of the one who asks (m-warm 3). Faces stay under y 440 when words or a clock stand on top.
- **Unexpected is funny** (14:06: "You think too much"): a normal surfing situation, one unexpected thing, done. The idea with the living surfboard was "weird, not funny": no dream logic.
- Snow, drops and foam closer than 1.7 m to the camera become big white balls: leave them out (`flakes` in m-warm).

## Real sounds (Daniel, 29 Dec: "Add the following: Openverse, earshot and real sfx")
`bash tools/ears.sh` once per workspace. earshot is the first choice: `earshot make "a big splash" --sound splash/big -o sounds/ears/bigsplash.wav`; what we have lies in sounds/ears/ and every mix script plays it with `play(name, when, how loud, left/right, speed, from, to)` and `bed_()`. Openverse: `python3 tools/openverse.py "splash"` (only CC0 and public domain, sources in sounds/real/credits.json); on 29 Dec the network settings did not let it through yet. Real SFX: the rules for putting a recording on the exact frame.

## Since 29 Dec, 20:14: the frame of the story
- **Why am I watching this?** (Daniel: "need a frame ... Otherwise the only hint is the caption") The first 3 to 5 seconds are a little scene that says what is at stake: a rule ("Nobody pees in the wetsuit."), a record ("World record is thirty seconds."), a wave that everybody wants. Only then the story.
- **The big words**: black on a white bar, `python3 tools/words.py OUT.png ROW1 ROW2`, on the screen 4 to 5 seconds. Nobody's face behind them (y 214 to 500): paste the PNG over the stills before filming.
- **Hard to watch, but hilarious** (20:49, about "Can you make it longer"): the best beginning is something every surfer's stomach feels: a board dragged over the floor on its leash, down the stairs, bonk, bonk, bonk, while two men in front of it talk dead seriously about something else. Real things, badly treated. Not: Brody inside a wooden barrel ("Wtf this beginning", 21:15). A strange object that nobody takes to the beach is not funny, it is only strange.
- Nobody stands still while somebody talks ("Local is not dynamic enough. Too slow."): put the talk into a race, a ride, a walk. `tempo` in a line's options makes a take faster without changing the voice.
- `tools/master.py FILM.mp4 SOUND.wav` is always the last step: -14.5 LUFS, true peak under -2 (the ffmpeg limiter let single knocks through).
- Drawn films: web/doodle.js (marker drawings cut out and moved on a notebook page, 8 drawings a second), example episodes/m-foil-drawn.js. It takes the shots, voices and timing of the 3D film.
- **Very short lines (one or two words) come out sung** ("A wave." went up to 177 Hz, Brody lies at 110 to 140; Daniel heard it at once, 29 Dec, 22:45). Order three takes, one of them a word longer ("Just a wave."), and compare the pitch before filming: it must fall from start to end, middle value near the voice's normal one.
- **One strong feeling per film, chosen before the script** (Daniel, 30 Dec, 11:22: "The videos should do something with the watcher. Elicit strong emotions"). Write it as what the watcher shouts at the screen: "Look out of the window!", "That was MY wave!", "Don't say it!", "Yes! Finally!". Five that work: **anger at something unfair and then revenge**, **shame that makes you look away**, **tension (we know it, he doesn't)**, **joy at somebody else's bad luck**, **longing (the perfect wave you cannot have)**. Build it up at least twice before you let it out. If nobody would shout, the script is not ready.

## The style check (Daniel, 30 Dec 2026, 14:32: "trying too hard to be funny without actually laughters")
Before anything is built, the script has to pass this. The four films he likes (Ten minutes, Empty beach, Make it longer, Forecast) against the three he did not (Photo, Dignity, Two feet):
| | liked | not liked |
|---|---|---|
| lines | 18 to 46 | 7 to 10 |
| words | 58 to 174 | 14 to 30 |
| what happens | two people talk, one is wrong and stays polite | things happen to them |
1. One place, one conversation. Somebody wants something ordinary and asks for it seriously.
2. The joke is in the logic of the answer, not in the event. Read the script aloud without pictures: if nobody smiles, do not build it.
3. No line of one or two words at the start. No cartoon physics, no new set for every gag, no costume as the joke.
4. Slapstick at most once, and nobody comments on it.
5. Strong emotions and "hard to watch" come from the person (he is so sure of himself), not from effects.
6. New film = script to Daniel first, he reads it, then it is filmed.

### How "Somebody borrows your board" was made (30 Dec 2026, five rounds with Daniel)
1. One engine before any joke: the viewer knows something the hero does not (it is HIS board). Every ordinary sentence becomes a joke.
2. Everybody wants something else (studio/cast.md). The want goes into the talk ("Somebody's asking me something"), not to a narrator.
3. Narrator: one line at the start, time and place first ("Tuesday morning. Low tide. This is Dale. That's not his board."), then quiet. He introduces nobody else and explains nothing.
4. The stupid thing in the picture gets a stupid reason near the end (why does he drag it? "Do not touch." So he pulled it).
5. The last picture tells the last joke without words.
6. Ordinary words, exact pictures. No invented swear words.

## Something rises, then silence (Daniel, 30 Dec 2026, 17:30: "Learn this", a reel about sound by an editor)
The reel says: (1) a rising sound tells people that something important is coming; (2) no background song that repeats the same chords; (3) on a busy picture show where to look (highlight, big words, arrow); (4) take the sound away right before the important moment: everything gets quieter, so the voice gets louder.
How we do it, in our own way (first film: m-note, `tide()` in tools/mix_note.py):
1. **What rises is something that is really there**: the tide, the wind, a creak, a tap. Never a trailer whoosh, never a song. It starts so low that nobody notices it and gets a little louder with every shot.
2. **Then it is gone, completely** (0.4 to 2.5 s, no bed at all, also no quiet sea), at most twice per film: right before the hit, and when somebody understands. Silence only works when something was there before: a sea at -35 dB that stops is not a silence.
3. One small real sound may live in the silence (a gull), so that nobody thinks the sound is broken.
4. The first words after the silence are the most important line of the film.
5. Under words the bed goes down to 60 %. Check with /tmp/hear.py: every word must still be understood.
6. Where to look: we do it with the camera (close to the thing), light, or the white bar with big words. No arrows, that is a different kind of video.

## Review of the line (Daniel, 1 Jan 2027, 18:44: "Decide if they suit what you learned so far. If not, adjust, delete, or refilm the idea")
The seven questions, for every film before it goes out:
1. Is the first picture strong in the first second (a board that suffers, a wave, somebody falls)? No four people who sit still.
2. Does a white bar say who or what it is about ("THAT FRIEND WHO ...", "THAT GUY WHO ...")? It never covers a face (put it low if the faces are high).
3. Is the first word there by second 1.5 to 2?
4. Is it a friend with ONE habit you can send it to?
5. Is the joke in the answer, not in an event or a strange object?
6. Does it have a place with sound and a place with silence?
8. No "hate" in a title, a cover or a text (Daniel, 1 Jan). We laugh about a friend, we do not hate a group.
7. Look at stills at full size: arms and hands in one piece? (In "I also surf" a forearm went through the board and the hand floated in the air for 20 s. Nobody had seen it.)
Result: m-foil, m-airport (shorter start), m-judge, m-i-also-surf (bar with the friend's habit, arm repaired) changed; m-warm, m-barrel, m-local stay; m-ironing-board out.

### How "That friend who's five minutes away" was made (m-five-away)
He never lies: every sentence must still be true when you know the end (write the end first, then test each line against it). The window in his bedroom shows the real beach, the rider passes by in it at "That was twelve". Outside loud sea, inside only the clock: the hard cut between the two is half the joke. One evening only: voices ordered first, sets built while they were made.

### Why "Invited to surf 40-foot waves" failed (Daniel, 1 Jan 2027: "super weird. Don't know what is funny here")
Nobody who watches has ever got an invitation to Hawaii. The films he likes start in a situation every surfer has been in (waiting, looking for an empty beach, asking the app, lending a board). Here you first have to understand a letter, a 40-foot rule, a reply card, a pen and a letter box, and only then comes a joke.
- **First question for every idea: has this happened to (almost) every surfer, or to their friend? If not, no film.**
- **Count the things somebody must understand before the first laugh: one.**
- An unanswered script is not a yes. He had seen it and said nothing, and it was filmed anyway.

## Not like ourselves, not like others (Daniel, 2 Jan 2027: "make sure our content ... not being repetitive to our own and other channels content (stay unique)")
Before a script goes to Daniel:
1. **Ourselves:** `python3 tools/same.py FILM` (same sentences), and compare by hand: place, who is wrong, last picture. Two of the three the same as in the last seven films = change it.
2. **Others:** search the joke on Instagram, TikTok and YouTube (not the topic, the joke). If somebody has told it, ours needs another end, or it is out.
3. At most two films a week called "That friend who ...", never two in a row.
4. One film a week tries something we have never done. It may fail.
