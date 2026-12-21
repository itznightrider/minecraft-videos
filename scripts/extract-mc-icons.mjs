#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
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
  // A JAR is a ZIP: the bsdtar that ships with Windows 10/11 and macOS reads it, Linux uses unzip.
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mc-icons-"));
  const summary = { extracted: 0, total: Object.keys(ICON_MAP).length, missing: [] };
  try {
    for (const [entry, outName] of Object.entries(ICON_MAP)) {
      try {
        if (process.platform === "linux") {
          execFileSync("unzip", ["-qo", chosenJar, entry, "-d", tmpDir], { stdio: "ignore" });
        } else {
          const tar = process.platform === "win32" ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "tar";
          execFileSync(tar, ["-xf", chosenJar, "-C", tmpDir, entry], { stdio: "ignore" });
        }
        fs.copyFileSync(path.join(tmpDir, ...entry.split("/")), path.join(OUT_DIR, outName));
        summary.extracted++;
      } catch {
        summary.missing.push(entry);
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log(
    `[extract-mc-icons] Extracted ${summary.extracted}/${summary.total} vanilla sprites from ${path.basename(chosenJar)} -> public/icons/mc/`,
  );
  if (summary.missing.length > 0) {
    console.warn("[extract-mc-icons] Missing entries:", summary.missing.join(", "));
  }
}

main();
