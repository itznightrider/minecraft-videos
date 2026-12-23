# First setup (Windows)

Needs Git, Node.js 20+ and a Minecraft Java account. Missing? Ask, then `winget install --id Git.Git -e` / `winget install --id OpenJS.NodeJS.LTS -e`.

## 1. Ask once
Minecraft account name in Prism Launcher, and the folder with their songs and sound effects if they have one. Save it as `local/factory.json`:
```json
{ "instance": "CPVP-26.3-Fabric", "account": "THEIR_NAME", "musicFolder": "" }
```

## 2. Install
Say what gets installed (FFmpeg, Prism Launcher, OBS, Minecraft mods, npm packages, VoiceStudio installer) and get a yes. Then:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1 -IncludeVoiceStudio
```
- The user runs the VoiceStudio installer from `installers\`. It gives exact word times for the captions.
- **API key:** copy `.env.example` to `.env`, open it with `notepad .env`, the user pastes their own `GEMINI_API_KEY` (free at https://aistudio.google.com/apikey). Never ask for it in chat.
- Restart Claude Code in this folder and approve `mcpfabric` and `flashback-director` (from `.mcp.json`).

## 3. Minecraft
1. Prism: Fabric instance for Minecraft `26.3` named `CPVP-26.3-Fabric`. Copy the JARs from `mods-26.3/` into its `mods` folder and start it once.
2. In `<instance>/minecraft/config/`:
   - `mcpfabric.config.json`: `enableUiControl`, `enableMenuUiControl`, `enableSupervisedControl` = `true`
   - `flashback/flashback.json`: `automaticallyStart`, `automaticallyFinish`, `quicksave` = `true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
3. In game: windowed (`F11`), `F3+P` so it does not pause without focus, GUI scale 3.
4. Run `node scripts/extract-mc-sfx.mjs` and `node scripts/level-sfx.mjs` again, now that the game sounds exist.

## 4. OBS
Tools -> WebSocket Server Settings: on, port `4455`, authentication off or `OBS_WS_PASSWORD` set. Scene `record` with a Game Capture source `Minecraft`, 1920x1080, 60 fps.

## 5. Check
Start everything with `powershell -ExecutionPolicy Bypass -File .\scripts\start-factory.ps1`. Then: `npx.cmd tsc --noEmit` is clean, a 3s OBS test clip is not black, `mcpfabric` reads the game state, and a short test voice works. Tell the user plainly what does not work yet.
