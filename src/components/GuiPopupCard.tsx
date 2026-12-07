import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../config/brand";
import { PixelCursor } from "./PixelCursor";
import { useSequenceDuration } from "./SceneTransition";

export interface GuiPopupItem {
  label: string;
  value: string;
  color?: string;
}

interface GuiPopupCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  imagePath?: string;
  items?: GuiPopupItem[];
  verticalAlign?: "center" | "top";
  cursorAction?: "click-badge" | "hover-items";
  clickFrame?: number;
}

export const GuiPopupCard: React.FC<GuiPopupCardProps> = ({
  title,
  subtitle,
  badge,
  imagePath,
  items = [],
  verticalAlign = "center",
  cursorAction,
  clickFrame = 25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 230 },
  });

  // Animated cursor geometry for top-aligned 840px card (paddingTop: 210, padding: 36x40)
  let showCursor = false;
  let cursorX = 820;
  let cursorY = 580;
  let clicking = false;
  let clickProgress = 0;
  let hoveredIdx = -1;
  let badgeClicked = false;

  if (cursorAction === "click-badge" && verticalAlign === "top") {
    showCursor = true;
    const badgeX = 830;
    const badgeY = 272;
    const moveT = interpolate(frame, [2, Math.max(4, clickFrame - 1)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorX = interpolate(moveT, [0, 1], [940, badgeX]);
    cursorY = interpolate(moveT, [0, 1], [590, badgeY]);
    clicking = frame >= clickFrame;
    clickProgress = clicking ? Math.min(1, (frame - clickFrame) / 11) : 0;
    badgeClicked = frame >= clickFrame;
  } else if (cursorAction === "hover-items" && verticalAlign === "top" && items.length > 0) {
    showCursor = true;
    const centers = [
      { x: 355, y: 405 },
      { x: 725, y: 405 },
      { x: 355, y: 515 },
      { x: 725, y: 515 },
    ];
    const sweepT = interpolate(frame, [4, Math.max(12, durationInFrames - 6)], [0, 3], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const seg = Math.min(2, Math.floor(sweepT));
    const frac = sweepT - seg;
    const fromPt = centers[seg];
    const toPt = centers[Math.min(3, seg + 1)];
    cursorX = interpolate(frac, [0, 1], [fromPt.x, toPt.x]);
    cursorY = interpolate(frac, [0, 1], [fromPt.y, toPt.y]);
    hoveredIdx = Math.min(items.length - 1, Math.round(sweepT));
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: verticalAlign === "top" ? "flex-start" : "center",
        alignItems: "center",
        paddingTop: verticalAlign === "top" ? 210 : 0,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 840,
          background: "rgba(18, 7, 36, 0.92)",
          border: `4px solid ${BRAND.colors.primary}`,
          borderRadius: 26,
          padding: "36px 40px",
          boxShadow: "0 26px 70px rgba(0,0,0,0.82), 0 0 42px rgba(255,42,239,0.38)",
          transform: `scale(${0.84 + pop * 0.16})`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "'Montserrat', 'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 42,
              color: "#FFFFFF",
            }}
          >
            {title}
          </div>
          {badge ? (
            <div
              style={{
                background: badgeClicked ? BRAND.colors.green : BRAND.colors.primary,
                color: "#FFFFFF",
                fontFamily: "monospace",
                fontWeight: 800,
                fontSize: 24,
                padding: "8px 18px",
                borderRadius: 12,
                boxShadow: badgeClicked
                  ? "0 0 28px rgba(34,197,94,0.8)"
                  : "0 0 18px rgba(255,42,239,0.5)",
                transform: `scale(${badgeClicked && frame < clickFrame + 5 ? 0.92 : 1})`,
              }}
            >
              {badgeClicked ? "EQUIPPED!" : badge}
            </div>
          ) : null}
        </div>

        {subtitle ? (
          <div style={{ color: "#E9D5FF", fontFamily: "sans-serif", fontSize: 28 }}>
            {subtitle}
          </div>
        ) : null}

        {imagePath ? (
          <Img
            src={staticFile(imagePath)}
            style={{
              width: "100%",
              maxHeight: 540,
              objectFit: "contain",
              borderRadius: 14,
              border: "2px solid rgba(255,255,255,0.2)",
            }}
          />
        ) : null}

        {items.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {items.map((item, idx) => {
              const itemPop = spring({
                frame: Math.max(0, frame - 1 - idx * 2),
                fps,
                config: { damping: 12, stiffness: 280 },
              });
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={item.label}
                  style={{
                    background: isHovered ? "rgba(255,42,239,0.18)" : "rgba(255,255,255,0.06)",
                    border: isHovered
                      ? `2px solid ${item.color || BRAND.colors.gold}`
                      : "2px solid rgba(255,42,239,0.35)",
                    borderRadius: 14,
                    padding: "18px 20px",
                    transform: `scale(${(0.86 + itemPop * 0.14) * (isHovered ? 1.03 : 1)})`,
                    opacity: Math.min(1, itemPop * 1.4),
                  }}
                >
                  <div style={{ color: "#C4B5FD", fontFamily: "sans-serif", fontSize: 22 }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      color: item.color || BRAND.colors.gold,
                      fontFamily: "monospace",
                      fontWeight: 800,
                      fontSize: item.value.length > 14 ? 26 : 32,
                      marginTop: 4,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      {showCursor ? (
        <PixelCursor
          x={cursorX}
          y={cursorY}
          clicking={clicking}
          clickProgress={clickProgress}
          rippleColor={BRAND.colors.green}
        />
      ) : null}
    </AbsoluteFill>
  );
};
