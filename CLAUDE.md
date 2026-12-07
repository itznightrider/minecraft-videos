# CLAUDE.md — Claude Code / Desktop Instructions

Follow `AGENTS.md` and read `.agents/skills/cpvp-ad-factory/SKILL.md` before starting any Minecraft ad production task.

Quick commands:
- Setup missing binaries/mods: `powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1`
- Generate SFX: `node scripts/generate-sfx.mjs`
- Generate Voice + word timings (VoiceStudio local or Edge TTS fallback): `node scripts/generate-voice.mjs --text "..." --out public/audio/how-to-join`
- Render on Windows: `npx remotion render HowToJoinAd out/cpvp-how-to-join.mp4 --gl=angle`
