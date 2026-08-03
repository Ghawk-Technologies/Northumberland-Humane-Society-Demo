// Design system tokens — mirror the hex values in tailwind.config.ts.
// Use this file when a color is needed outside Tailwind classes
// (inline styles, SVG fills, canvas/chart colors, <meta theme-color>).

export const colors = {
  burntTerracotta: "#C1602C", // primary actions / Adopt CTAs
  deepPineTeal: "#16443F", // trust / Donate CTAs / nav background
  goldenAmber: "#E2A33D", // stats / accents
  warmPaper: "#F6EFE2", // page canvas / background
  tealInk: "#1E2B27", // body text
  sageMist: "#8A9A7E", // dividers / tag backgrounds — decorative only
  sageMistInk: "#5C6B52", // AA-safe sage for text/labels on warm-paper
} as const;

export type ColorToken = keyof typeof colors;
