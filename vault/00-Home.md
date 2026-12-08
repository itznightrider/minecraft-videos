# CPVP Network Video Factory — Home

Welcome to the **CPVP Network** (`cpvpnetwork.net`, Bedrock Port `19132`) automated short-form video vault! Open this `vault/` folder in **Obsidian** to browse viral research, hooks, editing craft, footage reuse indexes, and blueprints—or let your AI agent load the `minecraft-creator` and `cpvp-ad-factory` skills.

---

## 1. Viral Research & Psychology
- [[13-Viral-Minecraft-Shorts-Anatomy]] — TikTok/Shorts algorithm gatekeepers, DonutSMP/Crystal PvP/Console teardowns & anti-AI-slop rules
- [[14-Hook-Psychology-and-Retention]] — 3-Layer Hook Rule, 30+ solo-filmable hooks, seamless loops & save/share engineering
- [[18-Algorithm-Metrics-and-Iteration]] — Metric-to-fix diagnostic matrix (hold rate, dips, completion, saves/shares, server joins)
- [[07-TikTok-Reference-Brief]] — Local benchmark ad teardowns & 6-criterion Viral Scorecard

## 2. Creative & Editing Craft
- [[15-Viral-Editing-and-Pacing-Craft]] — Beat cut cadences, 3-tier audio + pre-lapped SFX + Impact Silence, typography & safe zones
- [[16-Story-Archetypes-and-Formats]] — 10 repeatable solo-filmable viral video formats (most buildable 100% from reused footage)
- [[03-Viral-Hooks-and-Scripts]] — Core CPVP Network starter script templates
- [[04-Flashback-Shot-Recipes]] — 9:16 vertical camera paths, shader settings, and highlight scanning

## 3. Production & Footage Systems
- [[17-Footage-Library-and-Reuse]] — **Reuse-First policy**, 5 pro remix techniques, and accumulated clip catalog
- [[10-Lessons-Learned]] — Solo-only rule, zero-pulsating rule, VoiceStudio `"The Neighbor"`, hands-free configs & swarm SOP
- [[01-Quick-Start]] — Friend onboarding: clone -> `setup.ps1` -> Prism Launcher -> render
- [[02-Server-Brand-Guide]] — CPVP Network IP, port, colors, and how to swap branding for another server
- [[05-Multi-Instance-Scaling]] — Running 2–4 Prism Launcher instances + parallel AI subagents

## 4. Video Blueprints & Reviews
- [[06-Production-Log]] — Tracker for all rendered ads and review scores
- [[08-Video-01-Script-and-Shotlist]] — Video 01 (*Zero-Grind Crystal PvP*) storyboard & 8-shot solo recipes
- [[09-Video-01-Review]] — Video 01 Pass 1 vs Pass 2 viral review (`53.0/60` APPROVED)
- [[11-Video-02-Script-and-Shotlist]] — Video 02 (`@itznightrider` Reference-Match Overhaul) blueprint
- [[12-Video-02-Review]] — Video 02 Pass 3 `"The Neighbor"` review (`56.5/60` APPROVED)

---

## Core Commands
```powershell
# 0. Check & pull repo updates cleanly (never overwrites footage/audio/out/mods)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 1. Check accumulated reusable footage BEFORE filming anything new
node scripts/catalog-footage.mjs

# 2. Generate SFX (including riser & bassdrop) & 128 BPM background music
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs

# 3. Synthesize VO + exact word timings (VoiceStudio "The Neighbor" default)
node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>

# 4. Render vertical 1080x1920 ad (Windows ANGLE flag required)
npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle
```
