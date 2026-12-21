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

export interface ShortsSceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage: string;
  framing: "cover" | "gui-live";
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
  pixelCaptions?: boolean;
  ctaStartSec?: number;
  endPadSec?: number;
  captionHideWindows?: ShortsHideWindow[];
  impactFlashes?: ShortsImpactFlash[];
  screenFlashes?: ShortsScreenFlash[];
  advancementToasts?: ShortsAdvancementToast[];
  scenes: ShortsSceneConfig[];
  hasAudio?: boolean;
  words?: WordTiming[];
}
