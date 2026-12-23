import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../config/brand";
import { useBundledFonts } from "../config/fonts";
import type { ShortsEngineProps, ShortsReasonBadge } from "../config/shorts-schema";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import {
  AdvancementToast,
  CenterLogoSmash,
  CheckmarkStamp,
  FloatingMetricPop,
  ImpactFlashOverlay,
  PixelEmojiPop,
  RadialWarpBlurEntry,
  RedRejectionStamp,
  ScreenTintFlash,
} from "../components/ReferenceVfx";
import { SmoothCrossWrapper } from "../components/SmoothTransition";
import { CommandLabel, FactBoard, GuiPushLayer, MoneyTrack, SaturationRamp, Verdict } from "../components/StoryOverlays";
import { WordCaptions } from "../components/WordCaptions";

interface LiveGuiLayerProps {
  footage: string;
  startFromSec: number;
  playbackRate: number;
  durationInFrames: number;
  zoomFrom: number;
  zoomAmount: number;
  focusAtSec?: number;
  focusScale?: number;
  focusOrigin?: string;
  guiShiftX: number;
  guiScaleWidth: number;
  guiCropHeight: number;
}

const LiveGuiLayer: React.FC<LiveGuiLayerProps> = ({
  footage,
  startFromSec,
  playbackRate,
  durationInFrames,
  zoomFrom,
  zoomAmount,
  focusAtSec,
  focusScale = 1.08,
  focusOrigin = "66% 50%",
  guiShiftX,
  guiScaleWidth,
  guiCropHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrom = Math.max(0, Math.round(startFromSec * fps));
  const baseScale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomFrom + zoomAmount], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let extraFocus = 1;
  if (focusAtSec !== undefined) {
    const focusFrame = Math.round(focusAtSec * fps);
    if (frame >= focusFrame) {
      const fSpring = spring({
        frame: frame - focusFrame,
        fps,
        config: { damping: 16, stiffness: 210, mass: 0.65 },
      });
      extraFocus = interpolate(fSpring, [0, 1], [1, focusScale]);
    }
  }

  const guiScaleHeight = Math.round((guiScaleWidth * 1080) / 1920);
  const src = staticFile(footage);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0810" }}>
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.45)" }}>
        <OffthreadVideo
          src={src}
          startFrom={startFrom}
          playbackRate={playbackRate}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${baseScale * extraFocus})`,
          transformOrigin: focusAtSec !== undefined ? focusOrigin : "center center",
        }}
      >
        <div
          style={{
            width: 1080,
            height: guiCropHeight,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <OffthreadVideo
            src={src}
            startFrom={startFrom}
            playbackRate={playbackRate}
            style={{
              width: guiScaleWidth,
              height: guiScaleHeight,
              maxWidth: "none",
              transform: `translateX(${guiShiftX}px)`,
            }}
            muted
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ReasonBadge: React.FC<{ badge: ShortsReasonBadge }> = ({ badge }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.45 },
  });
  const translateY = interpolate(pop, [0, 1], [-18, 0]);
  const scale = interpolate(pop, [0, 1], [0.84, 1]);
  const opacity = Math.min(1, frame / 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 225,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "11px 24px",
          borderRadius: 999,
          background: "rgba(11, 8, 18, 0.86)",
          border: `2px solid ${badge.accent}`,
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
          transform: `translateY(${translateY}px) scale(${scale})`,
          opacity,
        }}
      >
        <span
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 900,
            fontSize: 30,
            color: badge.accent,
            letterSpacing: "0.02em",
          }}
        >
          {badge.number}
        </span>
        <span
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 800,
            fontSize: 28,
            color: "#FFFFFF",
            letterSpacing: "0.06em",
          }}
        >
          {badge.label}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const TopLogoPop: React.FC<{ startSec: number; endSec: number; width?: number }> = ({
  startSec,
  endSec,
  width = 540,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.round(endSec * fps);
  if (frame < startFrame || frame >= endFrame) {
    return null;
  }
  const activeFrame = frame - startFrame;
  const pop = spring({
    frame: activeFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.55 },
  });
  const scale = interpolate(pop, [0, 1], [0.8, 1]);
  const opacity = Math.min(1, activeFrame / 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 270,
        pointerEvents: "none",
      }}
    >
      <Img
        src={BRAND.assets.logo}
        style={{
          width,
          height: "auto",
          transform: `scale(${scale})`,
          opacity,
          filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.75))",
        }}
      />
    </AbsoluteFill>
  );
};

const IntroDropZoom: React.FC<{ enabled: boolean; children: React.ReactNode }> = ({
  enabled,
  children,
}) => {
  const frame = useCurrentFrame();
  if (!enabled || frame > 16) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const dropScale = interpolate(frame, [0, 14], [1.16, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${dropScale})`, transformOrigin: "center center" }}>
      {children}
    </AbsoluteFill>
  );
};

