# CLAUDE.md — Claude Code / Desktop Instructions

Follow `AGENTS.md`, `vault/10-Lessons-Learned.md`, and read `.agents/skills/cpvp-ad-factory/SKILL.md` before starting any Minecraft ad production task.

Core rules:
- **Solo-Only Filming:** Every shot must be 100% solo-filmable on a single Minecraft account.
- **Audio & Render Standard:** `17–20s` vertical `1080×1920`, urgent VO (`--rate "+24%" --pitch "+2Hz"`), `128 BPM` BGM, SFX, `-16` to `-17 dB` mean loudness, captions at `bottomOffsetPx: 340`.

Quick commands:
- Setup missing binaries/mods: `powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1`
- Generate SFX & BGM: `node scripts/generate-sfx.mjs; node scripts/generate-bgm.mjs`
- Generate Voice + word timings (VoiceStudio local or Edge TTS fallback): `node scripts/generate-voice.mjs --text "..." --out public/audio/video-01 --rate "+24%" --pitch "+2Hz"`
- Render on Windows: `npx.cmd remotion render Video01Ad out/video-01-final.mp4 --gl=angle`
