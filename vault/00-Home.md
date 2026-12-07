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
- [[10-Lessons-Learned]] — Solo-only rule, hands-free configs, reference-style tuning, VoiceStudio & swarm SOP
- [[11-Video-02-Script-and-Shotlist]] — Video 02 `@itznightrider` Reference-Match 10-beat blueprint
- [[12-Video-02-Review]] — Video 02 Pass 3 (`"The Neighbor"` VoiceStudio VO, `56.5/60` APPROVED)
- **`UPDATES.md` & `scripts/sync-updates.ps1`** — Selective AI sync (check & pull only important skills/vault/code without touching local footage/audio/out)

## Core Commands
```powershell
# 0. Pull ONLY important updates (skills, vault, rules, scripts, src, fonts) on another PC
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 1. One-time friend setup (FFmpeg, Prism Launcher, MC 26.3 mods, npm, SFX + BGM)
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1

# 2. Generate SFX & 128 BPM background music
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs

# 3. Synthesize VO + word timings (VoiceStudio "The Neighbor" default, or Edge TTS fallback)
node scripts/generate-voice.mjs --text "..." --out public/audio/video-02

# 4. Render vertical 1080x1920 ad (Windows ANGLE flag required)
npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle
```
