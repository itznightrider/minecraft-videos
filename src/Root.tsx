import React from "react";
import { Composition, staticFile } from "remotion";
import { VoiceTimings, WordTiming } from "./config/brand";
import customScript from "./config/custom-script.json";
import video01Script from "./config/video-01-script.json";
import video02Script from "./config/video-02-script.json";
import video03Script from "./config/video-03-script.json";
import video04Script from "./config/video-04-script.json";
import video05Script from "./config/video-05-script.json";
import video06Script from "./config/video-06-script.json";
import video07Script from "./config/video-07-script.json";
import video08Script from "./config/video-08-script.json";
import video09Script from "./config/video-09-script.json";
import video10Script from "./config/video-10-script.json";
import video10EngineConfig from "./config/video-10.engine.json";
import type { ShortsEngineProps } from "./config/shorts-schema";
import { ShortsEngine } from "./compositions/ShortsEngine";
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
import { Video03Ad, Video03AdProps, VIDEO_03_SCENES } from "./compositions/Video03Ad";
import { Video04Ad, Video04AdProps, VIDEO_04_SCENES } from "./compositions/Video04Ad";
import { Video05Ad, Video05AdProps, VIDEO_05_SCENES } from "./compositions/Video05Ad";
import { Video06Ad, Video06AdProps, VIDEO_06_SCENES } from "./compositions/Video06Ad";
import { Video07Ad, Video07AdProps, VIDEO_07_SCENES } from "./compositions/Video07Ad";
import { Video08Ad, Video08AdProps, VIDEO_08_SCENES } from "./compositions/Video08Ad";
import { Video09Ad, Video09AdProps, VIDEO_09_SCENES } from "./compositions/Video09Ad";
import { Video10Ad, Video10AdProps, VIDEO_10_SCENES } from "./compositions/Video10Ad";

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
  endPadSec = 0.6,
  fps = FPS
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
    durationInFrames: Math.max(150, Math.ceil(durationSec * fps)),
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

      <Composition
        id="Video03Ad"
        component={Video03Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(17.06 * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video03Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video03Script.captionDisplayText, 16.76),
          scenes: VIDEO_03_SCENES,
        } satisfies Video03AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video03AdProps;
          const audioPath = typed.audioPath || video03Script.audioPath;
          const timingsPath =
            video03Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            17.06
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video03Script.captionDisplayText,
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

      <Composition
        id="Video04Ad"
        component={Video04Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(19.62 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video04Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video04Script.captionDisplayText, 19.44),
          scenes: VIDEO_04_SCENES,
        } satisfies Video04AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video04AdProps;
          const audioPath = typed.audioPath || video04Script.audioPath;
          const timingsPath =
            video04Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            19.62
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video04Script.captionDisplayText,
            sceneTotal,
            0.15,
            60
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
        id="Video05Ad"
        component={Video05Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(20.8 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video05Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video05Script.captionDisplayText, 20.61),
          scenes: VIDEO_05_SCENES,
        } satisfies Video05AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video05AdProps;
          const audioPath = typed.audioPath || video05Script.audioPath;
          const timingsPath =
            video05Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            20.8
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video05Script.captionDisplayText,
            sceneTotal,
            0.15,
            60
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
        id="Video06Ad"
        component={Video06Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(18.72 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video06Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video06Script.captionDisplayText, 18.53),
          scenes: VIDEO_06_SCENES,
        } satisfies Video06AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video06AdProps;
          const audioPath = typed.audioPath || video06Script.audioPath;
          const timingsPath =
            video06Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            18.72
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video06Script.captionDisplayText,
            sceneTotal,
            0.15,
            60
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
        id="Video07Ad"
        component={Video07Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(15.6 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video07Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video07Script.captionDisplayText, 15.37),
          scenes: VIDEO_07_SCENES,
        } satisfies Video07AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video07AdProps;
          const audioPath = typed.audioPath || video07Script.audioPath;
          const timingsPath =
            video07Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            15.6
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video07Script.captionDisplayText,
            sceneTotal,
            0.22,
            60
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
        id="Video08Ad"
        component={Video08Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(15.55 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video08Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video08Script.captionDisplayText, 15.33),
          scenes: VIDEO_08_SCENES,
        } satisfies Video08AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video08AdProps;
          const audioPath = typed.audioPath || video08Script.audioPath;
          const timingsPath =
            video08Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            15.55
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video08Script.captionDisplayText,
            sceneTotal,
            0.22,
            60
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
        id="Video09Ad"
        component={Video09Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(20.68 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video09Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video09Script.captionDisplayText, 20.49),
          scenes: VIDEO_09_SCENES,
        } satisfies Video09AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video09AdProps;
          const audioPath = typed.audioPath || video09Script.audioPath;
          const timingsPath =
            video09Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            20.68
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video09Script.captionDisplayText,
            sceneTotal,
            0.22,
            60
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
        id="Video10Ad"
        component={Video10Ad as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(17.92 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          audioPath: video10Script.audioPath,
          hasAudio: false,
          words: fallbackWords(video10Script.captionDisplayText, 15.84),
          scenes: VIDEO_10_SCENES,
        } satisfies Video10AdProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as Video10AdProps;
          const audioPath = typed.audioPath || video10Script.audioPath;
          const timingsPath =
            video10Script.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            17.92
          );
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            video10Script.captionDisplayText,
            sceneTotal,
            2.08,
            60
          );
          return {
            durationInFrames: Math.max(Math.round(sceneTotal * 60), meta.durationInFrames),
            props: {
              ...typed,
              hasAudio: meta.hasAudio,
              words: meta.words,
            },
          };
        }}
      />
      <Composition
        id="ShortsEngine"
        component={ShortsEngine as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={Math.round(17.92 * 60)}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          ...(video10EngineConfig as unknown as ShortsEngineProps),
          hasAudio: false,
          words: fallbackWords(video10EngineConfig.captionDisplayText, 15.84),
        } satisfies ShortsEngineProps}
        calculateMetadata={async ({ props }) => {
          const typed = props as unknown as ShortsEngineProps;
          const engineFps = typed.fps ?? 60;
          const audioPath = typed.audioPath || video10EngineConfig.audioPath;
          const timingsPath =
            typed.timingsPath || audioPath.replace(/\.(mp3|wav)$/i, ".timings.json");
          const sceneTotal = (typed.scenes || []).reduce(
            (max, s) => Math.max(max, s.startSec + s.durationSec),
            16
          );
          const fallbackScript = typed.captionDisplayText || "CPVP Network";
          const meta = await resolveAudioAndTimings(
            audioPath,
            timingsPath,
            fallbackScript,
            sceneTotal,
            typed.endPadSec ?? 2.0,
            engineFps
          );
          return {
            fps: engineFps,
            durationInFrames: Math.max(Math.round(sceneTotal * engineFps), meta.durationInFrames),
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
