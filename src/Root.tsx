import React from "react";
import { Composition, staticFile } from "remotion";
import { VoiceTimings, WordTiming } from "./config/brand";
import customScript from "./config/custom-script.json";
import video01Script from "./config/video-01-script.json";
import video02Script from "./config/video-02-script.json";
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
import { Video01Ad, Video01AdProps, VIDEO_01_SCENES } from "./compositions/Video01Ad";
import { Video02Ad, Video02AdProps, VIDEO_02_SCENES } from "./compositions/Video02Ad";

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
  defaultDurationSec: number,
  endPadSec = 0.6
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
        const lastWordEnd =
          Array.isArray(json.words) && json.words.length > 0
            ? json.words[json.words.length - 1].endSec
            : json.durationSec;
        durationSec = Math.max(json.durationSec, lastWordEnd + endPadSec);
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
          const timingsPath = typed.audioPath
            ? audioPath.replace(/\.(mp3|wav)$/i, ".timings.json")
            : customScript.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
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

      <Composition
        id="Video01Ad"
        component={Video01Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={21 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video01Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video01Script.script, video01Script.targetDurationSec),
          scenes: VIDEO_01_SCENES,
          captionsBottomPx: video01Script.captionsBottomPx ?? 340,
        } satisfies Video01AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video01AdProps;
          const audioPath = typed.audioPath || video01Script.audioPath;
          const timingsPath = video01Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            video01Script.targetDurationSec
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video01Script.script,
            sceneTotal,
            0.25
          );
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
        id="Video02Ad"
        component={Video02Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(16.12 * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video02Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video02Script.captionDisplayText, 15.8),
          scenes: VIDEO_02_SCENES,
        } satisfies Video02AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video02AdProps;
          const audioPath = typed.audioPath || video02Script.audioPath;
          const timingsPath =
            video02Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            16.12
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video02Script.captionDisplayText,
            sceneTotal,
            0.3
          );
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
