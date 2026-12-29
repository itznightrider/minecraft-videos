---
name: minecraft-videos
description: Plan, film, voice, edit, render and check vertical Minecraft Shorts/TikToks and long 16:9 documentaries for CPVP Network. Use for every new video, script, hook, song choice or fix in this repo, and for setting the factory up on a new PC.
---

# Minecraft videos for CPVP Network

Talk to the user in their language, short and simple. Videos are in English. Do everything you can yourself.

- **First time on this PC** (no `local/factory.json` or no `node_modules`): follow [setup.md](setup.md).
- **Server facts, commands, prices:** [server.md](server.md). Never invent any. Check each one live before it goes into a script.

## Where things go
Only the factory is in Git. Everything about a single video stays on this PC (gitignored):
- `local/production-log.md`: videos, formats and songs used, feedback, stats, reviews. Create it if missing.
- `local/video-XX/`: script, shot list, build script
- `src/config/video-XX.engine.json`, `public/footage/`, `public/audio/`, `public/sfx/`, `out/`

Update with `git pull`. When the user confirms a new general lesson, add one line here or in `server.md` and replace what it overturns. Do not add new notes files.

## The standard style: Videos 51 and 53-55
The user approved Video 51 v3 on 2026-12-27 and Videos 53-55 with the new player camera on 2026-12-28, and wants **only this style** for voice Shorts from now on. The older styles (stories, reverse lists, guessing games, mannequin scenes) are out unless the user asks for one. Where an older rule below disagrees, this section wins. Start every video from [examples/build-server-ad.mjs](../../../examples/build-server-ad.mjs) (edit) and [examples/server-ad-shots.mjs](../../../examples/server-ad-shots.mjs) (camera).

- **Script, about 65 words in 19-21s:** a question every player has ("Which Minecraft server should you actually join in 2027?") -> what most people say and why, fair and true (DonutSMP, thousands online) -> the catch, short and checkable ("you start with nothing") -> "On CPVP Network, you type..." with the exact command and what you get for free -> what you can do right away -> "Join now with this IP." Plain spoken sentences, no gossip phrases, no "that's not even the best part".
- **Picture = the real thing the sentence names, on the real server.** DonutSMP lines are filmed on donutsmp.net (world, tab list, inventory), CPVP lines on CPVP. No mannequins, no staged stand-ins. One idea per shot, 14-16 shots, 0.6-2s each.
- **Player camera:** frontal or from behind at eye height, bright vanilla light. Numbers under "Film".
- **Three ideas that worked:** a price shock ("What does one crystal PvP fight really cost?"), an experiment with a real countdown ("What happens if you blow up a WHOLE PvP arena?"), the long way against the short one ("What is the FASTEST way to get rich?").
- **Rhythm:** hook with the own skin walking to the camera, real menus between world shots, the logo on the server name at about half time with the song's jump on it, one blast, then leaderboard or proof, join shot, blurred card. IP and port stay for the last 4.5s.
- **Effects on their word:** big yellow key word, icon pop-ins, red cross + grey picture on the bad word, green check + level-up on "free", purple flash on the server name, push/spin transitions with click and swoosh.
- **Voice:** Fenrir, hyped, key words in CAPITALS. **Menus:** `smooth-mouse.ps1` or a frozen frame with an engine zoom.
- **Names:** readable on the own leaderboard (user decision), blurred on other servers.
- **What changes each time:** the question, the comparison, the feature shown, the places and the song. Never the same question or the same shots again, otherwise it looks like spam.

## Long documentaries (16:9): Video 57
The user approved "How 1 Item Changed Minecraft PvP Forever" (13:11, 1920x1080, 60 fps) on 2026-12-29 as the style for long videos. The model is TheMisterEpic's info videos: copy the way they are built, never their lines or pictures. Composition `DocVideo`, all options in [DocVideo.tsx](../../../src/compositions/DocVideo.tsx). The rules for Shorts (captions, hyped voice, 20s, effects) do not apply here.

