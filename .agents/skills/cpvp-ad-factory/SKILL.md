---
name: cpvp-ad-factory
description: >-
  End-to-end automated pipeline for producing vertical 9:16 Minecraft server
  advertising videos for CPVP Network (cpvpnetwork.net, port 19132) using
  MCP Fabric gameplay capture, Flashback Director MCP cinematography,
  VoiceStudio / Edge TTS voiceovers, FFmpeg BGM/SFX, and Remotion rendering.
---

# CPVP Network Ad Factory (`minecraft-videos`)

> **Start with `START-HERE.md`.** It holds the current setup, style and workflow (Video 16 standard, 2026-12-21) and overrides anything older below, including pixel captions, toasts, like requests and `F1/F5` rules.

> **Current rule (2026-12-21), overrides anything older below:** No Python. Start with `scripts/start-factory.ps1` (instance `CPVP-26.3-Fabric`, account from `local/factory.json`). Mouse and menus run through **computer use** (Claude) — there is no Python bridge any more. Never start or recreate `mc-desktop-bridge.py` or `mc-mouse.mjs`. `--engine kokoro` is removed. For `--engine gemini`, keep `--instruct` to a few words or empty, use tags like `<laugh>` and `<short pause>` in the text, and compare voices with `node scripts/audition-voices.mjs`.

Use this skill whenever the user asks to create, batch-generate, or iterate on short-form Minecraft advertising videos (TikTok / YouTube Shorts / Instagram Reels, `1080×1920`, `30fps` or `60fps`). **Also load the `minecraft-creator` skill** (`.agents/skills/minecraft-creator/SKILL.md`), read **`vault/02b-Server-Encyclopedia.md`** for live verified `cpvpnetwork.net` commands/GUIs, **`vault/35-YouTube-Shorts-Reference-Teardown.md`** for the 8 YouTube Shorts song/SFX/VFX patterns, and **`vault/10-Lessons-Learned.md`**.

## 1. Brand & Workspace
- **Repo Path:** `C:\Users\loren\.gemini\antigravity\scratch\minecraft-videos`
- **Server Name:** `CPVP Network`
- **Java & Bedrock IP:** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork`
- **Brand Assets:** `public/brand/logo.png` and `public/brand/banner.png` (`src/config/brand.ts`)
- **Primary Palette:** `#FF2AEF` (End Crystal magenta), `#C026D3`, `#7E22CE`, `#140624`, `#FACC15` (Gold), `#22C55E` (Green)

