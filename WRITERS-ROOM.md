# HOW ONE FILM GETS MADE NOW (Daniel, 23 Dec 2026). Comes before everything else in this file
"The humour is too easy. Make it more dry, complex." "Use more graphic humour, this is our strength." "Put more effort in a single video.
Details, background, strategy, story, puns. For now, they feel really easy made."
**Fewer new films (3 to 4 a week), much more in each one. A film that is not good enough waits a day; a finished one takes its place.**
Benchmarks: `m-tax`, `m-didnt-see-you` (23 Dec), `m-dear-santa` (23 Dec).

1. **Story.** Somebody wants ONE thing (the inspector: one euro of tax). Every scene makes it worse. A moment of hope just before the worst one. The end turns the first line around ("Nothing").
2. **Three layers in every scene.**
   - *Words:* everybody follows his own logic with a straight face; the answer is wrong and completely reasonable. No insult, no explaining, no slang as a joke. Exact numbers.
   - *Picture:* at least every third joke is SHOWN, without words, right after it was said: said once, then taken literally (understaffed -> a rock with a tie; "before lunch or after?" -> eleven neckties; "I finished it" -> the crab on the last handful of sand).
   - *Background:* one small story that runs behind the actors from the first to the last scene and is never mentioned (the boat with the colleagues, the pile of barrels, the score on the buoy). It pays off for people who watch twice, and it is the question for the comments.
