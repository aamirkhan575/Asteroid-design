import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

/**
 * Self-hosted fonts via next/font: no request to Google at runtime, automatic preloading
 * and size-adjusted fallbacks (no layout shift, better Core Web Vitals).
 */
export const syne = localFont({
  src: [
    { path: "../assets/fonts/syne-latin-500-normal.woff2", weight: "500" },
    { path: "../assets/fonts/syne-latin-600-normal.woff2", weight: "600" },
    { path: "../assets/fonts/syne-latin-700-normal.woff2", weight: "700" },
    { path: "../assets/fonts/syne-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-syne",
  display: "swap",
});

export const instrumentSerif = localFont({
  src: [
    { path: "../assets/fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const plexArabic = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../assets/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = [
  syne.variable,
  instrumentSerif.variable,
  plexArabic.variable,
  GeistSans.variable,
  GeistMono.variable,
].join(" ");