- **Script:** open with something the viewer already knows, then a question, 2-3 teasers, "today we're going to look at". Long connected sentences, full dates, the context before each event, a mild own opinion, short thanks at the end. No punchy one-liners. One claim = one real source; check every number again before the upload.
- **Structure:** intro of about 50s, then 5-9 chapters, each opening with a date title and a fade from black. One dry subscribe line that fits the story early on (2:11, `subscribe`) and again at the end, one server ad of at most 20s after the middle (`/kit` with the Crystal kit, free, Java and Bedrock, IP on screen), about 6s of calm picture at the end for YouTube's end screen.
- **Voice:** Charon (Gemini TTS), "calm, curious documentary YouTuber, natural and conversational, steady brisk pace", about 195 words a minute, not sped up, one file per chapter. No word captions.
- **Picture:** a new one about every 3s, cut on the measured word, always showing exactly what is said ("people still play 1.8" = Hypixel). Mix real YouTube clips, source pages with one line lit (`img` + `rects`), number cards, damage bars, the recipe, own Flashback and first-person shots. Short labels where a beginner would get lost ("1. Obsidian", "2. Crystal", "3. Hit").
- **Real clips first:** muted, own voice over them, `Source: ...` in the picture and the link in the description. Stage only what nobody filmed, label it "Recreation", never in the intro. Foreign clips can still get a copyright claim: tell the user.
- **Blur only insults, slurs and chat.** Never blur the name of a mod, tool, server or source the video talks about: the user saw a blurred mod name and asked why. If a name seems risky, ask before the render. Look at every foreign clip and fan wiki page at full size, first and last frame too (item names, player tags, crossfades of the source).
- **No lag:** set Minecraft's "Reduce FPS when" to Minimized before recording (AFK throttles after a minute without real input) and never play a clip slower than normal.
- **Sound:** calm music of its own per chapter, about 17 dB under the voice, stopped only at 2-3 key moments; whoosh on source pages, quiet hits on cards. Master at -14 LUFS, peak -1.5 dBFS.
- **Thumbnail:** one huge item or character, at most 3 words that add to the title, bright blurred background, white outline, bottom right corner free, still clear at 130 px wide. Make 2-3 different ideas for YouTube's test.
- **Description:** chapters with times, thanks to the channel that inspired it, every clip link, sources, music credits.
- After a change render only the changed shots and join them again, the whole video takes far too long.

## Workflow

### 1. Idea
Read `local/production-log.md`. The style stays, the question, the feature and the song are new every video. Pitch 3 different ideas and recommend one. Take three fixes from the last review plus one experiment, and show them with the script.

**Unique features only.** Ask "does nearly every server have this?" If yes, pick another topic; a good story does not save a basic feature. Rated by the server owner: good are lootdrops, Weekly Meta, `/kit` (always the Crystal kit, never Mace), the free respawn kit. Too basic: `/afk`, Sell Axe. Do not depend on events you have to wait for, unless they are already recorded.

**Would a real player do this, and does it make someone want to join?** Video 26 (revenge on 64 crystals) looked good and still failed here: nobody blows up crystals just to blow them up. Never pick an idea that needs other players (fights, revenge, duels). The goal has to make sense for one player alone.

Being tested (competitor Shorts with 30k-1M views do this, our own numbers are still open): the first sentence is a claim about **the server**, not the player, and the YouTube title tells the same story instead of "The best server".

### 2. Script (about 65 words, 19-21s)
From 15 server ads the user picked as references (2026-12-23): median 16s and 249 words a minute, ours were 22s and 195. Cut every word that adds nothing; the join line is one short sentence. Openings they use: a rule of the server ("This server gives you one month"), a question the viewer can only answer by joining ("Which country is missing?"), a loss everyone knows ("you probably lost a world before"). Never copy their fake news about real players.

**Say only what is always true.** Video 54 first claimed "every fight starts on flat ground", but the arena is reset only now and then, so the voice had to be recorded again. Check every sentence against `server.md` before recording.

Approved scripts (Videos 51 and 54):
> Which Minecraft server should you actually join in 2027? Most people say Donut SMP, because thousands of players are online. But you start with nothing, and have to grind for all your gear. On CPVP Network, you type slash kit, and get full diamond, totems and crystals for free. So you can fight right away, and climb the duel leaderboard. Join now with this IP.

> What happens if you blow up a WHOLE PvP arena? On Donut SMP, the holes just stay there, so you fight between old CRATERS. But on CPVP Network, I took my free kit, and blew up EVERYTHING. Then the chat counts down, five seconds, and BOOM, the arena is brand NEW. So the craters never stay, and you get your FLAT ground back. Join now with this IP.

**AIDA check, any "no" means rewrite:** something happens on frame 0 and a question is open? Does every line make you need the next, with a turn before halfway? Is the reward shown on the player? Are there exact steps, a reason to act now and the IP on screen for 4s+?

Then a shot list with one shot per phrase. **Show script and shot list, wait for a yes.** If filming shows something different, change the script, not the facts.

