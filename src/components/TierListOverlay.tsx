import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";
import { useSequenceDuration } from "./SceneTransition";

const TIERS = [
  { label: "S", color: "#FF7F7F" },
  { label: "A", color: "#FFBF7F" },
  { label: "B", color: "#FFDF7F" },
  { label: "C", color: "#FFFF7F" },
  { label: "D", color: "#BFFF7F" },
  { label: "F", color: "#7FFFFF" },
];

export const TierListOverlay: React.FC<{ dropMode?: "intro" | "s-tier" }> = ({
  dropMode = "s-tier",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();

  const entry = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  const dragStart = Math.floor(durationInFrames * 0.2);
  const dragEnd = Math.floor(durationInFrames * 0.68);
  const dragProgress = interpolate(frame, [dragStart, dragEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - dragProgress, 3);

  const cardX =
    dropMode === "intro"
      ? 540
      : interpolate(eased, [0, 1], [540, 380]);
  const cardY =
    dropMode === "intro"
      ? 1190
      : interpolate(eased, [0, 1], [1190, 465]);

  const snapped = dropMode === "s-tier" && frame >= dragEnd;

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
          width: 940,
          background: "rgba(18, 18, 22, 0.92)",
          borderRadius: 24,
          border: "3px solid rgba(255,255,255,0.16)",
          padding: 28,
          boxShadow: "0 28px 80px rgba(0,0,0,0.8)",
          transform: `scale(${0.92 + entry * 0.08})`,
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 38,
            color: "#FFFFFF",
            marginBottom: 18,
            textAlign: "center",
          }}
        >
          Minecraft PvP Servers Tier List
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {TIERS.map((tier) => (
            <div
              key={tier.label}
              style={{
                display: "flex",
                height: 112,
                background: "#1A1A20",
                border:
                  tier.label === "S" && snapped
                    ? `3px solid ${BRAND.colors.primary}`
                    : "2px solid #2C2C35",
              }}
            >
              <div
                style={{
                  width: 116,
                  background: tier.color,
                  color: "#111111",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Montserrat', 'Arial Black', sans-serif",
                  fontWeight: 900,
                  fontSize: 52,
                }}
              >
                {tier.label}
              </div>
              <div style={{ flex: 1 }} />
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            height: 130,
            background: "#121216",
            borderRadius: 12,
            border: "2px dashed rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9CA3AF",
            fontFamily: "sans-serif",
            fontSize: 24,
          }}
        >
          {dropMode === "intro" ? "Drag server to rank" : snapped ? "Ranked S-Tier!" : "Dragging..."}
        </div>
      </div>

      {/* Floating CPVP card */}
      <div
        style={{
          position: "absolute",
          left: cardX,
          top: cardY,
          transform: `translate(-50%, -50%) scale(${snapped ? 1.04 : 1.12})`,
          background: "#1A0933",
          border: `4px solid ${BRAND.colors.primary}`,
          borderRadius: 14,
          padding: "10px 22px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          boxShadow: "0 16px 40px rgba(255,42,239,0.55)",
        }}
      >
        <Img src={BRAND.assets.logo} style={{ width: 68, height: 68, objectFit: "contain" }} />
        <div>
          <div style={{ color: "#FFF", fontFamily: "sans-serif", fontWeight: 900, fontSize: 26 }}>
            {BRAND.serverName}
          </div>
          <div style={{ color: BRAND.colors.gold, fontFamily: "monospace", fontSize: 18 }}>
            {BRAND.ip}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
