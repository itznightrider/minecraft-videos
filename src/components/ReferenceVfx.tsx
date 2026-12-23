import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";
import { MINECRAFT_FONT_FAMILY } from "../config/fonts";

interface CenterLogoSmashProps {
  startSec: number;
  endSec: number;
  width?: number;
}

/**
 * Centered 3D-feel logo smash matching vault references (3.mp4 & 5.mp4 at ~00:03):
 * Springs CPVP NETWORK dead-center with a warm radial impact glow sweep while
 * captions pause around the logo window so zero text collides with the emblem.
 */
export const CenterLogoSmash: React.FC<CenterLogoSmashProps> = ({
  startSec,
  endSec,
  width = 680,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.round(endSec * fps);

  if (frame < startFrame || frame >= endFrame) {
    return null;
  }

  const localFrame = frame - startFrame;
  const remaining = endFrame - frame;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 310, mass: 0.52 },
  });

  const enterScale = interpolate(pop, [0, 1], [0.68, 1.0]);
  const exitScale = remaining < 7 ? interpolate(remaining, [0, 7], [0.88, 1.0]) : 1.0;
  const exitOpacity = remaining < 6 ? interpolate(remaining, [0, 6], [0, 1]) : 1.0;
  const opacity = Math.min(1, localFrame / 3) * exitOpacity;

  const glowIntensity = interpolate(localFrame, [0, 8, 22], [0.25, 0.78, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 75,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: width * 1.35,
          height: width * 0.72,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251,191,36,0.45) 0%, rgba(168,85,247,0.30) 45%, transparent 74%)",
          filter: "blur(34px)",
          opacity: glowIntensity * exitOpacity,
          transform: `scale(${0.88 + glowIntensity * 0.18})`,
        }}
      />
      <Img
        src={BRAND.assets.logo}
        style={{
          width,
          height: "auto",
          transform: `scale(${enterScale * exitScale})`,
          opacity,
          filter:
            "drop-shadow(0 18px 40px rgba(0,0,0,0.85)) drop-shadow(0 0 28px rgba(168,85,247,0.45))",
        }}
      />
    </AbsoluteFill>
  );
};

interface ImpactFlashOverlayProps {
  triggerSec: number;
  durationFrames?: number;
  peakOpacity?: number;
}

/**
 * Brief 5-frame warm golden-white radial flash synced to an in-game impact
 * (e.g. End Crystal + Totem explosion). Non-periodic single hit.
 */
export const ImpactFlashOverlay: React.FC<ImpactFlashOverlayProps> = ({
  triggerSec,
  durationFrames = 6,
  peakOpacity = 0.62,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= durationFrames) {
    return null;
  }

  const opacity = interpolate(localFrame, [0, 1, durationFrames], [0.15, peakOpacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 72,
        opacity,
        background:
          "radial-gradient(circle at 50% 48%, rgba(255,248,214,0.95) 0%, rgba(251,191,36,0.48) 46%, rgba(168,85,247,0.16) 78%, transparent 100%)",
      }}
    />
  );
};

interface RadialWarpBlurEntryProps {
  children: React.ReactNode;
  blurPx?: number;
  rampFrames?: number;
}

/**
 * Radial speed-warp zoom streak ramping smoothly
 * into heavy backdrop blur right as the final IP/PORT CTA snaps onto center screen.
 */
