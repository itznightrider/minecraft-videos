import { WordTiming } from "./brand";
import type { SmoothCrossStyle } from "../components/SmoothTransition";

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
  ctaStartSec?: number;
  endPadSec?: number;
  captionHideWindows?: ShortsHideWindow[];
  impactFlashes?: ShortsImpactFlash[];
  scenes: ShortsSceneConfig[];
  hasAudio?: boolean;
  words?: WordTiming[];
}
