# CPVP Network: facts checked in the game

Last checked 2026-12-28. Prices, events and kit contents change: check live before using one. Replace outdated lines instead of adding a changelog.

- Java and Bedrock IP `cpvpnetwork.net`, Bedrock port `19132`, `discord.gg/cpvpnetwork`, `store.cpvpnetwork.net`
- Modes: DonutSMP-style shop survival and a Crystal PvP arena that resets on a timer (often 30 min apart, but on 2026-12-23 two expected resets did not come: never promise the interval)
- Scoreboard: money, playtime, kills, deaths, Shards, team
- If the lobby NPC says "Maintenance", join Survival through the Server Selector (End Crystal, row 1 col 4)
- Rows and columns below count from 0

## Kits
- `/kit`: MEMBER KIT (row 1, col 3), free for every player, 15 min cooldown. Left-click claims, right-click edits the layout: every slot including armor and offhand, "Save layout" keeps it as your own for that kit. Full diamond armor, Sharpness V sword, 22 totems, 64 crystals, 64 obsidian, 64 respawn anchors, 64 glowstone, pearls, golden apples, XP.
- The crystal icon in `/kit` switches **every kit to its Mace version**. **Never show that one, this is a Crystal PvP server.** Mace MEMBER KIT, only to recognise it: diamond armor and sword, mace (Density IV, Unbreaking III, Mending), axe, shield, spear, 64 wind charges, pearls, 32 golden apples, totems. Also 15 min.
- **Needs all 36 inventory slots free**, otherwise "Make room first" and nothing is used up.
- RESPAWN KIT comes automatically after every death: iron armor, 11 totems (one in the offhand), 32 crystals, 64 obsidian, diamond sword and pickaxe, 64 pearls, 16 golden apples, 8 anchors, 16 glowstone, 96 XP bottles. Its items vanish on death, only other items drop, so they never pile up. Clear it before using `/kit` again. It is always the crystal kit, so never promise a mace after death.
- Without armor one crystal or anchor next to the player uses exactly one totem: 23 explosions until death. With kit armor a crystal takes about 3 HP, an anchor about 15.
- End crystals on obsidian leave no crater; respawn anchors do, and they throw the player into the air.

## Money
- **Methods to show: bone blocks, kelp, bamboo, sea pickles, pink petals. Never logs.**
- `/worth <item>` shows the base price. Per 64: bone block $27.2K, dried kelp block $19.2K, block of bamboo $8.96K, pink petals $1.6K, kelp $1.28K, bamboo $960.
- `/sell`: put items in, closing the menu sells them. A matching player `/order` that pays more is filled automatically (`(order)` in chat). 64 bone blocks once paid $57.60K that way; do not promise that.
- `/weeklymeta`: one item sells for 1.5x, the tooltip shows new price, old price and time left (sea pickle $13.5 instead of $9, runs until about 2026-12-25). Seller stands at spawn next to the start point.
- `/order`: player buy orders. To buy: Your orders, New order, item name through chat, amount, price; the money comes back when you cancel. Too low a price stays unfilled. `/ah`: auction house. `/shop`: farming, gear, blocks and more, buy with +1/+10/+64.

## Free rewards
- `/afk`: 5s warmup, then 1 Shard per minute with a countdown above the hotbar.
- `/shardshop`: KEYALL KEY 250 Shards; SELL AXE 750 (break a chest, sells everything inside, lasts 3 days); TREE CHOPPER 1,500 (fells a whole tree).
- `/daily`: pick 3 rewards, confirm with the lime dye.
- `/advent`: December calendar. **One per player, not per account**; a second account is refused.

## Other
- `/rtp` or the globe at spawn: overworld (50k x 50k), nether, end, 5s warmup. `/spawn` goes back.
- `/duel` (checked 2026-12-25): Crystal, Sword and Mace, each with a tier (Iron I, II, III, Gold ...). Everyone starts at Iron I 0%; a win gave +18 to +19% in Iron. "Find a match" looks for someone close to your tier: never promise an instant match. Leaderboard top 10 per mode; on 2026-12-25 place 10 in Crystal was only Iron I 68%, so four wins were enough. Check again before posting. Hide other players' names.
- Lootdrops are announced server-wide and land in or next to the PvP arena. The minute shifts: :12:52 / :42:52 on 2026-12-25, :02:04 / :32:04 on 2026-12-28, and **not every half hour** has one. The arena is reset 40 s after that minute (chat counts down 30, 10, 5 s), every crater is gone in under 2 s. Never promise an interval. Chat shows everyone the coordinates. RARE, EPIC or LEGENDARY; the first player takes everything, after 10 minutes it is gone. Seen: 2-4 maces, enchanted books, 4 skeleton spawners (RARE), 16 skeleton spawners and 1 drill (EPIC, twice), 32 skeleton spawners (LEGENDARY), 8 enchanted golden apples (EPIC, 2026-12-28). Players paid $1.5M-2M per skeleton spawner in chat on 2026-12-25.
- Build limit: last block at y 319. A fall from there to y 77 takes 5.3s; a totem saves it.
- `/shop` purchases need the real mouse. `/sethome` does not exist, `/home 1` works as a command (5 s warmup), `/home` cannot be set at y 272-320.
- `/bounty`, `/cf` (coinflip): were empty when checked. `/team` creates a team.
- **Do not exist or are unverified:** `/tools`, `/warp ffa`, `/koth`, `/queue`.
- Staff accounts see `[AC]` messages in chat; keep chat out of the picture.
