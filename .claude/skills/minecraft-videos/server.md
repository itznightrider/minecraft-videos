# CPVP Network: facts checked in the game

Last checked 2026-12-22. Prices, events and kit contents change: check live before using one. Replace outdated lines instead of adding a changelog.

- Java and Bedrock IP `cpvpnetwork.net`, Bedrock port `19132`, `discord.gg/cpvpnetwork`, `store.cpvpnetwork.net`
- Modes: DonutSMP-style shop survival and a Crystal PvP arena that resets on a timer (often 30 min apart, but on 2026-12-23 two expected resets did not come: never promise the interval)
- Scoreboard: money, playtime, kills, deaths, Shards, team
- If the lobby NPC says "Maintenance", join Survival through the Server Selector (End Crystal, row 1 col 4)
- Rows and columns below count from 0

## Kits
- `/kit`: MEMBER KIT (row 1, col 3), free for every player, 15 min cooldown. Left-click claims, right-click edits the layout. Full diamond armor, Sharpness V sword, 22 totems, 64 crystals, 64 obsidian, 64 respawn anchors, 64 glowstone, pearls, golden apples, XP.
- The crystal icon in `/kit` switches **every kit to its Mace version**. **Never show that one, this is a Crystal PvP server.** Mace MEMBER KIT, only to recognise it: diamond armor and sword, mace (Density IV, Unbreaking III, Mending), axe, shield, spear, 64 wind charges, pearls, 32 golden apples, totems. Also 15 min.
- **Needs all 36 inventory slots free**, otherwise "Make room first" and nothing is used up.
- RESPAWN KIT comes automatically after every death: iron armor, 11 totems, 32 crystals, 8 anchors, 16 glowstone. Clear it before using `/kit` again. It is always the crystal kit, so never promise a mace after death.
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
- `/duel`: gamemodes Crystal, Sword, Mace, and ELO leaderboards.
- Lootdrops are announced server-wide and land in the PvP arena. Seen once: "EPIC LOOTDROP" with 16 skeleton spawners and 1 drill. Timing not checked.
- Build limit: last block at y 319. A fall from there to y 77 takes 5.3s; a totem saves it.
- `/shop` purchases need the real mouse. `/sethome` does not exist, `/home` cannot be set at y 272-320.
- `/bounty`, `/cf` (coinflip): were empty when checked. `/team` creates a team.
- **Do not exist or are unverified:** `/tools`, `/warp ffa`, `/koth`, `/queue`.
- Staff accounts see `[AC]` messages in chat; keep chat out of the picture.
