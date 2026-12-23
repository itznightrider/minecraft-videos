#!/usr/bin/env node
// Brings every sound effect to the same loudness, so a volume of 0.4 means the same for all of them.
// Usage: node scripts/level-sfx.mjs   (public/sfx/*.wav -> public/sfx/even/*.wav, originals stay)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DIR = path.resolve(import.meta.dirname, "..", "public", "sfx");
const OUT = path.join(DIR, "even");
const TARGET = -14; // loudest 50 ms, dB RMS
const PEAK = -1;
const RATE = 48000;
const ff = (args, input) => execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", ...args], { input, maxBuffer: 1 << 28 });
const db = (x) => 20 * Math.log10(x + 1e-9);

export function measure(pcm) {
  const win = RATE / 20;
  let loud = 0, peak = 0;
  for (let i = 0; i < pcm.length; i += win / 2) {
    let sum = 0;
    for (let j = i; j < Math.min(i + win, pcm.length); j++) { sum += pcm[j] ** 2; peak = Math.max(peak, Math.abs(pcm[j])); }
    loud = Math.max(loud, Math.sqrt(sum / win));
  }
  return { loud: db(loud), peak: db(peak) };
}
const read = (f) => { const b = ff(["-i", f, "-af", "aresample=rematrix_maxval=1", "-ac", "1", "-ar", String(RATE), "-f", "f32le", "-"]); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };

fs.mkdirSync(OUT, { recursive: true });
for (const name of fs.readdirSync(DIR).filter((f) => f.endsWith(".wav"))) {
  const before = measure(read(path.join(DIR, name)));
  // a limiter may shave short peaks by up to 6 dB; more would sound crushed
  const gain = Math.min(TARGET - before.loud, PEAK + 6 - before.peak);
  ff(["-i", path.join(DIR, name), "-af", `aresample=${RATE},volume=${gain.toFixed(2)}dB,alimiter=limit=${10 ** (PEAK / 20)}:level=false:attack=0.1:release=30`, path.join(OUT, name)]);
  const after = measure(read(path.join(OUT, name)));
  console.log(name.padEnd(26), before.loud.toFixed(1).padStart(6), "->", after.loud.toFixed(1).padStart(6), " peak", after.peak.toFixed(1), after.peak > PEAK + 0.6 ? "CLIPS" : "");
}
