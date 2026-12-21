# 02b — CPVP Network Server Encyclopedia (Living Knowledge Base)

> **Rule:** Every time we explore `cpvpnetwork.net`, film a new clip, test a command, or ship a new video, **append newly verified server facts here** (and update the skills) so every future script, hook, and shoot gets smarter and 100% accurate. Never invent commands or features—only document what has been observed live in-game.

---

## 1. Core Server Identity & Live Game Modes
- **Server Name:** `CPVP Network`
- **Java & Bedrock IP:** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord & Store:** `discord.gg/cpvpnetwork` · `store.cpvpnetwork.net`
- **Hub / Spawn:** Main Spawn (`cpvpnetwork.net`, seasonal Christmas build observed Dec 2026) with NPC connectors (including the **`Shop Survival Server`** Earth-head tuxedo NPC showing live player count and `CLICK To Connect`) and spawn crates/calendar.
- **Core Playable Modes (Verified Live):**
  1. **DonutSMP-Style Shop Survival** — Economy progression (`/shop`, `/order`, `/ah`, `/rtp` overworld/nether/end, farming like Bamboo, `/afk` Shards, `/shardshop`, `/tools`).
  2. **Crystal PvP Arena (`Arena Cpvp`)** — Live Crystal PvP combat arena that auto-resets on a timer (broadcasts `ARENA ▶ The arena Cpvp resets in 5m / 30s / 10s.` in server chat).

---

## 2. Verified Live Commands, GUIs & Scoreboard

