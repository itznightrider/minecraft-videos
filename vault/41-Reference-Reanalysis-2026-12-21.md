# 41 — Reference Re-Analysis (2026-12-21)

Watched frame by frame: `mkz8p38.mp4` (CheeseSMP, 16.8s, newest pick of the user), Drive refs `2.mp4` and `5.mp4`, and our own Video 13 + 14. `3.mp4` and `4.mp4`: cuts and loudness measured only.
Not re-watched: the TikTok and YouTube links (see notes 07 and 35) and `nqbfsps`, `zdbh7mj`, `kqn73f4` (no longer on disk). Audio was measured, not listened to.

## Why the CheeseSMP ad works
One story with a number: **$0 -> $400**. Every shot moves that number forward.

| Time | Picture | Technique |
| :-- | :-- | :-- |
| 0.0–1.6s | Player in a dark, desaturated forest, big red `$0` over the head | Calm, dark start. The number is the hook, no white flash |
| 1.6–1.9s | Organic shape wipe into a bright spawn | Dark -> bright contrast is the "wow" |
| 2.0–3.1s | Logo spins in from small + tilted, light sweep, then flies out at the top over a soft white flash | No caption on screen while the logo shows |
| 3.1–5.2s | Player with starter kit, golden light, purple tint flash | Player fills a good part of the frame |
| 5.3–6.2s | `/rtp` menu, big blue `"/RTP"` label pops in and flies out at the top | Real gameplay stays visible behind the menu, only darkened |
| 6.2–9.4s | Chops birch trees, blocks really break | Real action, one action per shot |
| 9.6–10.9s | `/sell`: logs in slot -> camera pushes to the button -> tooltip `$400` | Menu about 90% of frame width, slow push-in, caption gone |
| 11.0–12.3s | `$10 -> $400`, red -> orange -> green, picture still grey | Counter pays off the hook |
| 12.3–12.9s | Green flash + blur, picture turns colorful | Color returns exactly at `$400` |
| 12.9–14.2s | Real scoreboard, enlarged | Proof |
| 14.3–16.8s | Bright landscape, IP pill, "now" | Short CTA |

## Us vs. the references
| | References | Video 13 / 14 |
| :-- | :-- | :-- |
| Idea | One story or one joke | List of features, starts with "Stop" |
| Menu width | ~90% of the frame | ~52% of the frame, dark empty space above and below |
| Dark menu shots | 1–2 short ones | About 6.5–7.5s of ~20s |
| Captions on menus | Faded out or replaced by a big `/COMMAND` label | Word sits on top of the tooltip |
| Caption font | Bold rounded sans (Montserrat type), white, black outline | Pixel font |
| Shot variety | New place, light and pose in nearly every shot | Same snow plaza and same clip several times |
| Loudness | -14.0 to -14.8 LUFS | -13.0 / -13.8 LUFS, so loudness is not the problem |

**Bug:** in the end card the pixel font makes the `C` look like `O`/`G` and the last digit of the port look like `8`. `CPVPNETWORK.NET` / `19132` is easy to misread. Use Montserrat for IP and port.

## Rules for the next video
1. One question or number in the first second, answered at the end. No feature list.
2. IP, port and spoken captions in Montserrat ExtraBold. Pixel font only for toasts and small Minecraft-style labels. (The user asked for pixel subtitles on 2026-12-18, so confirm once.)
3. Menus: container about 90% of frame width, push in towards the clicked slot. Tooltip may leave the frame only where it is not needed.
4. No spoken-word caption over a menu. Use one big quoted command label, in and out within ~0.8s.
5. Behind menus: the live game, darkened. No duplicated blurred menu and no black bars.
6. Never two menu shots in a row. Max ~1.5s per menu.
7. Dark/grey -> color at the payoff instead of random flashes.
8. Every shot a different place, light or pose. No clip twice.
9. Stage gags in the game like refs 2–5: podium, item rain, equipping armor.

## Engine work needed (`ShortsEngine`)
- `counter`: from, to, start, duration, red -> green (`MoneyCounter.tsx` exists, not wired into the engine)
- `commandLabel`: quoted command, color, pop in, fly out at the top
- `enterStyle: "shape-wipe"`
- Saturation ramp per scene (grey -> color at a given second)
- `gui-live`: focus point with push-in, background without the duplicated menu
- Separate font settings for captions, toasts and end card
