# AI Updates & Selective Sync Log

**Latest Update ID:** `2026-12-21-v9`

> **For any AI agent (Antigravity, Claude Code, Cursor, Codex) starting on another machine (e.g. your laptop):**
> Run `-Check` first to see what changed without touching local files, then run `sync-updates.ps1` to pull **only important repo updates** (skills, Obsidian vault, AI rules, scripts, Remotion `src/`, `public/fonts/`, `public/icons/`, `package*.json`) while leaving your local `public/footage/`, `public/audio/`, `out/`, and `mods-26.3/` completely untouched!

```powershell
# 1. Inspect new updates without modifying local files
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check

# 2. Pull ONLY important updates (skills, vault, rules, scripts, src, fonts, icons, package*.json)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 3. Pull ONLY skills + Obsidian vault + AI rules (zero code edits)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -SkillsAndVaultOnly
```

---

## [2026-12-21-v9] START-HERE.md, Video 14-16, New Style Standard & Safe Personal Folder

- **`START-HERE.md`:** one guide from zero to first video. Wins over older notes. New install prompt in `README.md` and `AGENTS.md`.
- **New style (approved with Video 16):** story script, player large, daylight, one white Montserrat word, logo pop, IP/port 4s+. No like request, toast or counter by default (`vault/43`, `44`).
- **Song and idea rotation (`vault/45`) and improvement loop (`vault/46`).**
- **`local/`:** own account, music folder and log. Not in Git, never overwritten. `start-factory.ps1` reads `local/factory.json`.
- **Engine:** `captionWordColors`, `captionShifts`, plain command labels, story overlays. Example builder in `scripts/examples/`.
- **No Python:** mouse and menus run through computer use. `mc-desktop-bridge.py`, `mc-mouse.mjs` and `kokoro-tts.py` are gone.
- **`.mcp.json`** for Claude Code, `scripts/audition-voices.mjs` to compare voices.

---

## [2026-12-21-v8] High-Energy `gemini-4-live` Voiceover Default & Energetic Video 13 Re-Sync