export const RadialWarpBlurEntry: React.FC<RadialWarpBlurEntryProps> = ({
  children,
  blurPx = 16,
  rampFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, rampFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  const scale = interpolate(t, [0, 1], [1.22, 1.0]);
  const liveBlur = interpolate(t, [0, 1], [3, blurPx]);
  const flashStreakOpacity = interpolate(frame, [0, 4, 12], [0.35, 0.18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          filter: `blur(${liveBlur.toFixed(1)}px)`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>
      {flashStreakOpacity > 0.01 ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: flashStreakOpacity,
            background:
              "radial-gradient(circle at center, transparent 34%, rgba(255,255,255,0.22) 72%, rgba(168,85,247,0.34) 100%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

interface AdvancementToastProps {
  triggerSec: number;
  durationSec?: number;
  title?: string;
  subtitle: string;
  accentColor?: string;
  iconSrc?: string;
}

/**
 * Authentic Minecraft Advancement Toast sliding into the upper-right safe zone
 * using the extracted Minecraft toast frame (`toast-advancement.png`) + pixelated sprite.
 */
export const AdvancementToast: React.FC<AdvancementToastProps> = ({
  triggerSec,
  durationSec = 2.1,
  title = "Advancement Made!",
  subtitle,
  iconSrc = "icons/mc/emerald.png",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const totalFrames = Math.max(24, Math.round(durationSec * fps));
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= totalFrames) {
    return null;
  }

  const enterT = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitT =
    localFrame > totalFrames - 12
      ? interpolate(localFrame, [totalFrames - 12, totalFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        })
      : 0;

  const slideX = interpolate(enterT, [0, 1], [680, 0]) + interpolate(exitT, [0, 1], [0, 680]);

  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        right: 32,
        width: 620,
        height: 124,
        zIndex: 76,
        pointerEvents: "none",
        transform: `translateX(${slideX}px)`,
        filter: "drop-shadow(0 12px 26px rgba(0,0,0,0.72))",
      }}
    >
      <Img
        src={staticFile("icons/mc/toast-advancement.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          imageRendering: "pixelated",
        }}
      />
      <Img
        src={staticFile(iconSrc)}
        style={{
          position: "absolute",
          left: 26,
          top: 26,
          width: 72,
          height: 72,
          objectFit: "contain",
          imageRendering: "pixelated",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 116,
          top: 0,
          bottom: 0,
          right: 24,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            fontFamily: MINECRAFT_FONT_FAMILY,
            fontWeight: 700,
            fontSize: 23,
            color: "#FFFF55",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            textShadow: "2px 2px 0 #1A1A1A",
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: MINECRAFT_FONT_FAMILY,
            fontWeight: 400,
            fontSize: subtitle.length > 18 ? 22 : 25,
            color: "#FFFFFF",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            textShadow: "2px 2px 0 #1A1A1A",
          }}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
};

interface MinecraftAdvancementPlaqueProps {
  kicker: string;
  kickerColor: string;
  label: string;
  labelColor?: string;
  iconSrc?: string;
  transform?: string;
  opacity?: number;
  topPx?: number;
}

/**
 * Shared authentic Minecraft Advancement-style plaque (`5:1` pixel sprite frame + crisp Silkscreen typography)
 * used across CheckmarkStamp, RedRejectionStamp, and FloatingMetricPop — zero dark glass or neon CSS boxes.
 */
const MinecraftAdvancementPlaque: React.FC<MinecraftAdvancementPlaqueProps> = ({
  kicker,
  kickerColor,
  label,
  labelColor = "#FFFFFF",
  iconSrc,
  transform = "none",
  opacity = 1,
  topPx = 295,
}) => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: topPx,
        pointerEvents: "none",
        zIndex: 74,
        opacity,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 620,
          height: 124,
          transform,
          filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.72))",
        }}
      >
        <Img
          src={staticFile("icons/mc/toast-advancement.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            imageRendering: "pixelated",
          }}
        />
        {iconSrc ? (
          <Img
            src={staticFile(iconSrc)}
            style={{
              position: "absolute",
              left: 26,
              top: 24,
              width: 76,
              height: 76,
              objectFit: "contain",
              imageRendering: "pixelated",
            }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            left: iconSrc ? 118 : 28,
            right: 24,
            top: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <span
            style={{
              fontFamily: MINECRAFT_FONT_FAMILY,
              fontWeight: 700,
              fontSize: 17,
              color: kickerColor,
              lineHeight: 1.12,
              letterSpacing: "0.01em",
              textShadow: "2px 2px 0 #1A1A1A",
            }}
          >
            {kicker}
          </span>
          <span
            style={{
              fontFamily: MINECRAFT_FONT_FAMILY,
              fontWeight: 700,
              fontSize: label.length > 15 ? 21 : 24,
              color: labelColor,
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              textShadow: "2px 2px 0 #1A1A1A",
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

interface RedRejectionStampProps {
  triggerSec?: number;
  durationSec?: number;
  label?: string;
  iconSrc?: string;
}

/**
 * Authentic Minecraft Advancement-style warning plaque + standalone pixel red X sprite
 * for negative/rejection hook beats.
 */
export const RedRejectionStamp: React.FC<RedRejectionStampProps> = ({
  triggerSec = 0.7,
  durationSec = 1.25,
  label = "WARNING",
  iconSrc = "icons/mc-emoji/red-x.png",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const totalFrames = Math.max(16, Math.round(durationSec * fps));
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= totalFrames) {
    return null;
  }

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 11, stiffness: 320, mass: 0.45 },
  });
  const scale = interpolate(pop, [0, 1], [1.25, 1.0]);
  const exitFade =
    localFrame > totalFrames - 8
      ? interpolate(localFrame, [totalFrames - 8, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacity = Math.min(1, localFrame / 2) * exitFade;

  return (
    <MinecraftAdvancementPlaque
      kicker="WARNING!"
      kickerColor="#FF5555"
      label={label}
      labelColor="#FFFFFF"
      iconSrc={iconSrc}
      transform={`scale(${scale})`}
      opacity={opacity}
      topPx={295}
    />
  );
};

interface FloatingMetricPopProps {
  triggerSec?: number;
  durationSec?: number;
  text: string;
  color?: string;
  iconSrc?: string;
}

/**
 * Authentic Minecraft Advancement-style feature plaque with pixelated icon
 * for economy/feature payoffs in the upper safe zone.
 */
export const FloatingMetricPop: React.FC<FloatingMetricPopProps> = ({
  triggerSec = 0.25,
  durationSec = 1.25,
  text,
  color = "#55FF55",
  iconSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const totalFrames = Math.max(16, Math.round(durationSec * fps));
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= totalFrames) {
    return null;
  }

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.45 },
  });
  const translateY = interpolate(pop, [0, 1], [22, 0]);
  const scale = interpolate(pop, [0, 1], [0.85, 1.0]);
  const exitFade =
    localFrame > totalFrames - 8
      ? interpolate(localFrame, [totalFrames - 8, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacity = Math.min(1, localFrame / 3) * exitFade;

  return (
    <MinecraftAdvancementPlaque
      kicker="CPVP FEATURE"
      kickerColor="#FFFF55"
      label={text}
      labelColor={color}
      iconSrc={iconSrc}
      transform={`translateY(${translateY}px) scale(${scale})`}
      opacity={opacity}
      topPx={295}
    />
  );
};

interface PixelEmojiPopProps {
  iconSrc: string;
  triggerSec?: number;
  durationSec?: number;
  size?: number;
  topPx?: number;
  rotateDeg?: number;
}

/**
 * Standalone Minecraft pixel-art sprite / emoji spring pop in the upper safe zone
 * (e.g. money-stack, crown, warning, check, totem, emerald).
 */
export const PixelEmojiPop: React.FC<PixelEmojiPopProps> = ({
  iconSrc,
  triggerSec = 0.25,
  durationSec = 1.2,
  size = 132,
  topPx = 280,
  rotateDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const totalFrames = Math.max(16, Math.round(durationSec * fps));
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= totalFrames) {
    return null;
  }

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 300, mass: 0.45 },
  });
  const scale = interpolate(pop, [0, 1], [0.55, 1.0]);
  const exitFade =
    localFrame > totalFrames - 8
      ? interpolate(localFrame, [totalFrames - 8, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacity = Math.min(1, localFrame / 3) * exitFade;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: topPx,
        pointerEvents: "none",
        zIndex: 74,
        opacity,
      }}
    >
      <Img
        src={staticFile(iconSrc)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          imageRendering: "pixelated",
          transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
          filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.75))",
        }}
      />
    </AbsoluteFill>
  );
};

