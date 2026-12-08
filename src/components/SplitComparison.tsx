import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY } from "../config/fonts";

interface SplitComparisonProps {
  topLabel: string;
  bottomLabel: string;
  topContent: React.ReactNode;
  bottomContent: React.ReactNode;
  topAccentColor?: string;
  bottomAccentColor?: string;
}

/**
 * Clean vertical top/bottom split-screen for contrast hooks
 * (e.g., "Other Servers: 4 hrs grinding" grayscale top vs "CPVP Network: 1 click" vibrant bottom).
 */
export const SplitComparison: React.FC<SplitComparisonProps> = ({
  topLabel,
  bottomLabel,
  topContent,
  bottomContent,
  topAccentColor = "#EF4444",
  bottomAccentColor = "#22C55E",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.5 },
  });
  const badgeScale = interpolate(pop, [0, 1], [0.9, 1]);

  return (
    <AbsoluteFill>
      {/* Top 50% */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "50%",
          overflow: "hidden",
        }}
      >
        {topContent}
        <div
          style={{
            position: "absolute",
            top: 210,
            left: "50%",
            transform: `translateX(-50%) scale(${badgeScale})`,
            background: "rgba(0, 0, 0, 0.78)",
            border: `3px solid ${topAccentColor}`,
            borderRadius: 12,
            padding: "10px 26px",
            color: "#FFFFFF",
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: "0.02em",
            textShadow: "0 3px 8px rgba(0,0,0,0.85)",
            whiteSpace: "nowrap",
          }}
        >
          {topLabel}
        </div>
      </div>

      {/* Bottom 50% */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          width: "100%",
          height: "50%",
          overflow: "hidden",
        }}
      >
        {bottomContent}
        <div
          style={{
            position: "absolute",
            bottom: 340,
            left: "50%",
            transform: `translateX(-50%) scale(${badgeScale})`,
            background: "rgba(0, 0, 0, 0.78)",
            border: `3px solid ${bottomAccentColor}`,
            borderRadius: 12,
            padding: "10px 26px",
            color: "#FFFFFF",
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: "0.02em",
            textShadow: "0 3px 8px rgba(0,0,0,0.85)",
            whiteSpace: "nowrap",
          }}
        >
          {bottomLabel}
        </div>
      </div>

      {/* Crisp center divider */}
      <div
        style={{
          position: "absolute",
          top: "calc(50% - 4px)",
          left: 0,
          width: "100%",
          height: 8,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 0 18px rgba(0,0,0,0.75)",
          zIndex: 30,
        }}
      />
    </AbsoluteFill>
  );
};
