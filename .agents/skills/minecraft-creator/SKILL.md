---
name: minecraft-creator
description: >-
  Master Minecraft TikTok & YouTube Shorts creator, scriptwriter, and viral
  video editor skill. Use when analyzing viral Minecraft videos, designing hooks
  or storyboards, reusing/remixing accumulated footage, directing pro-grade
  Remotion edits/sound design, or auditing ads for maximum retention, saves,
  shares, and server joins.
---

# Minecraft Creator — Viral Shorts & TikTok Mastery

> **Start with `START-HERE.md`.** It holds the current setup, style and workflow (Video 16 standard, 2026-12-21) and overrides anything older below, including pixel captions, toasts, like requests and `F1/F5` rules.

> **Current rule (2026-12-21), overrides anything older below:** No Python. Start with `scripts/start-factory.ps1` (instance `CPVP-26.3-Fabric`, account from `local/factory.json`). Mouse and menus run through **computer use** (Claude) — there is no Python bridge any more. Never start or recreate `mc-desktop-bridge.py` or `mc-mouse.mjs`. `--engine kokoro` is removed. For `--engine gemini`, keep `--instruct` to a few words or empty, use tags like `<laugh>` and `<short pause>` in the text, and compare voices with `node scripts/audition-voices.mjs`.

Use this skill alongside `cpvp-ad-factory` whenever creating, scripting, editing, or reviewing Minecraft short-form videos (`1080×1920`, `30fps` or `60fps` TikTok / YouTube Shorts / Reels).

**Knowledge Base (`vault/`):**
- [02b-Server-Encyclopedia.md](../../../vault/02b-Server-Encyclopedia.md) — Living verified CPVP Network command, GUI, economy, event & capture knowledge base
- [27-Drive-Reference-Videos-Teardown.md](../../../vault/27-Drive-Reference-Videos-Teardown.md) — Empirical & visual teardown of 4 Google Drive CPVP ads (`2.mp4`–`5.mp4`)
- [35-YouTube-Shorts-Reference-Teardown.md](../../../vault/35-YouTube-Shorts-Reference-Teardown.md) — Multimodal teardown of 8 viral YouTube Shorts promos (songs/BPMs, SFX, passive toast/UI VFX, semantic caption colors & solo hooks)
- [37-Minecraft-Pixel-Icons-and-Emoji-Library.md](../../../vault/37-Minecraft-Pixel-Icons-and-Emoji-Library.md) — Vanilla MC 26.3 sprites + 31 curated pixel emojis (`public/icons/mc/` & `mc-emoji/`; use pixelated MC UI frames only, zero memes/Unicode emojis)
- [19-Empirical-Benchmark-Teardown.md](../../../vault/19-Empirical-Benchmark-Teardown.md) — Real FFmpeg/FFprobe cut-cadence & loudness benchmarks
- [20-Creator-Case-Studies-Deep-Dive.md](../../../vault/20-Creator-Case-Studies-Deep-Dive.md) — Camman18, DrDonutt/DonutSMP, Wemmbu/Marlowww, Console & `@itznightrider`
- [21-Scriptwriting-Voice-and-Anti-Ad-Language.md](../../../vault/21-Scriptwriting-Voice-and-Anti-Ad-Language.md) — Anti-ad cliché bans & VoiceStudio phrasing
- [22-Music-Sound-Design-and-Mood-Guide.md](../../../vault/22-Music-Sound-Design-and-Mood-Guide.md) — Multi-mood BGM (`hype`, `upbeat`, `chill`), pre-lapped SFX & Impact Silence
- [13-Viral-Minecraft-Shorts-Anatomy.md](../../../vault/13-Viral-Minecraft-Shorts-Anatomy.md) — Algorithm gatekeepers & anti-AI-slop rules
- [14-Hook-Psychology-and-Retention.md](../../../vault/14-Hook-Psychology-and-Retention.md) — 3-Layer Hook Rule, 30+ hooks, seamless loops, saves/shares
- [15-Viral-Editing-and-Pacing-Craft.md](../../../vault/15-Viral-Editing-and-Pacing-Craft.md) — Cut cadence, 3-tier audio, typography & safe zones
- [16-Story-Archetypes-and-Formats.md](../../../vault/16-Story-Archetypes-and-Formats.md) — 10 solo-filmable viral formats
- [17-Footage-Library-and-Reuse.md](../../../vault/17-Footage-Library-and-Reuse.md) — Reuse-First policy & 5 remix techniques
- [18-Algorithm-Metrics-and-Iteration.md](../../../vault/18-Algorithm-Metrics-and-Iteration.md) — Post-publish analytics diagnostic matrix
- [23-Conversion-Funnel-and-AB-Testing.md](../../../vault/23-Conversion-Funnel-and-AB-Testing.md) — Pinned-comment IP funnel & A/B testing

---

