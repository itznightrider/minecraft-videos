#!/usr/bin/env node
// Lets Gemini listen to audio/video files or YouTube links and answer a question about them.
// Usage: node scripts/listen.mjs "question" file-or-url [...]
import fs from "node:fs";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";

const [question, ...inputs] = process.argv.slice(2);
if (!question || !inputs.length) { console.error('Usage: node scripts/listen.mjs "question" file-or-url [...]'); process.exit(1); }
const envFile = path.resolve(import.meta.dirname, "..", ".env");
if (!process.env.GEMINI_API_KEY && fs.existsSync(envFile)) process.loadEnvFile(envFile);
const MIME = { ".mp3": "audio/mp3", ".wav": "audio/wav", ".mp4": "video/mp4" };
const parts = inputs.flatMap((f) => [
  { text: `INPUT ${path.basename(f)}:` },
  /^https?:/.test(f)
    ? { fileData: { fileUri: f } }
    : { inlineData: { mimeType: MIME[path.extname(f).toLowerCase()], data: fs.readFileSync(f).toString("base64") } },
]);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
for (const model of ["gemini-4-hydrogen", "gemini-3.5-flash-lite"]) {
  try {
    const r = await ai.models.generateContent({ model, contents: [{ role: "user", parts: [...parts, { text: question }] }] });
    console.log(`[${model}]\n${r.text}`);
    process.exit(0);
  } catch (e) { console.error(`${model}: ${String(e.message).slice(0, 300)}`); }
}
process.exit(1);
