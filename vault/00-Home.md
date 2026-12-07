# CPVP Network Video Factory — Home

Welcome to the **CPVP Network** automated short-form video vault! Open this `vault/` folder in **Obsidian** to browse scripts, shot recipes, and workflows, or let your AI agent read it directly.

## Map of Content
- [[01-Quick-Start]] — Friend onboarding: clone -> `setup.ps1` -> Prism Launcher -> render
- [[02-Server-Brand-Guide]] — CPVP Network IP, port, colors, and how to swap branding for another server
- [[03-Viral-Hooks-and-Scripts]] — Proven 15–25s ad templates (How-To-Join, Tier List, Zero-to-Hero, Money/ELO Flex)
- [[04-Flashback-Shot-Recipes]] — 9:16 vertical camera paths, shader settings, and highlight scanning
- [[05-Multi-Instance-Scaling]] — Running 2–4 Prism Launcher instances + parallel AI subagents
- [[06-Production-Log]] — Tracker for rendered ads and hooks

## Core Commands
```powershell
# 1. One-time friend setup (FFmpeg, Prism Launcher, MC 26.3 mods, npm, SFX)
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1

# 2. Synthesize voiceover + word timings (VoiceStudio if open, else Edge TTS)
node scripts/generate-voice.mjs --text "..." --out public/audio/how-to-join

# 3. Render vertical 1080x1920 ad (Windows ANGLE flag required)
npx remotion render HowToJoinAd out/cpvp-how-to-join.mp4 --gl=angle
```
