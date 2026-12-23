# Brief: m-spots-short (Wed 23 Dec 2026, consultant)

**Verdict: FILM IT.** Gut, from my own test stills: "There is a man in the coffee." Stills of all shots: `studio/brief-m-spots-short.png`. Rough test code with every shot: `/tmp/m-spots-short-test.js` (a test, not the film). My yes is not the owner's yes: he sees it before it goes out.

**Plot:** Brody and Gary travel to the highest, the cloudiest and the longest wave in the world, and the best one was in Gary's coffee all along.

## 1. Shots
Planned **15.9 s**, measured with the stand-in voices. Limit with the real ones: 17.5 s. Camera = from, to, degrees (tested).

| # | Time | Picture | Words | Sound | Existing | New |
|---|---|---|---|---|---|---|
| 1 | 0.0 to 3.1 | **Nazaré.** The dark 22 m wall fills the width, its edge rises to the right. On top: snow, fir trees, a hut. A ski lift with red chairs runs up the face. In front, a third of the picture high, one red chair, rising slowly: Brody left (surfboard in the ski rack), Gary right (bodyboard, coffee). A skier in yellow comes down behind them. (2.3, 2.3, 5.2), (-2.5, 5.7, -8), 64 | Brody, looking up: "Is that snow?" Gary, looking at us: "Only at the top." | rumble, lift rattling, one swish of skis | wave and colours from `nazare()`, `props.house()` without its sign, pose `sit`, `dude()` | chair, rope, trees, skis, cup |
| 2 | 3.1 to 6.1 | **Cloud 9.** No sea: a white wave of cloud, cloud floor, blue sky. Brody rides it. At 3.4 a fat toy airliner slides in from the right, straight into his wave, as wide as the picture. Gary sits in the cloud, front right, coffee in hand. (-0.4, 1.7, -2.6), (0.1, 1.5, -12), 58 | Brody, arm up: "Hey! My wave!" Gary: "He's a local." | wind, turbine, one seat belt "ding" | `props.wave(3, 60)` tinted white, `w.ride`, `kevin(1)` | airliner, 150 white balls |
| 3 | 6.1 to 7.8 | **Chicama.** Brody rides on the right, nose of the board to the right. Gary sits on his bodyboard, front left. Empty desert on the horizon. Camera does not move: (0.1, 1.35, -4.6), (0, 1, -11.6), 50 | Gary: "Are we there yet?" | water | wave from Pipeline, `w.ride` | |
| 4 | 7.8 to 8.4 | Same picture, hard cut: both with beards to the belly, five houses on the horizon | none | water stops for one beat | `props.beard(.7)` | |
| 5 | 8.4 to 9.9 | Same picture, hard cut: white hair, white beards almost two metres long in the wind. Behind them a holiday resort with a turning Ferris wheel | Brody, ancient: "...Nearly." | faint fairground music | `props.beard(1.9)`, `w.recolor` | houses, wheel |
| 6 | 9.9 to 11.5 | **Your home break.** Flat as a plate. Gary drives a red jet ski at walking pace, coffee in the other hand. On the tow rope behind him: Brody with yellow helmet, orange life vest, both arms up, on a 30 cm ripple. (0.35, 0.8, -3.4), (-0.1, 0.75, -10.4), 55 | Brody, overjoyed: "It's HUGE!" | putt putt | `props.wave(.3, 3.6)`, poses `cheer`, `straddle` | jet ski with seat, helmet, vest, rope |
| 7 | 11.5 to 13.9 | Gary close, cup beside his face, never in front of his mouth. He looks at us, then into the cup. (0, 1.4, -6.7), (-0.12, 1.22, -9.6), 38 | Gary: "My coffee has bigger waves." | idling stops on the last word | jet ski from 6 | |
| 8 | 13.9 to 15.9 | **Into the cup**, it fills the lower half. In it a perfect brown wave with milk foam, and on it, very relaxed, a longboarder: orange bobble hat, moustache, striped shirt, his own tiny coffee. Above him the two giant faces, side by side, staring down. (0, 1.62, -6.75), (0, 1.36, -9), 40, subtitle at 1600 | Longboarder, tired: "Getting crowded." | tiny surf, as if from a cup | `dude()`, `props.beanie()`, `props.wave(.24, .5)` tinted brown | big cup, moustache, shirt |

- **Detail nobody had to do:** Gary has the coffee in every shot, and from the first frame **the tiny orange bobble hat sticks out of it**. Nobody mentions it. We keep quiet for 24 hours; if nobody has found it by then, we answer ourselves: "Second 1."
- **Loop:** last picture a wave with milk foam on top, first picture a wave with snow on top. Hard cut, no closing "sting", no text.
- **No meme sounds.** Music: `epic` in 1 to 5, dead stop, `happy` very quietly in 6 and 7, nothing in 8.
- **Third person** (owner, 22:22): the longboarder with a coffee, taken literally. French, because longboard country is Biarritz and nobody confuses that voice. No Steve, also not in the comments.