### 3. Film
Start with `powershell -ExecutionPolicy Bypass -File .\scripts\start-factory.ps1`.

**Picture**
- Solo on one account. No other players needed. A real kill or event found in an old replay is a strong hook (hide the names).
- **Never hunt for a place with `/rtp`** (one at most). Walk a few steps, clear the ground and build a small set there: logs, one light block and a rock wall are enough.
- Show the player in the key moment of the story, not a first-person view.
- Chat lines read badly on a phone: cut the real line out of the recording and pop it in as a 1000 px banner over a world shot (`pixelPop`, `size: 1000`).
- **Player camera (user, 2026-12-28: follow the reference):** straight from the front at eye height or straight from behind, never three-quarter or from below. Hook: camera 3-3.4 blocks in front of the walking player, runs backwards, about 15 degrees down, fov 70, head at 45% of the height. Fight: 4-6 blocks, close to the ground, player and crystal both in the frame. End: 4 blocks behind the player, who runs to the FIGHTING ZONE board. Server: 35-40 degrees down on the plaza, no player close-up. Vanilla light at noon (`time: 6000`), shaders off.
- Player large and centred, about half the frame height, daylight, camera always moving slowly. New shot every 1.0-1.5s, never the same clip or gesture twice, and at least one change of place.
- **Every noun gets its own picture:** show the spoken word literally with a staged gag in the game: items raining, podium, armor appearing in the same framing, a pixel icon popping in. Prefer an acting player facing the camera over another fight.
- **Check the shot list before filming (Video 25 had good numbers and still failed on this):** no menu shot over 1.5s; at least one real action or fight in the first half; no place in more than 2 shots; armor or skin changes at least once and stands out from the background (diamond on snow or grass, never iron on birch); 3-4 objects pop in big on their word (item, number, heart, cross); one thing runs through to the end (scoreboard, countdown, stakes). A topic that mostly lives in menus (prices, `/sell`, `/weeklymeta`) is a side line, not a whole video.
- **Explosions at most twice per video,** and no white cloud filling more than a third of the frame for longer than 0.3s. V23 and V24 were 15-18% white, most references 0-2%. Film them at sunset (`time: 12300`): the blast stands out against the dark sky, on snow in daylight it drowns everything.
- **Weak video, good voice and song?** Keep the sound and swap the pictures. Video 25 went from "weak topic" to approved with 12 of 18 new shots: other armor, more places, two blasts on "BOOM" and "GONE", big numbers. An old replay gives new shots from another angle and time of day without playing again.
- Change the place or background about every 2 shots (spawn, arena, forest, water, night, menu), not one arena for the whole video.
- At most one dark or grey shot; film deaths and mining in sunlight too. No empty flyovers, no two similar menu shots.
- Only show what really happened. Real menus, real sale, real death.

**Menus (OBS + computer use)**
- `node scripts/obs-record.mjs` records, the real mouse moves through computer use, GUI scale 3.
- **The mouse must glide, never snap.** Computer use moves the mouse in steps (only 10-30 new pictures a second, looks laggy, user complaint on Video 51). Film every glide with `powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File scripts/smooth-mouse.ps1 -Path "x,y;x,y" -Ms "600"` (real pixels, `-Drag` for a scrollbar); it reaches 54-60 and keeps the game on top. The first 0.5s of the recording may show other windows, cut it. Never speed up a menu clip. If the mouse rests, freeze one frame and let the engine zoom. Check the clip for jumps.
- When a kit matters: check that `/kit` shows Mode: Crystal, open it, glide, claim, then open the inventory and rest on the item.
- If `get_screen` says `chat`, call `close_screen` before the next command.
- Shift+click does not reach the game: pick the stack up and place it with two clicks. Closing `/sell` sells it.
- `F1` hides the HUD and the "AI has control" banner.
- Run Minecraft windowed or borderless. Exclusive fullscreen freezes computer use and blocks Flashback export.

