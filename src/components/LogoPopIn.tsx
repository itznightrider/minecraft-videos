import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

interface LogoPopInProps {
  variant?: "logo" | "banner";
  subtitle?: string;
  maxWidth?: number;
}

export const LogoPopIn: React.FC<LogoPopInProps> = ({
  variant = "logo",
  subtitle,
  maxWidth = 680,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.65 },
  });

  const subPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const floatY = Math.sin(frame * 0.11) * 8;
  const glow = 0.65 + Math.sin(frame * 0.2) * 0.2;
  const src = variant === "banner" ? BRAND.assets.banner : BRAND.assets.logo;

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
          gap: 20,
          transform: `translateY(${floatY}px) scale(${interpolate(scale, [0, 1], [0.55, 1])})`,
        }}
      >
        <Img
          src={src}
          style={{
            width: maxWidth,
            height: "auto",
            filter: `drop-shadow(0 0 42px rgba(255,42,239,${glow})) drop-shadow(0 18px 36px rgba(0,0,0,0.78))`,
          }}
        />
        {subtitle ? (
          <div
            style={{
              background: "rgba(15, 6, 30, 0.9)",
              border: `3px solid ${BRAND.colors.primary}`,
              borderRadius: 18,
              padding: "12px 30px",
              color: BRAND.colors.white,
              fontFamily: "'Montserrat', 'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: "0.04em",
              boxShadow: "0 12px 32px rgba(0,0,0,0.7), 0 0 24px rgba(255,42,239,0.35)",
              transform: `scale(${0.8 + subPop * 0.2})`,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
