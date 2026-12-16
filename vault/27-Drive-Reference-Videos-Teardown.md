# 27 — Google Drive Reference Videos Teardown (`2.mp4`–`5.mp4`)

> **Source Folder:** [Google Drive Reference Folder](https://drive.google.com/drive/folders/1j7EP1a15hGZuuIoCapHWVBb7vrUQ3Kx7?usp=sharing)
> **Local Storage (Gitignored):** `vault/references/2.mp4`, `3.mp4`, `4.mp4`, `5.mp4`

These four **`1080×1920 @ 60fps`** reference ads prove one core truth: you don't need fake CSS popups or loud announcer hype to make CPVP Network ads convert — you combine **player-perspective anti-ad hooks**, **in-game visual stagecraft** (podiums, item rain, real NPC holograms), **60fps orbital/top-down Flashback shots**, **1-word centered white captions**, and a **clean `IP` + `PORT` stacked blur-outro**.

Even better: all four videos reuse a **shared pool of ~12–15 solo/Flashback clips** across completely different hook angles.

---

## 1. Embedded Reference Videos (Obsidian Playback)

![[references/2.mp4]]
![[references/3.mp4]]
![[references/4.mp4]]
![[references/5.mp4]]

---

## 2. Empirical Benchmark Metrics (`node scripts/analyze-video.mjs`)

| File | Stream | Bitrate | Duration | Audio & Loudness | Trailing Silence | Visual Cuts (`>0.28`) | Avg Shot | Max Unbroken Gap |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| **`2.mp4`** | `1080×1920 @ 60fps` | `37.99 Mbps` | `22.50s` | `44.1 kHz` 2ch · **`-17.7 dB`** mean / `0 dB` peak | `0s` | `10` (`1.45, 4.45, 5.90, 7.77, 10.37, 12.13, 14.27, 15.30, 17.43, 20.03s`) | `2.05s` | `3.00s` |
| **`3.mp4`** | `1080×1920 @ 60fps` | `39.40 Mbps` | `20.22s` | `44.1 kHz` 2ch · **`-17.3 dB`** mean / `0 dB` peak | `0s` | `8` (`1.15, 4.22, 5.12, 6.82, 9.85, 11.75, 14.60, 16.30s`) | `2.25s` | `3.92s` |
| **`4.mp4`** | `1080×1920 @ 60fps` | `39.25 Mbps` | `21.87s` | `44.1 kHz` 2ch · **`-17.1 dB`** mean / `0 dB` peak | `0s` | `12` (`0.82, 2.25, 3.82, 5.70, 10.95, 13.13, 13.77, 14.48, 16.80, 17.60, 19.82, 21.85s`) | `1.68s` | `5.25s` |
| **`5.mp4`** | `1080×1920 @ 60fps` | `38.89 Mbps` | `20.17s` | `44.1 kHz` 2ch · **`-17.0 dB`** mean / `0 dB` peak | `0s` | `10` (`1.52, 2.85, 4.07, 6.03, 8.13, 9.18, 10.33, 14.22, 14.83, 16.97s`) | `1.83s` | `3.89s` |

*(Note: Keep our Remotion peak headroom safely at **`<= -1.0 dB`** via `loudnorm` / limiter rather than `0 dB`.)*

---

## 3. Video-by-Video Breakdown

### `2.mp4` (`22.50s`) — *Curiosity Story Hook ("Assumed He Dropped $50")*
- **Spoken Script:** *"I saw a brand new player flexing the highest rank in chat and assumed he just dropped 50 bucks on the store. Turns out, CPVP Network literally hands out its best rank for free. It plays like old Donut SMP shop survival on Java and Bedrock, gives you daily cash and a fresh kit every 15 minutes, plus a Christmas present hunt around spawn right now. Join with the IP and port on screen."*
- **Visual Sequence:**
  1. `0.00–1.45s`: Casual player character on stone cliff -> cuts immediately to **Diamond-block hero pedestal** overlooking mountain (`flexing the highest rank`).
  2. `3.00–5.90s`: **Money-bill / Emerald rain** showering onto player (`dropped 50 bucks on the store`).
  3. `5.90–7.77s`: Spawn courtyard aerial push -> **top-down spawn logo smash** (`CPVP NETWORK` 3D End Crystal logo dead-center, zero caption overlap).
  4. `7.77–10.37s`: **3-column Iron / Diamond / Gold Podium** with vanilla Steves lower and hero higher (`best rank for free`).
  5. `10.37–17.43s`: Terrain flyover -> **Earth-head NPC hologram** (`Shop Survival Server / Online: 32 / ▶ CLICK To Connect`) -> **money rain** -> player equipping fresh gear on cobblestone ledge (`fresh kit every 15 minutes`).
  6. `17.43–20.03s`: Night spawn gift chase (`Christmas present hunt`).
  7. `20.03–22.50s`: **Smooth blur transition** over stone bridge with centered `IP: CPVPNETWORK.NET` / `PORT: 19132`.

### `3.mp4` (`20.22s`) — *Humor / Owner Joke Hook ("Owner Forgot How to Make Money")*
- **Spoken Script:** *"Pretty sure the owner of this server forgot how to make money. On CPVP Network, new players get the top rank completely free, daily cash, and a fresh kit every 15 minutes. It runs classic Donut SMP style shop survival on both Java and Bedrock, and they just hid Christmas presents all over spawn with stacked rewards. Join with this IP and..."*
- **Visual Sequence:**
  1. `0.00–2.80s`: Ice pillar character -> Diamond armor flex -> **Gold & Diamond-block Vault with raining Diamonds** (`make money`).
  2. `2.80–4.22s`: **Top-down aerial logo smash** (`CPVP NETWORK` popping cleanly over sunlit plaza).
  3. `4.22–6.82s`: **Lineup of 5 Steve players** -> **3-column Emerald/Diamond/Gold Podium** (`top rank completely free`).
  4. `6.82–9.85s`: **Raining money/emeralds** (`daily cash`) -> **raining splash potions** onto armored fighter (`fresh kit every 15 minutes`).
  5. `9.85–14.60s`: Stone ruins reveal -> **Shop Survival NPC hologram** (`Java and Bedrock`).
  6. `14.60–18.50s`: Real **`PRESENT #7 / You hid presents here! / ▶ CLICK to Collect`** chest inside lantern room -> **crane orbit over giant Christmas Spawn presents**.
  7. `18.50–20.22s`: Crisp blur CTA (`IP: CPVPNETWORK.NET` / `PORT: 19132`) cut tightly at end of speech (`0s` tail silence).

### `4.mp4` (`21.87s`) — *Challenge Hook ("Bet You Can't Find Every Present")*
- **Spoken Script:** *"Bet you can't find every hidden Christmas present around this spawn without a guide. CPVP Network just dropped its Christmas update with crazy rewards tucked all over the lobby, on top of old Donut SMP style shop survival for Java and Bedrock. Even better, new players start with the best rank free, daily money, and fresh gear every 15 minutes. Join with the IP and port on screen."*
- **Visual Sequence:**
  - Opens immediately on character -> **`PRESENT #7` interactive reveal** (`0.82s`) -> **Christmas Spawn aerial flyover** (`2.25s`) -> **top-down logo smash** (`3.82s`).
  - Uses tight rapid-fire proof cuts (`avg 1.68s`) combining potions rain, Shop Survival NPC hologram, bedrock jail/block prop gags, 5-Steve lineup, money rain, and gear equip before the final `IP: CPVPNETWORK.NET` / `PORT: 19132` blur outro.

### `5.mp4` (`20.17s`) — *Contrarian Punchline Hook ("Have to Try to Stay Broke")*
- **Spoken Script:** *"You actually have to try to stay broke on this server. CPVP Network brings back classic Donut SMP shop survival on Java and Bedrock, hands new players the best rank for free, pays you daily cash, and drops a fresh kit every 15 minutes. Right now you can even hunt hidden Christmas presents around spawn for extra loot. Join with this IP and..."*
- **Visual Sequence:**
  - Instant player close-up -> spawn temple reveal (`1.52s`) -> **top-down logo smash** (`2.85s`) -> terrain sweep -> Shop Survival NPC -> Red/Blue PvP hero pose -> 3-tier Podium -> Diamond rain -> Splash Potion rain -> Spawn tree -> `PRESENT #7` -> Giant Spawn presents -> **clean cross-zoom blur CTA** (`IP: CPVPNETWORK.NET` / `PORT: 19132`).

---

## 4. What Makes These 4 Ads Work (Upgrades to Apply Across CPVP Network Videos)

1. **In-Game Visual Stagecraft Replaces CSS Widgets:**
   - Instead of drawing web badges or CSS chat boxes to explain *"free rank"* or *"daily cash"*, stage it **inside Minecraft** with Flashback: raining emeralds/diamonds/potions, 3-block podiums, multi-player/armor-stand lineups, and tight close-ups of real server NPC holograms (`CLICK To Connect`, `PRESENT #7`).
2. **Dead-Clean Top-Down Plaza Logo Beat (`~3–4s` mark):**
   - Put the transparent **`CPVP NETWORK` End Crystal logo** on a dedicated **`0.8–1.2s` top-down birds-eye spawn shot** right when speaking *"CPVP Network"* — and pause `WordCaptions` during that brand beat (`~0.8s`) so the logo never collides with captions.
3. **Calm, Witty Conversational Voice (Zero Commercial Yelling):**
   - Notice the delivery speed (~2.9 words/sec) and wry, relaxed creator tone (*"Pretty sure the owner of this server forgot how to make money."*, *"You actually have to try to stay broke..."*). Never add hyped radio-commercial instructions to TTS. For free local synthesis, **`Kokoro-82M` (`--engine kokoro`, `am_michael:0.55,am_puck:0.45`)** or calm **VoiceStudio `omnivoice` `"GenZ Creator"`** matches this cadence cleanly.
4. **Pure Center Captions + Tight Cut Loop + Clean 2-Line CTA:**
   - **Captions:** 1 word dead-center (`50%` Y), `#FFFFFF` white, bold geometric sans, dark outline + subtle drop shadow, natural sentence casing.
   - **CTA Outro:** Smooth backdrop blur whip-in showing just:
     - Line 1: **`IP: CPVPNETWORK.NET`**
     - Line 2: **`PORT: 19132`**
     Cut tight right as the last word ends (`<= 0.1s` tail) to trigger automatic TikTok/Shorts rewatches.
5. **1 Clip Shoot -> 4+ Unique Hook Angles:**
   - Capture 10–15 varied 60fps Flashback shots once, then multiply output by shipping 4–5 distinct hook scripts (`Story`, `Owner Joke`, `Challenge`, `Contrarian`, `Tutorial`) in different beat orders.
