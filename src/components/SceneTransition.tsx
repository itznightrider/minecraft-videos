import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type TransitionStyle = "slam" | "flash" | "whip" | "none";

const SequenceDurationContext = createContext<number | null>(null);

export function useSequenceDuration(): number {
  const ctxDuration = useContext(SequenceDurationContext);
  const { durationInFrames } = useVideoConfig();
  return ctxDuration ?? durationInFrames;
}

interface SceneTransitionProps {
  children: React.ReactNode;
  durationInFrames?: number;
  style?: TransitionStyle;
  flashColor?: string;
  flashOpacity?: number;
  beatPulse?: boolean;
  beatBpm?: number;
  exitZoom?: boolean;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  children,
  durationInFrames: propDuration,
  style = "slam",
  flashColor = "#FFFFFF",
  flashOpacity = 0.42,
  beatPulse = true,
  beatBpm = 128,
  exitZoom = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames: rootDuration } = useVideoConfig();
  const durationInFrames = propDuration ?? rootDuration;

  // Entry punch (first 7 frames)
  let entryScale = 1;
  let entryTranslateX = 0;
  let entryTranslateY = 0;
  let entryRotateDeg = 0;

  if (style === "slam") {
    entryScale = interpolate(frame, [0, 6], [1.14, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  } else if (style === "whip") {
    const t = interpolate(frame, [0, 7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    });
    entryScale = interpolate(t, [0, 1], [1.18, 1]);
    entryTranslateX = interpolate(t, [0, 1], [54, 0]);
    entryRotateDeg = interpolate(t, [0, 1], [1.2, 0]);
  } else if (style === "flash") {
    entryScale = interpolate(frame, [0, 5], [1.08, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
  }

  // Subtle exit cross-zoom in final 4 frames to make cuts feel connected
  const exitStart = Math.max(8, durationInFrames - 4);
  const exitScale =
    exitZoom && durationInFrames > 14
      ? interpolate(frame, [exitStart, durationInFrames], [1, 1.07], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.quad),
        })
      : 1;

  // Beat-synced micro scale pop (128 BPM default => ~14.06 frames/beat at 30fps)
  let beatScale = 1;
  if (beatPulse) {
    const framesPerBeat = (60 / beatBpm) * fps;
    const beatPhase = (frame % framesPerBeat) / framesPerBeat;
    const pulse = beatPhase < 0.25 ? 1 - beatPhase / 0.25 : 0;
    beatScale = 1 + pulse * 0.018;
  }

  // Impact flash on cut boundary
  const activeFlashOpacity =
    style === "none"
      ? 0
      : interpolate(
          frame,
          [0, 5],
          [style === "flash" ? Math.min(0.75, flashOpacity * 1.45) : flashOpacity, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          }
        );

  const combinedScale = entryScale * exitScale * beatScale;

  return (
    <SequenceDurationContext.Provider value={durationInFrames}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <AbsoluteFill
          style={{
            transform: `translate(${entryTranslateX}px, ${entryTranslateY}px) rotate(${entryRotateDeg}deg) scale(${combinedScale})`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </AbsoluteFill>
        {activeFlashOpacity > 0.005 ? (
          <AbsoluteFill
            style={{
              backgroundColor: flashColor,
              opacity: activeFlashOpacity,
              pointerEvents: "none",
            }}
          />
        ) : null}
      </AbsoluteFill>
    </SequenceDurationContext.Provider>
  );
};
