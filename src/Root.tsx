import React from "react";
import { Composition, staticFile } from "remotion";
import { VoiceTimings, WordTiming } from "./config/brand";
import exampleConfig from "./config/example.engine.json";
import type { ShortsEngineProps } from "./config/shorts-schema";
import { ShortsEngine } from "./compositions/ShortsEngine";
import { DocVideo, type DocVideoProps } from "./compositions/DocVideo";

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
      id="DocVideo"
      component={DocVideo as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={600}
      fps={60}
      width={1920}
      height={1080}
      defaultProps={{ durationSec: 10, voices: [], shots: [] } satisfies DocVideoProps}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((props as unknown as DocVideoProps).durationSec * 60) })}
    />
    <Composition
      id="ShortsEngine"
      component={ShortsEngine as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={Math.round(17.92 * 60)}
      fps={60}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{
        audioPath: "",
        scenes: [],
      } satisfies ShortsEngineProps}
      calculateMetadata={async ({ props }) => {
        const given = props as unknown as ShortsEngineProps;
        // The example must not be in defaultProps: Remotion would mix its options into every other video
        const typed = given.scenes.length > 0 ? given : (exampleConfig as unknown as ShortsEngineProps);
        const engineFps = typed.fps ?? 60;
        const audioPath = typed.audioPath;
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
