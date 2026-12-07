import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";
import { useSequenceDuration } from "./SceneTransition";

interface MoneyCounterProps {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  label?: string;
  topPx?: number;
}

export const MoneyCounter: React.FC<MoneyCounterProps> = ({
  from,
  to,
  prefix = "$",
  suffix = "",
  label,
  topPx = 190,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();

  const entry = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 240 },
  });

  const endFrame = Math.min(26, Math.max(12, durationInFrames - 12));
  const progress = interpolate(frame, [4, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const eased = 1 - Math.pow(1 - progress, 2.5);
  const currentValue = Math.round(from + (to - from) * eased);

  // Pop when hitting target value
  const hitTargetPop =
    to > from && frame >= endFrame
      ? spring({
          frame: frame - endFrame,
          fps,
          config: { damping: 9, stiffness: 280, mass: 0.5 },
        })
      : 0;
  const hitScale = to > from && frame >= endFrame ? 1 + (1 - hitTargetPop) * 0.14 : 1;

  const color =
    to === from
      ? BRAND.colors.crystalRed
      : progress < 0.25
      ? BRAND.colors.crystalRed
      : progress < 0.72
      ? BRAND.colors.gold
      : BRAND.colors.green;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        paddingTop: topPx,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${(0.75 + entry * 0.25) * hitScale})`,
        }}
      >
        {label ? (
          <div
            style={{
              fontFamily: "'Montserrat', 'Arial Black', sans-serif",
              fontWeight: 800,
              fontSize: 32,
              color: "#E9D5FF",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 8,
              WebkitTextStroke: "8px #090312",
              paintOrder: "stroke fill",
            }}
          >
            {label}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: "'Montserrat', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 112,
            color,
            WebkitTextStroke: "18px #090312",
            paintOrder: "stroke fill",
            textShadow: `0 0 42px ${color}80, 0 12px 24px rgba(0,0,0,0.85)`,
          }}
        >
          {prefix}
          {currentValue.toLocaleString("en-US")}
          {suffix}
        </div>
      </div>
    </AbsoluteFill>
  );
};
