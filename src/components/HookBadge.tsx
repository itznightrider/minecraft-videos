import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

interface HookBadgeProps {
  title?: string;
  subtitle?: string;
  topPx?: number;
}

export const HookBadge: React.FC<HookBadgeProps> = ({
  title = "0 HRS GRIND",
  subtitle = "INSTANT CRYSTAL PVP",
  topPx = 195,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.6 },
  });

  const scale = interpolate(slam, [0, 1], [1.35, 1]);
  const opacity = Math.min(1, frame / 3);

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
          gap: 10,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        <div
          style={{
            background: "linear-gradient(90deg, #FF3B5C 0%, #FF2AEF 100%)",
            color: "#FFFFFF",
            fontFamily: "'Montserrat', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: "0.06em",
            padding: "12px 34px",
            borderRadius: 18,
            border: "4px solid #FFFFFF",
            boxShadow: `0 0 38px ${BRAND.colors.primary}aa, 0 14px 30px rgba(0,0,0,0.8)`,
            textShadow: "0 4px 0 rgba(0,0,0,0.45)",
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              background: "rgba(12, 4, 24, 0.88)",
              border: `2px solid ${BRAND.colors.gold}`,
              color: BRAND.colors.gold,
              fontFamily: "'Montserrat', 'Arial Black', sans-serif",
              fontWeight: 800,
              fontSize: 24,
              letterSpacing: "0.12em",
              padding: "6px 20px",
              borderRadius: 999,
              boxShadow: "0 8px 20px rgba(0,0,0,0.7)",
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
