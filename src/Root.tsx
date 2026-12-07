import React from "react";
import { Composition, staticFile } from "remotion";
import { VoiceTimings, WordTiming } from "./config/brand";
import customScript from "./config/custom-script.json";
import {
  HowToJoinAd,
  HOW_TO_JOIN_SCRIPT,
  AdCompositionProps,
} from "./compositions/HowToJoinAd";
import { TierListAd, TIER_LIST_SCRIPT } from "./compositions/TierListAd";
import { ProgressionAd, PROGRESSION_SCRIPT } from "./compositions/ProgressionAd";
import {
  CustomScriptAd,
  CustomScriptAdProps,
  CustomScene,
} from "./compositions/CustomScriptAd";

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

function fallbackWords(script: string, totalSec = 18): WordTiming[] {
  const tokens = script.split(/\s+/).filter(Boolean);
  const step = totalSec / Math.max(1, tokens.length);
  return tokens.map((word, idx) => ({
    word,
    startSec: Number((idx * step).toFixed(2)),
    endSec: Number(((idx + 1) * step).toFixed(2)),
  }));
}

async function resolveAudioAndTimings(
  audioPath: string,
  timingsPath: string,
  fallbackScript: string,
  defaultDurationSec: number
): Promise<{ hasAudio: boolean; words: WordTiming[]; durationInFrames: number }> {
  let hasAudio = false;
  let words = fallbackWords(fallbackScript, defaultDurationSec);
  let durationSec = defaultDurationSec;

  try {
    const audioRes = await fetch(staticFile(audioPath), { method: "HEAD" });
    hasAudio = audioRes.ok;
  } catch {
    hasAudio = false;
  }

  try {
    const tRes = await fetch(staticFile(timingsPath));
    if (tRes.ok) {
      const json = (await tRes.json()) as VoiceTimings;
      if (Array.isArray(json.words) && json.words.length > 0) {
        words = json.words;
      }
      if (typeof json.durationSec === "number" && json.durationSec > 1) {
        durationSec = json.durationSec + 0.6;
      }
    }
  } catch {
    // keep fallback timings
  }

  return {
    hasAudio,
    words,
    durationInFrames: Math.max(150, Math.ceil(durationSec * FPS)),
  };
}

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HowToJoinAd"
        component={HowToJoinAd as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={18 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioFile: "audio/how-to-join.mp3",
          hasAudio: false,
          words: fallbackWords(HOW_TO_JOIN_SCRIPT, 18),
        } satisfies AdCompositionProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as AdCompositionProps;
          const audioPath = typed.audioFile || "audio/how-to-join.mp3";
          const timingsPath = audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const meta = await resolveAudioAndTimings(audioPath, timingsPath, HOW_TO_JOIN_SCRIPT, 18);
          return {
            durationInFrames: meta.durationInFrames,
            props: {
              ...typed,
              hasAudio: meta.hasAudio,
              words: meta.words,
            },
          };
        }}
      />

      <Composition
        id="TierListAd"
        component={TierListAd as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={20 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioFile: "audio/tier-list.mp3",
          hasAudio: false,
          words: fallbackWords(TIER_LIST_SCRIPT, 20),
        } satisfies AdCompositionProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as AdCompositionProps;
          const audioPath = typed.audioFile || "audio/tier-list.mp3";
          const timingsPath = audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const meta = await resolveAudioAndTimings(audioPath, timingsPath, TIER_LIST_SCRIPT, 20);
          return {
            durationInFrames: meta.durationInFrames,
            props: {
              ...typed,
              hasAudio: meta.hasAudio,
              words: meta.words,
            },
          };
        }}
      />

      <Composition
        id="ProgressionAd"
        component={ProgressionAd as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={19 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioFile: "audio/progression.mp3",
          hasAudio: false,
          words: fallbackWords(PROGRESSION_SCRIPT, 19),
        } satisfies AdCompositionProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as AdCompositionProps;
          const audioPath = typed.audioFile || "audio/progression.mp3";
          const timingsPath = audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const meta = await resolveAudioAndTimings(audioPath, timingsPath, PROGRESSION_SCRIPT, 19);
          return {
            durationInFrames: meta.durationInFrames,
            props: {
              ...typed,
              hasAudio: meta.hasAudio,
              words: meta.words,
            },
          };
        }}
      />

      <Composition
        id="CustomScriptAd"
        component={CustomScriptAd as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={20 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: customScript.audioPath,
          hasAudio: false,
          words: [],
          scenes: customScript.scenes as CustomScene[],
        } satisfies CustomScriptAdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as CustomScriptAdProps;
          const audioPath = typed.audioPath || customScript.audioPath;
          const timingsPath = customScript.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            16
          );
          const meta = await resolveAudioAndTimings(audioPath, timingsPath, HOW_TO_JOIN_SCRIPT, sceneTotal);
          return {
            durationInFrames: meta.durationInFrames,
            props: {
              ...typed,
              hasAudio: meta.hasAudio,
              words: meta.words,
            },
          };
        }}
      />
    </>
  );
};