3. **How the picture jokes are built** (the mechanics of good cartoons, never their characters or lines): wrong idea taken as true and followed to the end; literal picture; serious cut (sad music, rain, a surfboard with a school bag); ugly close-up (sweat, trembling); silence that is one second too long; the first picture comes back changed at the end.
4. **Props and signs belong to the place.** No empty beach: signs, letters, a castle, things that change. Text on things with `plate()`, on people with `onto()` (web/signs.js).
5. **Second draft.** Write it, then throw out the weakest third and replace it. Ask of every line: could another surf page have written this? Then it goes.
6. **Strategy, one line each:** which sentence will people quote (it becomes the caption), which picture will they send to a friend, what do we ask in the comments.
8. **Nobody may be confused with anybody** (Daniel, 23 Dec: "Brody and the other surfer sound super similar, and look super similar, it's difficult to follow who is talking"). Two people in one film differ in all four: silhouette (hair, hat, glasses), main colour, voice height, accent. Test: could you tell from the black outline who it is, and with closed eyes who is talking? Brody = blond bun, bare chest, warm American voice. Nobody else gets blond hair, a bare chest or a young American voice. The drop-in guy = ginger curls, moustache, mirrored glasses, bright green suit, posh deep voice.
9. **Listen by numbers before filming:** `python tools/voice_match.py FILM` compares every line with its character's voice. A line marked CHECK is recorded again (several takes, best one wins). Never change the pitch of a take by computer: Daniel heard it at once.
10. **No dead air** (Daniel, 23 Dec: "long breaks can be good if comically used, but often it's just awkward dead silence, that's when you swipe"). `tight: true` in the episode: the next line comes after about 0.15 s. At most two or three pauses per film, and each one IS a joke (somebody looks at an empty boat). Every film goes through `tools/tight.py` before it is posted. Aim: 35 to 70 s. Write lines that are quick to say.
11. **A normal situation, exaggerated until it is impossible** (Daniel, 23 Dec: the more you overdo a situation that everybody knows, with words or pictures, the funnier it gets). Recipe: 1. a situation everybody has been in (asking for a refund, parents' evening, the man who never sees you). 2. Turn it up three times, each time by ten, not by two: pink suit, sign, lighthouse on the head. 3. The last step is physically impossible and everybody treats it as normal.
12. **Strong dialects, goofy people** (Daniel, 23 Dec: "they sound very clean and American"). Everybody has a thick, comic accent of their own; you hear after one word who it is. Accents of characters, never as a joke about a people. **Decided by Daniel, 23 Dec evening:** the regulars (Brody, Gary, Steve, the crab, Linda, the kook, the shark, the gentleman, the inspector, the teacher, Santa) KEEP the voices they have. The strong dialects are for NEW characters only. Ready in cbx/voices.json: T1 stoned Californian, T2 Australian bogan, T3 German tourist, G1 Yorkshire farmer, G2 Glasgow grump, M1 Italian street vendor, M2 Brooklyn gangster, H1 squeaky hillbilly, K1 Sicilian godfather, K2 offended Frenchman, I1 German civil servant, O1 Scottish Highland teacher, B1 Austrian mountain man. Give each new character one of these and a look nobody else has.
13. **Meme sounds: at most two per film, never the same twice** (Daniel, 23 Dec, 21:48: "Soundboard might be too redundant"). Sounds from things in the scene are better. The real ones lie in sounds/ in the workspace, mixed in by tools/tight.py. Songs only from the platform's own library (MUSIC.md), attached when posting; never copied into the film.
7. **Look at every scene before filming**, twice: once for the joke, once for cut-off signs, hidden faces, things sunk in the sand (`w.put`, not `w.add` at height 0).

# THE STYLE (Daniel, 20 Dec 2026). This is the house style for every new film

Daniel on The Edit and What it's like to surf...: "the videos are strong!! ... that's the style we want. Do this style for all future videos."
Favourites so far: It Was This Big, Shark Vlog, Didn't See You, The Edit, What it's like to surf...

1. **Surfing on screen, done for real.** Show real riding: drop, cutback with a wall of spray, air, barrel, nose dive, wipeout. Use slow motion (`rate:` on the shot) for the best moment. Physically right: feet on the deck, knees bent (`pose('surf')` + `w.ride`, `sink` about .12), the board rolls onto its rail in turns, spray comes off the tail, and the board stays under the feet in the air. Check the stills before filming: feet floating above the board or the board passing through a leg means fix it first.
2. **A format the viewer knows in one second.** "My surf edit:", "What it's like to surf:", "It was this big", "think vs. reality". Banner text (`meme:`) carries the structure, and each shot is one picture-joke of 2–4 s.
3. **Situations every surfer has lived through, no puns.** Too-big waves, cold water, a crowded lineup, the knee-high home break, the wipeout being the clip everyone wants. The viewer should think "that's me / send to my buddy".
4. **The joke is in the picture.** Nine locals on one wave, Brody sitting alone. Without the caption it should still be clear. If a reviewer or Daniel asks "what's the joke?", the picture isn't doing it: redo the picture, don't add words.
5. **Few words, deadpan, at the end.** At most one or two short lines per shot ("...Best seat in the house.", "...The last one.", "It's knee high." "PUMPING!"). A silent beat before the punchline, a reaction face after it.
6. **Short.** 15–22 s. Build up for awe (action, music), then flip to the laugh at the end.
7. **Over the top in the 'felt' part.** Daniel on How it felt (backflip while the board kickflips five times under him): "that's the level we want". Moves are physically impossible but readable: an air drop from an 8 m lip, a 450° roundhouse with spray going 7 m high that knocks a gull out of the sky. Then a hard cut to the plain truth.
9. **Easy to follow beats everything (Daniel, 21 Dec).** Either a clear plot (want -> obstacles -> payoff) or an image so absurd it needs no plot. Never in between. The easier it is to understand what is happening, the longer people stay. Tools: number the attempts in the banner ("Try 1/2/3", "Wave 1-5"), one place and one joke per film (no mixed "spots" compilations), show the step between scenes ("...One more." before the next try).
10. **SpongeBob / Borat energy.** Over-the-top literal visuals (the receipt that runs across the floor, the bandage over the eyes, a wooden barrel as a present), naive over-enthusiasm ("Hello, reef! I am Brody!", "I AM SO FAST!"), deadpan replies.
12. **Tell the story out loud (Daniel, 21 Dec).** Jumps between scenes must be obvious: a narrator line (voice N, nature-documentary tone) or a banner that says what changed ("Fact 2:", "Later:", "Try 3:"), and a visible goal from the first second (on-screen scoreboard like WAVES CAUGHT: 0). Every request in a film needs its reason in the line ("Fin socks, please. My toes are cold.").
14. **bau.ronny grammar + sound (Daniel, 22 Dec).** Setup in one spoken line; close-up ping-pong (one line per cut, ~2.5 s, speaker talks past the lens); roast similes ("a sausage in cling film", "a penguin carrying shopping bags"); one gag object; escalation and a twist where the roaster ends up worse off. Surf slang sparingly (Daniel: "way too often bruh"): at most one slang word per character per film; the main slang joke is the kook misusing it. Daniel, 22 Dec: "use cowabunga more often, and other funny made up surfer slang": the kook says Cowabunga at the wrong moments (greeting, panic, out of air) and invents words: flubbular, salty noodle, soggy wax biscuit, bro-dude. New ones welcome, but always understandable from the picture; no more "brah" for Brody. Every line gets feel (emotion 0-1) and loud (.6 mumble to 1.5 shout); and act: a stage direction the voice actor plays ('in shock, almost a whisper, fighting back tears'). Voices (Daniel: 'awesome!!!!!!!!!', 22 Dec, m-tiny-ding = the benchmark): designed per character with Qwen3-TTS from cbx/voices.json, then Chatterbox voice conversion keeps the character the same; tools/cbx_todo.py NAME + push starts cbx.yml (about 40 min for 40 lines), cbx/report.json shows what was heard. Always check the report before filming: no hum, right words. Meme soundboard on the beats: vineboom, rimshot, crickets, dun, kaching, trombone, slide whistle, scratch, airhorn.
15. **Series that can be repeated.** What it's like to surf... (more spots: Teahupo'o, Hossegor, a wave pool, the Eisbach), My surf edit (bodyboard edit, Gary's edit), POV clips. Each one gets a new twist, not the same one.

# Writers' room: surf truth and joke timing (19 Dec 2026)

Daniel's feedback on the first films, in his words, and what follows from it:
- **Ransom:** "great, but the story isn't connecting with surfer culture. It's straight random." → Every story starts from something real in a surfer's life. Absurd is the second step, never the first.
- **Shark:** "actually great." **Let's check the other beach:** "great, only the beginning was hard to follow because you had to read first." → Picture first.
- **The Secret Spot:** "hard to watch, long story without hilarious plot twists." → A twist or a laugh every 8–10 seconds, or cut it.
- **Bodyboard films:** "great, but maybe too short, you could have made more of it." → Good premises deserve a full story with escalation, not a 10-second sketch.
- **"Haha" and "Mm" sound super weird. The thinking pause was way too short, there was no break. Jokes are all about timing."**

- **Dry comparisons (Daniel, 22 Dec: "more dry puns like wetsuit and ironing board"):** Gary compares what we SEE with an everyday object, flat, once or twice per film (a sausage in cling film, a cat in a bathtub, a stolen fridge). One-word wrong answers work the same way ("What board is it?" "Blue."). m-i-also-surf is the second benchmark (Daniel, 22 Dec: "i love it. thats how we want it!!!"): an interview the mocker wins round by round, one reveal turns it, and he ends by repeating the other one's own answers.

## 1. Think like a surfer
What surfers live for (the dream, so we can break it):
- freedom: nobody tells you what to do out there; the ocean doesn't care about your job
- the perfect wave: glassy, offshore, empty, a barrel you come out of; the one ride you talk about for years
- flow: surfers describe losing track of time and self while riding, the feeling of being carried along
- nature: dawn patrol, dolphins in the lineup, sunsets, the secret spot only you know
- the search: road trips, the van, chasing swells, "the next point will be better"
- style and tricks: a clean bottom turn, a cutback, a floater, the barrel, the claim

What every surfer suffers (where the jokes live):
- the forecast lied / it was firing yesterday / it will be firing tomorrow
- flat spells: surfing driveways, bathtubs, anything (every driveway is a wave)
- crowds, drop-ins, the snake who paddles around you, the guy who talks to you and takes every wave
- kooks, surf schools in the impact zone, the beginner who explains surfing to you
- the wetsuit fight in the car park, the towel change, the cold, the frozen hands, the wet suit you put on again
- wipeouts, washing machine, the leash snap, the board that hits you, the duck dive that fails
- localism ("you're not from here"), the secret spot getting posted online
- overpriced boards, the quiver you don't need, the ding, surf-shop staff who judge you
- surfing vs real life: the job, the girlfriend, the boss, the call "are you coming in today?"
- exaggeration: "it was double overhead" (it was knee high), the never-ending story of the one wave
- never hoot yourself; you hoot others
- surfers vs bodyboarders vs longboarders vs SUP: tribes

**The recipe:** a real surf moment (love or pain) → push it one step further than reality → then another step → payoff that a surfer would quote. The audience must think "that's SO true" before they think "that's insane".

## 2. Timing (the most important craft)
- **Set-up → beat → punchline → hold.** The beat (0.5–1.2 s of silence, a face, nothing moving) lets the viewer build an expectation; the punchline breaks it; the hold (≥0.8 s on a face) gives room to laugh. Comedy writing calls the silent pause before the punchline a beat, the length of a breath or a blink.
- **The machine now does this by default** (make.py): 0.38 s before every reply, 1.1 s before every line starting with "...", at least 0.75 s after the last line of each shot. Use `beat: 1.4` on a line for a longer, painful pause.
- **Awkward silence can be the joke:** a long hold on two faces where nobody says anything (2 s+), then one word.
- **Reaction shot as punchline:** cut to the face of the person who just understood. Hold it. Often funnier than any line.
- **Punchline word last:** "He is not my board. He is my WIFE." not "My wife is what he is."
- **Rule of three:** normal, normal, twist. Escalate each time; the third must be the biggest.
- **No sounds as lines:** never "Mm", "Hmm", "Haha", "Uh". The voices can't act them; use a silent face, a sound effect or a look (preview flags them).
- **A laugh or twist every 8–10 seconds**, and a turn at ~20 s.
- **Button:** one tiny last joke after the payoff, ideally a callback.

## 3. Checklist before writing a script
1. Which real surf moment is this? (from the lists above)
2. What does the hero want, and what is in the way?
3. Three escalations: write them, then make each bigger.
4. Where is the low point / the turn (~20 s)?
5. The payoff and the button.
6. Mark every beat. Read it aloud with the pauses. Cut every word that isn't needed.
7. First frame: does it show the situation without reading?

## Lessons from the reviewer (20 Dec)
- Every payoff needs a reaction from the person it hurts (a silent face or one line), and the film ends on a laugh, not on a sweet line. Shark Lessons: the shark surfs, nobody reacts, it ends soft.
- Nothing important in the bottom fifth of the picture: Instagram's caption and buttons cover it (the end tag now sits in the upper third and only appears if a film sets `tag`).
- The bridge from the low point to the payoff is one picture, not a conversation.
- Never show the payoff in the hook: the hook asks the question, the end answers it.

## What bau.ronny does (looked up 20 Dec 2026, YouTube @bau_ronny: 22 shorts, every one 100K-320K views; TikTok 42.6K followers, 650K likes)
Top shorts by views: "Material stellt der Kunde" 318K, "Wer billig kauft..." 284K, "Kunde will mithelfen, damit's günstiger wird" 274K, "Mein Schwager holt die Erde ab" 261K, "Samstag wird schwarz gemacht" 227K, "Die betriebliche Weihnachtsfeier" 219K, "Wer hat dit verbrochen?" 215K, "Der Nachbar weiß alles besser" 208K. Weakest: "Der tut nix" 106K, "Abjebunden" 114K.
1. **Every hit is one well-known annoying type from the trade's daily life:** the customer who wants to help so it gets cheaper, the customer who supplies the material, the brother-in-law with a small trailer, the neighbour who knows better, the boss's cheap buys. Every tradesperson has met exactly this person, so they send it to colleagues ("this is our customer"). Nothing random, nothing fantasy.
2. **A fixed duo with fixed roles:** Ronny (boss, excavator, cigarette) and Micha (coffee, questions). Micha asks the naive question, Ronny answers deadpan. The customer/neighbour is the antagonist of the day.
3. **The title is the situation in plain words**, written big into the first frame ("WER BILLIG KAUFT...", "MEIN SCHWAGER HOLT DIE ERDE AB"). The thumbnail shows the punchline quote in quotation marks ("Meiner darf 750 Kilo.").
4. **Dialect one-liners, dry and short.** Nobody explains the joke.
5. **Numbered episodes and parts** ("Folge 7", "Eigenleistung Teil 2"), steady output, the same look every time.

**For us (surf):** our hits should be the surf world's annoying types, seen by Brody (talker) and Gary (deadpan): the kook who explains surfing to you, the tourist asking about sharks, the guy who drops in and says "sorry, didn't see you", the friend who wants "just one easy wave", the dad who surfed in 1987, the surf-school instructor with 40 kids in the impact zone, the guy on a rental who asks for the "barrel board", the girlfriend "only 30 minutes", the exaggerator ("it was double overhead"). Title = the type in plain words in the first frame; one quotable dry line as the punchline.
