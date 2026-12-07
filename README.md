# Minecraft Videos — Automated Server Ad Factory

Automated short-form Minecraft advertising video pipeline built for **CPVP Network** (`cpvpnetwork.net`, Bedrock port `19132`, `discord.gg/cpvpnetwork`) — and structured so a friend + any AI assistant (Antigravity, Claude Code, Cursor, Codex) can clone it and start producing vertical 9:16 TikTok/Shorts/Reels ads in minutes.

## What's Inside
- **Remotion Video Factory (`src/`)**: 1080×1920 30fps vertical templates (`HowToJoinAd`, `TierListAd`, `ProgressionAd`, and JSON-driven `CustomScriptAd`) with word-synced captions, animated server-join UI, S-to-F tier list drag, ELO/money counters, and End-Crystal branding.
- **Voiceover & SFX Generators (`scripts/`)**:
  - `scripts/generate-voice.mjs`: Auto-uses local **VoiceStudio** (`http://127.0.0.1:3900`) if running, or falls back seamlessly to free `msedge-tts`, outputting audio + exact word-boundary timestamps (`.timings.json`).
  - `scripts/generate-sfx.mjs`: Synthesizes UI clicks, key typing, whooshes, pops, and chimes using FFmpeg.
- **One-Command Setup (`scripts/setup.ps1`)**: Installs FFmpeg + Prism Launcher, downloads the Minecraft 26.3 Fabric mod stack (`fabric-api`, `flashback`, `sodium`, `iris`, `flashback-director-mcp`, `mcpfabric`), installs npm packages, and prints your exact MCP config.
- **AI Skills (`.agents/skills/cpvp-ad-factory/SKILL.md`)** + **AI Entrypoints (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`)**: Gives your AI agent the complete SOP immediately.
- **Obsidian Vault (`vault/`)**: Open `vault/` as an Obsidian vault for hooks, Flashback camera recipes, brand guides, and multi-instance scaling notes.

## Quick Start (Windows)
```powershell
git clone <this-repo-url>
cd minecraft-videos
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
Optional (include local VoiceStudio installer):
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1 -IncludeVoiceStudio
```

### Generate Voice + Render a Video
```powershell
node scripts/generate-voice.mjs --text "Bored of dead PvP servers? Here is how to join CPVP Network..." --out public/audio/how-to-join
npm.cmd run render:join
```
Output lands in `out/cpvp-how-to-join.mp4`.

## Minecraft 26.3 Capture Setup (Prism Launcher)
1. Open **Prism Launcher** and create a **Minecraft 26.3** instance with **Fabric Loader**.
2. Copy all 6 JARs from `mods-26.3/` into the instance's `mods/` folder.
3. Launch Minecraft in **windowed mode (`F11`)**, click **MCP: OFF -> MCP: ON**, and connect your AI client using the MCP config printed by `setup.ps1`.
4. Read `vault/01-Quick-Start.md` or `.agents/skills/cpvp-ad-factory/SKILL.md` for the full capture-to-render workflow.
