/**
 * HUB SERVIZI — design tokens (single source of truth).
 *
 * Base colours sampled from the company profile PDF:
 *   - logo taupe  #AA967B  → sand.500
 *   - dark text   #4F4536  → earth.700
 *   - card cream  #F4F0EA  → cream
 *   - cover arcs  #F1EDE4 / #E6DDCE / #D5C9B3 / #C2B197 → sand.100–400
 *
 * Run `npm run tokens` after editing: it regenerates
 * src/styles/tokens.css, src/styles/theme.css, public/brand/tokens.css and public/brand/tokens.json.
 */

export const colors = {
  white: "#FFFFFF",
  cream: "#F4F0EA",
  sand: {
    50: "#FAF8F4",
    100: "#F1EDE4",
    200: "#E6DDCE",
    300: "#D5C9B3",
    400: "#C2B197",
    500: "#AA967B",
    600: "#8E7B62",
    700: "#72634F",
  },
  earth: {
    300: "#A69B8A",
    400: "#857A68",
    500: "#6B604E",
    600: "#5C5242",
    700: "#4F4536",
    800: "#3E3629",
    900: "#2A241B",
  },
  /** The only accent: copper. 700 on light backgrounds, 200 on dark backgrounds. */
  accent: {
    200: "#ECBF9F",
    300: "#E2A27A",
    500: "#C0703F",
    700: "#9A4E26",
    800: "#7D3E1D",
  },
} as const;

/** Approved text/background pairs (WCAG 2.2 contrast ratio, computed). */
export const contrastPairs = [
  { fg: "earth.700", bg: "cream", ratio: 8.27, use: "Testo principale su crema" },
  { fg: "earth.500", bg: "cream", ratio: 5.43, use: "Testo secondario su crema" },
  { fg: "sand.700", bg: "cream", ratio: 5.12, use: "Label maiuscoletto su crema" },
  { fg: "accent.700", bg: "cream", ratio: 5.3, use: "Link e stati attivi su crema" },
  { fg: "white", bg: "accent.700", ratio: 6.01, use: "Testo dei CTA su fondo rame" },
  { fg: "cream", bg: "earth.700", ratio: 8.27, use: "Testo principale su marrone" },
  { fg: "sand.300", bg: "earth.700", ratio: 5.74, use: "Testo secondario e label su marrone" },
  { fg: "accent.200", bg: "earth.700", ratio: 5.6, use: "Link e stati attivi su marrone" },
  { fg: "earth.900", bg: "accent.200", ratio: 9.16, use: "Testo dei CTA su fondo rame chiaro" },
] as const;

export const fonts = {
  display: { family: "Outfit", role: "Titoli e numeri", weights: "200–700 (variabile)" },
  body: { family: "Manrope", role: "Testo, interfaccia e label", weights: "200–800 (variabile)" },
} as const;

export const radius = { xs: "2px", sm: "4px", md: "6px", lg: "12px", full: "9999px" } as const;

export const shadow = {
  soft: "0 1px 2px rgb(42 36 27 / 0.06), 0 8px 24px -12px rgb(42 36 27 / 0.18)",
  lift: "0 2px 4px rgb(42 36 27 / 0.06), 0 24px 48px -24px rgb(42 36 27 / 0.35)",
} as const;

export const motion = {
  /** Shared easing: soft, decisive deceleration. */
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  duration: { fast: 0.2, base: 0.4, slow: 0.7 },
  stagger: 0.08,
} as const;

export const layout = { maxWidth: "1320px", gutter: "clamp(1.25rem, 4vw, 3rem)" } as const;
