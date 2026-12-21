#!/usr/bin/env node
// Renders the same short script in several voices so you can pick one by ear.
// Usage: node scripts/audition-voices.mjs [--text "..."]
import { spawn } from "node:child_process";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DEFAULT_TEXT =
  "Okay wait... this server just gave me half a MILLION dollars. <short pause> In-game, relax. But all I did was open slash advent! <laugh> And there's free crate keys in there too. C P V P Network, go look before it's gone.";

const i = process.argv.indexOf("--text");
const text = i > -1 && process.argv[i + 1] ? process.argv[i + 1] : DEFAULT_TEXT;
const plain = text.replace(/<[a-z][a-z -]*>/gi, " ").replace(/\s+/g, " ").trim();

const takes = [
  { file: "0-current-live-puck", engine: "gemini-live", voice: "Puck", text: plain },
  { file: "1-puck-friend", engine: "gemini", voice: "Puck", style: "excited, talking to a friend", text },
  { file: "2-fenrir-hyped", engine: "gemini", voice: "Fenrir", style: "genuinely hyped, fast", text },
  { file: "3-zubenelgenubi-casual", engine: "gemini", voice: "Zubenelgenubi", style: "amused, casual, quick", text },
  { file: "4-sadachbia-lively", engine: "gemini", voice: "Sadachbia", style: "", text },
];

const run = (t) =>
  new Promise((resolve) => {
    const args = [
      path.join(ROOT, "scripts", "generate-voice.mjs"),
      "--engine", t.engine, "--voice", t.voice, "--text", t.text,
      "--out", `public/audio/auditions/${t.file}`,
    ];
    if (t.style !== undefined) args.push("--instruct", t.style);
    const p = spawn(process.execPath, args, { cwd: ROOT });
    let err = "";
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (code) => {
      const line = err.split("\n").find((l) => /error/i.test(l)) || err.split("\n")[0];
      console.log(code === 0 ? `OK    ${t.file}.mp3` : `FAIL  ${t.file}: ${line.trim().slice(0, 200)}`);
      resolve(code === 0);
    });
  });

const ok = (await Promise.all(takes.map(run))).filter(Boolean).length;
console.log(`${ok}/${takes.length} voices saved in public/audio/auditions`);
process.exit(ok ? 0 : 1);