## 2. For the producer
1. **Order the 9 lines first.** Tonight 25 lines took 24 minutes on GitHub. New letter **R** in make.py (`CAST`, `CBX_FEEL`), player.js (`INK`), cbx/voices.json: "Male, 55, very strong French accent speaking English, retired longboarder from Biarritz, half asleep, extremely relaxed, slightly offended." Brody in 5: ancient and brittle, acted, not changed by computer.
2. `load()` in player.js drops `tight`, so make.py leaves at least 0.75 s behind every line: the raw film is about 19.4 s. The 15.9 s come from tools/cuts.json.
3. **Chicama is a left:** seen from the beach Brody travels to the right. Otherwise surfers write exactly that.
4. The cup hung upside down in his hand in my first test: rotation x = 2.14.
5. The skier must not come from `extra()`, that is a second Gary with the same hat. Use `dude()`.
6. The resort stays colourful, with the wheel. No two equal grey towers right after a low airliner. No airline name.
7. Weakest thing in my stills: the ripple in 6. Clear white lip, completely in the picture.
8. `nr`: 123 is free.

## 3. Why the old one worked
1. The first frame is one tiny man, one impossible wall and a name every surfer knows, understood before anybody reads or listens.
2. Every spot is one picture with its own colour and hardly any words (19 in 18.8 s), then a hard cut, so there is no moment to leave.
3. After three places where you would die comes yours, the smallest wave with the greatest joy, and there people recognise themselves.

**So this stays:** banner with a real spot, one picture each, hard cuts, dry people, "Your home break" as the turn. **Four spots, not one:** the cut from the impossible to your own beach is the format; a single spot has no turn.

**Correction:** `/tmp/sp1.png` shows the first build (16.6 s, "...Aloha?"). At the hand-over on 20 Dec, 22:03, the file in the repository was the third build: **18.8 s**, slanted wall with jet skis, nine locals on one wave, "...Best seat in the house." `posted.json` says 19 s too. This comes from git, I could not open the post. "...Aloha?" is the joke the owner did not understand.

**How sure:** one film. 2.6 times our second best, not three times, and ordinary on YouTube (1,350 views). Luck is possible.

## 4. Texts, call to action
Tested: **`profile`**, only in the caption and in the YouTube text. The numbers agent wanted it on the last frame too: no, that is the best joke and the loop. The reason is true: at Nazaré Brody once said seven words, "I would like to go home now."

```
"m-spots-short": {
 "cta": "profile",
 "instagram": {"text": "“My coffee has bigger waves.” ☕ Nazaré, second attempt. The first one lasted seven words. It's on our profile.", "comment": "I told him to bring a jacket. (Gary)"},
 "youtube": {"title": "What it's like to surf... with coffee", "text": "Nazaré, Cloud 9, Chicama, and the one you drive to every morning anyway. The first attempt at Nazaré lasted seven words. It's on this channel.", "comment": "“Getting crowded.” Population of the cup: one."}
}
```
Tags: `#nazare #siargao #chicama #homebreak` (the first two are used).
**Share moment:** 11.5, "My coffee has bigger waves.", to the friend who says it is pumping when the forecast says 0.3 m. **Like moment:** the last two seconds; nobody asks.

**When:** Mon 28 Dec, in the place of "the cold ones", which moves to 11 January or later. Two spot films within days look like a template, and this one tests "format or luck" better than the 42 s one. The profile test runs from 28 Dec anyway.

## 5. Doubts and bet
- **It talks more than its brother:** 27 words in 15.9 s, and home has three lines, one per cut. Complex and fast pull against each other here.
- **Weakest third: Cloud 9.** Whoever does not surf gets only the airliner. Over 17.5 s with the real voices it goes out completely; do not shorten the others.
- I heard nothing, and I am no stranger any more. Show shots 1 and 8 to somebody who knows nothing.

| After 7 days | Bet | Old film | Middle film |
|---|---|---|---|
| Instagram shares per 1,000 views | **1.8** | 1.0 | 0.6 |
| Instagram skipped | **20 %** | 19.7 % | 24.9 % |
| YouTube likes per 1,000 views | **6.0** | 5.9 | 4.9 |
| Instagram views (on the side) | **4,500** | 9,454 | about 2,000 |

More than 3,635 views after 42 hours speaks for the format, about 2,000 for luck. 1.8 shares are 8 people here; three more or fewer decide.