### Key New Capabilities & Learnings
- **`scripts/generate-voice.mjs` High-Energy Default:** Switched both `generateWithGeminiLive` and `generateWithGeminiTts` away from relaxed/calm phrasing to **high-energy, punchy, genuinely hyped creator delivery starting immediately on syllable 1** (ideal for `"Stop scrolling!"` Shorts hooks without cheesy radio-announcer tone).
- **Video 13 Re-Voiced & Re-Synced (`src/config/video-13.engine.json`):** Re-recorded `Puck` VO with exclamation-driven hook energy (`18.636s`, tighter punchier pacing) and re-locked all 12 scenes, flashes, `AdvancementToast`, and `clock.png` pop to exact new timestamps.
- Updated `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `vault/10-Lessons-Learned.md`, `vault/39-Video-13-Script-and-Shotlist.md`, `vault/06-Production-Log.md`, and mirrored `.agents/skills/*`.

---

## [2026-12-21-v7] Videos 11–13 Upgrades: `Pixelify Sans`, Advancement Plaques & Larger Toasts, `public/icons/`, `hook-slam` Opener & `F1/F5` Live Playbook

### Key New Capabilities & Learnings
1. **Pixel Captions & Authentic Minecraft Advancement UI (`src/config/fonts.ts`, `WordCaptions.tsx`, `CleanCtaOverlay.tsx`, `ReferenceVfx.tsx`):**
   - Bundled **`PixelifySans.ttf`** (`pixelCaptions: true`) + **`Silkscreen`** (`CPVPMinecraft`), semantic keyword coloring (`red`=danger, `green`=perks/money, `gold`=commands/IP), **`MinecraftAdvancementPlaque`** (`620×124`, zero dark CSS boxes/neon borders), and enlarged **`AdvancementToast`** (`620×124`, `72×72` icon, `23px`/`22–25px` text).
   - Added curated pure-RGBA Minecraft pixel sprite & emoji library (`public/icons/mc/` + `public/icons/mc-emoji/` + `scripts/extract-mc-icons.mjs` + `vault/37-Minecraft-Pixel-Icons-and-Emoji-Library.md`), defaulting standalone `PixelEmojiPop` icons (e.g. `clock.png`) to **`160–168px`**.
2. **Flashy First 5s (`hook-slam`), Reason to Like & Beat-Matched SFX (`SmoothTransition.tsx`, `video-13.engine.json`):**
   - Added non-periodic `enterStyle: "hook-slam"` (`scale 1.28→1.0`, `blur 10→0`, `brightness 1.55→1.0` over `10f`) + boosted Frame-0 white camera flash (`0.78`) + gold/green tint flashes across `0–5s`.
   - Paired a value-tied spoken reason to like (*"Like right now so you don't lose this IP."*) with `"Advancement Made! / Like to save this IP!"`.
   - **SFX Rule:** Never drop loud `mc-explode.wav`/`mc-totem.wav` or abrupt BGM cutouts over unrelated narration (like `"Mace duels"`) — use clean `whoosh.wav` + `mc-orb.wav` bridges. Master final audio with `alimiter=limit=0.83:level=false:attack=1:release=40`.
3. **Player-Centric `F1/F5` Live Footage + Selective Flashback (`vault/39`, `AGENTS.md`, Skills):**
   - Documented `F1` hiding HUD, chat, scoreboard, **and** `mcpfabric`'s `"AI has control"` banner for clean `F5` front-facing live OBS clips (`guiScale: 3`, `guiShiftX: -95` on wide tooltips, `Server Selector` End Crystal fallback, no `flipX` over holograms). Keep Flashback selective for dynamic action/orbit moments rather than sterile empty distant flyovers.
4. **Updated Sync & Instant Friend Prompt (`scripts/sync-updates.ps1`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`):**
   - Added `public/icons` and `remotion.config.ts` to `sync-updates.ps1`, synced `.agents/skills/*` with `vault/36`–`39`, and updated the copy-paste prompt so anyone cloning the repo produces Video 13-level quality immediately.

### Selective Sync Action (For Any Machine / Laptop Running `sync-updates.ps1`)
- Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1` to pull `public/icons/`, `public/fonts/`, updated `src/`, `scripts/`, `vault/36–39`, skills, and AI onboarding docs while keeping local footage, audio, `.env`, and renders untouched.

---

## [2026-12-17-v6] `ShortsEngine`, Fast Draft/HW Render & Footage Optimizer, Reference Ingestion & 8 YouTube Shorts Teardown

### Key New Capabilities & Learnings
1. **JSON-Driven `ShortsEngine` (`src/compositions/ShortsEngine.tsx`, `src/config/shorts-schema.ts`, `src/config/video-10.engine.json`):**
   - Replaced writing new ~600-line `VideoXXAd.tsx` files with one reusable 60fps composition driven purely by `--props=src/config/<name>.engine.json` (retaining `LiveGuiLayer`, `#1/#2/#3` `ReasonBadge`, `TopLogoPop`, `CenterLogoSmash`, `ImpactFlashOverlay`, `RadialWarpBlurEntry`, impact silence ducking, Whisper `WordCaptions`, and `CleanCtaOverlay`).
2. **Faster Remotion Renders & Clip Optimization (`remotion.config.ts`, `scripts/render-fast.mjs`, `scripts/prep-footage.mjs`):**
   - Added hardware-accelerated final rendering (`14M` bitrate + tuned concurrency + `1 GB` `<OffthreadVideo>` cache, `67.0s` verified on Video 10), rapid `--draft` previews, and `h264_nvenc` constant-60fps short-GOP clip optimization (`prep:footage`).
3. **Reference Video & YouTube Shorts Analyzers (`scripts/ingest-reference.mjs`, `scripts/analyze-youtube-refs.mjs`):**
   - Automated `4×3` contact sheets + FFmpeg metrics for local MP4s (`ingest:ref`) and native Gemini video+audio + YouTube credit extraction (`analyze:yt`).
4. **8 YouTube Shorts Teardown (`vault/35-YouTube-Shorts-Reference-Teardown.md`, `vault/22`, `vault/10`, synced skills):**
   - Documented music/BPM patterns (Drake — *Janice STFU* `130 BPM` trap + `115–124 BPM` synth-pop + `95 BPM` chill listicles), SFX hits (cash/emerald pops, Advancement chimes, error buzzes, counter ticks), passive micro-UI VFX, semantic caption coloring, and 2-rival elimination / year-typo hooks.

### Selective Sync Action (For Any Machine / Laptop Running `sync-updates.ps1`)
- Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1` to pull `ShortsEngine`, new scripts, updated vault notes (`vault/35`), and synced skills while keeping local footage, audio, `.env`, and renders untouched.

---

## [2026-12-16-v5] Video 03–10 Pipeline, Gemini 4 Live Audio, OBS/Mouse Kit, ReferenceVfx & Full Onboarding Sync

### Key New Capabilities & Learnings
1. **Gemini 4 Live Voice & Breath-Preserving Mastering (`scripts/generate-voice.mjs`):**
   - Default voice engine switched to `--engine gemini-live` (Gemini 4 Live native WebSocket audio, presets `Charon`/`Fenrir`/`Puck`/`Aoede`) with `GEMINI_API_KEY` from `.env` (`.env.example` template added), plus `gemini-tts` & Edge TTS fallbacks.
   - Switched to clean breath-preserving mastering (`highpass=f=80`, `dynaudnorm`, `alimiter`) + Whisper word-timestamp alignment.
2. **Live GUI Capture & Windows Desktop Mouse Bridge (`scripts/start-factory.ps1`, `mc-desktop-bridge.py`, `mc-mouse.mjs`, `obs-record.mjs`):**
   - Automated real in-game GUI recording via OBS WebSocket v5 (`4455`, scene `record`, source `Minecraft`) + HTTP desktop mouse bridge (`127.0.0.1:8787`) with `containerRows` slot math and `2.4s` post-close fade timing for real hover tooltips, right-click kit layout editing, and `/sell` order execution.
3. **60fps Reference VFX, Transitions & Loud SFX Mix (`src/components/`, `vault/10-Lessons-Learned.md`):**
   - Upgraded compositions (`Video03Ad`–`Video10Ad`) to `1080×1920 @ 60fps` with `ReferenceVfx.tsx` (`RtpFlash`, `CommandPopup`), `SmoothTransition.tsx` (`whip`, `zoom-punch`, `flash`, `crossfade`), and Flashback `CHANGE_ASPECT_RATIO` / `ASPECT_9_16` camera sweeps.
   - Added `scripts/extract-mc-sfx.mjs` (extracts vanilla totem/explode/orb/netherite/glass sounds to `public/sfx/`) and standardized punchy SFX volumes (`0.34–0.52`) over lower BGM (`0.12–0.15`) for Videos 11+.
4. **One-Command Onboarding & Synced AI Knowledge:**
   - Synced `.agents/skills/*`, `vault/` (Videos 03–10 docs & scripts), `.gitignore` (`scratch/`, `scripts/__pycache__/`), `.env.example`, upgraded `scripts/setup.ps1` (`-SkipObs`, OBS Studio & Python 3 checks, full skill mirroring, `extract-mc-sfx.mjs`), `README.md`, `AGENTS.md`, `GEMINI.md`, and `CLAUDE.md`.

### Selective Sync Action (For Any Machine / Laptop Running `sync-updates.ps1`)
- Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1` to pull updated `src/`, `scripts/`, `vault/`, `.agents/skills/`, `.env.example`, and AI onboarding docs while keeping local footage, audio, `.env`, and renders intact.

---

## [2026-12-08-v4] Empirical FFmpeg Benchmarks, Creator Case Studies, Anti-Ad Copywriting, Video Analyzer & Multi-Mood BGM

### Key New Capabilities & Learnings
1. **Empirical Benchmark Teardown & Video Analyzer (`vault/19`, `scripts/analyze-video.mjs`):**
   - Measured all 4 reference ads (`-16.8` to `-17.2 dB` mean, `-1.4` to `-2.7 dB` peak, `60fps`, `10.7–17.8 Mbps`, acceleration curve cuts `1.5–2.2s -> 0.6–1.3s`) vs our `video-01` & `video-02`.
   - Added `node scripts/analyze-video.mjs <file.mp4>` (`npm.cmd run analyze`) to audit resolution, `9:16` framing, loudness, scene-cut gaps, and trailing silence automatically before shipping.
2. **Creator Case Studies & Anti-Ad Copywriting (`vault/20`, `vault/21`, `vault/23`):**
   - Codified transferable solo tactics from Camman18 (Single-Idea Rule, *"You"* hooks, zero-tail cuts), DrDonutt/DonutSMP, Wemmbu/Marlowww, Console Port `19132` Save-Bait, and `@itznightrider`, plus banned ad clichés, phonetic VoiceStudio phrasing, pinned-comment IP funnels, and reused-footage A/B tests.
3. **Multi-Mood BGM Synthesis (`scripts/generate-bgm.mjs`, `vault/22`):**
   - Added `--mood hype` (`bgm-128.mp3`), `--mood upbeat` (`bgm-upbeat.mp3`, `122 BPM` F-major bouncy pop-synth for tutorials/tier lists), `--mood chill` (`bgm-chill.mp3`, `104 BPM` for POV/story arcs), and `--all`.
4. **Updated Skills (`minecraft-creator` & `cpvp-ad-factory`):**
   - Integrated Single-Idea Rule, Anti-Ad Filter, Acceleration Curve pacing, multi-mood BGM, and mandatory `analyze-video.mjs` QA gate.

---

## [2026-12-08-v3] `minecraft-creator` Skill, Viral Shorts Vault (`13`–`18`), Footage Reuse System & Editing Upgrades

### Key New Capabilities & Rules
1. **New `minecraft-creator` Skill (`.agents/skills/minecraft-creator/SKILL.md`):**
   - Master creator/editor skill covering TikTok & YouTube Shorts retention psychology, the 3-Layer Hook Rule, seamless loops, save/share triggers, cut cadence, 3-tier audio + Impact Silence, and analytics iteration.
   - `scripts/sync-updates.ps1` now auto-mirrors **all** skills under `.agents/skills/*` into `~/.gemini/config/skills/*`.
2. **Reuse-First Footage System (`scripts/catalog-footage.mjs`, `vault/17-Footage-Library-and-Reuse.md`):**
   - Run `node scripts/catalog-footage.mjs` (or `npm.cmd run catalog`) before launching Minecraft to inventory existing clips in `public/footage/catalog.json` (gitignored per machine).
   - Remix accumulated clips via new `startFromSec` windows, speed-ramps, `flipX: true` (added to `BackdropLayer.tsx` — only on `canFlipX: true` clips without text/GUIs), `grayscale(1)` contrast, or `SplitComparison`.
3. **Expanded Obsidian Creator Vault (`vault/13`–`18`):**
   - `13-Viral-Minecraft-Shorts-Anatomy.md`: Algorithm gatekeepers & DonutSMP / Crystal PvP / `@itznightrider` / Console tutorial teardowns.
   - `14-Hook-Psychology-and-Retention.md`: 30+ solo-filmable hook templates + seamless loop & save/share engineering.
   - `15-Viral-Editing-and-Pacing-Craft.md`: Beat cut cadences, pre-lapped SFX, Impact Silence, safe zones.
   - `16-Story-Archetypes-and-Formats.md`: 10 repeatable solo-filmable viral formats (9 buildable 100% from reused footage).
   - `17-Footage-Library-and-Reuse.md` & `18-Algorithm-Metrics-and-Iteration.md`: Reuse playbook + post-publish diagnostic matrix.
4. **Remotion Editing & SFX Upgrades:**
   - Added `riser.wav` (for pre-lapping 3–5f before cuts) & `bassdrop.wav` to `scripts/generate-sfx.mjs` and `src/config/brand.ts`.
   - Added `computeBgmVolume` (`SilenceWindow` Impact Silence) to `MotionEffects.tsx`, `flipX`/`objectPosition` to `BackdropLayer.tsx`, plus new `MinecraftChatToast.tsx`, `SplitComparison.tsx`, and `SafeZoneGuide.tsx`.

---

## [2026-12-07-v2] `@itznightrider` Reference Style, VoiceStudio `"The Neighbor"`, Zero Pulse & Selective Sync

### Key New Rules & Learnings
1. **Zero Pulsating / Beat-Zoom Rule (`SceneTransition.tsx`, `IpCtaBanner.tsx`, `Video02Ad.tsx`):**
   - Disabled `beatPulse` (`beatScale`) and `exitZoom` by default in `src/components/SceneTransition.tsx`, removed `beatKick` scale/glow pulsing in `src/components/IpCtaBanner.tsx`, and removed `MicroShake` wobble from `Video02Ad.tsx`.
2. **VoiceStudio Local CLI + `"The Neighbor"` Default (`scripts/generate-voice.mjs`):**
   - Calls local `voicestudio.exe speak` + `voicestudio.exe transcribe --format verbose_json` on CUDA RTX GPU, defaulting to **`"The Neighbor"`** (`id: fba1e89e`, fallback `--language English`) instead of sped-up Edge TTS.
   - Tip: if using a custom cloned voice whose DB language tag is `German` (like `nightrider`), always pass `--language English`.
3. **Bundled `Montserrat` Font & `@itznightrider` Captions (`public/fonts/`, `src/config/fonts.ts`, `WordCaptions.tsx`):**
   - Bundled `Montserrat-Bold.ttf` & `Montserrat-ExtraBold.ttf` (`useBundledFonts()`) so Headless Chrome never falls back to `Arial Black`.
   - Added `WordCaptions` `mode="reference-center"`: pure `#FFFFFF` white, natural sentence case, `0°` straight, uniform `10px #000000` stroke + drop shadow, 1 word dead-center at 50% Y.
4. **Authentic Minecraft In-Game GUIs & Clean Visuals (`MinecraftGuiScene.tsx`, `CleanCtaOverlay.tsx`):**
   - Replaced neon-purple rounded web cards with real live `/shop` & `/kits` chest GUI captures (`mcpfabric` `screenshot`), grayscale-to-color hook contrast, transparent `public/brand/logo.png` over unblurred `/spawn`, and minimal `cpvpnetwork.net` + `Java & Bedrock • Port 19132` CTA.
5. **Windows MCP & Desktop Reliability (`scripts/setup.ps1`, `vault/10-Lessons-Learned.md`):**
   - Install `mcpfabric-mcp-server` globally (`npm.cmd install -g mcpfabric-mcp-server`) and point `mcp_config.json` directly to `C:\Program Files\nodejs\node.exe` instead of `cmd.exe /c npx`.
   - Launch Prism Launcher visibly from your normal Windows desktop (AI shells run on an isolated `exebox-...` desktop).

### Files Added / Updated in This Release
- **AI Sync & Rules:** `UPDATES.md`, `scripts/sync-updates.ps1`, `.agents/skills/cpvp-ad-factory/SKILL.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `README.md`, `.gitignore`
- **Obsidian Vault:** `vault/00-Home.md`, `vault/06-Production-Log.md`, `vault/07-TikTok-Reference-Brief.md`, `vault/10-Lessons-Learned.md`, `vault/11-Video-02-Script-and-Shotlist.md`, `vault/12-Video-02-Review.md`
- **Code, Fonts & Scripts:** `scripts/generate-voice.mjs`, `scripts/setup.ps1`, `public/fonts/Montserrat-{Bold,ExtraBold}.ttf`, `src/config/fonts.ts`, `src/config/video-02-script.json`, `src/Root.tsx`, `src/compositions/Video02Ad.tsx`, `src/components/{BackdropLayer,CleanCtaOverlay,GuiPopupCard,IpCtaBanner,MinecraftGuiScene,MotionEffects,PixelCursor,SceneTransition,WordCaptions}.tsx`
