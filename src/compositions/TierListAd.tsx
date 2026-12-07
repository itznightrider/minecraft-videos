import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";
import { BackdropLayer } from "../components/BackdropLayer";
import { TierListOverlay } from "../components/TierListOverlay";
import { LogoPopIn } from "../components/LogoPopIn";
import { GuiPopupCard } from "../components/GuiPopupCard";
import { IpCtaBanner } from "../components/IpCtaBanner";
import { WordCaptions } from "../components/WordCaptions";
import { AdCompositionProps } from "./HowToJoinAd";

export const TIER_LIST_SCRIPT =
  "Ranking Minecraft PvP servers from S tier all the way down to F tier. CPVP Network! Clean crystal PvP arenas, instant duels, custom kits, and full Java plus Bedrock crossplay. Honestly, for smooth hits and zero lag, I am putting CPVP Network in S tier. Join at cpvpnetwork.net!";

export const TierListAd: React.FC<AdCompositionProps> = ({
  footageHook = "",
  footageAction = "",
  footageOutro = "",
  audioFile = "audio/tier-list.mp3",
  hasAudio = false,
  words = [],
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const s1 = Math.round(3.6 * fps);
  const s2 = Math.round(2.4 * fps);
  const s3 = Math.round(6.5 * fps);
  const s4 = Math.round(4.0 * fps);
  const s5Start = s1 + s2 + s3 + s4;
  const s5 = Math.max(60, durationInFrames - s5Start);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bgDark }}>
      {hasAudio ? <Audio src={staticFile(audioFile)} /> : null}

      <Sequence from={0} durationInFrames={s1}>
        <BackdropLayer footage={footageHook} blurPx={8} dim={0.45} />
        <TierListOverlay dropMode="intro" />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2}>
        <BackdropLayer footage={footageAction} dim={0.25} />
        <LogoPopIn variant="banner" subtitle="CRYSTAL PVP & DUELS" />
        <Audio src={BRAND.sfx.pop} volume={0.55} />
      </Sequence>

      <Sequence from={s1 + s2} durationInFrames={s3}>
        <BackdropLayer footage={footageAction} dim={0.28} />
        <GuiPopupCard
          title="WHY CPVP NETWORK?"
          badge="TOP PICK"
          items={[
            { label: "Crystal Ping", value: "Ultra Smooth", color: BRAND.colors.green },
            { label: "Matchmaking", value: "Ranked 1v1", color: BRAND.colors.gold },
            { label: "Gamemodes", value: "Crystal / Anchor", color: BRAND.colors.primary },
            { label: "Bedrock Port", value: "19132", color: "#60A5FA" },
          ]}
        />
        <Audio src={BRAND.sfx.whoosh} volume={0.45} />
      </Sequence>

      <Sequence from={s1 + s2 + s3} durationInFrames={s4}>
        <BackdropLayer footage={footageAction} blurPx={8} dim={0.45} />
        <TierListOverlay dropMode="s-tier" />
        <Audio src={BRAND.sfx.pop} volume={0.55} />
      </Sequence>

      <Sequence from={s5Start} durationInFrames={s5}>
        <BackdropLayer footage={footageOutro} blurPx={6} dim={0.35} />
        <IpCtaBanner showLogo topHint="S-TIER CRYSTAL PVP" />
        <Audio src={BRAND.sfx.chime} volume={0.55} />
      </Sequence>

      {words.length > 0 ? <WordCaptions words={words} bottomOffsetPx={160} /> : null}
    </AbsoluteFill>
  );
};
