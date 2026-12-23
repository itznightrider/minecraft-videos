#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SFX_DIR = path.join(ROOT, "public", "sfx");
const FF_ARGS_PREFIX = ["-y", "-hide_banner", "-loglevel", "error"];

const SOUND_MAP = [
  {
    key: "minecraft/sounds/item/totem/use_totem.ogg",
    out: "mc-totem.wav",
  },
  {
    key: "minecraft/sounds/random/explode1.ogg",
    out: "mc-explode.wav",
  },
  {
    key: "minecraft/sounds/random/orb.ogg",
    out: "mc-orb.wav",
  },
  {
    key: "minecraft/sounds/item/armor/equip_netherite1.ogg",
    out: "mc-equip-netherite.wav",
  },
  {
    key: "minecraft/sounds/random/glass1.ogg",
    out: "mc-glass.wav",
  },
  {
    key: "minecraft/sounds/random/click.ogg",
    out: "mc-plate.wav",
  },
  {
    key: "minecraft/sounds/random/wood_click.ogg",
    out: "mc-button.wav",
  },
  {
    key: "minecraft/sounds/random/click_stereo.ogg",
    out: "mc-click.wav",
  },
  {
    key: "minecraft/sounds/random/levelup.ogg",
    out: "mc-levelup.wav",
  },
  {
    key: "minecraft/sounds/random/pop.ogg",
    out: "mc-pop.wav",
  },
  {
    key: "minecraft/sounds/random/explode2.ogg",
    out: "mc-explode2.wav",
  },
  {
    key: "minecraft/sounds/random/explode3.ogg",
    out: "mc-explode3.wav",
  },
  {
    key: "minecraft/sounds/random/explode4.ogg",
    out: "mc-explode4.wav",
  },
  {
    key: "minecraft/sounds/block/respawn_anchor/charge1.ogg",
    out: "mc-anchor-charge.wav",
  },
  {
    key: "minecraft/sounds/damage/hit1.ogg",
    out: "mc-hurt.wav",
  },
  {
    key: "minecraft/sounds/entity/player/attack/crit1.ogg",
    out: "mc-crit.wav",
  },
  {
    key: "minecraft/sounds/entity/player/attack/strong1.ogg",
    out: "mc-strong.wav",
  },
  {
    key: "minecraft/sounds/item/armor/equip_diamond1.ogg",
    out: "mc-equip-diamond.wav",
  },
  {
    key: "minecraft/sounds/dig/stone1.ogg",
    out: "mc-obsidian.wav",
  },
  {
    key: "minecraft/sounds/random/bow.ogg",
    out: "mc-pearl.wav",
  },
  {
    key: "minecraft/sounds/ui/toast/challenge_complete.ogg",
    out: "mc-challenge.wav",
  },
  {
    key: "minecraft/sounds/mob/villager/yes1.ogg",
    out: "mc-villager-yes.wav",
  },
  {
    key: "minecraft/sounds/mob/villager/no3.ogg",
    out: "mc-villager-no.wav",
  },
  {
    key: "minecraft/sounds/mob/warden/heartbeat_3.ogg",
    out: "mc-heartbeat.wav",
  },
];

function getCandidateAssetRoots() {
  const appData = process.env.APPDATA || "";
  const home = process.env.USERPROFILE || process.env.HOME || "";
  const roots = [
    appData && path.join(appData, "PrismLauncher", "assets"),
    appData && path.join(appData, ".minecraft", "assets"),
    home && path.join(home, ".local", "share", "PrismLauncher", "assets"),
    home && path.join(home, ".minecraft", "assets"),
  ].filter(Boolean);

  return roots.filter((dir) => fs.existsSync(path.join(dir, "indexes")) && fs.existsSync(path.join(dir, "objects")));
}

function getSortedIndexFiles(indexesDir) {
  return fs
    .readdirSync(indexesDir)
    .filter((file) => file.endsWith(".json"))
    .sort((a, b) => {
      const aNum = Number.parseFloat(a);
      const bNum = Number.parseFloat(b);
      if (!Number.isNaN(aNum) && !Number.isNaN(bNum) && aNum !== bNum) {
        return bNum - aNum;
      }
      return b.localeCompare(a);
    })
    .map((file) => path.join(indexesDir, file));
}

function findObjectHash(assetRoots, soundKey) {
  for (const root of assetRoots) {
    const indexesDir = path.join(root, "indexes");
    for (const indexFile of getSortedIndexFiles(indexesDir)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(indexFile, "utf8"));
        const entry = parsed?.objects?.[soundKey];
        if (!entry?.hash) continue;
        const objectPath = path.join(root, "objects", entry.hash.slice(0, 2), entry.hash);
        if (fs.existsSync(objectPath)) {
          return { objectPath, indexFile: path.basename(indexFile) };
        }
      } catch {
        // Ignore malformed index JSON files and continue searching
      }
    }
  }
  return null;
}

function main() {
  const assetRoots = getCandidateAssetRoots();
  if (assetRoots.length === 0) {
    console.log(
      "[extract-mc-sfx] No Minecraft asset index found in %APPDATA%\\PrismLauncher\\assets or %APPDATA%\\.minecraft\\assets. Launch Minecraft 26.3 once, then re-run node scripts/extract-mc-sfx.mjs.",
    );
    process.exit(0);
  }

  fs.mkdirSync(SFX_DIR, { recursive: true });
  let extracted = 0;

  for (const item of SOUND_MAP) {
    const outPath = path.join(SFX_DIR, item.out);
    if (fs.existsSync(outPath)) {
      extracted += 1; // keep the user's own version
      continue;
    }
    const match = findObjectHash(assetRoots, item.key);
    if (!match) {
      console.warn(`[extract-mc-sfx] Missing asset key ${item.key} (skipping ${item.out})`);
      continue;
    }

    execFileSync("ffmpeg", [...FF_ARGS_PREFIX, "-i", match.objectPath, "-ar", "48000", "-ac", "2", outPath], {
      stdio: "inherit",
    });
    console.log(`[extract-mc-sfx] Extracted ${item.out} from ${match.indexFile}`);
    extracted += 1;
  }

  console.log(`[extract-mc-sfx] Done (${extracted}/${SOUND_MAP.length} vanilla sounds ready in public/sfx).`);
}

main();
