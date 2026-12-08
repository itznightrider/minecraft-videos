# GEMINI.md — Antigravity Workspace Instructions

Follow `UPDATES.md`, `AGENTS.md`, `vault/10-Lessons-Learned.md`, and load both `.agents/skills/minecraft-creator/SKILL.md` and `.agents/skills/cpvp-ad-factory/SKILL.md` before creating or rendering Minecraft ad videos.

Key rules:
- **Check Updates First:** On an existing clone, run `powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check` then `.\scripts\sync-updates.ps1` to pull only important updates (skills, vault, rules, scripts, `src/`, `public/fonts/`) without touching local footage, audio, or renders.
- **Solo-Only Filming:** Never design shots requiring other players/opponents.
- **Zero Pulsating & Reference Style:** Keep `beatPulse = false` / `exitZoom = false`, use bundled `Montserrat` (`src/config/fonts.ts`), pure white sentence-case centered captions, real Minecraft `/shop` & `/kits` GUIs, and VoiceStudio **`"The Neighbor"`** default VO.
- **Swarm Role Split:** Use `researcher`, `scripter`, `filmer`, `editor`, `reviewer` with strict non-overlapping file ownership and `@mention` handoffs.
- **Windows PowerShell 5.1:** Use `;` instead of `&&`; use `npm.cmd` / `npx.cmd` if ExecutionPolicy blocks `.ps1` shims.
- **Remotion on Windows:** Always pass `--gl=angle` to `remotion render`.
- **Reuse-First Footage:** Run `node scripts/catalog-footage.mjs` and reuse/remix accumulated clips (`vault/17-Footage-Library-and-Reuse.md`) before filming anything new.
- **Git Hygiene:** Never commit `.jar`, `.exe`, `.mp4`, `.mp3`, `.wav`, `public/footage/*.png`, `public/footage/catalog.json`, `public/audio/*.transcribe.json`, or `node_modules` to Git.
