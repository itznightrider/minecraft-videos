import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

const PixelCursor: React.FC<{ x: number; y: number; clicking?: boolean }> = ({
  x,
  y,
  clicking = false,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${clicking ? 0.86 : 1})`,
      transformOrigin: "top left",
      pointerEvents: "none",
      zIndex: 50,
    }}
  >
    {clicking ? (
      <div
        style={{
          position: "absolute",
          left: -18,
          top: -18,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: `4px solid ${BRAND.colors.primary}`,
          opacity: 0.85,
        }}
      />
    ) : null}
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 2L20 12L12 14L15 21L12 22L9 15L4 19V2Z"
        fill="#FFFFFF"
        stroke="#090312"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const McButton: React.FC<{
  label: string;
  highlighted?: boolean;
  width?: number;
}> = ({ label, highlighted = false, width = 620 }) => (
  <div
    style={{
      width,
      height: 82,
      background: highlighted
        ? "linear-gradient(180deg, #9333EA 0%, #6B21A8 100%)"
        : "linear-gradient(180deg, #6E6E6E 0%, #4E4E4E 100%)",
      border: highlighted ? `4px solid ${BRAND.colors.primary}` : "4px solid #1E1E1E",
      boxShadow: highlighted
        ? "0 0 32px rgba(255,42,239,0.55), inset 0 3px 0 rgba(255,255,255,0.35)"
        : "inset 0 3px 0 rgba(255,255,255,0.25), inset 0 -4px 0 rgba(0,0,0,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#FFFFFF",
      fontFamily: "'Consolas', 'Courier New', monospace",
      fontWeight: 700,
      fontSize: 34,
      textShadow: "3px 3px 0 #1A1A1A",
      borderRadius: 6,
    }}
  >
    {label}
  </div>
);

export const ServerJoinOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const p1End = Math.floor(durationInFrames * 0.28);
  const p2End = Math.floor(durationInFrames * 0.72);

  const stage = frame < p1End ? 1 : frame < p2End ? 2 : 3;

  const entry = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  // Typing animation for cpvpnetwork.net & 19132 in stage 2
  const stage2Progress = Math.max(0, frame - p1End);
  const fullIp = BRAND.ip;
  const typedCount = Math.min(fullIp.length, Math.floor(stage2Progress / 2.2));
  const typedIp = fullIp.slice(0, typedCount);
  const showCursorBlink = Math.floor(frame / 8) % 2 === 0;

  const portReady = typedCount >= fullIp.length;
  const portTyped = portReady
    ? BRAND.bedrockPort.slice(0, Math.min(BRAND.bedrockPort.length, Math.floor((stage2Progress - fullIp.length * 2.2) / 2.5) + 1))
    : "";

  // Cursor positions
  let cursorX = 540;
  let cursorY = 1220;
  let clicking = false;
  if (stage === 1) {
    cursorX = interpolate(frame, [0, p1End - 8], [760, 520], { extrapolateRight: "clamp" });
    cursorY = interpolate(frame, [0, p1End - 8], [1340, 825], { extrapolateRight: "clamp" });
    clicking = frame >= p1End - 10;
  } else if (stage === 2) {
    const doneStart = p1End + Math.floor((p2End - p1End) * 0.72);
    cursorX = interpolate(frame, [doneStart, p2End - 6], [700, 520], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorY = interpolate(frame, [doneStart, p2End - 6], [960, 1185], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    clicking = frame >= p2End - 8;
  } else {
    cursorX = interpolate(frame, [p2End, durationInFrames - 8], [740, 520], { extrapolateRight: "clamp" });
    cursorY = interpolate(frame, [p2End, durationInFrames - 8], [1220, 845], { extrapolateRight: "clamp" });
    clicking = frame >= durationInFrames - 12;
  }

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
          width: 900,
          padding: "46px 42px",
          borderRadius: 28,
          background: "rgba(18, 8, 34, 0.88)",
          border: `3px solid rgba(255, 42, 239, 0.55)`,
          boxShadow: "0 28px 80px rgba(0,0,0,0.75)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `scale(${0.92 + entry * 0.08})`,
        }}
      >
        {stage === 1 ? (
          <>
            <div style={{ color: "#E9D5FF", fontFamily: "monospace", fontSize: 30, fontWeight: 700 }}>
              MINECRAFT MULTIPLAYER
            </div>
            <McButton label="Singleplayer" />
            <McButton label="Multiplayer" highlighted />
            <McButton label="Add Server" />
          </>
        ) : null}

        {stage === 2 ? (
          <>
            <div style={{ color: "#E9D5FF", fontFamily: "monospace", fontSize: 32, fontWeight: 700 }}>
              EDIT SERVER INFO
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ color: "#C4B5FD", fontFamily: "monospace", fontSize: 24 }}>Server Name</div>
              <div
                style={{
                  background: "#0B0714",
                  border: "3px solid #6B7280",
                  padding: "18px 22px",
                  color: "#FFFFFF",
                  fontFamily: "monospace",
                  fontSize: 34,
                }}
              >
                {BRAND.serverName}
              </div>
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ color: "#C4B5FD", fontFamily: "monospace", fontSize: 24 }}>
                Server Address (Java & Bedrock)
              </div>
              <div
                style={{
                  background: "#0B0714",
                  border: `3px solid ${BRAND.colors.primary}`,
                  padding: "18px 22px",
                  color: BRAND.colors.primary,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 38,
                }}
              >
                {typedIp}
                {showCursorBlink ? "_" : " "}
              </div>
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ color: "#C4B5FD", fontFamily: "monospace", fontSize: 24 }}>
                Bedrock / Console Port
              </div>
              <div
                style={{
                  background: "#0B0714",
                  border: "3px solid #9333EA",
                  padding: "16px 22px",
                  color: BRAND.colors.gold,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 34,
                }}
              >
                {portTyped || BRAND.bedrockPort}
              </div>
            </div>
            <McButton label="Done" highlighted={portReady} width={440} />
          </>
        ) : null}

        {stage === 3 ? (
          <>
            <div style={{ color: "#E9D5FF", fontFamily: "monospace", fontSize: 30, fontWeight: 700 }}>
              PLAY MULTIPLAYER
            </div>
            <div
              style={{
                width: "100%",
                background: "#130924",
                border: `4px solid ${BRAND.colors.primary}`,
                borderRadius: 12,
                padding: "22px 24px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                boxShadow: "0 0 36px rgba(255,42,239,0.45)",
              }}
            >
              <Img src={BRAND.assets.logo} style={{ width: 112, height: 112, objectFit: "contain" }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ color: "#FFFFFF", fontFamily: "monospace", fontSize: 34, fontWeight: 700 }}>
                  {BRAND.serverName}
                </div>
                <div style={{ color: BRAND.colors.primary, fontFamily: "monospace", fontSize: 26, fontWeight: 700 }}>
                  {BRAND.ip} • Port {BRAND.bedrockPort}
                </div>
                <div style={{ color: "#86EFAC", fontFamily: "monospace", fontSize: 22 }}>
                  Crystal PvP • Duels • FFA • Events
                </div>
              </div>
            </div>
            <McButton label="Join Server" highlighted width={460} />
          </>
        ) : null}
      </div>

      <PixelCursor x={cursorX} y={cursorY} clicking={clicking} />
    </AbsoluteFill>
  );
};