| Command | Verified In-Game Behavior | Captured Asset(s) |
| :--- | :--- | :--- |
| `/kit` / `/kits` | Opens 3-row **`Kits`** chest GUI; `MEMBER KIT` (`row 1, col 3`, Crystal mode, `15m` cooldown) **left-clicks** to claim full Diamond armor, `Diamond Sword` (`Sharpness V`, `Sweeping Edge III`, `Unbreaking III`, `Mending`), Totems, Pearls, Obsidian, End Crystals, Anchors, Glowstone, Golden Apples, XP & Pickaxe, and **right-clicks (`RIGHT-CLICK To Edit Layout`)** to customize exact inventory slot layout so every `/kit` claim drops gear into your personal slots | `v2-gui-kits.png`, `v6-live-kit-claim.mp4` |
| `/daily` | Opens the **`Daily Rewards`** 27-slot chest GUI (`lime_dye` reward icon — pick 3 free daily rewards, shows **`Selected: 0/3`**, confirm via lime dye **`CONFIRM SELECTION`** at `row 2 col 4`) | `v5-gui-daily.png`, `v14-live-daily.mp4` |
| `/rtp` / `/rtp overworld` | Physical rotating sparkling Earth globe at Spawn (`RANDOM TELEPORT / Usage: /rtp / CLICK to Open`, `x=0.5, z=-19.5`) or `/rtp` command opens **`Random Teleport`** GUI (`OVERWORLD` at `row 1 col 2` — 50k×50k border, Netherrack = Nether, End Stone Bricks = End; 5s warmup); `/rtp overworld` teleports directly | `v5-gui-rtp.png`, `v6-live-rtp-overworld.mp4` |
| `/shop` | Opens main **`SHOP`** chest GUI (Gear, Blocks, Food, Totem/PvP, Redstone, Spawners/Amethyst, Shulkers, Farming). Clicking Sugar Cane opens **`FARM (page 1)`** (Carrot, Cactus, **Bamboo** → **`BUYING Bamboo`** w/ `+1 / +10 / +64` green glass panes, Pumpkin, Melon, Kelp, Shulker, Crimson Fungus) | `v2-gui-shop.png`, `v5-gui-shop-farm.png`, `v5-gui-buy-bamboo.png` |
| `/sell` | Spawn `SELL` NPC or `/sell` opens 5-row **`SELL MENU`** (`row 4 col 4` emerald = **`SELL MULTIPLIER`**). **Smart Order-Matching:** When closing `/sell`, items automatically fill matching **`/order`** player buy orders if the order pays higher than base `/worth`, paying above base value (`+$...` green popup) instead of flat shop worth | `v6-gui-sell-filled.png`, `v6-live-sell.mp4` |
| `/worth [item]` | Prints exact base server sell price in chat (e.g., `/worth bamboo` -> `Bamboo sells for $30 each » $1.92K for 64`). Verified Dec 21, 2026: Birch Log and Spruce Log `$75` each / `$4.8K` per 64, Obsidian `$40`, End Crystal `$50`, Totem `$200` | — |
| `/afk` | Passive AFK Shard reward loop (`+1 Shard every 60s` while in AFK area) | — |
| `/shardshop` & `/tools` | Spend earned Shards on `CRATE KEYS` (`row 1 col 3` -> **`KEYALL KEY`**, `250 Shards` for the Keyall crate at Spawn) or `TOOL SHOP` (`row 1 col 4` -> **`Shard Shop ▷ Tools`**: **`SELL AXE`** `750 Shards` — *"Break a chest with it, to sell everything inside. Lasts 3 days."*, **`TREE CHOPPER`** `1,500 Shards` — *"An axe that fells a whole tree with one block."*, plus Drill options) | `v8-live-shardshop.mp4`, `v8-live-tools.mp4` |
| `/ah` | Opens 6-row Player **`Auction House`** GUI (verified live **`$60,000,000` Elytra**, Netherite Maces, enchanted Spears, Heavy Cores, Spawners) | `v8-live-ah.mp4` |
| `/order` | Opens 6-row **`ORDERS (1/1)`** player buy-order marketplace (verified live `$1.33M` order for `1,330,000x Shelter Pottery Sherd`, Bamboo, Golden Apples, Bones, Anchors, Elytras; bottom bar includes Create Order & Collect Orders) | — |
| `/duel` | Opens 5-row **`Duels`** hub GUI (`globe_banner_pattern` `row 1 col 3` -> 4-row **`Duels ▶ Leaderboards`** ELO rankings; `player_head` `row 1 col 4`; `ender_eye` `row 1 col 5`; `diamond_sword` `row 3 col 2` -> 4-row **`Duels ▶ Gamemodes`** featuring **End Crystal** `row 1 col 2`, **Sword** `row 1 col 4`, **Mace** `row 1 col 6`; `compass` `row 3 col 4`; `bell` `row 3 col 6`) | — |
| `/weeklymeta` | Opens 3-row **`Sell Menu \| Weekly Meta`** GUI highlighting the current `1.5×` boosted sell item (verified Dec 21, 2026: **`Sea Pickle`**, **`New Price: $13.5 ($9)`**, **`Status: ACTIVE`**, **`Time Remaining: 4d 5h 11m`**) | `v14-live-weeklymeta.mp4` |
| `/advent` | Live 6-row **`Advent Calendar`** (verified Dec 21, 2026: **`DAY 16`** = `1x CPVP Crate Key` open until Dec 21, **`DAY 17`** = `500 Shards` open until Dec 22, **`DAY 19`** = `750 Shards` open until Dec 24, **`DAY 20`** = `1x CPVP Crate Key` open until Dec 25, **`DAY 21`** = **`$500,000`** open until Dec 25; all *Status: Ready*) **One calendar per player, not per account:** NN5's DAY 21 click was refused with *"You already open the advent calendar with another account"*, so NN5 cannot film a claim + hidden Spawn Christmas presents | `v14-live-advent.mp4` |
| `/bounty` | Opens 6-row **`BOUNTIES (Page: 1/1)`** player bounty board with Bell reload icon *(empty live Dec 21, 2026)* | — |
| `/cf` | Opens 6-row **`COINFLIPS`** player wager GUI (`bell` refresh icon) *(empty live Dec 21, 2026)* | — |
| `/team` | Opens 3-row **`Create A Team`** confirmation GUI (`red`/`lime` dye buttons) | — |
| `RESPAWN KIT` | Automatic death grant (`"KITS ▶ You got the RESPAWN KIT to fight again!"`): full stacked Crystal PvP loadout (64 Obsidian, 32+ End Crystals, Diamond Sword, Ender Pearls, Gapples, Respawn Anchors, Glowstone, Pickaxe, 10+ Totems, XP) | — |
| `/spawn` | Returns player to central hub/spawn | `v2-shot-1/3/6/7/8.mp4` |

### Banned / Unverified Commands (Do NOT Script Unless Verified Live)
- Never use `/warp ffa`, `/koth`, or `/queue` in scripts or captions unless tested and verified on the live server first.

### Scoreboard & Currencies
- Right-hand sidebar displays: `CPVP NETWORK`, Player IGN + ping, **`$ Money`**, **`Playtime`**, **`Kills`**, **`Deaths`**, **`Shards`**, **`Team`**, and `cpvpnetwork.net`.

---

## 3. High-Converting Server Hook Angles (Backed by Real Mechanics)
1. **Day-1 Starter Speedrun (*Huge Save Magnet*):** Join → `/kit` → `/daily` → `/rtp` → Bamboo Farm → sell in `/shop`.
2. **Zero-Work AFK Economy (*Replay / Comment Hook*):** Type `/afk` → stack Shards every `60s` → buy Crate Keys, Spawners & Mythic Tools in `/shardshop` + `/tools` → flip on `/ah` → Crystal PvP.
3. **Order / AH / Coinflip High-Roller Stories:** Sniping `/order` requests, flipping `/ah` steals, or risking millions on `/cf`.
4. **Seasonal / Spawn Hunt Challenges:** `/advent` calendar + hunting hidden presents around `/spawn` (`"Bet you can't find every hidden Christmas present..."`).
5. **Arena Reset Chaos:** Timed `Arena Cpvp` reset countdowns + instant Crystal/Totem action.