## 2. Non-Negotiable Rules (Learned on Video 01 & Video 02)
1. **Check & Pull Updates First (Step 0):** Before starting work on any machine (especially your laptop), check `UPDATES.md` and pull **only important repo updates** (never touches local footage, audio, renders, or mods):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
   ```
2. **Solo-Only Filming Rule:** NEVER write scripts or shotlists requiring other players (no sparring partners, staged 1v1 opponents, or alt accounts). Every shot must be 100% solo-filmable on one account (solo `/kit`, solo obsidian+crystal self-detonation/totem pop, solo flyovers, solo GUIs, ambient spawn players only).
3. **Zero Pulsating Rule:** NEVER apply rhythmic `128 BPM` scale/glow pulsing (`beatPulse`, `beatKick`, `exitZoom`) or `MicroShake` wobble across clips or CTA banners (`SceneTransition` defaults to `beatPulse = false`, `exitZoom = false`).
4. **Hands-Free Minecraft Configs (`<instance>/minecraft/config/`):**
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - Windowed mode (`F11`) + `F3 + P` (**Pause on Lost Focus: OFF**).
   - Launch Prism Launcher visibly from your normal Windows desktop (AI shells run on an isolated `exebox-...` desktop).
   - If MC closes before saving, chunks survive in `flashback/temp/recording/<uuid>/` and recover on relaunch.
5. **Grow the Server Encyclopedia, Vault & Skills Every Video:** Every time you scout `cpvpnetwork.net`, film, or finish a video, record newly verified commands, GUIs, economy loops, seasonal events, TTS findings, and capture quirks in `vault/02b-Server-Encyclopedia.md` + `vault/10-Lessons-Learned.md`, update both skills, and mirror them to `C:\Users\loren\.gemini\config\skills\`.
6. **Mandatory End-Card Rule:** ALWAYS show both `IP: CPVPNETWORK.NET` and `PORT: 19132` clearly at the end of every video (`CleanCtaOverlay` `variant="drive-blur"`, with `WordCaptions` hidden via `hideAfterSec`).

## 3. Production Pipeline (Step-by-Step)

### Step A — Hook & Script (`16–19s` sweet spot, `38–50` words)
Pick or adapt a proven archetype (`vault/02b-Server-Encyclopedia.md`, `vault/03-Viral-Hooks-and-Scripts.md`, `vault/08-Video-01-Script-and-Shotlist.md`, `vault/11-Video-02-Script-and-Shotlist.md`, `vault/28-Video-04-Script-and-Shotlist.md`):
1. **`@itznightrider` Reference-Match Hybrid (`Video02Ad`, `56.5/60`):** Boring-grind grayscale opening (`grayscale(1)`) -> transparent `public/brand/logo.png` over unblurred `/spawn` -> real live `/shop` & `/kits` Minecraft GUIs (`MinecraftGuiScene`) -> 1-frame naked-to-Netherite `/kit` snap -> solo pearl-obsidian-crystal combo & elevated Totem pop -> minimal `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`).
2. **Zero-Grind Crystal PvP (`Video01Ad`, `53.0/60`):** Glowing crystal pre-detonation hook -> `/kit` gear-up -> `/warp ffa` combo -> wide totem-pop shockwave -> `0 -> 2,400 ELO` counter -> `IpCtaBanner`.
3. **How-To-Join (`HowToJoinAd`)**, **Tier List (`TierListAd`)**, **Zero-to-Hero (`ProgressionAd`)**, and **JSON-driven (`CustomScriptAd`)**.

### Step B — Reuse-First Footage Check & Solo Capture (`catalog-footage` / `mcpfabric` + Flashback)
1. **Check Existing Footage First (MANDATORY):** Run `node scripts/catalog-footage.mjs` and check `public/footage/catalog.json` + `vault/17-Footage-Library-and-Reuse.md`. Reuse & remix existing clips (`startFromSec`, `playbackRate`, `flipX`, `grayscale`, `SplitComparison`) whenever they fit the script—only film new clips for missing visuals.
2. When filming new clips, ensure Minecraft 26.3 Fabric is running visibly via Prism Launcher with the 6 JARs from `mods-26.3/` and **MCP: ON**.
3. Use `mcpfabric` to join `cpvpnetwork.net`, call `close_screen` first if `screen: "chat"`, run ONLY live-verified commands (`/kit`, `/daily`, `/rtp`, `/rtp overworld`, `/shop`, `/sell`, `/afk`, `/shardshop`, `/tools`, `/ah`, `/order`, `/advent`, `/spawn` — see `vault/02b-Server-Encyclopedia.md`), navigate chest submenus via `container_transfer({ direction: "take", item: "minecraft:...", count: 1 })`, and **act out complete gameplay loops live** when featured (breaking bamboo, picking up drops, opening `/sell`, and selling).
4. **Live `1920×1080 @ 60fps` OBS + `mc-mouse.mjs` Playbook (Default Over Static PNGs):** When `scripts/start-factory.ps1` is running on the user's desktop (`mc-desktop-bridge.py` filtered to `javaw.exe`/`java.exe` via `_is_java_process`), record gameplay and menus at **full `1920×1080 @ 60fps`** via `node scripts/obs-record.mjs` (skip `--crop-vertical` pre-cropping so chest tooltips never clip; wait `~1s` after `stop` before copying/trimming `hybrid_mp4` from `C:\Users\loren\Videos\` so OBS finishes the `mdat` atom; re-encode trimmed clips with `-bf 0 -g 30` for glitch-free `<OffthreadVideo>` seeking). Read `options.txt` `guiScale` (`guiScale:3`) and ALWAYS pass `--gui-scale 3` plus exact container `--rows` (`Kits`/`Random Teleport` = `--rows 3`; `SELL MENU` = `--rows 5` with `SELL MULTIPLIER` emerald at `--row 4 --col 4`) to `node scripts/mc-mouse.mjs hover-slot` (zero `"AI has control"` banner). Probe `/kit` tooltips with `--click none` before recording to avoid triggering 15-minute cooldowns; wait `2.5s` after any `mcpfabric` movement before starting OBS; walk **backward** (or clear via `/sell`) when using `drop_slot`/`drop_held_item`; and in `/shop` (`BUYING Bamboo`), click `Add 64` (`row 1 col 8`) + `Confirm` (`row 2 col 5`) directly with `mc-mouse.mjs`. For Flashback replay recording (`quicksave: true` in `flashback.json`), keep `showChat: false`, `showHotbar: false`, `showScoreboard: false`, and use `mc-mouse.mjs disconnect` + `mcpfabric` `click_widget("Disconnect")`.

### Step C — Direct & Export 9:16 Shots (`flashback-director`)
1. Load `flashback-director` skill before calling `director_*` tools.
2. Scan highlights (`director_scan_highlights`), validate paths (`director_check_path`), and export `1080×1920 60fps` MP4 clips into `public/footage/`.
3. **Proven Framing Rules:**
   - **Explosion Orbits:** Stay **4.8–5.5 blocks away and +1.2–1.5 blocks elevated** so white blast particles never hide the player or Totem pop.
   - **Hook Timing:** Include `~0.6s` of the glowing End Crystal *before* detonation so the explosion lands right on the spoken hook impact.
   - **Flashy First 5s, Selective Flashback & `F1/F5` Live Footage (`Video 13+`):** Open on Frame 0 with `enterStyle: "hook-slam"` (`scale 1.28→1.0`, `blur 10→0`, `brightness 1.55→1.0`) + white radial `ScreenTintFlash` (`peakOpacity: 0.78`) + `impactShake` + layered `user-vineboom` + `whoosh` + `user-shutter`, followed by gold/green beat flashes in `0–5s` and a spoken **reason to like** (*"Like right now so you don't lose this IP."*) synced with the **`620×124` `AdvancementToast`** (`"Like to save this IP!"`, `72×72` icon, `23px`/`22–25px` `Silkscreen`) + `mc-levelup`/`mc-orb`. Keep standalone `PixelEmojiPop` icons (like `clock.png`) around **`160–168px`** so they read clearly on phones. Prefer **HUD-free `F1` + `F5` front-facing live OBS clips** (`F1` also hides `mcpfabric`'s `"AI has control"` banner!) and eye-level Spawn NPC walks over sterile empty distant Flashback flyovers (keep Flashback selective for dynamic action/orbit moments); never set `flipX: true` over readable world holograms, and use `guiShiftX: -95` on wide right-side tooltips like `SAVE LAYOUT`. **Never drop loud `mc-explode.wav`/`mc-totem.wav` or abrupt BGM cutouts over unrelated narration (like `"Mace duels"`)** — match SFX strictly to the spoken beat (`whoosh` + `mc-orb` for clean bridges). (Pass `-update 1` to FFmpeg `9.1` single-frame PNG extractions, `level=false` on `alimiter=limit=0.83:level=false:attack=1:release=40`, and join Survival via the `Server Selector` End Crystal slot if a lobby NPC temporarily says `Maintenance`.)
   - **Shader Sharpness, Live GUI Framing & Smooth Backgrounds:** Always render background video with Remotion `<OffthreadVideo>` (NEVER `<Video>`) at `playbackRate: 1.0` on `60fps` clips so backgrounds never stutter/lag. Keep gameplay, `/spawn`, and GUI crops sharp (`blurPx: 0`, `dim: 0.08–0.16`). Frame live `1920×1080` menu recordings via `LiveGuiVideoLayer` (`guiScaleWidth: ~2420`, `guiShiftX: -50` to `-75` for unclipped right-side tooltips over a darkened, blurred live duplicate `<OffthreadVideo>`) and full-bleed `"cover"` world/combat clips with `objectPosition: "56%–62% 50%"` to push left-side chat off-screen—never fall back to static PNG chest cards when live capture is possible. Always capture authentic tools/actions (hold a **Sword** for `1-tick` Bamboo insta-slicing, click the Spawn `RANDOM TELEPORT` globe, open `E` inventory after claiming `/kit`) and **in-game visual stagecraft** (`vault/27`). Pop transparent `logo.png` on a dedicated top-down birds-eye spawn beat with captions paused (or `top: 340`), and hide `WordCaptions` (`hideAfterSec`) when the 2-line blur CTA (`CleanCtaOverlay`) appears.

### Step D — Voiceover (`--engine gemini`, or VoiceStudio) + BGM + SFX
1. Generate base SFX & BGM (`node scripts/generate-sfx.mjs` / `generate-bgm.mjs`), and check the user's creator asset folder `C:\Users\loren\Desktop\Videos\` (`SFX\`: `Button_Plate Click`, `level-up`, `Minecraft Anvil`, `pop-sfx`, `Riser`, `typing-sound-effect`, `camera shutter`, `Vine Boom`; `Backround Music\`: e.g. `bgm-infraction-rock.mp3`). Layer sound effects actively across UI clicks, typing/commands, item pickups, transitions, and punchlines.
2. Synthesize **high-energy, punchy creator VO** (explosive scroll-stopping energy right from syllable 1, bright excited inflection — default in `scripts/generate-voice.mjs` for both `gemini-live` and `gemini`, never flat or sleepy, never cheesy radio-announcer) via:
   - **Gemini 4 Live (`gemini-4-live`, DEFAULT, requires `GEMINI_API_KEY` in env or `.env`):**
     ```powershell
     node scripts/generate-voice.mjs --engine gemini-live --voice "Puck" --text "Stop scrolling! ..." --out public/audio/<slug>
     ```
   - **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`, fallback):**
     ```powershell
     node scripts/generate-voice.mjs --engine gemini --voice "Puck" --text "..." --out public/audio/<slug>
     ```
   - **Or local VoiceStudio CLI** (`omnivoice`, **`"GenZ Creator"`** `4dd1ff9f`, `2.4 GB` VRAM, run `voicestudio.exe stop` before render):
     ```powershell
     node scripts/generate-voice.mjs --engine voicestudio --engine-id omnivoice --voice "GenZ Creator" --speed 1.06 --text "..." --out public/audio/<slug>
     ```
   - Never stack generic radio-commercial `--instruct` onto saved profiles, transcribe **post-polish `.mp3`** for exact timestamps, write natural spoken English (`"C P V P Network"`, `"cpvpnetwork dot net"`, `"free Crate Keys"`), and always listen to the `.mp3` via `read_file` before rendering!

