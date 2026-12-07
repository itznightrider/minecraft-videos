# CPVP Network Video Factory — Home

Welcome to the **CPVP Network** automated short-form video vault! Open this `vault/` folder in **Obsidian** to browse scripts, shot recipes, reviews, and workflows, or let your AI agent read it directly.

## Map of Content
- [[01-Quick-Start]] — Friend onboarding: clone -> `setup.ps1` -> Prism Launcher -> render
- [[02-Server-Brand-Guide]] — CPVP Network IP, port, colors, and how to swap branding for another server
- [[03-Viral-Hooks-and-Scripts]] — Proven 15–22s ad templates (How-To-Join, Tier List, Zero-to-Hero, Money/ELO Flex)
- [[04-Flashback-Shot-Recipes]] — 9:16 vertical camera paths, shader settings, and highlight scanning
- [[05-Multi-Instance-Scaling]] — Running 2–4 Prism Launcher instances + parallel AI subagents
- [[06-Production-Log]] — Tracker for rendered ads and hooks
- [[07-TikTok-Reference-Brief]] — Benchmark breakdown & 6-criterion Viral Scorecard
- [[08-Video-01-Script-and-Shotlist]] — Zero-Grind Crystal PvP 8-shot solo production blueprint
- [[09-Video-01-Review]] — Pass 1 vs Pass 2 viral review scorecard (`53.0/60` APPROVED)
- [[10-Lessons-Learned]] — Solo-only rule, hands-free configs, camera/audio tuning, and swarm SOP

## Core Commands
```powershell
# 1. One-time friend setup (FFmpeg, Prism Launcher, MC 26.3 mods, npm, SFX + BGM)
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1

# 2. Generate SFX & 128 BPM background music
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs

# 3. Synthesize energetic VO + word timings (VoiceStudio if open, else Edge TTS)
node scripts/generate-voice.mjs --text "..." --out public/audio/video-01 --rate "+24%" --pitch "+2Hz"

# 4. Render vertical 1080x1920 ad (Windows ANGLE flag required)
npx.cmd remotion render Video01Ad out/video-01-final.mp4 --gl=angle
```
