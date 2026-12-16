import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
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
  backdropFlipX?: boolean;
  cursorMotion?: "hover-shop" | "click-kit";
  cursorTarget?: { x: number; y: number; fromX?: number; fromY?: number; click?: boolean };
  showCursor?: boolean;
  zoomFrom?: number;
  zoomTo?: number;
  imgWidth?: number;
  imgHeight?: number;
  cropWidth?: number;
  cropHeight?: number;
}

/**
 * Frames a real Minecraft chest GUI screenshot cleanly inside 1080x1920
 * over darkened live gameplay (matching @itznightrider TikTok references) with subtle zoom.
 */
export const MinecraftGuiScene: React.FC<MinecraftGuiSceneProps> = ({
  guiImage,
  backdropVideo = "footage/v2-shot-3.mp4",
  backdropStartSec = 0.5,
  backdropFlipX = false,
  cursorMotion = "hover-shop",
  cursorTarget,
  showCursor = false,
  zoomFrom = 1.0,
  zoomTo = 1.04,
  imgWidth = 2727,
  imgHeight = 1433,
  cropWidth = 1080,
  cropHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();

  const zoom = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor coordinates in 1080x1920 output space
  let cursorX = 540;
  let cursorY = 691;
  let clicking = false;
  let clickProgress = 0;

  if (cursorTarget) {
    const clickFrame = Math.max(10, durationInFrames - 8);
    const endFrame = cursorTarget.click ? clickFrame : Math.max(10, durationInFrames - 6);
    const t = interpolate(frame, [2, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    cursorX = interpolate(t, [0, 1], [cursorTarget.fromX ?? 700, cursorTarget.x]);
    cursorY = interpolate(t, [0, 1], [cursorTarget.fromY ?? 830, cursorTarget.y]);
    if (cursorTarget.click) {
      clicking = frame >= clickFrame;
      clickProgress = clicking ? Math.min(1, (frame - clickFrame) / 8) : 0;
    }
  } else if (cursorMotion === "hover-shop") {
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
      <AbsoluteFill
        style={{
          filter: "blur(3px) brightness(0.42)",
          transform: backdropFlipX ? "scaleX(-1)" : undefined,
        }}
      >
        <OffthreadVideo
          src={staticFile(backdropVideo)}
          startFrom={Math.round(backdropStartSec * fps)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      {/* Cropped & centered authentic Minecraft GUI screenshot (no fake card border/shadow) */}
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
            width: cropWidth,
            height: cropHeight ?? imgHeight,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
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

      {showCursor ? (
        <PixelCursor
          x={cursorX}
          y={cursorY}
          clicking={clicking}
          clickProgress={clickProgress}
          rippleColor="#FFFFFF"
        />
      ) : null}
    </AbsoluteFill>
  );
};
