import React from "react";
import { AbsoluteFill, Img, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

interface IpCtaBannerProps {
  showLogo?: boolean;
  topHint?: string;
}

export const IpCtaBanner: React.FC<IpCtaBannerProps> = ({
  showLogo = true,
  topHint = "JOIN NOW",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210 },
  });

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
          gap: 22,
          transform: `scale(${0.85 + pop * 0.15})`,
        }}
      >
        {showLogo ? (
          <Img
            src={BRAND.assets.banner}
            style={{
              width: 720,
              height: "auto",
              filter: "drop-shadow(0 0 32px rgba(255,42,239,0.7))",
            }}
          />
        ) : null}

        <div
          style={{
            background: "rgba(14, 5, 28, 0.92)",
            border: `4px solid ${BRAND.colors.primary}`,
            borderRadius: 24,
            padding: "26px 46px",
            boxShadow: "0 0 50px rgba(255,42,239,0.5), 0 20px 50px rgba(0,0,0,0.8)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              color: BRAND.colors.gold,
              fontFamily: "'Montserrat', 'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 30,
              letterSpacing: "0.14em",
            }}
          >
            {topHint}
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontFamily: "'Consolas', 'Courier New', monospace",
              fontWeight: 900,
              fontSize: 56,
              letterSpacing: "-0.02em",
            }}
          >
            {BRAND.ip}
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              alignItems: "center",
              marginTop: 4,
            }}
          >
            <div
              style={{
                background: BRAND.colors.deep,
                color: "#FFFFFF",
                fontFamily: "monospace",
                fontWeight: 700,
                fontSize: 28,
                padding: "8px 18px",
                borderRadius: 10,
              }}
            >
              Bedrock Port: {BRAND.bedrockPort}
            </div>
            <div
              style={{
                color: "#E9D5FF",
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: 26,
              }}
            >
              {BRAND.platforms}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
