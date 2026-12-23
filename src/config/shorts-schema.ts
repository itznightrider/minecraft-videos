import { WordTiming } from "./brand";
import type { SmoothCrossStyle } from "../components/SmoothTransition";
import type { ScreenFlashColor } from "../components/ReferenceVfx";

export interface ShortsExtraSfx {
  src: string;
  delaySec: number;
  durationSec?: number;
  volume?: number;
}

export interface ShortsReasonBadge {
  number: string;
  label: string;
  accent: string;
}

export interface ShortsImpactFlash {
  triggerSec: number;
  durationFrames?: number;
  peakOpacity?: number;
}

export interface ShortsImpactSilence {
  startSec: number;
  endSec: number;
  duckVolume?: number;
  rampFrames?: number;
}

export interface ShortsBgmConfig {
  path: string;
  startFromSec?: number;
  volume?: number;
  fadeOutFrames?: number;
  impactSilence?: ShortsImpactSilence;
}

export interface ShortsAdvancementToast {
  triggerSec: number;
  durationSec?: number;
  title?: string;
  subtitle: string;
  accentColor?: string;
  iconSrc?: string;
}

export interface ShortsRejectionStamp {
  triggerSec?: number;
  durationSec?: number;
  label?: string;
  iconSrc?: string;
}

export interface ShortsFloatingMetric {
  triggerSec?: number;
  durationSec?: number;
  text: string;
  color?: string;
  iconSrc?: string;
}

export interface ShortsScreenFlash {
  triggerSec: number;
  color: ScreenFlashColor;
  durationFrames?: number;
  peakOpacity?: number;
  /** Glow only around the screen edges, the middle stays clear. */
  edge?: boolean;
}

/** Big green check or red cross slamming into the middle of the screen. */
export interface ShortsVerdict {
  triggerSec: number;
  durationSec?: number;
  good: boolean;
  topPx?: number;
}

/** Row of numbered Minecraft slots; each one turns into a check or cross at its reveal. */
export interface ShortsFactBoard {
  startSec: number;
  endSec: number;
  topPx?: number;
  facts: Array<{ showSec: number; revealSec: number; good: boolean }>;
}

export interface ShortsCheckmarkStamp {
  triggerSec?: number;
  durationSec?: number;
  label?: string;
  iconSrc?: string;
}

export interface ShortsPixelPop {
  iconSrc: string;
  triggerSec?: number;
  durationSec?: number;
  size?: number;
  topPx?: number;
  rotateDeg?: number;
}

export interface ShortsHideWindow {
  startSec: number;
  endSec: number;
}

export interface ShortsMoneyTrack {
  startSec: number;
  endSec: number;
  from: number;
  steps: Array<{ atSec: number; to: number; countSec?: number; color?: string }>;
  label?: string;
  color?: string;
  topPx?: number;
  fontSize?: number;
}

export interface ShortsCommandLabel {
  triggerSec: number;
  durationSec?: number;
  text: string;
  topPx?: number;
  fontSize?: number;
  color?: string;
  /** No quotes, no fly-out: a line that simply stays on screen. */
  plain?: boolean;
  /** No pop-in, for numbers that change many times a second. */
  still?: boolean;
}

/** Camera view on a 1920x1080 capture: centre in source pixels + scale. */
export interface ShortsGuiView {
  atSec: number;
  x: number;
  y: number;
  scale: number;
}

export interface ShortsSceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage: string;
  framing: "cover" | "gui-live" | "gui-push";
  guiViews?: ShortsGuiView[];
  saturation?: { from: number; to: number; durationSec?: number; brightness?: number };
  startFromSec?: number;
  playbackRate?: number;
  filter?: string;
  flipX?: boolean;
  blurPx?: number;
  dim?: number;
  zoomFrom?: number;
  zoomAmount?: number;
  introDropZoom?: boolean;
  focusAtSec?: number;
  focusScale?: number;
  focusOrigin?: string;
  objectPosition?: string;
  guiShiftX?: number;
  guiScaleWidth?: number;
  guiCropHeight?: number;
  enterStyle?: SmoothCrossStyle;
  exitStyle?: SmoothCrossStyle;
  impactShake?: boolean;
  sfx?: string;
  sfxVolume?: number;
  preLapSfx?: string;
  preLapFrames?: number;
  preLapDurationFrames?: number;
  preLapVolume?: number;
  extraSfx?: ShortsExtraSfx[];
  reasonBadge?: ShortsReasonBadge;
  rejectionStamp?: ShortsRejectionStamp;
  checkmarkStamp?: ShortsCheckmarkStamp;
  floatingMetric?: ShortsFloatingMetric;
  pixelPop?: ShortsPixelPop;
  overlay?: "none" | "center-logo" | "top-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  logoWidth?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
  ctaShowPrimaryAfterSec?: number;
}

export interface ShortsEngineProps {
  id?: string;
  title?: string;
  audioPath: string;
  timingsPath?: string;
  voiceVolume?: number;
  captionDisplayText?: string;
  bgm?: ShortsBgmConfig;
  fps?: number;
  overlapFrames?: number;
  semanticCaptions?: boolean;
  /** Colours single caption words (lower-case key) when semanticCaptions is off. */
  captionWordColors?: Record<string, string>;
  /** Moves centred captions up/down for a while so they do not cover menu text. */
  captionShifts?: Array<ShortsHideWindow & { offsetPx: number }>;
  pixelCaptions?: boolean;
  /** Overrides pixelCaptions for the IP/PORT end card. */
  pixelCta?: boolean;
  ctaFontScale?: number;
  moneyTracks?: ShortsMoneyTrack[];
  commandLabels?: ShortsCommandLabel[];
  ctaStartSec?: number;
  endPadSec?: number;
  captionHideWindows?: ShortsHideWindow[];
  impactFlashes?: ShortsImpactFlash[];
  screenFlashes?: ShortsScreenFlash[];
  advancementToasts?: ShortsAdvancementToast[];
  verdicts?: ShortsVerdict[];
  factBoard?: ShortsFactBoard;
  scenes: ShortsSceneConfig[];
  hasAudio?: boolean;
  words?: WordTiming[];
}
