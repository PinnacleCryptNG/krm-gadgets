/**
 * Design tokens mirrored from app/globals.css.
 * Prefer Tailwind token classes in components. Use this module when a
 * value is needed in TypeScript (tests, metadata, or future theming).
 */
export const tokens = {
  color: {
    navy: "#0B1220",
    blue: "#087BFF",
    cyan: "#00D4FF",
    white: "#FFFFFF",
    gray: "#F1F5F9",
    slate: "#64748B",
    success: "#16A34A",
    danger: "#DC2626",
  },
  font: {
    heading: "var(--font-heading)",
    body: "var(--font-sans)",
    weight: {
      body: 400,
      ui: 500,
      button: 600,
      heading: 700,
    },
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
  },
  shadow: {
    xs: "var(--krm-shadow-xs)",
    sm: "var(--krm-shadow-sm)",
    card: "var(--krm-shadow-card)",
    overlay: "var(--krm-shadow-overlay)",
  },
  space: {
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    containerMax: "72rem",
    containerWide: "80rem",
    containerNarrow: "42rem",
    touchTarget: "2.75rem",
  },
  motion: {
    ease: "var(--krm-ease)",
    fast: "150ms",
    base: "200ms",
    slow: "320ms",
  },
} as const;

export type BrandColor = keyof typeof tokens.color;
