# 24 — Video 03 Research Brief & Live Server Scout

- **Prepared for:** `@coordinator` & User Review *(HOLD FOR USER GO before waking `@scripter`)*
- **Target Channel & Brand:** `@itznightrider` → **CPVP Network** (`cpvpnetwork.net` | Bedrock & Console Port `19132` | `discord.gg/cpvpnetwork`)
- **Methodology:** Reuse-First catalog audit (`scripts/catalog-footage.mjs`), live solo server scout on `cpvpnetwork.net` via `mcpfabric` (`@filmer`, `#37`), 2025–2026 Minecraft Shorts/TikTok trend research, and strict 3-gate filtering against `vault/17`, `vault/19`, `vault/20`, `vault/21`, `vault/22`, and `vault/23`.

---

## 1. Reuse-First Footage Audit (`public/footage/catalog.json`)

Ran `node scripts/catalog-footage.mjs` on this machine. Currently **10 local assets** are ready for immediate reuse (`v1-shot-1..8.mp4` are not on this PC; all 10 local assets are from Video 02's `1080×1920 60fps` shadered pool):

| Asset | Type & Specs | Dur | Safe to `flipX`? | Content Summary (Verified in `#9` & `#21`) |
| :--- | :--- | :-: | :-: | :--- |
| `v2-shot-1.mp4` | `1080×1920 @ 60fps` | `2.60s` | **Yes** | Fast `/spawn` promenade dolly past beacon, NPCs & illuminated holiday tree |
| `v2-shot-2.mp4` | `1080×1920 @ 60fps` | `3.43s` | **Yes** | `/spawn` naked → Enchanted Netherite Armor + End Crystal `/kit` snap (`~1.14s`) |
| `v2-shot-3.mp4` | `1080×1920 @ 60fps` | `3.20s` | **Yes** | Crisp unblurred `/spawn` spinning `RANDOM TELEPORT` globe & beacon orbit |
| `v2-shot-4.mp4` | `1080×1920 @ 60fps` | `3.00s` | **Yes** | Solo Overworld pearl landing → obsidian → glowing End Crystal combo |
| `v2-shot-5.mp4` | `1080×1920 @ 60fps` | `3.63s` | **Yes** | Elevated `5.2`-block orbit (`+1.45` up): crystal detonation (`~0.80s`) → `0.22x` golden Totem pop |
| `v2-shot-6.mp4` | `1080×1920 @ 60fps` | `3.00s` | **Yes** | Solo Netherite Armor + Sword hero sprint down `/spawn` steps with sunset rim light |
| `v2-shot-7.mp4` | `1080×1920 @ 60fps` | `3.20s` | **Yes** *(check NPC text)* | Bright daylight `/spawn` hub & NPC stalls flyover |
| `v2-shot-8.mp4` | `1080×1920 @ 60fps` | `4.00s` | **Yes** | Slow `0.85x` twilight skyline crane-up over lit tower & snow arches |
| `v2-gui-shop.png` | `1920×1009` PNG | img | **No** | Real live `/shop` chest GUI (`GEAR` / `Totem` / Netherite / Crystal inventory) |
| `v2-gui-kits.png` | `1920×1009` PNG | img | **No** | Real live `/kits` chest GUI (`Member`, `Premium`, and purple kit bundles) |

---

## 2. Live Server Scout Findings (`cpvpnetwork.net`)

Scouted live on Minecraft `26.3` (`Itznightrider` account at `/spawn`, `survival` realm). Every command and spot below was directly verified in-game so Video 03 delivers **100% First-60-Seconds Truthfulness (`vault/23`)**:

### A. Active Network, Sidebar & `/spawn` Landmarks
- **Active Realm:** `survival` (`/server` lists `survival`, `events`, `lobby`; `practice` is currently **offline**).
- **Live Sidebar (`CPVP NETWORK` / `CPVPNETWORK.NET`):** `Money: $38M` | `Shards: 3.4K` | `Kills: 269` | `Playtime: 1d 23h 42m` | `Team: MOMMYASMR`.
- **`/spawn` Landmarks (`0.5, 117, 0.5`):**
  - Central glowing beacon + 4 Ender Chests surrounded by **8 NPC pedestals**: *Orders*, *Kits*, *Server Shop*, *Sell*, *Discord*, *Advent Calendar*, *Daily Rewards*, and *Duels*.
  - Spinning **`RANDOM TELEPORT` globe monument** (`z=-16`), giant illuminated Christmas tree & oversized presents (`z>16`), candy-cane towers & snow mountain arches.
  - West **`DUEL QUEUE` arch** leading into the drop-down **`FIGHTING ZONE`** PvP pit *(Fighting/Potions/Pearls ON, Building OFF)*.

### B. Verified Solo-Showcasable Features & Commands
| Category | Verified Commands & Real In-Game Features | Viral Ad Potential |
| :--- | :--- | :--- |
| **Passive AFK & Shard Economy** | `/afk` (`worlds:afk`, earns Shards every **60 seconds**: `SHARDS ▶ Next Shard in 57s`), `/shards`, `/shardshop` (**Crate Key, Pickaxe, Spawner**), `/crates` (physical crates), `/tools` (**Mythic Tools** drills/special tools), `/ah` (Auction House: Gapples, Spawners, Deepslate Emerald Ore, armor), `/order` (`Orders`), `/sell`, `/worth`, `/coinflip` | **S-Tier (Untapped):** DonutSMP/CheeseSMP passive wealth & free-loot hook; completely distinct from V1 & V2. |
| **Custom Crystal PvP Engine** | `/cpvp` (**Fast crystal breaking**, **No anchor/bed fire**, **No pearl endermites**, `20t` pearl cooldown, **Totem resync**, Instant XP, Vanilla KB), `/rekittoggle` (**auto-rekit on respawn**), `/arenareset` (auto-resetting `Cpvp` arena), `/duel` (`Duel Queue`), `/rtpqueue` (`RTP Queue` GUI), `/rtp` (Overworld/Nether/End) | **A+ Tier:** Concrete, verifiable mechanical proof that defeats vague *"zero lag"* claims. |
| **Kits & Gear Shops** | `/kit` & `/kits` (`MEMBER KIT` free Diamond; `PREMIUM KIT` full Netherite + 64× Crystals/Obsidian/Anchors/Glowstone/Gapples/Totems/Pearls), `/shop` (`GEAR` & `PREMIUM`: Netherite, **Mace, Wind Charge, Trident, Spear**) | Already featured in Video 02; reuse only as supporting proof, not the main hook. |
| **Progression & Ranks** | `/quests` (PvP quests/tiers/rewards), `/bounty` (`Bounties`), `/daily` (`Daily Rewards`), `/leaderboard` (Money, Kills/Mace, Deaths, Playtime, Shards), `/stats`, `/ranks`, `/freerank` (when active) | Strong supporting B-roll / future progression or bounty videos. |
| **Live Seasonal Event (Dec)** | `/advent` (`Advent Calendar`), `/presents` (spawn present hunt), `/santaevent` (Santa's sleigh circling `/spawn` dropping presents), Bossbar `XMAS SALE 25%` | High seasonal visual novelty right now, but short shelf-life (expires after December). |

### C. Accuracy Guardrail — Commands That Do NOT Exist Right Now
> [!WARNING]
> Do **NOT** script `/warp`, `/warps`, `/warp ffa`, `/koth`, `/events`, `/teams`, `/top`, `/queue`, or `/server practice` — `@filmer` confirmed they do not exist or are currently offline. Use `/rtpqueue`, `/duel`, `/afk`, `/shardshop`, `/rekittoggle`, `/cpvp`, `/crates`, and `/ah` instead!

---

## 3. Viral Shorts Research & 3-Gate Candidate Evaluation

### Key 2025–2026 Web Research Takeaways
1. **Economy / "1-Command Free Loot" Trick (DonutSMP & CheeseSMP S-Tier Meta):** Viewers immediately save and rewatch 15–19s clips framed as a *player-to-player tip* revealing how to earn **Crate Keys, Spawners, or Millions** passively without paying (`$0` / no pay-to-win) — outperforming generic PvP trailers on cold audiences because it converts both SMP and PvP players.
2. **Bedrock / Console (`Port 19132`) Search & Save Niche:** PS5, Xbox, Switch, and Mobile players actively search for and save working crossplay Crystal PvP IPs + Port `19132` (often sharing with their duo and debating Java vs Bedrock in comments).
3. **Pacing & Sound Differentiation (`vault/19` & `vault/22`):** Videos 01 and 02 both used `hype` (`128 BPM` C minor trap-lite). Switching Video 03 to `upbeat` (`122 BPM` F major bouncy pop-synth) matches the CheeseSMP/DonutSMP native tutorial benchmarks and prevents audience fatigue across `@itznightrider`'s feed.

### Mandatory 3-Gate Evaluation Matrix
| Candidate Concept | Gate 1: `@itznightrider` Brand & Anti-Ad Fit | Gate 2: 100% Solo Autonomous Feasibility | Gate 3: Uniqueness vs Video 01 & Video 02 | Verdict |
| :--- | :---: | :---: | :---: | :--- |
| **1. Free Crate Keys & Spawners via `/afk` → `/shardshop`** | **PASS (10/10)** — Pure Discord-tip voice, real chest GUIs (`MinecraftGuiScene`), Single-Idea Rule, zero clichés | **PASS (10/10)** — Remixed `v2` clips + 3 hands-free `mcpfabric` PNGs (zero actors, zero Flashback disconnect needed!) | **PASS (10/10)** — Brand-new passive Shard/Economy angle (neither V1 nor V2 touched `/afk`, Shards, `/shardshop`, or `/ah`) | **TOP RECOMMENDED (Video 03)** |
| **2. Console & Bedrock `Port 19132` Join Guide + `/cpvp` Proof** | **PASS (9.5/10)** — Single-Idea crossplay utility + real `/cpvp` & `/rekittoggle` proof | **PASS (9.5/10)** — 100% reusable `v2` clips + `ServerJoinOverlay` (restyled clean) + 1–2 `mcpfabric` PNGs | **PASS (9.5/10)** — Dedicated Console/Bedrock save-bait tutorial + verified `/cpvp` mechanics | **STRONG RUNNER-UP (Video 04 Ready)** |
| **3. Java vs Bedrock `/cpvp` Split-Screen Debate** | **PASS (8.5/10)** — Strong comment bait, slightly narrower hardcore PvP appeal | **PASS (9.5/10)** — `SplitComparison` + remixed `v2` clips | **PASS (8.5/10)** — Shares Crystal PvP framing with V1/V2 | Hold for future A/B test |
| **4. Santa's Sleigh & Hidden Presents (`/santaevent` + `/advent`)** | **PASS (9.0/10)** — Fun native discovery hook | **PASS (8.5/10)** — Needs live `/santaevent` timing capture | **PASS (9.5/10)** — Totally different seasonal hook | Optional fast December bonus clip (low evergreen value) |

---

## 4. TOP RECOMMENDED VIDEO 03 CONCEPT

### **"How to Get Free Crate Keys & Spawners While AFK (`/afk` → `/shardshop`)"**

- **1-Line Single Idea:** *You don't need to spend a dollar for Crate Keys or Spawners on CPVP Network—just run `/afk` to stack Shards every 60 seconds and spend them in `/shardshop`.*
- **Target Length & Word Count:** `16.0–17.5s` | `42–46` spoken words (`~165–175 WPM`, `0.30s` clean tail, **Seamless Loop** optional).
- **Target Algorithm Multiplier:** **Primary: Saves & Replays (`110%+` Watch Time via Seamless Loop)** | **Secondary: Shares** *(players bookmark the `/afk` → `/shardshop` → `cpvpnetwork.net` `19132` method for their next session and send it to their team/duo)*.
- **Recommended BGM Mood:** **`upbeat`** (`public/audio/bgm-upbeat.mp3`, `122 BPM` F major bouncy pop-synth via `node scripts/generate-bgm.mjs --all`) — creates instant sonic freshness after V1 & V2's `hype` trap beats while matching CheeseSMP/DonutSMP high-conversion tutorials (`vault/22`).

#### 3-Layer Hook (`0.0s – 1.5s`)
1. **Visual Frame:** Instant sharp `MinecraftGuiScene` zoom-pop onto real live **`/shardshop`** chest GUI (Crate Key, Mythic Pickaxe, Spawner) with white pixel cursor snapping onto the **Crate Key / Spawner** slot — OR rapid `0.8s` flipped twilight `/spawn` dolly snapping into `/shardshop` on frame 10 (zero grayscale repeat of Video 02!).
2. **On-Screen Text / Caption (`reference-center`):** Pure `#FFFFFF` bundled `Montserrat ExtraBold`, `10px #000000` stroke, `0°` straight, 1 word dead-center (`50%` Y) + clean top `MinecraftChatToast`: `SHARDS ▶ +1 Shard every 60s` (`0.0–1.5s`).
3. **Spoken Audio + SFX:** Immediate punchy second-person opener (*"You can get free Crate Keys and Spawners just by going AFK."*) paired with pre-lapped `whoosh.wav` + crisp `click.wav` / `pop.wav` on frame 1.

#### Anti-Ad Creator-Native Script Sketch *(Pitch Draft for `@scripter` — 45 Display Words, Seamless Loop)*
> **Display Copy:**
> *"...free Crate Keys and Spawners just by going AFK. On CPVP Network, type `/afk` and stack Shards every sixty seconds. Open `/shardshop` to grab Crate Keys, Spawners, and Mythic Tools, flip loot on `/ah`, then drop straight into Crystal PvP. Join `cpvpnetwork.net`, port `19132`, to get—"* *(loops seamlessly back into `"free Crate Keys..."`)*
>
> **VoiceStudio `"The Neighbor"` Phonetic Guidance (for `@scripter`):** Spell `"C P V P Network"`, `"type A F K"`, `"open shard shop"`, `"on the auction house"`, `"cpvpnetwork dot net, port 19132"` (no raw slashes or dots in TTS input; normalize display captions to `/afk`, `/shardshop`, `/ah`, `cpvpnetwork.net`, `19132`). Zero corporate clichés (*no "ultimate", "thriving community", "unleash", or "Hey guys"*).

#### Why It Fits `@itznightrider` & CPVP Network
1. **Matches `@itznightrider`'s Exact Winning Formula (`Video02Ad`, `56.5/60`):** Relies on **authentic real Minecraft chest GUIs** (`MinecraftGuiScene`), crisp unblurred shadered gameplay (`blurPx: 0`), bundled `Montserrat ExtraBold` pure-white centered captions, transparent `public/brand/logo.png`, zero pulsating (`beatPulse = false`), zero fake purple web cards, and minimal `CleanCtaOverlay`.
2. **Expands Top-of-Funnel Audience:** Videos 01 and 02 exclusively pitched PvP sweats. Pitching the verified **`/afk` → Shards → `/shardshop` → `/ah` (`$38M` economy) → Crystal PvP** loop captures **DonutSMP / Survival / Economy TikTok viewers** AND converts them into CPVP Network joins!
3. **100% Verifiable Server Truth:** Every command (`/afk`, `/shardshop`, `/ah`, `/tools`, `/crates`) and stat (`60s` Shard timer, `3.4K Shards`, `$38M` balance) was confirmed live on `cpvpnetwork.net` today.

#### Exact Tool-by-Tool Autonomous Feasibility Check (100% Human-Free)
| Tool / Stage | Exact Autonomous Action | Human Intervention Needed? |
| :--- | :--- | :---: |
| **`mcpfabric` (Live Capture)** | Connect to `cpvpnetwork.net`, run `/afk` -> `screenshot` (`v3-afk-pool.png`), run `/shardshop` -> `screenshot` (`v3-gui-shardshop.png`), run `/ah` -> `screenshot` (`v3-gui-ah.png`) and `/tools` -> `screenshot` (`v3-gui-tools.png`). Close menus cleanly. **Zero `Esc -> Disconnect` needed!** | **Zero** |
| **`flashback-director`** | **Not strictly required** (saves ~15 min and avoids manual multiplayer disconnect!), because all motion shots reuse & remix existing `60fps` `v2-shot-*` clips cleanly. *(Optional: 1 solo `/afk` pool or physical `/crates` orbit only if user wants extra live video B-roll.)* | **Zero** |
| **Remotion (`src/`)** | Uses already-built, verified components: `BackdropLayer` (`flipX: true`, `startFromSec`, `playbackRate`), `MinecraftGuiScene` (with `v3-gui-shardshop.png` & `v3-gui-ah.png` / `v3-gui-tools.png`), `MinecraftChatToast` (`SHARDS ▶ Next Shard in 57s`), `MoneyCounter` (optional quick `0 → 3,400 SHARDS` or `$38M` pop), `OneFrameFlash`, `computeBgmVolume` (Impact Silence before crystal burst), `WordCaptions` (`mode="reference-center"`), `CleanCtaOverlay`. | **Zero** |
| **VoiceStudio + FFmpeg** | Local `voicestudio.exe speak/transcribe` (user's tuned VoiceStudio voice / `"The Neighbor"`), `scripts/generate-bgm.mjs --all` (`bgm-upbeat.mp3`), `scripts/generate-sfx.mjs`, `scripts/analyze-video.mjs` (`-16.0` to `-17.5 dB` mean, `<= -1.4 dB` peak, `<= 0.50s` tail). | **Zero** |

#### Reuse-First Footage Plan (Existing Catalog vs. Minimal New Solo Shots)
Every reused clip applies **at least 2 remix techniques** (`vault/17`) so viewers never feel recycled footage:

| Beat | Window (Est.) | Asset | Reuse / New? | Remix Techniques Applied (`>= 2` per reused clip) |
| :--- | :--- | :--- | :---: | :--- |
| **1. Hook** | `0.0–2.1s` | `v3-gui-shardshop.png` over `v2-shot-3.mp4` | **1 New PNG** + Reused BG | New real `/shardshop` GUI (Crate Key, Pickaxe, Spawner) + `flipX: true` & `startFromSec: 0.7` on darkened BG + pixel cursor click |
| **2. Brand Pop** | `2.1–3.7s` | `v2-shot-7.mp4` | **Reused** | New slice `startFromSec: 0.65` + speed ramp `1.20x` + punch-in `zoomFrom: 1.08` + transparent `logo.png` pop |
| **3. `/afk` Proof** | `3.7–6.2s` | `v3-afk-pool.png` (or `v2-shot-1.mp4` + `MinecraftChatToast`) | **1 New PNG** | Authentic `/afk` (`worlds:afk`) screenshot with slow smooth zoom (`1.00 → 1.08`) + `MinecraftChatToast` (`SHARDS ▶ Next Shard in 57s`) |
| **4. Shard Shop & Mythic Tools** | `6.2–8.6s` | `v3-gui-shardshop.png` → `v3-gui-tools.png` | **1 New PNG** | Fast `1.1s` + `1.2s` acceleration-curve GUI proof cuts (`MinecraftGuiScene`), cursor click + `click.wav` |
| **5. `/ah` Economy Flip** | `8.6–10.5s` | `v3-gui-ah.png` | **1 New PNG** | Real `/ah` GUI showing Spawners & Gapples + subtle `$38M` stat toast (`MinecraftChatToast`), `pop.wav` |
| **6. Crystal PvP Payoff** | `10.5–13.3s` | `v2-shot-5.mp4` | **Reused** | `flipX: true` + `startFromSec: 0.28` + `1.35x` approach snapping into `0.30x` Totem pop + `200ms` **Impact Silence** (`computeBgmVolume`) + `OneFrameFlash` + `impact.wav` |
| **7. Clean Minimal CTA + Loop** | `13.3–16.5s` | `v2-shot-8.mp4` | **Reused** | `flipX: true` + `startFromSec: 0.70` + `0.95x` twilight skyline + `CleanCtaOverlay` (`cpvpnetwork.net` / `Java & Bedrock • Port 19132`) ending `~0.25s` after final word for seamless loop |

- **Total New Solo Capture Needed:** Only **4 instant `mcpfabric` PNG screenshots** (`v3-afk-pool.png`, `v3-gui-shardshop.png`, `v3-gui-tools.png`, `v3-gui-ah.png`). **Zero opponents, zero actors, zero Flashback replay exports required!**

#### Conversion Funnel & Pinned Comment (`vault/23`)
```text
🔑 Free Crate Keys & Spawners: Type /afk -> stack Shards every 60s -> /shardshop
⚔️ IP: cpvpnetwork.net
📱 Bedrock / Console Port: 19132
💬 Discord: discord.gg/cpvpnetwork
Save this so you don't forget /afk + Port 19132!
```

---

## 5. STRONG RUNNER-UP CONCEPT (Immediate Video 04 Candidate)

### **"Console & Bedrock Players: How to Join Real Zero-Delay Crystal PvP (`Port 19132` + `/cpvp`)"**

- **1-Line Single Idea:** *Play real, zero-delay Crystal PvP on PS5, Xbox, Mobile, or PC—join `cpvpnetwork.net` on port `19132` with fast crystals and auto-`/rekittoggle`.*
- **Target Length & Word Count:** `17.0–18.5s` | `43–48` spoken words.
- **Target Algorithm Multiplier:** **Saves + Shares + Comments** *(Console players save `Port 19132` + share with their Xbox/PS5 duo + comment asking/debating Console vs Java Crystal PvP)*.
- **Recommended BGM Mood:** **`upbeat`** (`public/audio/bgm-upbeat.mp3`, `122 BPM` F major).
- **3-Layer Hook (`0.0–1.5s`):**
  1. **Visual:** `SplitComparison` or full-bleed flipped `v2-shot-5.mp4` (`startFromSec: 0.35`, `flipX: true`) glowing End Crystal detonating right at `0.55s` into frame.
  2. **On-Screen Text:** Pure-white `Montserrat ExtraBold` dead-center captions + clean top `MinecraftChatToast`: `[CPVP] Java • Bedrock • Console | Port 19132`.
  3. **Spoken Audio + SFX:** *"PS5, Xbox, and Bedrock players—save this if you want real Crystal PvP."* + `bassdrop.wav` + pre-lapped `whoosh.wav`.
- **Why It Fits `@itznightrider` & Beats Generic Join Ads:**
  - Instead of vague *"no lag crossplay"* ad clichés, it proves **real verified `/cpvp` server mechanics** (`Fast crystal breaking`, `No anchor fire`, `Totem resync`, `/rekittoggle` instant respawn kit, `/duel` & `/rtpqueue`) right alongside the exact `cpvpnetwork.net` + `Port 19132` join steps.
  - Note for `@editor`: If using `ServerJoinOverlay`, strip out any heavy neon-purple web-card glow so it matches `@itznightrider`'s crisp native Minecraft aesthetic.
- **Autonomous Feasibility & Reuse Plan (Zero Flashback Exports Needed!):**
  - **100% Reused Video Clips (with `>= 2` remixes each):** `v2-shot-5.mp4` (`flipX: true`, `startFromSec: 0.35`, hook blast), `v2-shot-2.mp4` (`flipX: true`, `startFromSec: 0.35`, `1.2x` auto-rekit snap), `v2-shot-4.mp4` (`flipX: true`, `startFromSec: 0.15`, `1.4x` pearl-obsidian-crystal combo), `v2-shot-6.mp4` (`flipX: true`, `startFromSec: 0.25`, hero sprint), `v2-shot-8.mp4` (`flipX: true`, `startFromSec: 0.50`, minimal CTA).
  - **Minimal New Solo Captures:** Optional **2 instant `mcpfabric` PNGs** (`v4-gui-cpvp.png` showing `/cpvp` fast-crystal settings/chat + `v4-gui-rtpqueue.png` showing real `RTP Queue` GUI). Zero human actors, zero staged opponents.
- **Pinned Comment Conversion Funnel:** Includes `cpvpnetwork.net`, `Port 19132`, plus a 1-line console helper note (*"PS5/Xbox: Use BedrockTogether app with IP `cpvpnetwork.net` & Port `19132`"* — directly answering the #1 console TikTok comment question!).

---

## 6. Bonus Seasonal Note (December Only)
Because `@filmer` confirmed **`/santaevent`** (Santa's sleigh circling `/spawn` dropping presents), **`/advent`** (Advent Calendar), and **`/presents`** (hidden spawn present hunt) are live right now alongside our already-snowy Christmas `/spawn` footage, we can spin up a fast 15-second seasonal bonus Short later in December without disrupting the evergreen Video 03 (`/afk` → `/shardshop`) → Video 04 (Console `Port 19132` + `/cpvp`) rollout.

---

## Next Step (HOLD FOR USER GO)
Waiting for user VoiceStudio TTS tuning and approval to pick **Top Recommended (`/afk` → Shards → `/shardshop`)** or **Runner-Up (Console `Port 19132` + `/cpvp`)** before `@coordinator` wakes `@scripter`.
