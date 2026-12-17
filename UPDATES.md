# AI Updates & Selective Sync Log

**Latest Update ID:** `2026-12-17-v6`

> **For any AI agent (Antigravity, Claude Code, Cursor, Codex) starting on another machine (e.g. your laptop):**
> Run `-Check` first to see what changed without touching local files, then run `sync-updates.ps1` to pull **only important repo updates** (skills, Obsidian vault, AI rules, scripts, Remotion `src/`, `public/fonts/`, `package*.json`) while leaving your local `public/footage/`, `public/audio/`, `out/`, and `mods-26.3/` completely untouched!

```powershell
# 1. Inspect new updates without modifying local files
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check

# 2. Pull ONLY important updates (skills, vault, rules, scripts, src, fonts, package*.json)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 3. Pull ONLY skills + Obsidian vault + AI rules (zero code edits)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -SkillsAndVaultOnly
```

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
