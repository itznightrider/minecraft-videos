import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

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
}

export const GuiPopupCard: React.FC<GuiPopupCardProps> = ({
  title,
  subtitle,
  badge,
  imagePath,
  items = [],
  verticalAlign = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 230 },
  });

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
                background: BRAND.colors.primary,
                color: "#FFFFFF",
                fontFamily: "monospace",
                fontWeight: 800,
                fontSize: 24,
                padding: "8px 18px",
                borderRadius: 12,
                boxShadow: "0 0 18px rgba(255,42,239,0.5)",
              }}
            >
              {badge}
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
              return (
                <div
                  key={item.label}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "2px solid rgba(255,42,239,0.35)",
                    borderRadius: 14,
                    padding: "18px 20px",
                    transform: `scale(${0.86 + itemPop * 0.14})`,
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
    </AbsoluteFill>
  );
};
