import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

let fontsPromise: Promise<void> | null = null;

function ensureFontsLoaded(): Promise<void> {
  if (fontsPromise) return fontsPromise;
  fontsPromise = (async () => {
    if (typeof FontFace === "undefined" || typeof document === "undefined") {
      return;
    }
    const bold = new FontFace(
      "CPVPMontserrat",
      `url(${staticFile("fonts/Montserrat-Bold.ttf")})`,
      { weight: "700", style: "normal" }
    );
    const extraBold = new FontFace(
      "CPVPMontserrat",
      `url(${staticFile("fonts/Montserrat-ExtraBold.ttf")})`,
      { weight: "800", style: "normal" }
    );
    const mcRegular = new FontFace(
      "CPVPMinecraft",
      `url(${staticFile("fonts/Silkscreen-Regular.ttf")})`,
      { weight: "400", style: "normal" }
    );
    const mcBold = new FontFace(
      "CPVPMinecraft",
      `url(${staticFile("fonts/Silkscreen-Bold.ttf")})`,
      { weight: "700", style: "normal" }
    );
    const mcPixel = new FontFace(
      "CPVPPixel",
      `url(${staticFile("fonts/PixelifySans.ttf")})`,
      { weight: "700", style: "normal" }
    );
    const loaded = await Promise.all([bold.load(), extraBold.load(), mcRegular.load(), mcBold.load(), mcPixel.load()]);
    for (const face of loaded) {
      document.fonts.add(face);
    }
    await document.fonts.ready;
  })();
  return fontsPromise;
}

export const REFERENCE_FONT_FAMILY =
  "'CPVPMontserrat', 'Montserrat', 'Inter', sans-serif";

export const MINECRAFT_FONT_FAMILY =
  "'CPVPMinecraft', monospace";

export const PIXEL_CAPTION_FONT_FAMILY =
  "'CPVPPixel', 'CPVPMinecraft', monospace";

/**
 * Ensures bundled Montserrat Bold/ExtraBold fonts finish loading before Remotion captures frames.
 */
export function useBundledFonts(): boolean {
  const [loaded, setLoaded] = useState(false);
  const [handle] = useState(() => delayRender("Loading bundled Montserrat fonts"));

  useEffect(() => {
    let cancelled = false;
    ensureFontsLoaded()
      .catch(() => {
        // Allow fallback rendering if FontFace fails unexpectedly
      })
      .finally(() => {
        if (!cancelled) {
          setLoaded(true);
        }
        continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  return loaded;
}