### Step E — Compose, Render & Viral Audit
- **Use `ShortsEngine` for Video 11+:** Define scenes cleanly in `src/config/video-XX.engine.json` (`ShortsEngineProps`) instead of cloning 600-line `VideoXXAd.tsx` compositions. For toasts/stamps/metric tooltips/item pops, ONLY pick fitting pixelated Minecraft sprites sparingly from `vault/37-Minecraft-Pixel-Icons-and-Emoji-Library.md` (`public/icons/mc/` & `mc-emoji/`, generating missing 16-bit sprites via `image-generator` when needed) with authentic MC toast/tooltip frames (`CPVPMinecraft` font; pair checkmarks with green `ScreenTintFlash` + XP ding, red X with red flash + buzz; NEVER critique another server unless using real footage from inside it). Optimize heavy raw OBS/Flashback clips once with `node scripts/prep-footage.mjs <clip|dir>`. When new references are dropped into `vault/references/`, run `node scripts/ingest-reference.mjs <file.mp4>` to extract metrics and `4×3` contact sheets.
- Use locally bundled `Montserrat` (`useBundledFonts()` in `src/config/fonts.ts`) so Headless Chrome never falls back to `Arial Black`.
- For `@itznightrider` reference style, set `WordCaptions` `mode="reference-center"`: pure `#FFFFFF` white, natural sentence case, `0°` straight, `10px #000000` stroke, 1 word dead-center (`50%` Y). Keep `bottomOffsetPx: 340` for lower-caption compositions (`Video01Ad`).
- Cut every `1.0–2.2s`, blend intentional non-pulsating scene-to-scene transitions (`whip`, `zoom-punch`, `flash` via `SceneTransition` with `beatPulse: false`, `exitZoom: false`, synced with punchy SFX at `0.34–0.52` clearly above `0.12–0.15` BGM — protect `<= -1.5 dB` peak with BGM ducking or FFmpeg soft-limiting rather than muting SFX), mix audio to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**, and end **`~0.15–0.3s`** after the final word.
- Render fast previews (`--draft`) and QA-verified finals (`--final --analyze`) with `render-fast.mjs` (automatically handles `--gl=angle`, tuned concurrency, and `--props`):
  ```powershell
  node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-11.engine.json --out out/video-11-draft.mp4 --draft
  node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-11.engine.json --out out/video-11-final.mp4 --final --analyze
  ```
  *(Pass `--concurrency=2 --no-hw` if older mixed B-frame clips hit `<OffthreadVideo>` seek errors, or pre-transcode them with `prep-footage.mjs`.)*
