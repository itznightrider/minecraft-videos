# Minecraft Videos — Automated Server Ad Factory

Automated short-form Minecraft advertising video pipeline built for **CPVP Network** (`cpvpnetwork.net`, Bedrock port `19132`, `discord.gg/cpvpnetwork`) — and structured so a friend + any AI assistant (Antigravity, Claude Code, Cursor, Codex) can clone it, spin up a 5-agent swarm (`researcher → scripter → filmer → editor → reviewer`), and produce viral vertical 9:16 TikTok/Shorts/Reels ads.

## What's Inside
- **Remotion Video Factory (`src/`)**: 1080×1920 30fps vertical templates (`Video02Ad`, `Video01Ad`, `HowToJoinAd`, `TierListAd`, `ProgressionAd`, and JSON-driven `CustomScriptAd`) with locally bundled `Montserrat` captions (`public/fonts/`), authentic Minecraft GUI framing (`MinecraftGuiScene`), clean minimal CTAs (`CleanCtaOverlay`), animated server-join UI, ELO/money counters, and End-Crystal branding.
- **Reuse-First Footage Catalog (`scripts/catalog-footage.mjs`)**: Scans `public/footage/` via `ffprobe` into `public/footage/catalog.json` with dimensions, durations, `canFlipX`, and reuse tags so agents remix existing clips before filming new ones.
- **Voiceover, BGM & SFX Generators (`scripts/`)**:
  - `scripts/generate-voice.mjs`: Auto-uses local **VoiceStudio CLI** (`voicestudio.exe`, defaulting to `"The Neighbor"` + `faster-whisper` word timestamps) or HTTP (`127.0.0.1:3900`), falling back to free `msedge-tts`.
  - `scripts/generate-bgm.mjs`: Synthesizes a `128 BPM` electronic trap-lite background track (`public/audio/bgm-128.mp3`).
  - `scripts/generate-sfx.mjs`: Synthesizes impact, riser, bassdrop, UI click, key typing, whoosh, pop, and chime SFX using FFmpeg.
- **Selective AI Update Sync (`UPDATES.md`, `scripts/sync-updates.ps1`)**: Lets any AI check what changed (`-Check`) and pull **only important files** (skills, Obsidian vault, rules, scripts, `src/`, `public/fonts/`) without touching local footage, audio, or renders.
- **One-Command Setup (`scripts/setup.ps1`)**: Installs FFmpeg + Prism Launcher, downloads the Minecraft 26.3 Fabric mod stack (`fabric-api`, `flashback`, `sodium`, `iris`, `flashback-director-mcp`, `mcpfabric`), installs npm packages + global `mcpfabric-mcp-server`, generates SFX + BGM, syncs global skills, and prints your exact MCP config.
- **AI Skills & Onboarding (`UPDATES.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.agents/skills/minecraft-creator/SKILL.md`, `.agents/skills/cpvp-ad-factory/SKILL.md`)**: Teaches any AI agent viral Shorts/TikTok psychology, editing craft, footage reuse, `@itznightrider` reference styling, VoiceStudio `"The Neighbor"` workflow, and the 5-agent swarm SOP immediately.
- **Obsidian Vault (`vault/`)**: Open `vault/` in Obsidian for viral Shorts research (`13`–`18`), hooks, Flashback camera recipes, Video 01 (`53.0/60`) & Video 02 (`56.5/60`) blueprints/reviews, footage reuse library, and [10-Lessons-Learned.md](vault/10-Lessons-Learned.md).

## Quick Start & Selective Sync (Windows)
```powershell
git clone <this-repo-url>
cd minecraft-videos
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
Optional (include local VoiceStudio installer):
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1 -IncludeVoiceStudio
```
Sync **only important updates** on an existing machine (e.g. your laptop):
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
```

### Generate Audio & Render Video 02
```powershell
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs
node scripts/generate-voice.mjs --text "Don't waste hours grinding boring servers..." --out public/audio/video-02
npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle
```

## Minecraft 26.3 Hands-Free Capture Setup (Prism Launcher)
1. Open **Prism Launcher** and create a **Minecraft 26.3** instance with **Fabric Loader**.
2. Copy all 6 JARs from `mods-26.3/` into `<instance>/minecraft/mods/`.
3. Enable hands-free AI control & auto-save in `<instance>/minecraft/config/`:
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
4. Launch Minecraft in **windowed mode (`F11`)**, press **`F3 + P`** (Pause on Lost Focus: OFF), and connect your AI client using the MCP config printed by `setup.ps1`.
5. Read `vault/10-Lessons-Learned.md` and `.agents/skills/cpvp-ad-factory/SKILL.md` for the full solo-only swarm workflow.
