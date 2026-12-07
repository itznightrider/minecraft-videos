# 01 — Quick Start (Friend & AI Onboarding)

Follow these exact steps on a fresh Windows PC after cloning `minecraft-videos`.

## 1. Run One-Command Setup
```powershell
cd minecraft-videos
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
Add `-IncludeVoiceStudio` if you also want the local AI voice cloning/TTS installer downloaded to `installers/`.

What `setup.ps1` does automatically:
- Installs **FFmpeg** (`Gyan.FFmpeg`) and **Prism Launcher** via `winget`.
- Downloads the 6 Minecraft `26.3` Fabric JARs into `mods-26.3/`:
  - `fabric-api`
  - `flashback`
  - `sodium`
  - `iris`
  - `flashback-director-mcp`
  - `mcpfabric`
- Downloads `flashback-director-mcp.mjs` into `mcp/flashback/` and installs the `flashback-director` skill.
- Runs `npm install` and generates SFX WAVs into `public/sfx/`.
- Prints the exact JSON block to paste into your AI client's MCP config (`~/.gemini/config/mcp_config.json`, `.mcp.json`, or `.cursor/mcp.json`).

## 2. Configure Prism Launcher (Minecraft 26.3)
1. Open **Prism Launcher** and log in with your Microsoft/Minecraft account.
2. Click **Add Instance** -> select Minecraft **26.3** -> **Fabric** loader.
3. Click **Edit Instance -> Mods -> Open Folder** and copy all 6 `.jar` files from `mods-26.3/` into it.
4. Launch Minecraft in **windowed mode (`F11`)**.
5. On the title screen or pause menu, click **MCP: OFF** -> **MCP: ON**.

## 3. Optional: Local VoiceStudio
1. Run `installers\VoiceStudio-0.5.9-win-x64.exe` and keep VoiceStudio open (exposes `http://127.0.0.1:3900`).
2. `scripts/generate-voice.mjs` detects VoiceStudio automatically; if it's closed, it falls back to free `msedge-tts` with exact word-boundary timestamps.

## 4. Render Your First Video
```powershell
node scripts/generate-voice.mjs --text "Bored of dead PvP servers? Join CPVP Network at cpvpnetwork.net!" --out public/audio/how-to-join
npm.cmd run render:join
```
See [[03-Viral-Hooks-and-Scripts]] and [[04-Flashback-Shot-Recipes]] next!