export type ScreenFlashColor = "green" | "red" | "gold" | "white" | "purple";

interface ScreenTintFlashProps {
  triggerSec: number;
  color: ScreenFlashColor;
  durationFrames?: number;
  peakOpacity?: number;
  /** Glow only around the screen edges, the middle stays clear. */
  edge?: boolean;
}

const EDGE_COLORS: Record<ScreenFlashColor, string> = {
  green: "34,255,110",
  red: "255,30,50",
  gold: "255,200,20",
  white: "255,255,255",
  purple: "170,60,255",
};

const FLASH_GRADIENTS: Record<ScreenFlashColor, string> = {
  green:
    "radial-gradient(circle at 50% 50%, rgba(74,222,128,0.22) 15%, rgba(34,197,94,0.58) 72%, rgba(22,163,74,0.88) 100%)",
  red:
    "radial-gradient(circle at 50% 50%, rgba(255,46,76,0.22) 15%, rgba(239,68,68,0.60) 72%, rgba(185,28,28,0.90) 100%)",
  gold:
    "radial-gradient(circle at 50% 50%, rgba(250,204,21,0.22) 15%, rgba(234,179,8,0.58) 72%, rgba(202,138,4,0.88) 100%)",
  white:
    "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.88) 60%, rgba(255,255,255,0.98) 100%)",
  purple:
    "radial-gradient(circle at 50% 50%, rgba(170,60,255,0.60) 0%, rgba(140,40,240,0.80) 60%, rgba(90,20,180,0.95) 100%)",
};

