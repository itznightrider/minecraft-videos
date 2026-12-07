import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

interface CrossplayBadgesProps {
  title?: string;
  topPx?: number;
}

const PLATFORMS = [
  { label: "JAVA", sub: "cpvpnetwork.net", color: BRAND.colors.primary },
  { label: "BEDROCK", sub: "Port 19132", color: BRAND.colors.gold },
  { label: "CONSOLE", sub: "PS • Xbox • Switch", color: "#38BDF8" },
];

export const CrossplayBadges: React.FC<CrossplayBadgesProps> = ({
  title = "PLAY ON ANY DEVICE",
  topPx = 205,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 260 },
  });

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
          gap: 16,
          width: 960,
        }}
      >
        <div
          style={{
            background: "rgba(14, 5, 28, 0.88)",
            border: `3px solid ${BRAND.colors.green}`,
            color: "#FFFFFF",
            fontFamily: "'Montserrat', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 32,
            letterSpacing: "0.08em",
            padding: "8px 28px",
            borderRadius: 999,
            boxShadow: "0 10px 26px rgba(0,0,0,0.75)",
            transform: `scale(${0.8 + headerPop * 0.2})`,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", width: "100%" }}>
          {PLATFORMS.map((p, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - 2 - idx * 3),
              fps,
              config: { damping: 11, stiffness: 270 },
            });
            return (
              <div
                key={p.label}
                style={{
                  flex: 1,
                  background: "rgba(14, 5, 28, 0.88)",
                  border: `3px solid ${p.color}`,
                  borderRadius: 18,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  boxShadow: `0 12px 28px rgba(0,0,0,0.72), 0 0 22px ${p.color}44`,
                  transform: `scale(${0.8 + pop * 0.2})`,
                  opacity: Math.min(1, pop * 1.5),
                }}
              >
                <div
                  style={{
                    color: p.color,
                    fontFamily: "'Montserrat', 'Arial Black', sans-serif",
                    fontWeight: 900,
                    fontSize: 30,
                    letterSpacing: "0.04em",
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "monospace",
                    fontWeight: 700,
                    fontSize: 20,
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