## Step 0 — Sync & Context
On any machine, check for repo updates first without overwriting local media:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
```

---

## Step 1 — Reuse-First Footage Audit (MANDATORY Before Filming)
Never launch Minecraft to re-film clips that already exist.
1. Run:
   ```powershell
   node scripts/catalog-footage.mjs
   ```
2. Inspect `public/footage/catalog.json` and `vault/17-Footage-Library-and-Reuse.md`.
3. Reuse accumulated clips whenever they fit the beat, applying **at least 2 remix techniques** so the video feels completely fresh:
   - Slice a new window (`startFromSec`)
   - Flip speed (`playbackRate`: `1.6x–1.85x` fast action vs `0.25x–0.35x` slow-mo payoff)
   - Horizontal mirror (`flipX: true` on `BackdropLayer` — **ONLY** when `canFlipX: true` / no readable text or GUIs)
   - Color/contrast shift (`filter: "grayscale(1) contrast(1.08)"` for boring-grind hooks vs vibrant shaders)
   - New framing (`zoomFrom`, `objectPosition`, or `SplitComparison`)
4. Only spin up `mcpfabric` + `flashback-director` when the script requires truly missing visuals (and keep every new shot **100% solo-filmable**). Whenever a script teaches a gameplay loop or shows menus (`/kit`, `/rtp`, `/shop`, `/sell`), **require 100% live `60fps` OBS gameplay & GUI recordings** over static PNG screenshots: show the complete real interaction (open GUI -> smooth real mouse hover showing dark-purple tooltip via `mc-mouse.mjs --gui-scale 3` -> click -> live result in `E` inventory, Spawn `RANDOM TELEPORT` globe -> `OVERWORLD`, or `/sell` `+$` payout) and **enforce authentic tool/action fidelity** (hold a **Sword** for `1-tick` Bamboo insta-slicing rather than bare-hand punching; interact with real Spawn props). Encode trimmed OBS clips with `-bf 0 -g 30` and launch `scripts/start-factory.ps1` on the user's desktop for hands-free OBS + mouse bridge access.

---

## Step 2 — Viral Script & Hook Engineering (`15–19s`, `38–50` Words)
1. **Single-Idea Rule (Camman18) & Anti-Ad Language Filter:** Dedicate each video to **one** clear promise; ban corporate clichés (*"Experience the ultimate..."*, *"thriving community"*, *"Hey guys"*). Write in a calm, witty player-to-player tone proven across `vault/27` (`2.mp4`–`5.mp4`): *Story* (`"assumed he dropped 50 bucks"`), *Owner Joke* (`"forgot how to make money"`), *Challenge* (`"bet you can't find..."`), or *Contrarian* (`"have to try to stay broke"`), reusing one clip pool across multiple hook angles.
2. **3-Layer Hook Rule & In-Game Visual Stagecraft (`0.0–1.5s`):** Pair the opening line with an instant **flashy Frame-0 hit** (`enterStyle: "hook-slam"` + white radial flash + `impactShake` + `user-vineboom`/`whoosh`/`user-shutter`) over close-up **`F1` HUD-free `F5` front-facing player sprints/gear-flexes** (use Flashback selectively for dynamic action/orbit moments; avoid sterile empty distant flyovers; `F1` also hides `"AI has control"`), chain gold/green flashes across the first 5 seconds, give a **concrete reason to like** (*"Like right now so you don't lose this IP."* + **`620×124` `"Advancement Made!"` toast** + `mc-levelup`/`mc-orb`), size standalone `PixelEmojiPop` icons (e.g. `clock.png`) around **`160–168px`**, match SFX strictly to the spoken beat (never drop loud `mc-explode.wav` over unrelated lines like `"Mace duels"`), and use physical in-game props/NPC holograms over CSS widgets.
3. **Choose the Algorithm Multiplier:**
   - **Saves:** Step-by-step `Port 19132` Console/Bedrock join guides or verified starter/economy command tips (`/kit`, `/daily`, `/rtp`, `/afk`, `/shardshop`, `/shop` farming loops — never unverified `/warp ffa`, see `vault/02b-Server-Encyclopedia.md`).
   - **Shares:** Duo triggers or chaotic Crystal PvP clutches.
   - **Comments:** `TierListAd` rankings or `Java vs Bedrock` `SplitComparison` debates.
   - **Replays (110%+ Watch):** Seamless-loop scripts where the last word flows directly into word 1 (and cut immediately after final payoff).
4. **High-Energy Spoken Input (`--engine gemini-live` Default, or `gemini` / VoiceStudio):** Deliver **high-energy, punchy, genuinely hyped creator voiceover right from syllable 1** (write exclamation-driven openings like *"Stop scrolling!"*, zero flat/sleepy reads, zero cheesy radio-announcer). `scripts/generate-voice.mjs` now defaults to this high-energy style on `--engine gemini-live --voice "Puck"` (requires `GEMINI_API_KEY`) and `--engine gemini`. Fallbacks: VoiceStudio `omnivoice` (`"GenZ Creator"`). Always write phonetic English (`"C P V P Network"`, `"cpvpnetwork dot net"`, `"port 19132"`), normalize display captions cleanly, and transcribe **post-polish `.mp3`**.

---

## Step 3 — Pro Editing, Acceleration Curve & Sound Craft (Zero AI Slop)
1. **Acceleration Curve Pacing (`vault/19`), Scene Transitions & `<OffthreadVideo>` Smoothness:** Give the hook `1.5–2.3s` to register clearly, **accelerate into `0.8–1.7s` rapid-fire proof bursts** in the middle third, then land on a crisp `~3.4s` minimal CTA (no static frame `> 2.5s` without active UI/motion). ALWAYS use Remotion `<OffthreadVideo>` (NEVER HTML5 `<Video>`) and prefer `playbackRate: 1.0` on 60fps clips so backgrounds never lag or stutter. Mix purposeful **scene-to-scene transitions** (`whip`, `zoom-punch`, `flash` via `SceneTransition`, synced with `whoosh`/`riser`) instead of only bare cuts where flow helps.
2. **Zero Pulsating Rule:** Keep `beatPulse = false` and `exitZoom = false` in `SceneTransition`, no `MicroShake` wobble, and steady CTA glow.
3. **3-Tier Audio + Rich Desktop SFX Layering + Mood Matching + Impact Silence (`vault/22`):**
   - Generate base SFX (`node scripts/generate-sfx.mjs`) and check the user's creator library in `C:\Users\loren\Desktop\Videos\SFX\` (e.g., `Button_Plate Click`, `level-up`, `Minecraft Anvil`, `pop-sfx`, `Riser`, `typing-sound-effect`, `camera shutter`, `Vine Boom`) + `Backround Music\`, converting fitting tracks to `public/sfx/` (`48 kHz`). Use SFX actively across clicks, commands, UI reveals, transitions, and payoffs.
   - Match the mood to the format: `bgm-infraction-rock.mp3` (at its `7.8s` drop) / `bgm-128.mp3` for high-energy/starter guides, `bgm-upbeat.mp3` for economy/tutorials, `bgm-chill.mp3` for POV/story formats.
   - **Pre-lap `riser.wav` / `whoosh.wav` `3–5` frames (`6–10f` at 60fps) BEFORE visual cuts/transitions** and use **`computeBgmVolume`** (`src/components/MotionEffects.tsx`) for `150–250ms` **Impact Silence** right before crystal explosions.
   - Mix to **`-16.0` to `-17.5 dB` mean / `<= -1.0 dB` peak**, ending **`~0.15–0.3s`** after the final spoken word.
4. **Strict Reference Graphics, Live GUI Framing & Tutorial Pacing (`vault/27`):** Keep `~75–85%` clean `60fps` moving gameplay + unclipped live `1920×1080` menu recordings framed with `LiveGuiVideoLayer` (blurred live duplicate `<OffthreadVideo>` backdrop instead of static `MinecraftGuiScene` PNGs), and set `objectPosition: "56%–62% 50%"` on full-bleed `"cover"` clips to hide left-side chat. Give live mouse-driven tutorial beats **`~2–3s`** when viewers need to read hover -> click -> result cleanly. Put the transparent `public/brand/logo.png` on a brief `0.8–1.2s` **top-down birds-eye spawn shot** pausing centered captions (or clear `top: 340, width: 500`), **ALWAYS end every video** by hiding `WordCaptions` (`hideAfterSec`) right when the centered 2-line blur CTA (`IP: CPVPNETWORK.NET` / `PORT: 19132`, `CleanCtaOverlay` `variant="drive-blur"`) enters, and cut tightly with `<= 0.1–0.3s` tail silence for loop replays. Verify with `useBundledFonts()` + `SafeZoneGuide`.

---

## Step 4 — Mandatory Quantitative & Visual Viral Review Gate
1. Run our quantitative FFmpeg/FFprobe audit on every finished render:
   ```powershell
   node scripts/analyze-video.mjs out/<slug>.mp4
   ```
   Confirm `PASS` on Vertical `9:16`, Duration Window (`13–22s`), Loudness (`-15.0` to `-17.8 dB` mean, `<= -1.0 dB` peak), Trailing Silence (`<= 0.50s`), and Cut Cadence.
2. Listen to the voiceover, watch the full rendered MP4 via `read_file`, and extract mid-scene PNG verification frames (`ffmpeg -ss <t> -i out/<slug>.mp4 -frames:v 1 -update 1 <verify.png>`) on tight `~1s` payoff beats (`E` Inventory, `+$` popup) to confirm `startFromSec` alignment visually.
3. Score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` hard floor, `>= 8.5/10` target).
4. Log every render in `vault/06-Production-Log.md` + include the Pinned Comment IP (`vault/23`) when publishing, and iterate via `vault/18-Algorithm-Metrics-and-Iteration.md`.
5. **Compound Knowledge Every Video (MANDATORY):** Before closing out any video, append newly verified `cpvpnetwork.net` commands, GUIs, economy loops, seasonal events, TTS findings, and editing/capture lessons to `vault/02b-Server-Encyclopedia.md` + `vault/10-Lessons-Learned.md`, update both skills, and mirror them globally to `C:\Users\loren\.gemini\config\skills\`.
