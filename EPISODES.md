# How to write an episode

One file in `episodes/`, 40 to 60 seconds, 12 to 19 shots. Use the five existing ones as templates.

## The story
1. First second: the problem is already on screen.
2. Stakes rise every 5 to 8 seconds. Plant one small detail early (a wallet, a step, a key).
3. Pay the detail off in the twist. Puns are welcome, explained puns are not.
4. Brody loses, Gary was right all along, "Yesterday was better." Then one last button.
5. Dry and friendly. No real people, brands or clubs.

**Brody Barrels:** picked the name himself, has never been in a barrel, has a theory for everything, owns a beginner card.
**Gary:** boogieboarder, never takes off his fins, knows everyone. Wife Linda, one kid.
**Steve:** gull, wears a fedora, runs things. Also: a polite shark.

## The file
Each shot: `set` (strand, parkplatz), `time` (tag, grau, abend, nacht, morgen), `cam` [[position], [target], angle], optional `cam2` to move there, `push` (slow zoom), `pre`/`post` (pauses), `min` (length), `lines`, `sfx`, `music` (tense, western, chase, sweet, surf, none; runs on until the next one), `big` (caption), `subY` (subtitle height), `init`, `tick`, `over`.

Lines: `['T', 'Subtitle', { say: 'spoken text', speed: 1, gap: .25, muffle: .5 }]`. Voices: T Brody, G Gary, M gull, S shark, L Linda, C kid, K crab, X crowd.

Figures and basic props are in `web/world.js`, the rest of the cast in `web/more.js`, sounds and music in `make.py`.

`python preview.py NAME` draws one picture per shot, `python make.py NAME` films it, `make.retake("NAME", [3, 7])` re-films single shots.

## From season 2 on (number 6 and up)
Read `SERIES.md` first. Places and travel props are in `web/travel.js`.
- `place` per episode or shot: none, `portugal`, `island`, `iceland`. Call `w.scenery()` in `init` for palms, lighthouse or mountains.
- More times of day: tropen, gold, polar, polarnacht, sturm, drinnen. More music: island, sneaky, epic, dream.
- `wipe: 1` on a shot washes the old place away and the new one in. Use it only when place or time changes.
- `tag` is the small line at the very end.
- Figures gesture by themselves while they talk, as long as their hands are free.
- Two people next to each other need about 2.5 m of picture width. Check with `python preview.py NAME`.

## Memes (kind: 'meme')
Short films, 9 to 15 seconds. Numbers from 101 up, file names start with `m-`.
- `meme: 'text'` on the episode (stays all the time) or on a shot (changes). No title, no end line.
- Heads must stay below the banner: aim the camera at y 1.7 (`[[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]`).
- One joke, two or three shots, the last line at most three words. End in silence for about 1.3 seconds, so it loops.
- Formats that work: "How I think / how I actually", "Things every X has heard", "POV: ...", a list that gets worse, an interview with one wrong answer.
- Seasonal ones have to get the number of the right Wednesday or Friday (`config.json`).

## New fields
`comment` (first comment under the post, a real question), `kind` (`story` or `meme`). Lengths: see the length test in `WEEKLY.md`.

## New people and things (web/travel.js)
`dude({ base, skin, lid, hair, suit, bun, goatee, bald, beard, scale, name })` makes a new person. `w.wetsuit()`, `w.frost(f, n)`, `w.pool(text)`.
Props: signpost(text), page(lines), monument, bush, bucket, card(text), mike, contract, podium, trophy, aurora (tick), steam (tick), icicle, barrel (tick).

## Filming without using GitHub minutes
`film.sh` (in the repo) films on the computer where Claude works and puts the finished film on the shelf. About 0.55 seconds per frame there, about 1.7 on GitHub. A private repository has a monthly limit of free minutes, and posting needs them too. So: film there whenever possible, GitHub is the reserve.

## The first three seconds (most important part of every film, December 2026)
The first two films lost about one viewer in four in the first seconds (Instagram "skipped": 26 % and 24 %). Both opened with a calm wide shot, the title, and 1.5 s of silence. From film 22 on, `preview.py` checks the opening and prints `HOOK:` lines. A film with any `HOOK:` line is not finished.