/**
 * Snappy non-periodic full-screen green/red/gold/white vignette flash
 * paired with CheckmarkStamp + XP orb ding or RedRejectionStamp + error buzz.
 */
export const ScreenTintFlash: React.FC<ScreenTintFlashProps> = ({
  triggerSec,
  color,
  durationFrames = 9,
  peakOpacity = 0.55,
  edge = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= durationFrames) {
    return null;
  }

  const opacity = interpolate(localFrame, [0, 2, durationFrames], [0.18, peakOpacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 72,
        opacity,
        ...(edge
          ? { boxShadow: `inset 0 0 150px 55px rgba(${EDGE_COLORS[color]},0.95), inset 0 0 330px 90px rgba(${EDGE_COLORS[color]},0.55)` }
          : { background: FLASH_GRADIENTS[color] }),
      }}
    />
  );
};

interface CheckmarkStampProps {
  triggerSec?: number;
  durationSec?: number;
  label?: string;
  iconSrc?: string;
}

/**
 * Pixelated Minecraft green checkmark stamp + sharp emerald pixel-bordered tag
 * slamming into the upper safe zone on win/proof beats.
 */
export const CheckmarkStamp: React.FC<CheckmarkStampProps> = ({
  triggerSec = 0.35,
  durationSec = 1.25,
  label = "PERK UNLOCKED",
  iconSrc = "icons/mc-emoji/check.png",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const totalFrames = Math.max(16, Math.round(durationSec * fps));
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= totalFrames) {
    return null;
  }

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 300, mass: 0.45 },
  });
  const scale = interpolate(pop, [0, 1], [0.82, 1.0]);
  const exitFade =
    localFrame > totalFrames - 8
      ? interpolate(localFrame, [totalFrames - 8, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacity = Math.min(1, localFrame / 2) * exitFade;

  return (
    <MinecraftAdvancementPlaque
      kicker="PERK UNLOCKED!"
      kickerColor="#55FF55"
      label={label}
      labelColor="#FFFFFF"
      iconSrc={iconSrc}
      transform={`scale(${scale})`}
      opacity={opacity}
      topPx={295}
    />
  );
};
