#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();

function parseArgs(argv) {
  const args = {
    comp: "ShortsEngine",
    config: "",
    out: "",
    mode: "final",
    concurrency: 0,
    analyze: false,
    everyNthFrame: 2,
    gl: "angle",
    hwAccel: "if-possible",
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    const val = argv[i + 1];
    if (key === "--help" || key === "-h") {
      args.help = true;
    } else if (key === "--comp" && val !== undefined) {
      args.comp = val;
      i++;
    } else if (key === "--config" && val !== undefined) {
      args.config = val;
      i++;
    } else if (key === "--out" && val !== undefined) {
      args.out = val;
      i++;
    } else if (key === "--draft") {
      args.mode = "draft";
    } else if (key === "--final") {
      args.mode = "final";
    } else if (key === "--analyze") {
      args.analyze = true;
    } else if (key === "--no-hw") {
      args.hwAccel = "disable";
    } else if (key === "--every-nth-frame" && val !== undefined) {
      args.everyNthFrame = Number(val) || 1;
      i++;
    } else if (key === "--concurrency" && val !== undefined) {
      args.concurrency = Number(val) || 0;
      i++;
    } else if (key === "--gl" && val !== undefined) {
      args.gl = val;
      i++;
    }
  }

  return args;
}

function printHelp() {
  console.log(`Usage: node scripts/render-fast.mjs [options]

Options:
  --comp <id>          Remotion composition ID (default: ShortsEngine)
  --config <path>      Path to engine JSON config passed as --props
  --out <path>         Output MP4 path (default: out/<comp>-<draft|final>.mp4)
  --draft              Fast review render (50% scale, ultrafast x264, jpeg 75)
  --final              Full quality 1080x1920 render (default)
  --every-nth-frame N  Draft frame skip (default: 2 in --draft; pass 1 for full fps)
  --concurrency <n>    Override Remotion worker concurrency
  --no-hw              Disable GPU hardware acceleration
  --analyze            Run scripts/analyze-video.mjs after final render
  --help, -h           Show this help`);
}

function resolveRemotionInvoke() {
  const cliJs = path.join(ROOT, "node_modules", "@remotion", "cli", "remotion-cli.js");
  if (fs.existsSync(cliJs)) {
    return { cmd: process.execPath, prefixArgs: [cliJs], shell: false };
  }
  return {
    cmd: process.platform === "win32" ? "npx.cmd" : "npx",
    prefixArgs: ["remotion"],
    shell: process.platform === "win32",
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }

  const cpus = os.cpus().length || 4;
  const isDraft = args.mode === "draft";
  const concurrency =
    args.concurrency > 0
      ? args.concurrency
      : isDraft
        ? Math.min(12, Math.max(4, Math.floor(cpus * 0.75)))
        : Math.min(10, Math.max(4, Math.floor(cpus * 0.5)));

  const defaultSlug = args.comp.replace(/[^a-zA-Z0-9_-]+/g, "-").toLowerCase();
  const outPath = args.out || path.join("out", `${defaultSlug}-${args.mode}.mp4`);
  const resolvedOut = path.resolve(ROOT, outPath);
  fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });

  const remotionArgs = ["render", args.comp, resolvedOut, `--gl=${args.gl}`, `--concurrency=${concurrency}`];

  const useHw = args.hwAccel && args.hwAccel !== "disable";
  if (useHw) {
    remotionArgs.push(`--hardware-acceleration=${args.hwAccel}`);
  } else {
    remotionArgs.push("--hardware-acceleration=disable");
  }

  if (args.config) {
    const resolvedConfig = path.resolve(ROOT, args.config);
    if (!fs.existsSync(resolvedConfig)) {
      console.error(`[render-fast] Config file not found: ${resolvedConfig}`);
      process.exit(1);
    }
    remotionArgs.push(`--props=${resolvedConfig}`);
  }

  if (isDraft) {
    remotionArgs.push("--scale=0.5", "--jpeg-quality=75");
    if (!useHw) {
      remotionArgs.push("--x264-preset=ultrafast", "--crf=26");
    }
    if (args.everyNthFrame > 1) {
      remotionArgs.push(`--every-nth-frame=${args.everyNthFrame}`);
    }
  } else {
    remotionArgs.push(
      "--jpeg-quality=92",
      "--offthreadvideo-cache-size-in-bytes=1073741824",
    );
    if (useHw) {
      remotionArgs.push("--video-bitrate=14M");
    } else {
      remotionArgs.push("--x264-preset=veryfast", "--crf=18");
    }
  }

  const inv = resolveRemotionInvoke();
  console.log(`[render-fast] Mode: ${args.mode.toUpperCase()} | Comp: ${args.comp} | Concurrency: ${concurrency}`);
  console.log(`[render-fast] Flags: ${remotionArgs.join(" ")}`);

  const startedAt = Date.now();
  const res = spawnSync(inv.cmd, [...inv.prefixArgs, ...remotionArgs], {
    cwd: ROOT,
    stdio: "inherit",
    shell: inv.shell,
  });

  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
  if (res.status !== 0) {
    console.error(`[render-fast] Failed after ${elapsedSec}s (exit ${res.status ?? 1})`);
    process.exit(res.status ?? 1);
  }

  console.log(`[render-fast] Done in ${elapsedSec}s -> ${outPath}`);

  if (args.analyze && !isDraft) {
    console.log(`[render-fast] Running QA analysis...`);
    const qaRes = spawnSync(process.execPath, [path.join(ROOT, "scripts", "analyze-video.mjs"), resolvedOut], {
      cwd: ROOT,
      stdio: "inherit",
    });
    if (qaRes.status !== 0) {
      process.exit(qaRes.status ?? 1);
    }
  }
}

main();