- Run quantitative FFmpeg/FFprobe QA and verify tight `~1s` UI beats (`E` Inventory, `+$` popup) with mid-scene PNG extraction before shipping:
  ```powershell
  node scripts/analyze-video.mjs out/video-06-final.mp4
  ffmpeg -ss <beatSec> -i out/video-06-final.mp4 -frames:v 1 -update 1 <verify.png>
  ```
- Inspect the rendered MP4 + audio via `read_file` and score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` on every criterion before shipping).

## 4. Workflow Modes (Direct Single-Agent Default vs Optional `/swarm`)
- **Direct Single-Agent Mode (Preferred for fast iteration):** Execute scripts, TTS, Remotion renders, QA checks, and vault updates directly in one turn without swarm overhead unless the user explicitly invokes `/swarm`.
- **Optional 5-Agent `/swarm` Pipeline** (use strict non-overlapping ownership and `@mention` handoffs):
  - `researcher` *(pin to high-reasoning model)* -> Scouts trends + `cpvpnetwork.net` (`mcpfabric` + `catalog-footage.mjs`), evaluates on fit/autonomous feasibility/uniqueness -> hands off to `scripter`
  - `scripter` -> `vault/XX-...md` + `src/config/...json`
  - `filmer` -> `public/footage/*` (MCP capture + Flashback export)
  - `editor` -> `src/*`, `scripts/*`, `public/audio/*`, `public/sfx/*`, `out/*`
  - `reviewer` -> read-only audit into `vault/XX-...md` (rejects `< 8/10` back to `filmer`/`editor`)

## Style Standard From The Real TikToks (2026-12-21, overrides older style rules here)

Read `vault/43-TikTok-Deep-Analysis-Nightrider-Spruce.md` before writing any script. Short version:

- **Script:** claim with stakes -> "You see..." -> complication -> "and that's not even the worst part" -> "so I found a solution" -> ONE benefit -> IP on screen. 55-75 words. No feature list.
- **Picture:** show the spoken word literally with a staged in-game gag. New shot about every 1.7s, player large and centred, daylight, slow camera move. At most one dark or grey shot.
- **Text:** one white Montserrat word dead centre. One red bad word and one green good word at most. Logo pop on "CPVP Network", then a 2s blurred IP/PORT card.
- **Leave out unless the user asks:** like request, toast, counter, emoji pops, command labels.
- **Never:** unproven claims about real people, or other creators' face cams.
- Show the user script and shotlist and get a yes before filming.
- **AIDA check before showing any script:** action on frame 0 plus an open question; a new turn before halfway; the reward shown on the player; exact join steps with a reason to do it now and the IP visible 4s+. Any "no" = rewrite. Full list in `vault/44-Video-16-Concept.md`.

## New Song + New Format Every Video (user rule, 2026-12-21)
Read `vault/45-Fresh-Ideas-and-Song-Rotation.md` before every script. Never repeat an earlier song or format; bring original ideas. The Video 16 look is a quality base, not a template.

## Improvement Loop (user rule, 2026-12-21)
Read `vault/46-Improvement-Loop.md` before every script: three fixes from the last review plus one experiment, self-review after the render, real stats after posting.
