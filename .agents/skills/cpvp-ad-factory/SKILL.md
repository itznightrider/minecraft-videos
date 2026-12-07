---
name: cpvp-ad-factory
description: >-
  End-to-end automated pipeline for producing vertical 9:16 Minecraft server
  advertising videos for CPVP Network (cpvpnetwork.net, port 19132) using
  MCP Fabric gameplay capture, Flashback Director MCP cinematography,
  VoiceStudio / Edge TTS voiceovers, FFmpeg SFX, and Remotion rendering.
---

# CPVP Network Ad Factory (`minecraft-videos`)

Use this skill whenever the user asks to create, batch-generate, or iterate on short-form Minecraft advertising videos (TikTok / YouTube Shorts / Instagram Reels, `1080x1920`, `30fps`).

## 1. Brand & Workspace
- **Server Name:** `CPVP Network`
- **Java & Bedrock IP:** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork`
- **Brand Assets:** `public/brand/logo.png` and `public/brand/banner.png` (`src/config/brand.ts`)
- **Primary Palette:** `#FF2AEF` (End Crystal magenta), `#C026D3`, `#7E22CE`, `#140624`

## 2. Production Pipeline (Step-by-Step)

### Step A — Hook & Script (15–25 seconds, 35–55 words)
Pick a proven hook archetype from `vault/03-Viral-Hooks-and-Scripts.md`:
1. **How-To-Join (`HowToJoinAd`)**: Pain hook ("Bored of...") -> Multiplayer/Add Server typing -> mode showcase -> IP CTA.
2. **Tier List (`TierListAd`)**: "Ranking Minecraft PvP servers S to F" -> CPVP highlight -> drag to S-tier -> IP CTA.
3. **Zero-to-Hero Progression (`ProgressionAd`)**: "0 ELO / \$0 start" -> kit/FFA warmup -> counter climb -> IP CTA.
4. **Custom JSON Script (`CustomScriptAd`)**: Data-driven scene list in `src/config/custom-script.json`.

### Step B — Capture Gameplay (`mcpfabric` + Flashback)
1. Ensure Minecraft 26.3 Fabric is running via Prism Launcher with the 6 JARs from `mods-26.3/` and **MCP: ON** toggled in-game.
2. Use `mcpfabric` tools to join `cpvpnetwork.net`, run commands (`/kit`, `/warp ffa`, `/duel`, `/ah`, `/shop`), fight/combo, and trigger Flashback replay recording.
3. Keep HUD/menus clean when capturing inventory/GUI screenshots for `GuiPopupCard` overlays.

### Step C — Direct & Export 9:16 Shots (`flashback-director`)
1. Load the `flashback-director` skill before calling `director_*` tools.
2. Use `director_scan_highlights` to find crystal pops, totems, pearl clutches, and fast movement.
3. Build 9:16 vertical camera paths (`director_create_shot`, `director_check_path` to guarantee zero block clipping).
4. Export 3–5s clips into `public/footage/<clip>.mp4` (1080p60 or 1080x1920).

### Step D — Voiceover + Word Timings + SFX
1. Generate SFX once (or if missing):
   ```powershell
   node scripts/generate-sfx.mjs
   ```
2. Generate voiceover and word-level `.timings.json`:
   ```powershell
   node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>
   ```
   - `--engine auto` (default) uses local **VoiceStudio** (`http://127.0.0.1:3900`) if open, and falls back to free `msedge-tts`.

### Step E — Compose & Render in Remotion
- Reference clips in `public/footage/` via `footageHook`, `footageAction`, `footageOutro` props or `src/config/custom-script.json`.
- Always pass `--gl=angle` on Windows:
  ```powershell
  npx remotion render HowToJoinAd out/cpvp-how-to-join.mp4 --gl=angle
  ```
- Inspect the rendered MP4 (or extracted frames) to confirm captions, logo/banner, and `cpvpnetwork.net` + port `19132` are sharp and unclipped.

## 3. Scaling to 4 Parallel Instances (~15 min/video)
See `vault/05-Multi-Instance-Scaling.md` for running 2–4 Prism Launcher instances simultaneously with `invoke_subagent` / parallel tasks:
- Instance 1: Spawn / Lobby flyovers & server-join capture
- Instance 2: Crystal FFA & 1v1 Duel combat replays
- Instance 3: Kits / Auction House / Shop GUI capture
- Main Agent: Voiceover synthesis + Remotion batch rendering