/**
 * Reusable JSON-driven 60fps CPVP Network vertical Shorts composition.
 * Supports smooth kinetic transitions, live OBS GUI focus zooms, reason pills,
 * CenterLogoSmash / TopLogoPop, ImpactFlashOverlay, impact silence ducking,
 * Whisper word captions, and stacked IP/PORT blur CTAs from a single config JSON.
 */
export const ShortsEngine: React.FC<ShortsEngineProps> = ({
  audioPath,
  hasAudio = false,
  voiceVolume = 0.92,
  bgm,
  overlapFrames = 6,
  semanticCaptions = false,
  pixelCaptions = false,
  pixelCta,
  ctaFontScale,
  moneyTracks = [],
  commandLabels = [],
  ctaStartSec,
  captionHideWindows = [],
  captionWordColors,
  captionShifts,
  impactFlashes = [],
  screenFlashes = [],
  advancementToasts = [],
  verdicts = [],
  factBoard,
  scenes = [],
  words = [],
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();

  const silence = bgm?.impactSilence;
  const duckStart = silence ? Math.round(silence.startSec * fps) : -1;
  const duckEnd = silence ? Math.round(silence.endSec * fps) : -1;
  const duckVol = silence?.duckVolume ?? 0.02;
  const rampFrames = Math.max(1, silence?.rampFrames ?? 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={voiceVolume} /> : null}

      {bgm?.path ? (
        <Audio
          src={staticFile(bgm.path)}
          startFrom={Math.round((bgm.startFromSec ?? 0) * fps)}
          volume={(f) => {
            const base = bgm.volume ?? 0.14;
            if (silence && f >= duckStart && f < duckEnd) {
              return duckVol;
            }
            if (silence && f >= duckStart - rampFrames && f < duckStart) {
              return base * ((duckStart - f) / rampFrames) + duckVol;
            }
            const fadeOutFrames = bgm.fadeOutFrames ?? 12;
            const fadeOutStart = Math.max(0, durationInFrames - fadeOutFrames);
            if (fadeOutFrames > 0 && f >= fadeOutStart) {
              return Math.max(0, base * (1 - (f - fadeOutStart) / fadeOutFrames));
            }
            return base;
          }}
        />
      ) : null}

      {scenes.map((scene, index) => {
        const isLast = index === scenes.length - 1;
        const from = Math.round(scene.startSec * fps);
        const baseDur = Math.max(20, Math.round((scene.startSec + scene.durationSec) * fps) - from);
        const seqDur = isLast ? baseDur : baseDur + overlapFrames;

        const rawMedia =
          scene.framing === "gui-push" ? (
            <GuiPushLayer
              footage={scene.footage}
              startFromSec={scene.startFromSec ?? 0}
              playbackRate={scene.playbackRate ?? 1}
              views={scene.guiViews ?? [{ atSec: 0, x: 960, y: 540, scale: 1.87 }]}
            />
          ) : scene.framing === "gui-live" ? (
            <LiveGuiLayer
              footage={scene.footage}
              startFromSec={scene.startFromSec ?? 0}
              playbackRate={scene.playbackRate ?? 1.0}
              durationInFrames={seqDur}
              zoomFrom={scene.zoomFrom ?? 1.0}
              zoomAmount={scene.zoomAmount ?? 0.03}
              focusAtSec={scene.focusAtSec}
              focusScale={scene.focusScale}
              focusOrigin={scene.focusOrigin}
              guiShiftX={scene.guiShiftX ?? 0}
              guiScaleWidth={scene.guiScaleWidth ?? 2360}
              guiCropHeight={scene.guiCropHeight ?? 1000}
            />
          ) : (
            <BackdropLayer
              footage={scene.footage}
              mediaType="video"
              startFromSec={scene.startFromSec ?? 0}
              playbackRate={scene.playbackRate ?? 1.0}
              filter={scene.filter}
              flipX={scene.flipX ?? false}
              blurPx={scene.overlay === "drive-blur-cta" ? 0 : (scene.blurPx ?? 0)}
              dim={scene.dim ?? 0.08}
              zoomFrom={scene.zoomFrom ?? 1}
              zoomAmount={scene.zoomAmount ?? 0.04}
              objectPosition={scene.objectPosition ?? "center center"}
            />
          );
        const mediaNode = scene.saturation ? (
          <SaturationRamp
            from={scene.saturation.from}
            to={scene.saturation.to}
            brightness={scene.saturation.brightness}
            durationSec={scene.saturation.durationSec ?? scene.durationSec}
          >
            {rawMedia}
          </SaturationRamp>
        ) : (
          rawMedia
        );

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={scene.preLapDurationFrames ?? 28}
              >
                <Audio src={staticFile(scene.preLapSfx)} volume={scene.preLapVolume ?? 0.36} />
              </Sequence>
            ) : null}

            <Sequence from={from} durationInFrames={seqDur}>
              <SmoothCrossWrapper
                durationInFrames={seqDur}
                enterStyle={scene.enterStyle ?? "whip-left"}
                exitStyle={isLast ? "cut" : (scene.exitStyle ?? "whip-left")}
                overlapFrames={overlapFrames}
                impactShake={scene.impactShake ?? false}
              >
                <IntroDropZoom enabled={scene.introDropZoom ?? false}>
                  {scene.overlay === "drive-blur-cta" ? (
                    <RadialWarpBlurEntry blurPx={scene.blurPx ?? 16} rampFrames={14}>
                      {mediaNode}
                    </RadialWarpBlurEntry>
                  ) : (
                    mediaNode
                  )}

                  {scene.reasonBadge ? <ReasonBadge badge={scene.reasonBadge} /> : null}

                  {scene.rejectionStamp ? (
                    <RedRejectionStamp
                      triggerSec={scene.rejectionStamp.triggerSec}
                      durationSec={scene.rejectionStamp.durationSec}
                      label={scene.rejectionStamp.label}
                      iconSrc={scene.rejectionStamp.iconSrc}
                    />
                  ) : null}

                  {scene.checkmarkStamp ? (
                    <CheckmarkStamp
                      triggerSec={scene.checkmarkStamp.triggerSec}
                      durationSec={scene.checkmarkStamp.durationSec}
                      label={scene.checkmarkStamp.label}
                      iconSrc={scene.checkmarkStamp.iconSrc}
                    />
                  ) : null}

                  {scene.floatingMetric ? (
                    <FloatingMetricPop
                      triggerSec={scene.floatingMetric.triggerSec}
                      durationSec={scene.floatingMetric.durationSec}
                      text={scene.floatingMetric.text}
                      color={scene.floatingMetric.color}
                      iconSrc={scene.floatingMetric.iconSrc}
                    />
                  ) : null}

                  {scene.pixelPop ? (
                    <PixelEmojiPop
                      iconSrc={scene.pixelPop.iconSrc}
                      triggerSec={scene.pixelPop.triggerSec}
                      durationSec={scene.pixelPop.durationSec}
                      size={scene.pixelPop.size}
                      topPx={scene.pixelPop.topPx}
                      rotateDeg={scene.pixelPop.rotateDeg}
                    />
                  ) : null}

                  {scene.overlay === "center-logo" ? (
                    <CenterLogoSmash
                      startSec={scene.logoStartSec ?? 0.02}
                      endSec={scene.logoEndSec ?? 1.22}
                      width={scene.logoWidth ?? 680}
                    />
                  ) : null}

                  {scene.overlay === "top-logo" ? (
                    <TopLogoPop
                      startSec={scene.logoStartSec ?? 0.18}
                      endSec={scene.logoEndSec ?? 1.85}
                      width={scene.logoWidth ?? 540}
                    />
                  ) : null}

                  {scene.overlay === "drive-blur-cta" ? (
                    <CleanCtaOverlay
                      variant="drive-blur"
                      primary={scene.ctaPrimary ?? "IP: CPVPNETWORK.NET"}
                      secondary={scene.ctaSecondary ?? "PORT: 19132"}
                      showPrimaryAfterSec={scene.ctaShowPrimaryAfterSec ?? 0.1}
                      pixelFont={pixelCta ?? pixelCaptions}
                      fontScale={ctaFontScale}
                    />
                  ) : null}
                </IntroDropZoom>
              </SmoothCrossWrapper>

              {scene.sfx ? (
                <Audio src={staticFile(scene.sfx)} volume={scene.sfxVolume ?? 0.38} />
              ) : null}
            </Sequence>

            {scene.extraSfx?.map((fx, idx) => (
              <Sequence
                key={`${scene.id}-extra-${idx}`}
                from={from + Math.round(fx.delaySec * fps)}
                durationInFrames={fx.durationSec ? Math.round(fx.durationSec * fps) : 96}
              >
                <Audio src={staticFile(fx.src)} volume={fx.volume ?? 0.36} />
              </Sequence>
            ))}
          </React.Fragment>
        );
      })}

      {impactFlashes.map((flash, idx) => (
        <ImpactFlashOverlay
          key={`impact-flash-${idx}`}
          triggerSec={flash.triggerSec}
          durationFrames={flash.durationFrames ?? 6}
          peakOpacity={flash.peakOpacity ?? 0.62}
        />
      ))}

      {screenFlashes.map((flash, idx) => (
        <ScreenTintFlash
          key={`screen-flash-${idx}`}
          triggerSec={flash.triggerSec}
          color={flash.color}
          durationFrames={flash.durationFrames}
          peakOpacity={flash.peakOpacity}
          edge={flash.edge}
        />
      ))}

      {factBoard ? <FactBoard board={factBoard} /> : null}

      {verdicts.map((verdict, idx) => (
        <Verdict key={`verdict-${idx}`} verdict={verdict} />
      ))}

      {moneyTracks.map((track, idx) => (
        <MoneyTrack key={`money-${idx}`} track={track} />
      ))}

      {commandLabels.map((label, idx) => (
        <CommandLabel key={`cmd-${idx}`} label={label} />
      ))}

      {advancementToasts.map((toast, idx) => (
        <AdvancementToast
          key={`adv-toast-${idx}`}
          triggerSec={toast.triggerSec}
          durationSec={toast.durationSec}
          title={toast.title}
          subtitle={toast.subtitle}
          accentColor={toast.accentColor}
          iconSrc={toast.iconSrc}
        />
      ))}

      {words.length > 0 ? (
        <WordCaptions
          words={words}
          mode="reference-center"
          semanticColors={semanticCaptions}
          wordColors={captionWordColors}
          shifts={captionShifts}
          pixelFont={pixelCaptions}
          hideWindows={captionHideWindows}
          hideAfterSec={ctaStartSec}
        />
      ) : null}
    </AbsoluteFill>
  );
};
