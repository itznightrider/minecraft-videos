# Minecraft Videos — Automated Server Ad Factory

Automated short-form Minecraft advertising video pipeline built for **CPVP Network** (`cpvpnetwork.net`, Bedrock port `19132`, `discord.gg/cpvpnetwork`) — and structured so a friend + any AI assistant (Antigravity, Claude Code, Cursor, Codex) can clone it, spin up a 5-agent swarm (`researcher → scripter → filmer → editor → reviewer`), and produce viral vertical 9:16 TikTok/Shorts/Reels ads.

## What's Inside
- **Remotion Video Factory (`src/`)**: 1080×1920 30fps vertical templates (`Video01Ad`, `HowToJoinAd`, `TierListAd`, `ProgressionAd`, and JSON-driven `CustomScriptAd`) with word-synced TikTok-safe captions, `HookBadge`, `CrossplayBadges`, `SceneTransition`, animated server-join UI, S-to-F tier list drag, ELO/money counters, and End-Crystal branding.
- **Voiceover, BGM & SFX Generators (`scripts/`)**:
  - `scripts/generate-voice.mjs`: Auto-uses local **VoiceStudio** (`http://127.0.0.1:3900`) if running, or falls back seamlessly to free `msedge-tts`, outputting audio + exact word-boundary timestamps (`.timings.json`).
  - `scripts/generate-bgm.mjs`: Synthesizes a `128 BPM` electronic trap-lite background track (`public/audio/bgm-128.mp3`).
  - `scripts/generate-sfx.mjs`: Synthesizes impact, UI click, key typing, whoosh, pop, and chime SFX using FFmpeg.
- **One-Command Setup (`scripts/setup.ps1`)**: Installs FFmpeg + Prism Launcher, downloads the Minecraft 26.3 Fabric mod stack (`fabric-api`, `flashback`, `sodium`, `iris`, `flashback-director-mcp`, `mcpfabric`), installs npm packages, generates SFX + BGM, and prints your exact MCP config.
- **AI Skills & Onboarding (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.agents/skills/cpvp-ad-factory/SKILL.md`)**: Teaches any AI agent the full solo-only filming loop, viral cinematography & audio tuning, and 5-agent swarm SOP immediately.
- **Obsidian Vault (`vault/`)**: Open `vault/` in Obsidian for hooks, Flashback camera recipes, Video 01 reference brief/shotlist/review (`53.0/60`), multi-instance scaling, and [10-Lessons-Learned.md](vault/10-Lessons-Learned.md).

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

### Generate Audio & Render Video 01
```powershell
node scripts/generate-sfx.mjs
node scripts/generate-bgm.mjs
node scripts/generate-voice.mjs --text "Stop grinding hours just to fight..." --out public/audio/video-01 --rate "+24%" --pitch "+2Hz"
npx.cmd remotion render Video01Ad out/video-01-final.mp4 --gl=angle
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
