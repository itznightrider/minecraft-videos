# CLAUDE.md — Claude Code / Desktop Instructions

> **Start with `START-HERE.md`.** It holds the current setup, style and workflow (Video 16 standard, 2026-12-21) and overrides anything older below, including pixel captions, toasts, like requests and `F1/F5` rules.

Follow `UPDATES.md`, `AGENTS.md`, `vault/10-Lessons-Learned.md`, and read `.agents/skills/minecraft-creator/SKILL.md` + `.agents/skills/cpvp-ad-factory/SKILL.md` before starting any Minecraft ad production task.

Core rules:
- **Check Updates First:** Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check` then `.\scripts\sync-updates.ps1` to pull only important updates (skills, vault, rules, scripts, `src/`, `public/fonts/`, `public/icons/`) without touching local footage/audio/out.
- **Solo-Only Filming + `F1/F5` Live Clips + Selective Flashback:** Every shot must be 100% solo-filmable. Use OBS (`scripts/obs-record.mjs`) + **computer use** for mouse and menus (no Python bridge). Start with `scripts/start-factory.ps1`, with the account from `local/factory.json`, for HUD-free `F1/F5` live player clips and real chest GUIs (`guiScale: 3`). Keep Flashback selective for dynamic action/orbit moments (skip sterile empty distant flyovers).
- **Reference Audio & `ShortsEngine` Standard (`Video 11–13+`):** `16–22s` vertical `1080×1920 @ 60fps`, zero rhythmic pulsing (`beatPulse = false`, `exitZoom = false`), **high-energy `--engine gemini-live`** right from syllable 1 (`GEMINI_API_KEY` in `.env`, exclamation-driven hooks), `pixelCaptions: true` (`Pixelify Sans`), `semanticCaptions: true`, `hook-slam` Frame-0 white flash opening (`0.78`), spoken reason-to-like + `620×124` `AdvancementToast`, `MinecraftAdvancementPlaque` (`620×124`, `Silkscreen`, pure RGBA `public/icons/`), `160–168px` `PixelEmojiPop`, BGM `0.12–0.15`, beat-matched SFX `0.34–0.52` (no loud `mc-explode.wav` over non-explosion narration), `-15.0` to `-17.8 dB` mean (`alimiter=limit=0.83:level=false`).

Quick commands:
- Check/sync important updates: `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1`
- First-time setup (FFmpeg, Prism, OBS, mods, skills, SFX, BGM): `powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1`
- Start OBS + Minecraft : `.\scripts\start-factory.ps1`
- Compare voices: `node scripts/audition-voices.mjs` (short `--instruct` or none, never long director's notes)
- Catalog & reuse accumulated footage: `node scripts/catalog-footage.mjs`
- Extract vanilla MC SFX + icons + generate synth SFX & BGM: `node scripts/generate-sfx.mjs; node scripts/extract-mc-sfx.mjs; node scripts/extract-mc-icons.mjs; node scripts/generate-bgm.mjs`
- Generate Voice + Whisper timings: `node scripts/generate-voice.mjs --engine gemini-live --text "..." --out public/audio/video-14`
- Render on Windows: `node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-14.engine.json --out out/video-14-raw.mp4`
