import type { Config } from "tailwindcss";

// Design system tokens for the Northumberland Humane Society pitch site.
// Keep in sync with lib/design-tokens.ts (same hex values, JS-side for non-Tailwind use).
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "burnt-terracotta": "#C1602C", // primary actions / Adopt CTAs
        "deep-pine-teal": "#16443F", // trust / Donate CTAs / nav background
        "golden-amber": "#E2A33D", // stats / accents
        "warm-paper": "#F6EFE2", // page canvas / background
        "teal-ink": "#1E2B27", // body text
        "sage-mist": "#8A9A7E", // dividers / tag backgrounds — decorative only, not AA-safe for text on warm-paper (~2.6:1)
        "sage-mist-ink": "#5C6B52", // darkened sage for text/labels on warm-paper — passes AA (~5:1)
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-karla)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
