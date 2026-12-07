import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Video,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PixelCursor } from "./PixelCursor";
import { useSequenceDuration } from "./SceneTransition";

interface MinecraftGuiSceneProps {
  guiImage: string;
  backdropVideo?: string;
  backdropStartSec?: number;
  cursorMotion?: "hover-shop" | "click-kit";
  zoomFrom?: number;
  zoomTo?: number;
}

/**
 * Frames a real 1920x1009 Minecraft chest GUI screenshot cleanly inside 1080x1920
 * over darkened live gameplay (matching @itznightrider TikTok references) with subtle zoom & cursor motion.
 */
export const MinecraftGuiScene: React.FC<MinecraftGuiSceneProps> = ({
  guiImage,
  backdropVideo = "footage/v2-shot-3.mp4",
  backdropStartSec = 0.5,
  cursorMotion = "hover-shop",
  zoomFrom = 1.0,
  zoomTo = 1.05,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();

  const zoom = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1920x1009 GUI chest spans ~704px width; scaling to 2727x1433 maps the chest to ~1000px inside 1080px width
  const imgWidth = 2727;
  const imgHeight = 1433;

  // Cursor coordinates in 1080x1920 output space
  let cursorX = 540;
  let cursorY = 691;
  let clicking = false;
  let clickProgress = 0;

  if (cursorMotion === "hover-shop") {
    // Move gently from armor/bread area onto Totem of Undying (Gear Shop center slot)
    const t = interpolate(frame, [2, Math.max(10, durationInFrames - 8)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorX = interpolate(t, [0, 1], [690, 542]);
    cursorY = interpolate(t, [0, 1], [820, 692]);
  } else {
    // Move onto the glowing kit bundle and click cleanly near the end of the scene
    const clickFrame = Math.max(12, durationInFrames - 8);
    const t = interpolate(frame, [2, clickFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorX = interpolate(t, [0, 1], [720, 542]);
    cursorY = interpolate(t, [0, 1], [840, 692]);
    clicking = frame >= clickFrame;
    clickProgress = clicking ? Math.min(1, (frame - clickFrame) / 8) : 0;
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0810" }}>
      {/* Darkened live spawn backdrop filling top/bottom margins */}
      <AbsoluteFill style={{ filter: "blur(3px) brightness(0.42)" }}>
        <Video
          src={staticFile(backdropVideo)}
          startFrom={Math.round(backdropStartSec * fps)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      {/* Cropped & centered authentic Minecraft GUI screenshot */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            width: 1080,
            height: imgHeight,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 24px 64px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile(guiImage)}
            style={{
              width: imgWidth,
              height: imgHeight,
              maxWidth: "none",
              imageRendering: "pixelated",
            }}
          />
        </div>
      </AbsoluteFill>

      <PixelCursor
        x={cursorX}
        y={cursorY}
        clicking={clicking}
        clickProgress={clickProgress}
        rippleColor="#FFFFFF"
      />
    </AbsoluteFill>
  );
};
