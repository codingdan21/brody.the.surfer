# Without Upload-Post: how we get out when we want to (25 Dec 2026)

Owner, 25 Dec, 13:34: "We can keep upload post for now since we pay for a membership there. But please work on a way to be independent of upload post for the future."

**Today:** everything goes through Upload-Post, automatically. Nothing changes until he says so.

## The switch
config.json, `route`: one word per platform, `upload-post`, `vidiq` or `off`. post.py refuses every platform that is not on `upload-post`, vidiq.py only takes the ones on `vidiq`. So a film can never go out both ways. Rehearsed on 25 Dec without posting: 7 days, 11 drafts, switch there and back.

## Way 2: vidIQ (ready)
Already connected to all three accounts, posting costs no credits, up to a year ahead.
1. Change `route`, push. Check that nothing is still waiting at Upload-Post for these days (status.txt).
2. `python3 vidiq.py 7` prints one draft per film: link for vidiq_video_upload, text and settings for vidiq_social_post_draft_create.
3. Show him the week, publish after his yes (one yes for the week).
4. `python3 vidiq.py --done FILM PLATFORM YYYY-MM-DDTHH:MM POSTID` for each one.

| | Upload-Post | vidIQ |
|---|---|---|
| Goes out without anybody | yes | no: Claude lines up a week, he says yes once |
| First comment (Gary's jokes) | automatic | by hand in the app |
| Song from TikTok's library | yes | no: the song has to be in the film |
| Song from Instagram's library | no | no |
| Numbers every day | yes | YouTube free with our own key; Instagram and TikTok cost credits (5 per look, 20 free ones a day) |
| Trial reels | yes | yes |

Not tested yet: a real post to TikTok through vidIQ (Instagram and YouTube worked with the tax film on 23 Dec).

## Way 3: our own line, no service in between (not built)
- **YouTube:** possible. Since 2 Nov 2026 films uploaded by one's own small program are no longer locked to private. Needs from him once: a Google Cloud project and one login. Scheduling and first comments work there.
- **Instagram:** possible for one's own account without Meta's review. Needs from him once: a Meta developer app and one login, renewed about every 60 days. No scheduling: our program has to run at the minute, and GitHub's timers are often hours late, so a better clock is needed too.
- **TikTok:** not possible. Programs that TikTok has not audited may only post privately, and it does not audit programs for personal use. TikTok always needs a service.
Worth it only if vidIQ disappoints: he wants it uncomplicated.

## Looked at and no
- **Composio:** posts to Instagram, no songs, nothing that vidIQ does not have.
- **Agent Reach** (GitHub, asked by him 25 Dec, 13:41): only searches and reads (people, profiles, posts). No posting, no songs. On Instagram "experimental", works with a copy of the browser login, and its own readme recommends a second account because Instagram may restrict accounts that are read automatically. Not on brody.the.surfer.

## The dates (owner, 25 Dec, 13:44: "Membership end on Jan 10")
Until 9 Jan Upload-Post stays the safety net: whatever he has approved at vidIQ is noted with `vidiq.py --done` and pushed BEFORE that morning's timer (8:17 UTC), then post.py leaves it alone; everything else goes out as always.
- **Sun 27 Dec, 17:00:** TikTok test through vidIQ, secret spot film. Draft 7de2431f-d63f-4c48-bd07-4dfe92621294, revision ff2daeca, publication ca446997-e2fb-469b-835c-81237cdaf94d. **Scheduled 25 Dec, 14:02, after his yes, and noted in posted.json.** Check at 17:20.
- **27 Dec, 17:00, first real TikTok through vidIQ: worked.** "There's a secret spot", status completed, link https://www.tiktok.com/@brody.the.surfer/video/7724014816037178663 (still open: he looks whether comments are on and the AI label is there).
- **Sat 2 Jan:** list for 4 to 10 Jan to him, Instagram and TikTok through vidIQ, one yes. (config.json `plan` ends on 6 Jan: fill it in Monday's round.)
- **2 Jan, done:** TikTok through vidIQ worked on 27 Dec, all three accounts are connected and may publish. No drafts for 5 to 9 Jan: Upload-Post is paid until then and also posts the first comments, and the endings may still change (test "follow button"). The list for 10 Jan onward goes to Daniel on 8 Jan (YouTube 10 to 13 Jan is planned, Instagram and TikTok still need films).
- **Fri 8 Jan:** all numbers saved once more (stats.yml), `route` to `vidiq` for all three from 10 Jan, timers of post.yml off, remind him to cancel if it renews by itself. No song from TikTok's library after 9 Jan.
- **From Sun 10 Jan:** everything through vidIQ. Upload-Post's free plan (10 uploads a month, no TikTok, numbers included) may keep the daily numbers of Instagram and YouTube alive: check on 11 Jan.

## Songs without the platforms' libraries (asked by him 25 Dec, 13:45)
The song goes INTO the film, so all three platforms are the same.
- **Thematic** (hellothematic.com): free account, one licence for YouTube, Instagram and TikTok, file to download. 100 points at the start, 30 per song (10 per vote, 5 per daily visit). The licence link must be in every caption. "Trending" means popular on Thematic, not on TikTok; mostly calm vlog songs. Needs his account.
- **Epidemic Sound:** from 9.99 dollars a month (yearly), playlist "Trending on TikTok", no link in the caption. Costs money: his decision.
- **Lickd:** real chart songs from 8 dollars each, made for YouTube; sources disagree about Instagram and TikTok. Not for us.
- **To look only:** vidIQ trending sounds (10 credits). TikTok's public Creative Center shows no songs any more without a login (checked 25 Dec).
- **Real chart songs:** only by hand in the app, film without music.
- **SoundCloud** (asked 25 Dec, 13:56): an API key needs a paid Artist Pro account (since May 2026), and the API terms forbid saving songs; music in a video needs the artist's licence anyway. Possible without API: filter "To use commercially", he downloads by the artist's own button, sends file and link, we check the licence (CC BY or CC0). Little there: "brazilian funk instrumental chill" of the past year gave no result.
