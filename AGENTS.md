# AGENTS.md — CPVP Network Video Factory (`cpvpnetwork.net`, Port `19132`)

**First step for every AI session:**
1. Read `UPDATES.md` (and on an existing clone run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check`).
2. Read `vault/10-Lessons-Learned.md` and `vault/06-Production-Log.md`.
3. Load both repo skills: `.agents/skills/minecraft-creator/SKILL.md` and `.agents/skills/cpvp-ad-factory/SKILL.md`.
4. Read `vault/02-Server-Brand-Guide.md` and `vault/02b-Server-Encyclopedia.md` before writing any script so every claim matches real server mechanics (`cpvpnetwork.net:19132`, kit layout editor via right-click, `/sell` paying top player order above `/worth`, `/duel` W/L streaks, `/rtp`, Bamboo Farm).

---

## How to Start With Your AI
Users cloning this repo can paste this into Antigravity, Gemini CLI, Claude Code, or Codex:
> *"Look at this repository (`README.md`, `AGENTS.md`, `UPDATES.md`, `vault/`, `.agents/skills/`). Guide me through setup (`.env`, `scripts/setup.ps1`, Prism Fabric 26.3, OBS WebSocket + `start-factory.ps1`), check what footage is already in `public/footage/`, and help me create a new vertical 60fps CPVP Network video."*

---

## Architecture & Pipeline Standards (`1080×1920 @ 60fps`, `16–22s`)

### 1. Voiceover & Audio Mastering (`scripts/generate-voice.mjs`)
- **Required engine:** `--engine gemini-live` (Gemini 4 Live WebSocket native audio, presets like `Charon`, `Fenrir`, `Puck`, `Aoede`) with `GEMINI_API_KEY` in `.env`. Do **NOT** revert to VoiceStudio or synthetic `"The Neighbor"` unless the user explicitly asks.
- **Mastering:** Gentle `highpass=f=80`, `dynaudnorm`, `alimiter` only — never apply crushing `acompressor` that kills natural breaths.
- **Word Timings:** Generate `.timings.json` via Whisper (`generate-voice.mjs`) so `WordCaptions.tsx` locks onto exact spoken frames.
- **SFX & BGM Mixing (Critical for Video 11+):** Keep punchy SFX clearly audible (`0.34–0.52` in Remotion props) over lower BGM (`0.12–0.15`), targeting `-16` to `-17 dB` overall mean loudness in `analyze-video.mjs`. Vanilla MC sounds are extracted via `node scripts/extract-mc-sfx.mjs` alongside synthetic WAVs from `node scripts/generate-sfx.mjs`.

### 2. Filming: Flashback Director + Live OBS / Desktop Mouse Bridge
- **Solo-Only Rule:** Every shot must be filmable solo on one account — never script fake multi-player Crystal PvP duels requiring another opponent.
- **Reuse-First Rule:** Run `node scripts/catalog-footage.mjs` before filming; reuse/trim good clips from `public/footage/`.
- **Flashback Director (`director_*`):** Use **only** for smooth 3D world B-roll and hero flythroughs (`CHANGE_ASPECT_RATIO` / `ASPECT_9_16` supported in keyframe sweeps). Set `automaticallyStart=true` & `automaticallyFinish=true` in `flashback.json`.
- **Live GUI & Hover Capture (`obs-record.mjs` + `mc-mouse.mjs`):** Never fake chest GUIs in React! Record real in-game hovering, right-click kit layout editing, `/sell` order execution, and bamboo farming via OBS:
  1. Start `.\scripts\start-factory.ps1` so `scripts/mc-desktop-bridge.py` (`127.0.0.1:8787`) is running and OBS WebSocket (`4455`) is checked.
  2. **Important:** Never run `python scripts/mc-desktop-bridge.py` directly from CLI (it blocks in `ThreadingHTTPServer`); always check `Invoke-RestMethod http://127.0.0.1:8787/health` or launch via `start-factory.ps1`.
  3. The HTTP `/move` & `/click` bridge uses camelCase `containerRows` (`mc-mouse.mjs` translates `--rows` to `containerRows`). Wait ~`2.4s` after closing any UI before opening the next menu so Minecraft fades cleanly.

### 3. Remotion Editing & Reference Style (`src/`)
- **JSON-Driven Engine (Video 11+ Default):** Use `ShortsEngine` (`src/compositions/ShortsEngine.tsx`) driven by `src/config/video-XX.engine.json` (`ShortsEngineProps` in `src/config/shorts-schema.ts`) instead of copying ~600-line `VideoXXAd.tsx` files. Render with `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-XX.engine.json`.
- **Zero Pulsating (`1080×1920 @ 60fps`):** Always set `beatPulse = false` and `exitZoom = false` on video wrappers.
- **Transitions & VFX:** Use `SmoothTransition.tsx` (`whip`, `zoom-punch`, `flash`, `crossfade`) with crisp transition SFX, plus `ReferenceVfx.tsx` (`CenterLogoSmash`, `ImpactFlashOverlay`, `RadialWarpBlurEntry`).
- **Typography & Captions:** Bundled `Montserrat` (`src/config/fonts.ts`), pure white sentence-case centered captions (`WordCaptions.tsx`), crisp subtle drop-shadow/outline. End every ad with `CleanCtaOverlay.tsx` showing `cpvpnetwork.net` + Port `19132` (Java & Bedrock).

### 4. Windows PowerShell 5.1, Speed & Verification Rules
- Use `;` instead of `&&`; invoke `npm.cmd` / `npx.cmd` when `.ps1` shims are blocked.
- **Fast Drafts & Final Renders:** Use `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/<name>.engine.json --draft` for rapid timing previews (`50%` scale, `ultrafast`, `75%` JPEG, tuned concurrency) and `--final --analyze` for full `1080×1920 @ 60fps` output + QA. Optimize raw heavy OBS/Flashback clips with `node scripts/prep-footage.mjs <clip|dir>`.
- **Reference Video Ingestion:** When new reference videos arrive in `vault/references/`, run `node scripts/ingest-reference.mjs <file.mp4>` to generate cut/loudness JSON + a `4×3` contact sheet in `scratch/ref-sheets/`.
- Always verify finished MP4s with `node scripts/analyze-video.mjs out/<name>.mp4` + `ffmpeg` contact sheets inspected visually before shipping.
- Keep `.env`, `out/*.mp4`, `public/footage/*.mp4`, `public/audio/*`, `public/sfx/*.wav`, `scratch/`, and `scripts/__pycache__/` out of Git.