**World shots (Flashback)**
- Rejoin before the final takes. Travel and takes go in separate recordings; long replays freeze Flashback.
- Clean picture: chat, hotbar and scoreboard off, other players and `minecraft:text_display` hidden (again after every seek), time 1500, weather CLEAR.
- Export all shots in one go: `node scripts/flashback-shots.mjs shots.json 0.5` for a preview, `1` for full quality. `node scripts/flashback-locate.mjs '[[tick,x,y,z]]'` finds the player. Format: first line of each script.
- Find moments fast: log the UTC time while acting and match one jump to its tick; the rest is 20 ticks per second.
- Film motion here. First-person OBS clips of fast falls were choppy (10-20 fps).
- `director_check_path` before exporting. After seeking wait until `director_status` shows the tick.
- Explosions: camera 9-10 blocks away and to the side, otherwise white clouds cover the player. Start about 0.6s before the blast.
- Camera that falls with the player: linear keys every 2 ticks, 1-2 ticks behind the recorded position.
- Throwing the kit away on camera: `drop_slot` for armor 36-39 and offhand 40, then the rest; camera 3-4 blocks in front.
- Use the 15 min kit cooldown: leave the server, film the replay, rejoin.
- The shot for the logo: head below 65% of the frame height.
- **Fights without other players:** stage them in the single-player test world with mannequins, never let the bot attack real players on the server. `summon minecraft:mannequin x y z {Tags:["a"],hide_description:1b,Health:1f,profile:{texture:"entity/player/wide/steve",model:"wide"},equipment:{...}}`. Falling blocks in 26.3 need a plain string: `BlockState:"minecraft:spawner"`.
- The first export after opening a replay has a yellow tint: put a throwaway warm-up shot first in the list.
- Export at even sizes only. Scale 0.375 crashed Minecraft; use 0.5 for previews.
- `get_block` and `raycast` fail on remote servers; `describe_scene.lookingAt` works.

**Always re-encode clips**, otherwise Remotion fails with "No frame found at position":
```bash
ffmpeg -i in.mp4 -c:v libx264 -crf 14 -g 30 -bf 0 -pix_fmt yuv420p -r 60 -an public/footage/vXX-name.mp4
```

### 4. Voice and song
```bash
node scripts/generate-voice.mjs --engine gemini --voice "Fenrir" --instruct "extremely hyped YouTuber, talking very fast, shouting the capital words" --text "..." --out public/audio/video-XX
```
- **One uncut take.** Never splice sentences or cut pauses; ask for a faster delivery instead. Keep `--instruct` to a few words. For a list or guessing game: "very fast, hyped game show host". Fenrir was picked by the user on Video 51 (Puck Live had too little emphasis). Write key words in CAPITALS in the text, that is where the voice hits.
- Write it as spoken: "see pee vee pee Network" ("C P V P" made the voice stop mid-sentence), "slash kit". Fix the caption words afterwards.
- Speed the whole file up by about 1.1x, never more than 1.15x: more makes it flat. Too slow means a new take with "very fast", (`ffmpeg -af atempo=1.1`), check that every word is still understood, then make the word times from that file. One request at a time (free tier).
- Start VoiceStudio first; without it the word times are estimated and drift by up to a second.
- Song: next one from "Song queue" in the log; NCS songs need their credit line in the description. Never used before (check the tables of all batches in the log, not only the queue), no comedy or circus songs, no explicit words. Phonk or trap works. The drop goes on the payoff word. Ask before downloading. Famous songs in a promo can get muted; tell the user.
- **Let the user hear voice and song together before the final render.**
- `node scripts/listen.mjs "question" file-or-url` lets Gemini listen. It is a hint; the user's ear decides.

### 5. Edit
Build `src/config/video-XX.engine.json` for the `ShortsEngine` composition with a small script. [examples/build-server-ad.mjs](../../../examples/build-server-ad.mjs) (Video 54, helpers in `scripts/ad-lib.mjs`) ties every shot and sound to a spoken word, `examples/build-video.mjs` is the older one; [example.engine.json](../../../src/config/example.engine.json) is its result. All options: `src/config/shorts-schema.ts`. The example's footage, audio and song are not in the repo.

