# 10 — Lessons Learned & Viral Production Playbook

Everything learned while building, filming, auditing, and shipping **Video 01** (`out/video-01-final.mp4`, **53.0 / 60**, `8.83 / 10` avg) so any future AI or collaborator can execute at peak quality from turn 1.

---

## 1. Solo-Only Filming Rule (MANDATORY)
- **Never** write scripts, storyboards, or shotlists that require other players (no sparring partners, no staged 1v1 opponents, no second accounts).
- Every shot must be **100% solo-filmable on one account**:
  - Solo `/kit` gear-up transformation
  - Solo obsidian + End Crystal placement & self-detonation / Totem pop
  - Solo `/warp ffa` or `/duel` pearl/movement combos
  - Solo spawn & arena flyovers (`director_create_shot`)
  - Solo GUIs (`/kit`, `/ah`, `/shop`) or incidental ambient spawn players only

---

## 2. Hands-Free Minecraft Automation Configs
Enable these in the Prism Launcher Fabric `26.3` instance (`<instance>/minecraft/config/`) so the AI can control menus, connect, record, and auto-save replays without manual clicks:

1. **`config/flashback/flashback.json`:**
   - `"automaticallyStart": true` — starts recording immediately on server join
   - `"automaticallyFinish": true` — auto-saves `.zip` replay on disconnect
2. **`config/flashback-director-mcp.json`:**
   - `{"autoStart": true}` — starts the `flashback-director` MCP bridge automatically at launch
3. **`config/mcpfabric.config.json`:**
   - `"enableUiControl": true`
   - `"enableMenuUiControl": true`
   - `"enableSupervisedControl": true`
   *(Default is `false`; enabling lets the AI click Pause/Multiplayer menus and disconnect cleanly to trigger Flashback auto-save.)*
4. **In-Game Window Settings:**
   - Keep Minecraft in **windowed mode (`F11`)**
   - Press **`F3 + P`** so **Pause on Lost Focus** is **OFF**
5. **Replay Crash/Recovery Trick:**
   - If Minecraft closes before clicking Finish Recording, raw chunks remain safe under `flashback/temp/recording/<uuid>/` and recover automatically into `flashback/replays/` on next launch.

---

## 3. Cinematography & Remotion Viral Tuning (Pass 1 `42.5/60` → Pass 2 `53.0/60`)

| Area | What Failed in Pass 1 | Proven Standard (Pass 2) |
| :--- | :--- | :--- |
| **Crystal Explosion Orbit** | Close orbit hid Totem pop behind white explosion squares (`00:09`). | Keep explosion orbits **4.8–5.5 blocks away, +1.2–1.5 blocks elevated** (`v1-shot-5.mp4`) so crescent shockwave, player, crystal, and Totem stay visible. |
| **0–1.5s Hook** | Starting mid-explosion (`1.55s`) looked like white fog. | Start **~0.6s BEFORE detonation** (`startFromSec: 0.95`) so the glowing End Crystal builds tension, then explode right on the hook word + add top `HookBadge` (`"0 HRS GRIND"`). |
| **Shader Sharpness & Blur** | Blurred Spawn/Crossplay cards hid 40% of the footage. | Keep real shader footage **sharp (`blurPx: 0`, `dim: 0.12–0.18`)** on Spawn reveals and Crossplay flyovers (use compact upper-third `CrossplayBadges`). Use light blur (`blurPx: 3`) only behind the final `IpCtaBanner`. |
| **Pacing & Tail Trim** | `20.25s` felt slow with a `~1.0s` silent captionless tail. | Target **17–19s** total runtime, cut every **1.3–2.4s**, and end **`~0.3s`** after the final spoken word. |
| **VO + BGM + Loudness** | `+8%` VO with no BGM felt flat (`5.5/10`). | Use urgent VO (`--rate "+24%" --pitch "+2Hz"`), layer `128 BPM` electronic trap-lite BGM (`node scripts/generate-bgm.mjs`) ducked under speech, add `impact`/`pop`/`whoosh`/`click`/`chime` SFX, and mix to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**. |
| **TikTok Safe Zone** | Low captions risk colliding with TikTok description UI. | Keep `WordCaptions` at **`bottomOffsetPx: 340`** and top badges inside the upper-middle safe zone. |

---

## 4. Swarm Multi-Agent Coordination Notes
1. **Strict Non-Overlapping Ownership:**
   - `researcher` → `vault/07-TikTok-Reference-Brief.md`
   - `scripter` → `vault/08-Video-01-Script-and-Shotlist.md` + `src/config/video-01-script.json`
   - `filmer` → `public/footage/*` (via `mcpfabric` + `flashback-director`)
   - `editor` → `src/*` (except scripter's JSON), `scripts/*`, `public/audio/*`, `public/sfx/*`, `out/*`
   - `reviewer` → `vault/09-Video-01-Review.md` (read-only verifier, **rejects if any criterion < 8.0/10**)
2. **Always `@mention` the next peer (or `@coordinator` when blocked on a user click)** — board posts without `@mention` do not wake sleeping agents.
3. **Always run a strict 6-criterion `reviewer` audit** against the benchmark ads before shipping.
