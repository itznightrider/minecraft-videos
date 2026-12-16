# GEMINI.md — Antigravity Workspace Instructions

Follow `UPDATES.md`, `AGENTS.md`, `vault/10-Lessons-Learned.md`, and load both `.agents/skills/minecraft-creator/SKILL.md` and `.agents/skills/cpvp-ad-factory/SKILL.md` before creating or rendering Minecraft ad videos.

Key rules:
- **Check Updates First:** On an existing clone, run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check` then `.\scripts\sync-updates.ps1` to pull only important updates (skills, vault, rules, scripts, `src/`, `public/fonts/`) without touching local footage, audio, or renders.
- **Voice Engine Default:** Copy `.env.example` to `.env` (`GEMINI_API_KEY`). Use `--engine gemini-live` (Gemini 4 Live WebSocket, `Charon`/`Fenrir`/`Puck`) by default, cleaned only with highpass + dynaudnorm + alimiter (no crushing `acompressor`); Whisper word-timestamps align captions frame-accurately.
- **Live GUI Recording + Desktop Bridge:** Run `.\scripts\start-factory.ps1` so `scripts/mc-desktop-bridge.py` (`127.0.0.1:8787`) + OBS WebSocket (`4455`) are active. Never film menus via Flashback — use `scripts/obs-record.mjs` + `scripts/mc-mouse.mjs` (`--rows` mapped to `containerRows`, wait `2.4s` after closing UI for MC fade). Never invoke `python scripts/mc-desktop-bridge.py` directly on CLI.
- **Solo-Only Filming:** Never design shots requiring other players/opponents.
- **Visual & Audio Standard (60fps):** Keep `beatPulse = false` / `exitZoom = false`, use bundled `Montserrat` (`src/config/fonts.ts`), pure white sentence-case centered captions, `ReferenceVfx.tsx` (`RtpFlash` on `/rtp` teleport, `CommandPopup` for slash commands), `SmoothTransition.tsx` (`whip`, `zoom-punch`, `flash`, `crossfade`) with crisp transition SFX at `0.34–0.52` volume over `0.12–0.15` BGM.
- **Swarm / Subagent Role Split:** Use `researcher`, `scripter`, `filmer`, `editor`, `reviewer` with strict non-overlapping file ownership and `@mention` handoffs.
- **Windows PowerShell 5.1:** Use `;` instead of `&&`; use `npm.cmd` / `npx.cmd` if ExecutionPolicy blocks `.ps1` shims. Always pass `--gl=angle` to `remotion render`.
- **Reuse-First Footage:** Run `node scripts/catalog-footage.mjs` and reuse/remix accumulated clips (`vault/17-Footage-Library-and-Reuse.md`) before filming anything new.
- **Git Hygiene:** Never commit `.env`, `.jar`, `.exe`, `.mp4`, `.mp3`, `.wav`, `public/footage/*.png`, `public/footage/catalog.json`, `public/audio/*.transcribe.json`, `scratch/`, `scripts/__pycache__/`, or `node_modules` to Git.
