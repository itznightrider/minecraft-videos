# CPVP Network video factory

One Claude Code skill plus a small Remotion engine. Together they script, film, voice, edit and check vertical Minecraft Shorts and long 16:9 documentaries for [CPVP Network](https://cpvpnetwork.net).

**You need:** Windows, [Claude Code](https://claude.com/claude-code), a Minecraft Java account, a free [Gemini API key](https://aistudio.google.com/apikey) for the voice.

## Start
Paste this into Claude Code:
```text
Clone https://github.com/itznightrider/minecraft-videos.git (or update it if I already have it, without losing my own files) and work inside that folder.
Read .claude/skills/minecraft-videos/SKILL.md, set everything up on my PC and test it, then make my first video with me.
Ask before you install something. Never ask for my API key in the chat.
Show me 3 ideas and one script, and start filming after I say yes. Talk to me in my language.
```
After that, open the folder in Claude Code and say "make a new video".

## What is inside
| Path | What it is |
| :-- | :-- |
| `.claude/skills/minecraft-videos/` | The skill: workflow and style, setup, server facts |
| `.claude/agents/video-finisher.md` | Subagent that renders, masters and checks the final video |
| `src/` | `ShortsEngine` (Shorts) and `DocVideo` (16:9 documentaries): turn one JSON file into a video |
| `examples/build-server-ad.mjs`, `server-ad-shots.mjs` | Edit and camera paths of a video in the current style |
| `examples/build-video.mjs` | An older video, cut to the voice |
| `scripts/` | Setup, recording, voice, sounds, render, checks |
| `public/` | Logo, fonts, icons |

Your footage, audio, videos, settings and log stay on your PC and are never uploaded.
