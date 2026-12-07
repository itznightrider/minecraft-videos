import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../config/brand";
import { useSequenceDuration } from "./SceneTransition";

const PixelCursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  clickProgress?: number;
}> = ({ x, y, clicking = false, clickProgress = 0 }) => {
  const rippleScale = interpolate(clickProgress, [0, 1], [0.45, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(clickProgress, [0, 0.25, 1], [0.95, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {clicking ? (
        <div
          style={{
            position: "absolute",
            left: -28,
            top: -28,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: `4px solid ${BRAND.colors.primary}`,
            boxShadow: `0 0 22px ${BRAND.colors.primary}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      ) : null}
      {/* Offset SVG so the tip at (4, 2) in 24x24 viewBox -> (9.3px, 4.7px) sits at (0, 0) */}
      <svg
        width="56"
        height="56"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          position: "absolute",
          left: -9,
          top: -5,
          transform: `scale(${clicking ? 0.84 : 1})`,
          transformOrigin: "9px 5px",
          filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.65))",
        }}
      >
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
};

const McButton: React.FC<{
  label: string;
  highlighted?: boolean;
  pressed?: boolean;
  width?: number;
}> = ({ label, highlighted = false, pressed = false, width = 620 }) => (
  <div
    style={{
      boxSizing: "border-box",
      width,
      height: 82,
      background: pressed
        ? "linear-gradient(180deg, #D946EF 0%, #9333EA 100%)"
        : highlighted
        ? "linear-gradient(180deg, #9333EA 0%, #6B21A8 100%)"
        : "linear-gradient(180deg, #6E6E6E 0%, #4E4E4E 100%)",
      border: highlighted ? `4px solid ${BRAND.colors.primary}` : "4px solid #1E1E1E",
      boxShadow: pressed
        ? "0 0 44px rgba(255,42,239,0.85), inset 0 2px 0 rgba(255,255,255,0.5)"
        : highlighted
        ? "0 0 32px rgba(255,42,239,0.55), inset 0 3px 0 rgba(255,255,255,0.35)"
        : "inset 0 3px 0 rgba(255,255,255,0.25), inset 0 -4px 0 rgba(0,0,0,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#FFFFFF",
      fontFamily: "'Consolas', 'Courier New', monospace",
      fontWeight: 700,
      fontSize: 34,
      lineHeight: "34px",
      textShadow: "3px 3px 0 #1A1A1A",
      borderRadius: 6,
      transform: `scale(${pressed ? 0.94 : 1})`,
    }}
  >
    {label}
  </div>
);

export const ServerJoinOverlay: React.FC<{ durationInFrames?: number }> = ({
  durationInFrames: propDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seqDuration = useSequenceDuration();
  const durationInFrames = propDuration ?? seqDuration;

  const p1End = Math.floor(durationInFrames * 0.28);
  const p2End = Math.floor(durationInFrames * 0.72);

  const stage = frame < p1End ? 1 : frame < p2End ? 2 : 3;

  const entry = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Typing animation for cpvpnetwork.net & 19132 in stage 2
  const stage2Progress = Math.max(0, frame - p1End);
  const fullIp = BRAND.ip;
  const typedCount = Math.min(fullIp.length, Math.floor(stage2Progress / 2.1));
  const typedIp = fullIp.slice(0, typedCount);
  const showCursorBlink = Math.floor(frame / 8) % 2 === 0;

  const portReady = typedCount >= fullIp.length;
  const portTyped = portReady
    ? BRAND.bedrockPort.slice(
        0,
        Math.min(
          BRAND.bedrockPort.length,
          Math.floor((stage2Progress - fullIp.length * 2.1) / 2.4) + 1
        )
      )
    : "";

  // Exact dead-center coordinates (1080x1920 center = 540, 960; card uses boxSizing border-box)
  // Stage 1: card height 452 => Multiplayer button center = (540, 990)
  // Stage 2: card height 674 => Done button center        = (540, 1207)
  // Stage 3: card height 428 => Join Server button center = (540, 1084)
  let cursorX = 540;
  let cursorY = 990;
  let clicking = false;
  let clickProgress = 0;

  if (stage === 1) {
    const clickFrame = Math.max(8, p1End - 10);
    cursorX = interpolate(frame, [0, clickFrame], [780, 540], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorY = interpolate(frame, [0, clickFrame], [1340, 990], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    clicking = frame >= clickFrame;
    clickProgress = clicking ? (frame - clickFrame) / Math.max(1, p1End - clickFrame) : 0;
  } else if (stage === 2) {
    const doneStart = p1End + Math.floor((p2End - p1End) * 0.68);
    const clickFrame = Math.max(doneStart + 4, p2End - 9);
    cursorX = interpolate(frame, [doneStart, clickFrame], [760, 540], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorY = interpolate(frame, [doneStart, clickFrame], [960, 1207], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    clicking = frame >= clickFrame;
    clickProgress = clicking ? (frame - clickFrame) / Math.max(1, p2End - clickFrame) : 0;
  } else {
    const clickFrame = Math.max(p2End + 6, durationInFrames - 12);
    cursorX = interpolate(frame, [p2End, clickFrame], [770, 540], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorY = interpolate(frame, [p2End, clickFrame], [1290, 1084], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    clicking = frame >= clickFrame;
    clickProgress = clicking
      ? (frame - clickFrame) / Math.max(1, durationInFrames - clickFrame)
      : 0;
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
          boxSizing: "border-box",
          width: 900,
          padding: "46px 42px",
          borderRadius: 28,
          background: "rgba(18, 8, 34, 0.9)",
          border: `3px solid rgba(255, 42, 239, 0.6)`,
          boxShadow: "0 28px 80px rgba(0,0,0,0.78), 0 0 40px rgba(255,42,239,0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `scale(${0.92 + entry * 0.08})`,
        }}
      >
        {stage === 1 ? (
          <>
            <div
              style={{
                color: "#E9D5FF",
                fontFamily: "monospace",
                fontSize: 30,
                fontWeight: 700,
                height: 36,
                lineHeight: "36px",
              }}
            >
              MINECRAFT MULTIPLAYER
            </div>
            <McButton label="Singleplayer" />
            <McButton label="Multiplayer" highlighted pressed={clicking} />
            <McButton label="Add Server" />
          </>
        ) : null}

        {stage === 2 ? (
          <>
            <div
              style={{
                color: "#E9D5FF",
                fontFamily: "monospace",
                fontSize: 32,
                fontWeight: 700,
                height: 38,
                lineHeight: "38px",
              }}
            >
              EDIT SERVER INFO
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  color: "#C4B5FD",
                  fontFamily: "monospace",
                  fontSize: 24,
                  height: 28,
                  lineHeight: "28px",
                }}
              >
                Server Name
              </div>
              <div
                style={{
                  boxSizing: "border-box",
                  height: 82,
                  background: "#0B0714",
                  border: "3px solid #6B7280",
                  padding: "18px 22px",
                  color: "#FFFFFF",
                  fontFamily: "monospace",
                  fontSize: 34,
                  lineHeight: "40px",
                }}
              >
                {BRAND.serverName}
              </div>
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  color: "#C4B5FD",
                  fontFamily: "monospace",
                  fontSize: 24,
                  height: 28,
                  lineHeight: "28px",
                }}
              >
                Server Address (Java & Bedrock)
              </div>
              <div
                style={{
                  boxSizing: "border-box",
                  height: 86,
                  background: "#0B0714",
                  border: `3px solid ${BRAND.colors.primary}`,
                  padding: "18px 22px",
                  color: BRAND.colors.primary,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 38,
                  lineHeight: "44px",
                  boxShadow: "0 0 22px rgba(255,42,239,0.25)",
                }}
              >
                {typedIp}
                {showCursorBlink ? "_" : " "}
              </div>
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  color: "#C4B5FD",
                  fontFamily: "monospace",
                  fontSize: 24,
                  height: 28,
                  lineHeight: "28px",
                }}
              >
                Bedrock / Console Port
              </div>
              <div
                style={{
                  boxSizing: "border-box",
                  height: 78,
                  background: "#0B0714",
                  border: "3px solid #9333EA",
                  padding: "16px 22px",
                  color: BRAND.colors.gold,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 34,
                  lineHeight: "40px",
                }}
              >
                {portTyped || BRAND.bedrockPort}
              </div>
            </div>
            <McButton label="Done" highlighted={portReady} pressed={clicking} width={440} />
          </>
        ) : null}

        {stage === 3 ? (
          <>
            <div
              style={{
                color: "#E9D5FF",
                fontFamily: "monospace",
                fontSize: 30,
                fontWeight: 700,
                height: 36,
                lineHeight: "36px",
              }}
            >
              PLAY MULTIPLAYER
            </div>
            <div
              style={{
                boxSizing: "border-box",
                height: 164,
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
              <Img
                src={BRAND.assets.logo}
                style={{ width: 112, height: 112, objectFit: "contain" }}
              />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "monospace",
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: "38px",
                  }}
                >
                  {BRAND.serverName}
                </div>
                <div
                  style={{
                    color: BRAND.colors.primary,
                    fontFamily: "monospace",
                    fontSize: 26,
                    fontWeight: 700,
                    lineHeight: "30px",
                  }}
                >
                  {BRAND.ip} • Port {BRAND.bedrockPort}
                </div>
                <div
                  style={{
                    color: "#86EFAC",
                    fontFamily: "monospace",
                    fontSize: 22,
                    lineHeight: "26px",
                  }}
                >
                  Crystal PvP • Duels • FFA • Events
                </div>
              </div>
            </div>
            <McButton label="Join Server" highlighted pressed={clicking} width={460} />
          </>
        ) : null}
      </div>

      <PixelCursor
        x={cursorX}
        y={cursorY}
        clicking={clicking}
        clickProgress={clickProgress}
      />
    </AbsoluteFill>
  );
};
