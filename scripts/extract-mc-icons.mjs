#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "icons", "mc");

const ICON_MAP = {
  "assets/minecraft/textures/gui/sprites/toast/advancement.png": "toast-advancement.png",
  "assets/minecraft/textures/item/emerald.png": "emerald.png",
  "assets/minecraft/textures/item/barrier.png": "barrier.png",
  "assets/minecraft/textures/item/totem_of_undying.png": "totem.png",
  "assets/minecraft/textures/item/end_crystal.png": "end-crystal.png",
  "assets/minecraft/textures/item/diamond_sword.png": "diamond-sword.png",
  "assets/minecraft/textures/item/netherite_sword.png": "netherite-sword.png",
  "assets/minecraft/textures/item/netherite_chestplate.png": "netherite-chestplate.png",
  "assets/minecraft/textures/item/bamboo.png": "bamboo.png",
  "assets/minecraft/textures/item/gold_ingot.png": "gold-ingot.png",
  "assets/minecraft/textures/item/golden_apple.png": "golden-apple.png",
  "assets/minecraft/textures/item/ender_pearl.png": "ender-pearl.png",
  "assets/minecraft/textures/item/nether_star.png": "nether-star.png",
  "assets/minecraft/textures/item/clock_00.png": "clock.png",
};

function findMinecraftClientJars() {
  const appData = process.env.APPDATA || "";
  const home = process.env.USERPROFILE || process.env.HOME || "";
  const roots = [
    appData && path.join(appData, "PrismLauncher", "libraries", "com", "mojang", "minecraft"),
    appData && path.join(appData, ".minecraft", "versions"),
    home && path.join(home, ".local", "share", "PrismLauncher", "libraries", "com", "mojang", "minecraft"),
    home && path.join(home, ".minecraft", "versions"),
  ].filter(Boolean);

  const jars = [];
  for (const base of roots) {
    if (!fs.existsSync(base)) continue;
    for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const subDir = path.join(base, entry.name);
      for (const file of fs.readdirSync(subDir)) {
        if (file.endsWith(".jar")) {
          const full = path.join(subDir, file);
          const stat = fs.statSync(full);
          if (stat.size > 10_000_000) {
            jars.push({ version: entry.name, full, mtimeMs: stat.mtimeMs });
          }
        }
      }
    }
  }

  // Prefer 26.3 or newest numerical version
  jars.sort((a, b) => {
    if (a.version === "26.3" && b.version !== "26.3") return -1;
    if (b.version === "26.3" && a.version !== "26.3") return 1;
    const cmp = b.version.localeCompare(a.version, undefined, { numeric: true });
    return cmp !== 0 ? cmp : b.mtimeMs - a.mtimeMs;
  });

  return jars;
}

function main() {
  const jars = findMinecraftClientJars();
  if (jars.length === 0) {
    console.log(
      "[extract-mc-icons] No Minecraft client JAR found in %APPDATA%\\PrismLauncher or %APPDATA%\\.minecraft. Launch Minecraft once, then re-run node scripts/extract-mc-icons.mjs.",
    );
    process.exit(0);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const chosenJar = jars[0].full;
  const pyCmd = process.platform === "win32" ? "python" : "python3";

  const pyScript = `
import json, os, sys, zipfile
jar_path, out_dir, mapping_json = sys.argv[1], sys.argv[2], sys.argv[3]
mapping = json.loads(mapping_json)
extracted = 0
missing = []
with zipfile.ZipFile(jar_path, "r") as z:
    names = set(z.namelist())
    for zip_entry, out_name in mapping.items():
        if zip_entry not in names:
            missing.append(zip_entry)
            continue
        with z.open(zip_entry) as src, open(os.path.join(out_dir, out_name), "wb") as dst:
            dst.write(src.read())
        extracted += 1
print(json.dumps({"extracted": extracted, "total": len(mapping), "missing": missing}))
`;

  const outJson = execFileSync(pyCmd, ["-c", pyScript, chosenJar, OUT_DIR, JSON.stringify(ICON_MAP)], {
    encoding: "utf8",
  }).trim();

  const summary = JSON.parse(outJson);
  console.log(
    `[extract-mc-icons] Extracted ${summary.extracted}/${summary.total} vanilla sprites from ${path.basename(chosenJar)} -> public/icons/mc/`,
  );
  if (summary.missing.length > 0) {
    console.warn("[extract-mc-icons] Missing entries:", summary.missing.join(", "));
  }
}

main();
