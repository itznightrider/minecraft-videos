# CPVP Network Video Factory — Home

Welcome to the **CPVP Network** (`cpvpnetwork.net`, Bedrock Port `19132`) automated short-form video vault! Open this `vault/` folder in **Obsidian** to browse empirical benchmarks, creator case studies, anti-ad copywriting, editing craft, footage reuse indexes, and blueprints—or let your AI agent load the `minecraft-creator` and `cpvp-ad-factory` skills.

---

## 1. Viral Research, Case Studies & Analytics
- [[35-YouTube-Shorts-Reference-Teardown]] — Multimodal teardown of 8 viral YouTube Shorts references (songs/BPMs, SFX, VFX, captions, hooks & `ShortsEngine` recipes)
- [[27-Drive-Reference-Videos-Teardown]] — Teardown of 4 Google Drive reference videos (`2.mp4`–`5.mp4`) with empirical metrics & editing takeaways
- [[19-Empirical-Benchmark-Teardown]] — Real FFmpeg/FFprobe cut-cadence & loudness teardown of benchmark ads vs our renders
- [[20-Creator-Case-Studies-Deep-Dive]] — Camman18, DrDonutt/DonutSMP, Wemmbu/Marlowww, Console Tutorials & `@itznightrider`
- [[13-Viral-Minecraft-Shorts-Anatomy]] — TikTok/Shorts algorithm gatekeepers & anti-AI-slop standards
- [[14-Hook-Psychology-and-Retention]] — 3-Layer Hook Rule, 30+ solo-filmable hooks, seamless loops & save/share triggers
- [[18-Algorithm-Metrics-and-Iteration]] — Metric-to-fix diagnostic matrix
- [[23-Conversion-Funnel-and-AB-Testing]] — Pinned-comment IP funnel & reused-footage A/B test matrix
- [[07-TikTok-Reference-Brief]] — Local benchmark teardowns & 6-criterion Viral Scorecard

## 2. Scriptwriting, Audio & Editing Craft
- [[21-Scriptwriting-Voice-and-Anti-Ad-Language]] — Anti-ad copywriting bible, cliché bans & VoiceStudio phrasing guide
- [[22-Music-Sound-Design-and-Mood-Guide]] — Multi-mood BGM (`hype`, `upbeat`, `chill`), pre-lapped SFX & Impact Silence
- [[15-Viral-Editing-and-Pacing-Craft]] — Beat cut cadences, 3-tier audio mix, typography & safe zones
- [[16-Story-Archetypes-and-Formats]] — 10 repeatable solo-filmable viral video formats (9 buildable 100% from reused footage)
- [[03-Viral-Hooks-and-Scripts]] — Core CPVP Network starter script templates
- [[04-Flashback-Shot-Recipes]] — 9:16 vertical camera paths, shader settings, and highlight scanning
- [[37-Minecraft-Pixel-Icons-and-Emoji-Library]] — Extracted vanilla MC 26.3 sprites + 31 curated CPVP pixel emojis (`public/icons/mc/` & `mc-emoji/`) and authentic UI frame rules

## 3. Production & Footage Systems
- [[17-Footage-Library-and-Reuse]] — **Reuse-First policy**, 5 pro remix techniques, and accumulated clip catalog
- [[10-Lessons-Learned]] — Solo-only rule, zero-pulsating rule, VoiceStudio `"The Neighbor"`, hands-free configs & swarm SOP
- [[01-Quick-Start]] — Friend onboarding: clone -> `setup.ps1` -> Prism Launcher -> render
- [[02-Server-Brand-Guide]] — CPVP Network IP, port, colors, and how to swap branding for another server
- [[02b-Server-Encyclopedia]] — Living CPVP Network command, GUI, economy, event & capture encyclopedia (updated every video)
- [[05-Multi-Instance-Scaling]] — Running 2–4 Prism Launcher instances + parallel AI subagents

## 4. Video Blueprints & Reviews
- [[06-Production-Log]] — Tracker for all rendered ads and review scores
- [[08-Video-01-Script-and-Shotlist]] — Video 01 (*Zero-Grind Crystal PvP*) storyboard & 8-shot solo recipes
- [[09-Video-01-Review]] — Video 01 Pass 1 vs Pass 2 viral review (`53.0/60` APPROVED)
- [[11-Video-02-Script-and-Shotlist]] — Video 02 (`@itznightrider` Reference-Match Overhaul) blueprint
- [[12-Video-02-Review]] — Video 02 Pass 3 `"The Neighbor"` review (`56.5/60` APPROVED)
- [[24-Video-03-Research-Brief]] — Video 03 concept evaluation & research brief
- [[25-Video-03-Script-and-Shotlist]] — Video 03 AFK Shard economy script & shotlist
- [[26-Video-03-Review]] — Video 03 Pass 3 review & QA scorecard (`<OffthreadVideo>`, `GenZ Creator`)
- [[28-Video-04-Script-and-Shotlist]] — Video 04 (*Most Family-Friendly Server* deadpan 60fps ad) blueprint & QA
- [[29-Video-05-Script-and-Shotlist]] — Video 05 (*Day-1 Starter Guide: `/kit`, `/daily`, `/rtp`, Bamboo Farm* w/ Gemini 3.8 TTS) blueprint & QA
- [[30-Video-06-Script-and-Shotlist]] — Video 06 (*60-Second Secret Money Method: live OBS Bamboo Harvest + `/sell` +`\$1.56K` payout*) blueprint & QA
- [[36-Video-11-Script-and-Shotlist]] — Video 11 (*Best Minecraft Server in 2027?* 2-Rival Elimination Funnel via `ShortsEngine` + `vault/35` VFX/SFX)
- [[37-Minecraft-Pixel-Icons-and-Emoji-Library]] — Curated 16-bit Minecraft pixel emoji whitelist + Gemini `crate-key.png` generation workflow
- [[38-Video-12-Script-and-Shotlist]] — Video 12 (*Never Lose Your Grind When You Die* — 100% live CPVP Network scouted footage + Minecraft Advancement toast + green/red flashes + `5/5 PASS`)

---

## Core Commands
```powershell
# 0. Check & pull repo updates cleanly (never overwrites footage/audio/out/mods)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 1. Check accumulated reusable footage BEFORE filming anything new
node scripts/catalog-footage.mjs

# 2. Generate SFX (including riser & bassdrop) & all 3 BGM moods (hype, upbeat, chill)
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs --all

# 3. Synthesize VO (Gemini 3.8 Flash TTS, local Kokoro-82M free creator voice, or VoiceStudio omnivoice)
node scripts/generate-voice.mjs --engine gemini --voice "Puck" --text "..." --out public/audio/<slug>
node scripts/generate-voice.mjs --engine kokoro --voice "am_michael:0.55,am_puck:0.45" --speed 1.08 --text "..." --out public/audio/<slug>
node scripts/generate-voice.mjs --engine voicestudio --engine-id omnivoice --voice "GenZ Creator" --speed 1.06 --text "..." --out public/audio/<slug>

# 4. Render vertical 1080x1920 ad (Windows ANGLE flag required) & run quantitative QA
npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle
node scripts/analyze-video.mjs out/video-02-final.mp4
```
- [[43-TikTok-Deep-Analysis-Nightrider-Spruce]] — Style standard from 17 real TikToks
- [[44-Video-16-Concept]] — Draft concept
- [[45-Fresh-Ideas-and-Song-Rotation]]
- [[46-Improvement-Loop]]
