# CLAUDE.md — Claude Code / Desktop Instructions

Follow `UPDATES.md`, `AGENTS.md`, `vault/10-Lessons-Learned.md`, and read `.agents/skills/minecraft-creator/SKILL.md` + `.agents/skills/cpvp-ad-factory/SKILL.md` before starting any Minecraft ad production task.

Core rules:
- **Check Updates First:** Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check` then `.\scripts\sync-updates.ps1` to pull only important updates (skills, vault, rules, scripts, `src/`, `public/fonts/`) without touching local footage/audio/out.
- **Solo-Only Filming + Live GUI Capture:** Every shot must be 100% solo-filmable. Use Flashback Director for smooth 3D world B-roll and OBS (`scripts/obs-record.mjs`) + `scripts/mc-mouse.mjs` via `scripts/start-factory.ps1` for live chest GUIs & mouse hovers.
- **Reference Audio & Render Standard:** `16–22s` vertical `1080×1920 @ 60fps`, zero pulsating (`beatPulse = false`, `exitZoom = false`), `--engine gemini-live` (`GEMINI_API_KEY` in `.env`), BGM at `0.12–0.15`, punchy SFX at `0.34–0.52`, `-16` to `-17 dB` mean loudness, bundled `Montserrat` captions, `ReferenceVfx.tsx` + `SmoothTransition.tsx`.

Quick commands:
- Check/sync important updates: `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1`
- First-time setup (FFmpeg, Prism, OBS, mods, skills, SFX, BGM): `powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1`
- Start live mouse/window bridge + check OBS: `.\scripts\start-factory.ps1`
- Catalog & reuse accumulated footage: `node scripts/catalog-footage.mjs`
- Extract vanilla MC SFX + generate synth SFX & BGM: `node scripts/generate-sfx.mjs; node scripts/extract-mc-sfx.mjs; node scripts/generate-bgm.mjs`
- Generate Voice + Whisper timings: `node scripts/generate-voice.mjs --engine gemini-live --text "..." --out public/audio/video-11`
- Render on Windows: `npx.cmd remotion render Video10Ad out/video-10-final.mp4 --gl=angle`
