# CLAUDE.md — Claude Code / Desktop Instructions

Follow `UPDATES.md`, `AGENTS.md`, `vault/10-Lessons-Learned.md`, and read `.agents/skills/minecraft-creator/SKILL.md` + `.agents/skills/cpvp-ad-factory/SKILL.md` before starting any Minecraft ad production task.

Core rules:
- **Check Updates First:** Run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check` then `.\scripts\sync-updates.ps1` to pull only important updates (skills, vault, rules, scripts, `src/`, `public/fonts/`) without touching local footage/audio/out.
- **Solo-Only Filming:** Every shot must be 100% solo-filmable on a single Minecraft account.
- **Reference Audio & Render Standard:** `16–19s` vertical `1080×1920`, zero pulsating (`beatPulse = false`, `exitZoom = false`), VoiceStudio **`"The Neighbor"`** default VO, `128 BPM` BGM, SFX, `-16` to `-17 dB` mean loudness, bundled `Montserrat` captions.

Quick commands:
- Check/sync important updates: `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1`
- Catalog & reuse accumulated footage: `node scripts/catalog-footage.mjs`
- Setup missing binaries/mods: `powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1`
- Generate SFX & BGM: `node scripts/generate-sfx.mjs; node scripts/generate-bgm.mjs`
- Generate Voice + word timings (VoiceStudio `"The Neighbor"` default, or Edge TTS fallback): `node scripts/generate-voice.mjs --text "..." --out public/audio/video-02`
- Render on Windows: `npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle`
