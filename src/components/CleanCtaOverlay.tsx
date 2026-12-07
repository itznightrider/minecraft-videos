import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY } from "../config/fonts";

interface CleanCtaOverlayProps {
  primary?: string;
  secondary?: string;
  showPrimaryAfterSec?: number;
}

/**
 * Clean minimal ending CTA matching @itznightrider reference (step_10_shot_4.png):
 * crisp bold white domain + minimal Java & Bedrock port subtitle over unblurred gameplay.
 */
export const CleanCtaOverlay: React.FC<CleanCtaOverlayProps> = ({
  primary = "cpvpnetwork.net",
  secondary = "Java & Bedrock • Port 19132",
  showPrimaryAfterSec = 1.28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.5 },
  });
  const scale = interpolate(pop, [0, 1], [0.92, 1]);
  const opacity = Math.min(1, frame / 3);
  const showPrimary = frame / fps >= showPrimaryAfterSec;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: showPrimary ? 1130 : 1045,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {showPrimary ? (
          <div
            style={{
              fontFamily: REFERENCE_FONT_FAMILY,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              WebkitTextStroke: "9px #000000",
              paintOrder: "stroke fill",
              textShadow: "0 6px 18px rgba(0,0,0,0.85)",
            }}
          >
            {primary}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 700,
            fontSize: 32,
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            color: "#F3F4F6",
            WebkitTextStroke: "6px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 4px 12px rgba(0,0,0,0.85)",
          }}
        >
          {secondary}
        </div>
      </div>
    </AbsoluteFill>
  );
};
