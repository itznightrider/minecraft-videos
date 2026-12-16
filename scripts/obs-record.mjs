import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import OBSWebSocket from "obs-websocket-js";

const rootDir = path.resolve(import.meta.dirname, "..");

function loadObsConfig() {
  const cfgPath = path.join(
    process.env.APPDATA || "",
    "obs-studio",
    "plugin_config",
    "obs-websocket",
    "config.json"
  );
  if (!fs.existsSync(cfgPath)) {
    throw new Error(`OBS WebSocket config not found at ${cfgPath}`);
  }
  return JSON.parse(fs.readFileSync(cfgPath, "utf8"));
}

function resolveFfmpeg() {
  const candidates = [
    "ffmpeg",
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", "ffmpeg.exe"),
  ];
  for (const c of candidates) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      // continue
    }
  }
  throw new Error("ffmpeg not found on PATH or WinGet Links.");
}

function parseArgs(argv) {
  const cmd = argv[0] || "status";
  const opts = {
    cmd,
    positional: [],
    scene: "",
    out: "",
    duration: 5,
    cropVertical: false,
    startTrim: 0,
  };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    const next = argv[i + 1];
    if (a === "--scene" && next !== undefined) { opts.scene = next; i++; }
    else if (a === "--out" && next !== undefined) { opts.out = next; i++; }
    else if (a === "--duration" && next !== undefined) { opts.duration = Number(next); i++; }
    else if (a === "--start-trim" && next !== undefined) { opts.startTrim = Number(next); i++; }
    else if (a === "--crop-vertical") { opts.cropVertical = true; }
    else if (!a.startsWith("-")) { opts.positional.push(a); }
  }
  return opts;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connectObs() {
  const cfg = loadObsConfig();
  if (!cfg.server_enabled) {
    throw new Error("OBS WebSocket server is disabled in obs-websocket/config.json");
  }
  const obs = new OBSWebSocket();
  const port = cfg.server_port || 4455;
  const password = cfg.auth_required ? cfg.server_password : undefined;
  await obs.connect(`ws://127.0.0.1:${port}`, password);
  return obs;
}

async function stopAndProcess(obs, opts) {
  const res = await obs.call("StopRecord");
  const rawPath = res.outputPath;
  await sleep(450);

  if (!opts.out) {
    console.log(JSON.stringify({ ok: true, rawPath }, null, 2));
    return;
  }

  const outPath = path.resolve(rootDir, opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  if (!opts.cropVertical && (!opts.startTrim || opts.startTrim <= 0)) {
    fs.copyFileSync(rawPath, outPath);
    console.log(JSON.stringify({ ok: true, rawPath, outPath }, null, 2));
    return;
  }

  const ffmpeg = resolveFfmpeg();
  const ffArgs = ["-y"];
  if (opts.startTrim > 0) {
    ffArgs.push("-ss", String(opts.startTrim));
  }
  ffArgs.push("-i", rawPath);
  if (opts.cropVertical) {
    ffArgs.push("-vf", "crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920");
  }
  ffArgs.push(
    "-c:v", "libx264",
    "-preset", "fast",
    "-crf", "17",
    "-r", "60",
    "-pix_fmt", "yuv420p",
    "-an",
    outPath
  );
  execFileSync(ffmpeg, ffArgs, { stdio: "inherit" });
  console.log(JSON.stringify({ ok: true, rawPath, outPath, cropVertical: opts.cropVertical }, null, 2));
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const obs = await connectObs();
  try {
    if (opts.cmd === "status") {
      const [ver, rec, scenes] = await Promise.all([
        obs.call("GetVersion"),
        obs.call("GetRecordStatus"),
        obs.call("GetSceneList"),
      ]);
      console.log(
        JSON.stringify(
          {
            obsVersion: ver.obsVersion,
            obsWebSocketVersion: ver.obsWebSocketVersion,
            currentProgramScene: scenes.currentProgramSceneName,
            scenes: (scenes.scenes || []).map((s) => s.sceneName),
            outputActive: rec.outputActive,
            outputPaused: rec.outputPaused,
            outputTimecode: rec.outputTimecode,
          },
          null,
          2
        )
      );
    } else if (opts.cmd === "scene") {
      const sceneName = opts.positional[0] || opts.scene;
      if (!sceneName) throw new Error("Usage: node scripts/obs-record.mjs scene <name>");
      await obs.call("SetCurrentProgramScene", { sceneName });
      console.log(JSON.stringify({ ok: true, currentProgramScene: sceneName }));
    } else if (opts.cmd === "start") {
      if (opts.scene) {
        await obs.call("SetCurrentProgramScene", { sceneName: opts.scene });
      }
      const status = await obs.call("GetRecordStatus");
      if (!status.outputActive) {
        await obs.call("StartRecord");
      }
      console.log(JSON.stringify({ ok: true, outputActive: true, scene: opts.scene || undefined }));
    } else if (opts.cmd === "stop") {
      await stopAndProcess(obs, opts);
    } else if (opts.cmd === "clip") {
      if (opts.scene) {
        await obs.call("SetCurrentProgramScene", { sceneName: opts.scene });
      }
      const status = await obs.call("GetRecordStatus");
      if (!status.outputActive) {
        await obs.call("StartRecord");
      }
      await sleep(Math.max(0.5, opts.duration) * 1000);
      await stopAndProcess(obs, opts);
    } else {
      throw new Error(`Unknown subcommand "${opts.cmd}". Use: status | scene | start | stop | clip`);
    }
  } finally {
    await obs.disconnect();
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
