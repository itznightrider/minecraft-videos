import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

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
  const { fps, durationInFrames } = useVideoConfig();

  const entry = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const progress = interpolate(frame, [4, Math.max(12, durationInFrames - 10)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const eased = 1 - Math.pow(1 - progress, 2.5);
  const currentValue = Math.round(from + (to - from) * eased);

  const color =
    progress < 0.25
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
          transform: `scale(${0.75 + entry * 0.25})`,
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
            textShadow: `0 0 40px ${color}66, 0 12px 24px rgba(0,0,0,0.8)`,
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
