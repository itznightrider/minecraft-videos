# 37 — Minecraft Pixel-Art Icons & Curated Emoji Library

> **Golden Rule for Video 12+:** **NEVER** use generic system Unicode emojis, modern rounded SaaS pills, or non-Minecraft internet memes inside CPVP Network videos! Every badge, toast, stamp, and floating metric MUST use crisp pixel-art icons (`imageRendering: "pixelated"`) paired with authentic Minecraft frames (vanilla dark-slate Achievement toast `toast-advancement.png` or dark-purple tooltip borders `#5000FF`).

---

## 1. Strictly Excluded Non-Minecraft Items
Never slice, reference, or insert non-Minecraft meme images or off-style icons from the Discord sheet:
- **Excluded:** Pepe memes, party yellow faces, flat yellow circle emojis, dog/person photos, Redbull / anime memes, TikTok/Twitch/YouTube app logos, blurry wireframes, skeleton camel, Santa hat, and the low-res square CPVP thumbnail (we use `public/brand/logo.png` instead).

---

## 2. Vanilla Minecraft `26.3` Sprites (`public/icons/mc/`)
Extracted directly from `minecraft-26.3-client.jar` via `node scripts/extract-mc-icons.mjs` (`npm run icons`):

| File (`public/icons/mc/...`) | Best Use Case |
| :--- | :--- |
| `toast-advancement.png` | Official dark-slate Minecraft Achievement frame (`AdvancementToast` background) |
| `emerald.png` | Default Advancement Toast icon, `/shop`, `/sell`, trading payouts |
| `barrier.png` | Hard server block / rule-violation / locked mechanic overlays |
| `totem.png` | Totem pop / clutch save / Crystal PvP survival proof |
| `end-crystal.png` | Crystal PvP hooks, explosions, Arena Cpvp callouts |
| `diamond-sword.png` | Starter `/kit` sword, Bamboo 1-tick slicing, `/duel` Sword mode |
| `netherite-sword.png` | End-game PvP, overpowered gear upgrades |
| `netherite-chestplate.png` | Full stacked armor / zero-grind gear reveals |
| `bamboo.png` | Bamboo farm & `/sell` money loops |
| `gold-ingot.png` | Coins, wealth, `/daily` cash rewards |
| `golden-apple.png` | PvP sustain / stacked inventory proof |
| `ender-pearl.png` | Clutches, `/rtp`, fast movement hooks |
| `nether-star.png` | Top ranks, special perks, Crate Keys |
| `clock.png` | Speedruns (*"60 seconds"*), `/afk` timer, `15m` kit cooldowns |

---

## 3. Curated CPVP Pixel-Art Emojis (`public/icons/mc-emoji/`)
Cleaned RGBA sprites (`428×288` sheet -> border flood-fill alpha -> tight crop, zero meme clutter):

| Category | Available Files (`public/icons/mc-emoji/...`) | Best Use Case |
| :--- | :--- | :--- |
| **Economy & Money** | `money-stack.png`, `emerald-gem.png`, `bars-up.png`, `chart-up.png`, `chart-down.png`, `gift.png` | `/sell` payouts, `/order` profits, scoreboard wealth, crashed rival economies |
| **PvP & Crystals** | `crystal-pink.png`, `crystal-gold.png`, `crystal-green.png`, `crystal-mint.png`, `crystal-frame.png`, `sword-purple.png`, `rocket.png`, `crate-key.png` *(custom Gemini 16-bit)* | Crystal PvP mode badges, fireworks/boosts, enchanted combat, `/advent` & Crate Key rewards |
| **Ranks & Podiums** | `crown.png`, `trophy.png`, `medal-1.png`, `medal-2.png`, `medal-3.png`, `starburst.png`, `target.png`, `party-popper.png` | `#1`/`#2`/`#3` tier lists, Duels leaderboards, top-rank reveals |
| **Status & Rejection** | `red-x.png`, `warning.png`, `check.png`, `question.png`, `bedrock.png` | Competitor flaw `RedRejectionStamp` (`NO /SHOP`, `HACKERS`), Myth/Quiz hooks, Bedrock Edition callouts |
| **Menus & Utility** | `edit-kit.png`, `wrench.png`, `gavel.png`, `alarm-clock.png`, `earth.png` | `/kit` right-click Layout Editor, `/ah` Auction House gavel, `15m` timer, `/rtp` Overworld globe |

---

## 4. Remotion Usage (`src/components/ReferenceVfx.tsx` & `ShortsEngine`)
- **Toast:** `<AdvancementToast subtitle="Like the video!" iconSrc="icons/mc/emerald.png" />` (renders official `toast-advancement.png` backing + pixel shadow).
- **Rejection Stamp:** `"rejectionStamp": { "label": "NO /SHOP", "iconSrc": "icons/mc-emoji/red-x.png" }` + matching red `ScreenTintFlash` & `error-buzz.wav`.
- **Checkmark Stamp:** `"checkmarkStamp": { "label": "BEST LAYOUT", "iconSrc": "icons/mc-emoji/check.png" }` + matching green `ScreenTintFlash` & `mc-orb.wav` / `mc-levelup.wav`.
- **Minecraft Tooltip Metric:** `"floatingMetric": { "text": "+$4.96K AUTO-SELL", "iconSrc": "icons/mc-emoji/money-stack.png" }` (dark-purple `#5000FF` tooltip chrome).
- **Standalone Sprite Pop:** `"pixelPop": { "iconSrc": "icons/mc-emoji/money-stack.png", "size": 132 }`.
- **Custom Missing Emojis:** Generate missing 16-bit pixel icons via `image-generator` matching this exact style and save to `public/icons/mc-emoji/`. Use emojis selectively — never spam them or use meme emojis.