1. **Frame 1 is already funny or already wrong.** No establishing shot. Whatever is the strangest picture of the film, show it first (cold open), then `big: 'EARLIER'` or just carry on. Frame 1 is also the thumbnail.
2. **Hook text** on screen from frame 1 for 3 s: `hook: '...'`. White box, at most about 8 words. It replaces the title card. Two kinds:
   - relatable: names a situation the viewer has lived. "Every surfer after one okay wave:" "POV: you said 'last wave'"
   - absurd: promises something impossible. "I taught a shark to surf. Mistake." "Our van got barrelled."
3. **First word by 0.35 s.** First shot `pre: .1` or less. The first line is a complete joke-setup or a shout, never "So..." or a greeting.
4. **A sound at 0 s** (`sfx: [{ n: 'boom', at: 0 }]` or similar) unless the line starts at 0.
5. **First cut by 3 s.** Short first shot, then the story.
6. **The hook must be paid off.** If the text promises a shark lesson, the film is a shark lesson. A broken promise makes people leave and not come back.

## The only test: could this become a meme and spread?
Relatable and absurd are two strong routes, not the only ones. Any idea is allowed if it passes this test (Daniel, 18 December 2026). Before writing, answer all four in one line each:
1. **Why would someone send it?** To whom, with which words ("this is you", "remember when", "what is this").
2. **What is the meme?** One picture, one line or one format people could copy, quote or remake ("He's on Kevin", "Last wave", "Wrong moon").
3. **Why stay to the end?** What does the viewer wait for after the first second.
4. **Why watch it twice?** A detail in the background, a loop, a line that is funnier the second time.
If one answer is weak, change the idea, not the wording.

Routes that work (`angle`, any short word): **relatable** (a real surf moment, only the reaction exaggerated), **absurd** (a normal situation followed to an impossible end, played straight), **format** (a repeatable template: "Things every X hears", "Forecast vs reality", a list that gets worse), **character** (a running bit people come back for: Kevin, Steve's prices, Gary's one-word answers), **trend** (a current meme shape done our way, only formats and sounds we make ourselves). `STATS.md` compares them.

## Hashtags
Every episode: `tags: ['#topic', '#topic']`, two specific tags about what happens (`#wetsuit #surfvan`, `#duckdive #surfstruggles`). The post adds `#brodythesurfer #surfmemes #surferproblems`. Never generic ones like #comedy, #funny, #animation, #surfing.

## Built for sharing
- One line a viewer would quote in the comments.
- A tag reason in the caption ("Send this to the friend who...").
- The last second leads back into the first (loop) for memes, a clean button line for stories.
- First comment asks something people can answer in three words.

## Lessons from research and our numbers (18 Dec, see RESEARCH.md)
- People leave around second 24. Every story has a turn, reveal or new place at about 20 s.
- Our weak spot is sharing and following, not the opening. Each film needs a reason to send it: a side to pick, a type everyone knows, or a quotable line. The pinned comment asks for one word ("Team Brody or Team Brady?").
- Two-part stories: Part 1 ends on a cliffhanger, caption "Part 2 tomorrow", both parts get dates in config.json on back-to-back days. Title ends "(Part 1)" / "(Part 2)" so the stats can compare.
- Running gags are the meme: Steve's prices go up, the crab IS the beach, Kevin is Brody's true love. Use them again and again.
- Memes: built to loop (last frame leads back into the first), few words.

## The first second must be understood without reading (Daniel, 19 Dec)
Daniel: with a banner alone you first read, and the film is already half over. So:
- **The first frame shows the joke as a picture.** Someone is laughed at, someone is in the wrong place, something is absurdly big/small. A viewer with the sound off and no time to read must get the situation in one second.
- **The banner confirms, it does not explain.** At most 5 words, and the picture must already say it.
- **Start with the conflict, not the set-up.** No two people standing and talking at 0 s. Begin with the action: pointing, falling, laughing, the duck.
- **Decide what the viewer should feel** and write it in the comment line at the top: seen (that is me), vindicated (finally someone says it), caught (that is my friend), shocked-then-laughing. Feeling makes people send it.
- Check: take the still at 0.8 s. If you have to read to understand it, rework the opening.
- Model: m-what-surfers-think (mocked in ankle-deep water next to a duck → barrel → the mocker's face).
