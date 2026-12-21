# START HERE (for the AI assistant)

You are setting up this video factory for the person who just sent you the prompt, then making their first video with them. Follow this file top to bottom. **Where older notes in this repo disagree with this file, this file wins.**

Talk to the user in their language, short and simple. Videos are in English unless they say otherwise. Do as much as you can yourself. Ask only what you cannot find out.

## 0. Get the repo
Needs Windows, Git and Node.js 20+. If one is missing, ask, then install with `winget install --id Git.Git -e` / `winget install --id OpenJS.NodeJS.LTS -e` and open a new shell.

- New: `git clone https://github.com/itznightrider/minecraft-videos.git`, then work inside that folder.
- Already cloned: `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check`, then the same command without `-Check`. Files the user edited are copied to `local/backup-<date>/` before they are overwritten; tell them. If an old copy of the script fails, run `git fetch origin` and `git checkout origin/main -- scripts/sync-updates.ps1`, then try again.

## 1. Ask once, in one message
1. Minecraft account name in Prism Launcher (they need their own Java account).
2. Folder with their songs and sound effects, if they have one.
3. TikTok or YouTube channel, if you should match its style.

Save the answers in `local/` (never uploaded, never overwritten by updates):

`local/factory.json`
```json
{ "instance": "CPVP-26.3-Fabric", "account": "THEIR_NAME", "musicFolder": "" }
```
`local/production-log.md`: their videos, songs already used, feedback, stats. Write here, **not** in `vault/`. The videos and songs listed in `vault/` belong to the repo owner; use them as examples only.

## 2. Install
Tell the user what gets installed (FFmpeg, Prism Launcher, OBS, Minecraft mods, npm packages, optional VoiceStudio) and get a yes. Then:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1 -IncludeVoiceStudio
```
- VoiceStudio is only downloaded to `installers\`; the user runs that installer. It gives exact word times for the captions. Without it the captions still work but are less exact.
- **API key:** copy `.env.example` to `.env`, open it for the user (`notepad .env`) and let them paste their own `GEMINI_API_KEY` (free at https://aistudio.google.com/apikey). **Never ask for the key in chat, never print it, never commit it.** The free tier allows only a few voice requests per minute: generate takes one after another.
- **Minecraft tools:** the repo already has `.mcp.json` for Claude Code (restart it in this folder, approve `mcpfabric` and `flashback-director`). Other apps: use the config that `setup.ps1` prints at the end.

## 3. Minecraft and OBS
1. Prism: create a Fabric instance for Minecraft `26.3` named `CPVP-26.3-Fabric`, copy the JARs from `mods-26.3/` into its `mods` folder, start it once.
2. In `<instance>/minecraft/config/`: `mcpfabric.config.json` with `enableUiControl`, `enableMenuUiControl`, `enableSupervisedControl` = `true`; `flashback/flashback.json` with `automaticallyStart`, `automaticallyFinish` = `true`; `flashback-director-mcp.json` = `{"autoStart": true}`.
3. In game: windowed (`F11`), `F3+P` so it does not pause without focus, GUI scale 3.
4. Run `node scripts/extract-mc-sfx.mjs` again now that the game files exist.
5. OBS: Tools -> WebSocket Server Settings -> on, port `4455`, authentication off or `OBS_WS_PASSWORD` set. Scene `record`, Game Capture source `Minecraft`, 1920x1080, 60 fps.
6. Start everything: `powershell -ExecutionPolicy Bypass -File .\scripts\start-factory.ps1`

**Check before going on:** `npx.cmd tsc --noEmit` is clean, a 3s OBS test clip exists and is not black, and you can read the game state through `mcpfabric`. Tell the user plainly what does not work yet.

## 4. The first video
Read `vault/43` (style), `vault/44` (approved example and AIDA check), `vault/45` (songs and ideas), `vault/46` (improvement loop), `vault/02b-Server-Encyclopedia.md` (server facts) and `vault/10-Lessons-Learned.md`.

1. **Idea:** pitch 3 different ideas, recommend one. Not the same idea as a video already in `vault/06-Production-Log.md` or `local/production-log.md`.
2. **Script:** 55-75 words, 19-22s. Run the AIDA check. Show script and shot list, **wait for a yes**.
3. **Film:** everything solo on one account. Check every server fact live before using it. Real menus with the real mouse (computer use), player large and centred, daylight, new shot about every 1.7s. No Python.
4. **Clean the clips:** re-encode Flashback and OBS clips with `-c:v libx264 -crf 14 -g 30 -bf 0 -pix_fmt yuv420p -r 60`, otherwise Remotion fails with "No frame found at position".
5. **Voice:** hyped and human. `node scripts/generate-voice.mjs --engine gemini --voice "Fenrir" --instruct "genuinely hyped, fast" --text "..." --out public/audio/video-XX`. Cut pauses over 0.2s down to about 0.14s.
6. **Edit:** new `src/config/video-XX.engine.json`; copy the structure of `src/config/video-16.engine.json`. `scripts/examples/build-video-16.mjs` shows how the pauses were cut and every shot was tied to a spoken word. Footage, audio and `user-*.wav` sounds of older videos are **not** in the repo: use only files that exist in `public/`.
7. **Render** (close Minecraft and OBS first): `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-XX.engine.json --out out/video-XX-raw.mp4 --draft`, look at frames, fix, then `--final`.
8. **Loudness:** `ffmpeg -i raw.mp4 -c:v copy -af "volume=<-16.5 minus measured mean>dB,alimiter=limit=0.83:level=false:attack=1:release=40" -c:a aac -b:a 256k -ar 48000 -movflags +faststart final.mp4`
9. **Check:** `node scripts/analyze-video.mjs <final>` must show 5/5 PASS. Look at frames from every shot. Transcribe the final mix: every key word must still be understood over music and effects.
10. **Deliver:** final MP4, a phone copy under 30 MB, TikTok caption, YouTube title and description. The user listens once and uploads it themselves. Say clearly what you could not check. If you cannot hear audio, say so.

## 5. Style in short
- First second: something happens and a question is open.
- One idea. Show the spoken word literally.
- One white Montserrat word at a time. At most one red bad word and one green good word. Never on top of menu text.
- Logo pop on "CPVP Network". `IP: CPVPNETWORK.NET` and `PORT: 19132` on screen for the last 4s or more.
- No like request, toast, counter or emoji unless the user wants it.
- New song and new format every video. Well-known songs in a promo can get muted; tell the user.
- No unproven claims about real people, no other creators' face cams.

## 6. After every video
Write the review in `local/production-log.md`: three weakest moments, three fixes for next time, one experiment. After about 2 days ask once for a screenshot of the stats.