---

## 4. Live Capture & `mcpfabric` Rules Specific to `cpvpnetwork.net`
- **Close Chat First:** When `get_screen` reports `screen: "chat"`, always call `close_screen` before sending `/shop`, `/daily`, `/kit`, or `/rtp` so containers open reliably.
- **Click Chest GUIs Cleanly:** Paper/Bukkit chest menus (`SHOP` → `FARM (page 1)` → `BUYING Bamboo`) respond cleanly to `container_transfer({ direction: "take", item: "minecraft:...", count: 1 })`.
- **Clean Frames on Staff Accounts:** Accounts with staff/AC permissions (e.g., `Itznightrider`) receive `[AC]` anti-cheat notifications and vanilla `"Destroy the tree"` toasts on fresh runs. Always hide HUD/chat in Flashback exports (`showChat: false`, `showHotbar: false`, `showScoreboard: false`) and crop container screenshots tightly with `MinecraftGuiScene` (`cropWidth={1080}`).

---

## 5. Growth Changelog

| Date | Verified Server Discoveries Added |
| :--- | :--- |
| 2026-12-13 | Created baseline encyclopedia from live `cpvpnetwork.net` scouting: `/kit`, `/daily`, `/rtp`, `/rtp overworld`, `/shop` → `FARM (page 1)` → `BUYING Bamboo`, `/afk`, `/shardshop`, `/tools`, `/ah`, `/order`, `/advent`, `/cf`, `Arena Cpvp` reset broadcasts, `$ Money` + `Shards` scoreboard, and staff `[AC]` capture rules. |
| 2026-12-14 | Verified live `MEMBER KIT` contents & `15m` Crystal mode cooldown, Spawn floating `RANDOM TELEPORT` Earth globe NPC + `50k x 50k` Overworld `row 1 col 2`, and 5-row `/sell` **`SELL MENU`** + `SELL MULTIPLIER` (`row 4 col 4`) + green `+$...` payout popup. |
| 2026-12-15 | Scouted `/duel` 5-row hub (`Duels ▶ Gamemodes` Crystal/Sword/Mace, `Duels ▶ Leaderboards` ELO rankings, `bell`, `compass`), `/order` 6-row `ORDERS (1/1)` marketplace + `/worth` base rates (`Bamboo = $30 each / $1.92K per 64`), Smart `/sell` auto-order matching above `/worth`, and `/kit` right-click custom kit layout editor. Also confirmed `/elo` is GUI-only via `/duel` (`CommandWhitelist`). |
| 2026-12-18 | Deep live scout for Video 12: verified auto-granted **`RESPAWN KIT`** on death, **`/shardshop`** -> **`SELL AXE`** (`750 Shards`, break chest to sell all inside, 3 days) & **`TREE CHOPPER`** (`1,500 Shards`) & **`KEYALL KEY`** (`250 Shards`), **`/advent`** `DAY 16` (`1x CPVP Crate Key`), live **`/ah`** `$60,000,000` Elytra, **`/order`** `$1.33M` Pottery Sherd bid, **`/bounty`**, **`/cf`**, **`/team`**, and **`/daily`** lore tooltips. |
| 2026-12-21 | Live scout & capture for Video 14: verified **`/weeklymeta`** (`Sell Menu \| Weekly Meta`: `Sea Pickle` `$9 → $13.5` `1.5×`, `Status: ACTIVE`, `4d 5h 11m` left), full **`/advent`** rewards (`DAY 16` `1x CPVP Crate Key`, `DAY 17` `500 Shards`, `DAY 19` `750 Shards`, `DAY 20` `1x CPVP Crate Key`, **`DAY 21` `$500,000`**), **`/daily`** 3-pick flow (`Selected: 0/3`, `CONFIRM SELECTION`), plus confirmed `/bounty` and `/cf` empty live. |
| 2026-12-21 | Video 15: 12 Birch Logs in `/sell` paid exactly `+$900.00` (balance `$8.2k` → `$9.1k`); `/advent` one-calendar-per-player limit found. |
| 2026-12-21 | Live check for Video 16: `MEMBER KIT` tooltip says "The starter gear every player can claim", `15m` cooldown, Crystal/Mace switch. **Needs all 36 inventory slots free**, otherwise "Make room first" and nothing is used up. Gives full Diamond armor, Sharpness V sword, 24 Totems, 64 Crystals. After death the free RESPAWN KIT (iron armor, about 25 slots) must be cleared before `/kit` works again. One crystal took only about 3 HP through the kit armor; one respawn anchor took about 15. |
