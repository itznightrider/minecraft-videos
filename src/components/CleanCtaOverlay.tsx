import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY } from "../config/fonts";

interface CleanCtaOverlayProps {
  primary?: string;
  secondary?: string;
  showPrimaryAfterSec?: number;
  variant?: "default" | "drive-blur";
}

/**
 * Clean minimal ending CTA matching @itznightrider and Drive references:
 * - "default": bold white domain + smaller subtitle
 * - "drive-blur": stacked bold uppercase IP + PORT (2.mp4-5.mp4 style)
 */
export const CleanCtaOverlay: React.FC<CleanCtaOverlayProps> = ({
  primary = "cpvpnetwork.net",
  secondary = "Java & Bedrock • Port 19132",
  showPrimaryAfterSec = 1.28,
  variant = "default",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(showPrimaryAfterSec * fps);
  if (frame < startFrame) {
    return null;
  }
  const activeFrame = frame - startFrame;

  const pop = spring({
    frame: activeFrame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.5 },
  });
  const scale = interpolate(pop, [0, 1], [0.92, 1]);
  const opacity = Math.min(1, activeFrame / 3);
  const isDriveBlur = variant === "drive-blur";

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: isDriveBlur ? "center" : undefined,
          gap: isDriveBlur ? 8 : 14,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize: isDriveBlur ? 54 : 64,
            lineHeight: isDriveBlur ? 1.15 : 1.05,
            letterSpacing: isDriveBlur ? "0.01em" : "-0.02em",
            color: "#FFFFFF",
            WebkitTextStroke: "9px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 6px 18px rgba(0,0,0,0.85)",
          }}
        >
          {primary}
        </div>
        <div
          style={{
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: isDriveBlur ? 800 : 700,
            fontSize: isDriveBlur ? 54 : 32,
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            color: isDriveBlur ? "#FFFFFF" : "#F3F4F6",
            WebkitTextStroke: isDriveBlur ? "9px #000000" : "6px #000000",
            paintOrder: "stroke fill",
            textShadow: isDriveBlur ? "0 6px 18px rgba(0,0,0,0.85)" : "0 4px 12px rgba(0,0,0,0.85)",
          }}
        >
          {secondary}
        </div>
      </div>
    </AbsoluteFill>
  );
};
