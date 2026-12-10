import localFont from "next/font/local";

/*
 * Brand typefaces (guideline p. 12), self-hosted from the @fontsource packages
 * (copied into src/fonts) so nothing is requested from Google at runtime.
 *
 *  Sora  600 / 700 — headlines, buttons, big numbers
 *  Geist 400 / 500 — everything you read
 *  Noto Sans Ethiopic 400 / 700 — Amharic and other Ethiopic text
 *
 * If they can't load, the guideline says use Arial — hence the fallbacks.
 */

export const sora = localFont({
  src: [
    { path: "../fonts/sora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/sora-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sora",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const geist = localFont({
  src: [
    { path: "../fonts/geist-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/geist-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// next/font options must be literals, so the Ethiopic unicode-range is repeated.
// Only downloaded when Ge'ez characters are actually on the page.
export const ethiopic = localFont({
  src: [
    { path: "../fonts/noto-sans-ethiopic-ethiopic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/noto-sans-ethiopic-ethiopic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-noto-ethiopic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+1200-139F, U+2D80-2DDF, U+AB00-AB2F, U+1E7E0-1E7FF" }],
});

export const fontVariables = [sora.variable, geist.variable, ethiopic.variable].join(" ");
