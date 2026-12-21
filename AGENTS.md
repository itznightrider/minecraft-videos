# AGENTS.md — CPVP Network Video Factory (`cpvpnetwork.net`, Port `19132`)

> **Start with `START-HERE.md`.** It holds the current setup, style and workflow (Video 16 standard, 2026-12-21) and overrides anything older below, including pixel captions, toasts, like requests and `F1/F5` rules.

**First step for every AI session:**
1. Read `UPDATES.md` (and on an existing clone run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check`).
2. Read `vault/10-Lessons-Learned.md` and `vault/06-Production-Log.md`.
3. Load both repo skills: `.agents/skills/minecraft-creator/SKILL.md` and `.agents/skills/cpvp-ad-factory/SKILL.md`.
4. Read `vault/02-Server-Brand-Guide.md` and `vault/02b-Server-Encyclopedia.md` before writing any script so every claim matches real server mechanics (`cpvpnetwork.net:19132`, kit layout editor via right-click, `/sell` paying top player order above `/worth`, `/duel` W/L streaks, `/rtp`, Bamboo Farm).

---

## How to Start With Your AI
Paste this into Claude Code, Antigravity, Gemini CLI, Cursor or Codex:

```text
Set up the CPVP Network Minecraft video factory on my PC and make my first video with me.

1. If I don't have it yet, clone https://github.com/itznightrider/minecraft-videos.git and work inside that folder. If I already have it, update it to the latest version without losing my own files.
2. Read START-HERE.md completely and follow it step by step. It wins over older notes in the repo.
3. Do everything you can yourself. Tell me before you install something, and ask me only what you can't find out. Never ask for my API key in the chat: open the .env file and let me paste it there.
4. Test that Minecraft, OBS, voice and rendering work, and tell me honestly if something doesn't.
5. Then show me 3 video ideas and one finished script. Start filming after I say yes.
6. At the end give me the finished video, a TikTok caption and a YouTube title and description. I upload it myself.

Talk to me in my language. The videos are in English.
```

---

## Architecture & Pipeline Standards (`1080×1920 @ 60fps`, `16–22s`)

### 1. Voiceover & Audio Mastering (`scripts/generate-voice.mjs`)
- **Required engine:** `--engine gemini-live` (Gemini 4 Live WebSocket native audio, presets like `Charon`, `Fenrir`, `Puck`, `Aoede`) with `GEMINI_API_KEY` in `.env`. Do **NOT** revert to VoiceStudio or synthetic `"The Neighbor"` unless the user explicitly asks.
- **High-Energy Default Delivery:** `generate-voice.mjs` now defaults to **high-energy, punchy, genuinely hyped creator delivery right from the very first words** (use exclamation-driven hooks like *"Stop scrolling!"* — never flat, sleepy, or monotone).
- **Mastering:** Gentle `highpass=f=80`, `dynaudnorm`, `alimiter` only — never apply crushing `acompressor` that kills natural breaths. Post-render FFmpeg mastering must use `-af "volume=<delta>dB,alimiter=limit=0.83:level=false:attack=1:release=40"` (`level=false` prevents re-normalizing back to `0 dB`).
- **Word Timings:** Generate `.timings.json` via Whisper (`generate-voice.mjs`) so `WordCaptions.tsx` locks onto exact spoken frames.
- **SFX & BGM Mixing:** Keep punchy SFX clearly audible (`0.34–0.52` in Remotion props) over lower BGM (`0.12–0.15`), targeting `-15.0` to `-17.8 dB` mean / `<= -1.0 dB` peak in `analyze-video.mjs`. Vanilla MC sounds are extracted via `node scripts/extract-mc-sfx.mjs` alongside synthetic WAVs from `node scripts/generate-sfx.mjs`. **Match SFX strictly to the spoken beat:** never drop loud `mc-explode.wav`/`mc-totem.wav` or abrupt music cutouts over unrelated lines (like `"Mace duels"`) — use clean `whoosh.wav` + `mc-orb.wav` bridges instead.

### 2. Filming: Selective Flashback Director + Live OBS + Computer Use
- **Solo-Only Rule:** Every shot must be filmable solo on one account — never script fake multi-player Crystal PvP duels requiring another opponent.
- **Reuse-First Rule:** Run `node scripts/catalog-footage.mjs` before filming; reuse/trim good clips from `public/footage/`.
- **Selective Flashback Director (`director_*`):** Flashback is great for dynamic action beats (crystal/totem orbits, unique angles), but **avoid sterile empty distant spawn flyovers** where HUD-free live player clips feel much more alive. Set `automaticallyStart=true` & `automaticallyFinish=true` in `flashback.json`.
- **Player-Centric `F1/F5` Live Footage + GUI Hover Capture (`obs-record.mjs` + computer use):**
  1. Run `.\scripts\start-factory.ps1` (or open the Start menu entry `CPVP Factory`). It starts the Prism instance `CPVP-26.3-Fabric` directly with the account from `local/factory.json`.
  2. Mouse and menus run through **computer use** (Claude) — there is no Python bridge any more. Never start or recreate `mc-desktop-bridge.py` or `mc-mouse.mjs`.
  3. Toggle **`F1`** to hide HUD, chat, scoreboard, **and** `mcpfabric`'s `"AI has control"` banner during `set_movement`. Combine with **`F5` front-facing hero sprints/gear-flexes** and eye-level walks past Spawn NPCs/globes. Never set `flipX: true` over readable world holograms.
  4. Never fake chest GUIs in React! Record real in-game hovering, right-click kit layout editing, `/order`, `/sell`, and `/duel` via OBS (`guiScale: 3`, `guiShiftX: -95` when wide right-side tooltips like `SAVE LAYOUT` appear; wait ~`2.4s` after closing any UI before opening the next menu). If a lobby NPC temporarily reads `Maintenance`, join Survival via the `Server Selector` End Crystal (`row 1 col 4`).

### 3. Remotion Editing & Reference Style (`src/`)
- **JSON-Driven Engine (Video 11+ Default):** Use `ShortsEngine` (`src/compositions/ShortsEngine.tsx`) driven by `src/config/video-XX.engine.json` (`ShortsEngineProps` in `src/config/shorts-schema.ts`) instead of copying ~600-line `VideoXXAd.tsx` files. Render with `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-XX.engine.json`.
- **Flashy First 5s + Reason to Like:** Open Frame 0 with `enterStyle: "hook-slam"` (`scale 1.28→1.0`, `blur 10→0`, `brightness 1.55→1.0`) + boosted white radial `ScreenTintFlash` (`0.78`) + `impactShake` + layered `user-vineboom` + `whoosh` + `user-shutter`, chain gold/green beat flashes across `0–5s`, and include a **value-tied reason to like** (*"Like right now so you don't lose this IP."*) synced with `AdvancementToast` (`"Like to save this IP!"`).
- **Zero Pulsating (`1080×1920 @ 60fps`):** Always keep `beatPulse = false` and `exitZoom = false` on video wrappers (no rhythmic pulsing).
- **Pixel Typography, Advancement UI & Icons:** Set `"pixelCaptions": true` (`Pixelify Sans` via `src/config/fonts.ts`) + `"semanticCaptions": true` (red=danger, green=perks/money, gold=commands/IP). Render callouts/checkmarks/rejections inside `MinecraftAdvancementPlaque` (`620×124`, `Silkscreen` font, pure RGBA sprites from `public/icons/` — zero dark CSS boxes or black icon corners). Default **`AdvancementToast` to `620×124`** (`23px`/`22–25px` `Silkscreen`, `72×72` icon) and standalone **`PixelEmojiPop` icons (e.g. `clock.png`) to `160–168px`**. End every ad with `CleanCtaOverlay.tsx` showing `IP: CPVPNETWORK.NET` + `PORT: 19132` (Java & Bedrock).

### 4. Windows PowerShell 5.1, Speed & Verification Rules
- Use `;` instead of `&&`; invoke `npm.cmd` / `npx.cmd` when `.ps1` shims are blocked.
- **Fast Drafts & Final Renders:** Use `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/<name>.engine.json --draft` for rapid timing previews (`50%` scale, `ultrafast`, `75%` JPEG, tuned concurrency) and `--final --analyze` for full `1080×1920 @ 60fps` output + QA. Optimize raw heavy OBS/Flashback clips with `node scripts/prep-footage.mjs <clip|dir>`.
- **Reference Video Ingestion:** When new reference videos arrive in `vault/references/`, run `node scripts/ingest-reference.mjs <file.mp4>` to generate cut/loudness JSON + a `4×3` contact sheet in `scratch/ref-sheets/`.
- Always verify finished MP4s with `node scripts/analyze-video.mjs out/<name>.mp4` + `ffmpeg` contact sheets inspected visually before shipping.
- Keep `.env`, `out/*.mp4`, `public/footage/*.mp4`, `public/audio/*`, `public/sfx/*.wav`, `scratch/`, and `scripts/__pycache__/` out of Git.
