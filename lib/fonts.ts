import {
  IBM_Plex_Sans,
  Inter,
  Inter_Tight,
  Manrope,
  Sora,
  Space_Grotesk,
} from "next/font/google";

// ── DISPLAY (premium grotesk / tight sans — keynote headlines) ────────────
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  preload: false,
});

export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  preload: false,
});

// ── SANS (body) ───────────────────────────────────────────────────────────
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

export const FONT_VARS = [
  spaceGrotesk.variable,
  sora.variable,
  interTight.variable,
  inter.variable,
  manrope.variable,
  plexSans.variable,
].join(" ");