- Captions: one white Montserrat word in the middle of the frame (45-55% height, not at 72% like V23 and V24), thick black outline, small pop on each word, natural case. At most one red bad word and one green good word (`captionWordColors`). Never over menu text (`captionShifts`) or the logo (`captionHideWindows`).
- Logo pop on "CPVP Network", over action footage, above the player and never covering them.
- `IP: CPVPNETWORK.NET` and `PORT: 19132` visible for the last 4s+, ending on a blurred card.
- Menus: `framing: "gui-push"` with `guiViews`, framed right from the first frame, tooltips not cut off. Show the window **exactly centred, left-right and up-down**, over a dark blurred background with a slow zoom, caption below it. A tooltip that sticks out to one side gets its own centred shot (cut the window and the tooltip out with `ffmpeg crop` + `overlay`), while the mouse moves to a new item every 0.3-0.5s. As few menu shots as possible, and they must not look alike.
- Numbers that change many times a second (height, clock): `commandLabels` with `plain` and `still`.
- **Effects that carry meaning (approved in Video 24), each tied to a spoken word:** good = big green check (`verdicts`) + green flash + level-up sound; bad = red cross + red flash + buzzer; special moment = short white flash; server name = short purple flash over the whole screen; loss = the shot turns black and white. Flashes cover the whole screen and are gone after 0.1-0.25s (`durationFrames` 6-14, no `edge`); a long glow on the edges looked weak. A list or guessing format gets a `factBoard`.
- **Pop-ins on their word (approved in Video 25):** `pixelPop` for an item icon (size 330-460, above the player's head, time counts from the start of the shot), `commandLabels` with `plain` for big numbers ("+50%", "+$405.00", "?") in green, white or yellow at `topPx` 230-430. A countdown 3-2-1-0 runs on the words before the blast, 0 in red. An icon that gets crossed out needs about 0.2s alone before the cross. Item icons come from your own Minecraft jar (`assets/minecraft/textures/item`) into `public/icons/mc/`.
- **Transitions:** `push-left`, `push-up` or `spin`, same style as exit of one shot and entry of the next, with a button or pressure plate click plus swoosh. `zoom-punch` for payoffs.
- No like request, toast, emoji or badge without a meaning for the story. No pulsing zooms. Never mirror footage with readable text.
- Music about 0.085-0.11 (loud masters need the lower value), lower under key words. Effects only from `public/sfx/even/` (all equally loud; run `node scripts/level-sfx.mjs` after adding a sound) at 0.25-0.42, an explosion on a spoken word at most 0.2. No effect on the first 0.3s of a key word, and no explosion over a line that has nothing to do with it.

### 6. Render and check
Before the final render: draft with `--scale=0.25`, make a picture strip (`ffmpeg -vf "fps=2.5,scale=150:-1,tile=15x3"`) and hold it next to a strip of a good reference. Pace and brightness numbers alone say nothing about whether a video is good.

Close Minecraft and OBS first (ask the user if they are in use).
```bash
node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-XX.engine.json --out out/video-XX-draft.mp4 --draft
```
Faster than a draft: `npx.cmd remotion bundle src/index.ts --out-dir out/bundle`, then stills from that folder (4 in parallel). Only the sound, for a transcript in about 15s: `npx.cmd remotion render ShortsEngine out/mix.mp3 --codec=mp3 --props=<config>`.

Look at frames from every shot, fix, then hand the final render, mastering and checks to the `video-finisher` subagent. Look at its contact sheets yourself. Required: `analyze-video.mjs` all PASS (1080x1920, 60 fps, mean -15 to -17.8 dB; a WARN only about cuts is fine with soft transitions, it does not count them) and every key word understood in the transcript of the **final mix**.

### 7. Deliver and learn
- Give the final MP4, the phone copy under 30 MB, a TikTok caption, a YouTube title and description. Say what you could not check, including that you cannot hear it.
- Post through the built-in browser of the Claude app, not Buffer (user decision 2026-12-25), to TikTok and YouTube Shorts, never Instagram. The user is already signed in to both; if not, ask them to sign in. Short simple title, song credit in both captions, always `#DonutSMP #Viral #MinecraftServer #MinecraftSMP`, YouTube's AI question left unset. Ask how many videos per day and spread them over the day, at least an hour apart.
  - The browser takes files up to 10 MB: make `out/video-XX-web.mp4` with ffmpeg two-pass at about 3400k video + 128k audio for a 20s video.
  - TikTok: `tiktok.com/tiktokstudio/upload`, set the file on the hidden file input, caption, "Zeitplan", time, "Planen". At least 15 minutes ahead. If it asks "Weiter und veröffentlichen?", never click "Jetzt veröffentlichen": cancel and wait until the content check ends. A check that ends with an error does not block "Planen".
  - YouTube: `studio.youtube.com`, upload, title, description, three times "Weiter", then the schedule. Type the time first, then the date (it jumps to tomorrow by itself).
  - Check both lists at the end: every video there, right day, right time.
- Log it in `local/production-log.md`: format, song, three weakest moments with timestamps, three fixes, one experiment.
- After 1-3 days, not earlier, ask once for the stats. Real numbers beat your opinion; one video proves little.

## Faster every time
The user wants each video done quicker. Reuse the scripts here and the build script of the last video instead of working things out again, run independent steps in parallel, and do not wait for rare events.

## Never
- Unproven claims about real people or other servers, other creators' face cams, readable names of players on other servers.
- Asking for, printing or committing API keys.
- Promising a price that came from a one-time player order.
