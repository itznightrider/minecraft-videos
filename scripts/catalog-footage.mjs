import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");
const footageDir = path.join(rootDir, "public", "footage");
const catalogPath = path.join(footageDir, "catalog.json");

const VIDEO_EXTS = new Set([".mp4", ".mov", ".webm", ".mkv"]);
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

const KNOWN_SEED_METADATA = {
  "v1-shot-1.mp4": {
    tags: ["crystal", "explosion", "hook", "pvp", "shaders"],
    description: "Diamond-armored player facing glowing End Crystal (0.0-1.2s) -> detonation shockwave.",
    bestFor: ["hook", "crystal-impact", "split-comparison-cpvp"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-2.mp4": {
    tags: ["spawn", "beacon", "christmas-tree", "orbit", "shaders"],
    description: "Smooth orbit around CPVP Network Spawn beacon and holiday monument.",
    bestFor: ["brand-reveal", "tier-list-proof", "spawn-intro"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-3.mp4": {
    tags: ["kit", "gear-up", "transformation", "diamond", "totem"],
    description: "Solo /kit empty-to-Diamond armor, sword, and totem gear-up transformation.",
    bestFor: ["kit-proof", "0-to-stacked", "chat-toast-cut"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-4.mp4": {
    tags: ["ffa", "pearl", "obsidian", "crystal", "combo"],
    description: "Arena pearl landing -> obsidian placement -> End Crystal combo (centered around 0.85s).",
    bestFor: ["combat-montage", "speed-ramp-1.5x", "warp-ffa"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-5.mp4": {
    tags: ["crystal", "totem-pop", "shockwave", "slow-mo", "climax"],
    description: "Wide elevated orbit (5.2-5.5 blocks out, +1.5 up) crystal blast + crescent shockwave + Totem pop.",
    bestFor: ["climax-payoff", "impact-silence", "seamless-loop"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-6.mp4": {
    tags: ["sprint", "sword", "totem", "hero", "elo"],
    description: "Hero sprint with Diamond Sword + Totem framed cleanly for upper-third counters (startFromSec 1.35 clears obsidian).",
    bestFor: ["elo-counter", "grayscale-grind-hook", "outro-sprint"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-7.mp4": {
    tags: ["spawn", "plaza", "flyover", "ambient-players", "crossplay"],
    description: "Spawn plaza tour & ambient players/NPC flyover.",
    bestFor: ["crossplay-proof", "community-flyover", "tier-list"],
    hasText: true,
    canFlipX: false,
    usedIn: ["Video01Ad"],
  },
  "v1-shot-8.mp4": {
    tags: ["spawn", "skyline", "twilight", "crane-up", "outro"],
    description: "Golden-twilight Spawn skyline crane-up outro.",
    bestFor: ["cta-outro", "clean-cta", "ip-banner"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video01Ad"],
  },
  "v2-shot-1.mp4": {
    tags: ["spawn", "dolly", "grayscale-candidate", "hook"],
    description: "Spawn dolly opener suited for grayscale boring-grind contrast hooks.",
    bestFor: ["grayscale-hook", "split-comparison-top"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video02Ad"],
  },
  "v2-shot-3.mp4": {
    tags: ["spawn", "orbit", "logo-reveal", "shaders"],
    description: "Unblurred Spawn reveal orbit for transparent logo pop.",
    bestFor: ["brand-reveal", "transparent-logo"],
    hasText: false,
    canFlipX: true,
    usedIn: ["Video02Ad"],
  },
  "v2-gui-shop.png": {
    tags: ["gui", "shop", "chest", "screenshot", "authentic"],
    description: "Live in-game /shop chest GUI screenshot.",
    bestFor: ["gui-proof", "pixel-cursor-hover"],
    hasText: true,
    canFlipX: false,
    usedIn: ["Video02Ad"],
  },
  "v2-gui-kits.png": {
    tags: ["gui", "kits", "chest", "screenshot", "authentic"],
    description: "Live in-game /kits chest GUI screenshot.",
    bestFor: ["gui-proof", "pixel-cursor-click"],
    hasText: true,
    canFlipX: false,
    usedIn: ["Video02Ad"],
  },
};

function resolveFfprobe() {
  const candidates = [
    "ffprobe",
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", "ffprobe.exe"),
  ];
  for (const c of candidates) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      // continue
    }
  }
  return null;
}

function parseFps(rateStr) {
  if (!rateStr || typeof rateStr !== "string") return null;
  const parts = rateStr.split("/");
  if (parts.length === 2) {
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (Number.isFinite(num) && Number.isFinite(den) && den > 0) {
      return Number((num / den).toFixed(2));
    }
  }
  const n = Number(rateStr);
  return Number.isFinite(n) ? n : null;
}

function probeMedia(ffprobe, filePath) {
  if (!ffprobe) return {};
  try {
    const raw = execFileSync(
      ffprobe,
      ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", filePath],
      { encoding: "utf8" }
    );
    const data = JSON.parse(raw);
    const vStream = (data.streams || []).find((s) => s.codec_type === "video") || data.streams?.[0];
    const durationRaw = data.format?.duration ?? vStream?.duration;
    const durationSec = durationRaw ? Number(Number(durationRaw).toFixed(2)) : null;
    return {
      width: vStream?.width ?? null,
      height: vStream?.height ?? null,
      fps: parseFps(vStream?.avg_frame_rate || vStream?.r_frame_rate),
      durationSec,
    };
  } catch {
    return {};
  }
}

function main() {
  fs.mkdirSync(footageDir, { recursive: true });
  const ffprobe = resolveFfprobe();

  let existingMap = {};
  if (fs.existsSync(catalogPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
      for (const item of existing.items || []) {
        if (item?.file) existingMap[item.file] = item;
      }
    } catch {
      existingMap = {};
    }
  }

  const files = fs
    .readdirSync(footageDir, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .filter((name) => {
      const ext = path.extname(name).toLowerCase();
      return VIDEO_EXTS.has(ext) || IMAGE_EXTS.has(ext);
    })
    .sort((a, b) => a.localeCompare(b));

  const items = files.map((fileName) => {
    const fullPath = path.join(footageDir, fileName);
    const ext = path.extname(fileName).toLowerCase();
    const stat = fs.statSync(fullPath);
    const mediaType = VIDEO_EXTS.has(ext) ? "video" : "image";
    const probed = probeMedia(ffprobe, fullPath);
    const prev = existingMap[fileName] || {};
    const seed = KNOWN_SEED_METADATA[fileName] || {};

    return {
      file: fileName,
      staticPath: `footage/${fileName}`,
      mediaType,
      sizeMB: Number((stat.size / (1024 * 1024)).toFixed(2)),
      width: probed.width ?? prev.width ?? null,
      height: probed.height ?? prev.height ?? null,
      fps: mediaType === "video" ? (probed.fps ?? prev.fps ?? null) : null,
      durationSec: mediaType === "video" ? (probed.durationSec ?? prev.durationSec ?? null) : null,
      tags: prev.tags ?? seed.tags ?? [],
      bestFor: prev.bestFor ?? seed.bestFor ?? [],
      description: prev.description ?? seed.description ?? "",
      hasText: prev.hasText ?? seed.hasText ?? false,
      canFlipX: prev.canFlipX ?? seed.canFlipX ?? mediaType === "video",
      usedIn: prev.usedIn ?? seed.usedIn ?? [],
    };
  });

  const payload = {
    generatedAt: new Date().toISOString(),
    footageCount: items.length,
    items,
  };
  fs.writeFileSync(catalogPath, JSON.stringify(payload, null, 2));

  console.log(`Cataloged ${items.length} footage asset(s) -> ${path.relative(rootDir, catalogPath)}`);
  for (const item of items) {
    const dims = item.width && item.height ? `${item.width}x${item.height}` : "?";
    const dur = item.durationSec !== null ? `${item.durationSec}s` : "img";
    const flip = item.canFlipX ? "flipX:ok" : "flipX:no";
    const best = item.bestFor.length > 0 ? item.bestFor.join(",") : "-";
    console.log(`  - ${item.file.padEnd(18)} | ${dims.padEnd(9)} | ${dur.padEnd(6)} | ${flip.padEnd(8)} | bestFor: ${best}`);
  }
}

main();
