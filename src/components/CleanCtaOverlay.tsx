import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY, PIXEL_CAPTION_FONT_FAMILY } from "../config/fonts";

interface CleanCtaOverlayProps {
  primary?: string;
  secondary?: string;
  showPrimaryAfterSec?: number;
  variant?: "default" | "drive-blur";
  pixelFont?: boolean;
  fontScale?: number;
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
  pixelFont = false,
  fontScale = 1,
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
          transform: `scale(${scale * fontScale})`,
          whiteSpace: fontScale > 1 ? "nowrap" : undefined,
          opacity,
        }}
      >
        <div
          style={{
            fontFamily: pixelFont ? PIXEL_CAPTION_FONT_FAMILY : REFERENCE_FONT_FAMILY,
            fontWeight: pixelFont ? 700 : 800,
            fontSize: pixelFont ? (isDriveBlur ? 56 : 66) : (isDriveBlur ? 54 : 64),
            lineHeight: isDriveBlur ? 1.15 : 1.05,
            letterSpacing: pixelFont ? "0.01em" : (isDriveBlur ? "0.01em" : "-0.02em"),
            color: "#FFFFFF",
            WebkitTextStroke: pixelFont ? "10px #000000" : "9px #000000",
            paintOrder: "stroke fill",
            textShadow: pixelFont
              ? "4px 5px 0 #000000, 0 8px 20px rgba(0,0,0,0.85)"
              : "0 6px 18px rgba(0,0,0,0.85)",
          }}
        >
          {primary}
        </div>
        <div
          style={{
            fontFamily: pixelFont ? PIXEL_CAPTION_FONT_FAMILY : REFERENCE_FONT_FAMILY,
            fontWeight: pixelFont ? 700 : (isDriveBlur ? 800 : 700),
            fontSize: pixelFont ? (isDriveBlur ? 56 : 36) : (isDriveBlur ? 54 : 32),
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            color: isDriveBlur ? "#FFFFFF" : "#F3F4F6",
            WebkitTextStroke: pixelFont ? "10px #000000" : (isDriveBlur ? "9px #000000" : "6px #000000"),
            paintOrder: "stroke fill",
            textShadow: pixelFont
              ? "4px 5px 0 #000000, 0 8px 20px rgba(0,0,0,0.85)"
              : (isDriveBlur ? "0 6px 18px rgba(0,0,0,0.85)" : "0 4px 12px rgba(0,0,0,0.85)"),
          }}
        >
          {secondary}
        </div>
      </div>
    </AbsoluteFill>
  );
};
