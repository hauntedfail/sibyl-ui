/**
 * Canonical design tokens for @hauntedfail/sibyl-ui.
 *
 * Single source of truth mirrored and mechanically verified against:
 * - styles/theme.css (:root & @theme inline)
 * - proofs/sibyl-ui/SibylUi.lean (Lean 4 WCAG AA, luminance & grammar proofs)
 *
 * Run `npm run verify:design` and `birkin prove` after any token change.
 */

export const DESIGN_COLORS = {
  canvas: "#090b0d",
  input: "#0b0e11",
  rail: "#0d1014",
  surface: "#12161b",
  surfaceHover: "#171c22",
  elevated: "#1c222a",
  line: "#222a33",
  lineStrong: "#323e4b",
  ink: "#eef2f5",
  inkSecondary: "#b4c0ca",
  inkMuted: "#91a0ad",
  accent: "#14b8a6",
  accentBright: "#2dd4bf",
  accentInk: "#041312",
  ok: "#34d399",
  info: "#38bdf8",
  warn: "#fbbf24",
  danger: "#fb7185",
  dangerInk: "#fff1f2",
} as const;

export type DesignColorKey = keyof typeof DESIGN_COLORS;

export const DESIGN_RADII_PX = {
  control: 6,
  panel: 8,
  pill: 9999,
} as const;

export const DESIGN_CONTROL_HEIGHTS_PX = {
  sm: 32,
  md: 36,
} as const;

/**
 * Approved status tones for Canvas 2D / SVG graph surfaces where resolved
 * hex values are required rather than CSS utility classes.
 */
export const TOPOLOGY_PALETTE = {
  canvas: DESIGN_COLORS.canvas,
  surface: DESIGN_COLORS.surface,
  elevated: DESIGN_COLORS.elevated,
  line: DESIGN_COLORS.line,
  lineStrong: DESIGN_COLORS.lineStrong,
  ink: DESIGN_COLORS.ink,
  inkMuted: DESIGN_COLORS.inkMuted,
  accent: DESIGN_COLORS.accent,
  accentBright: DESIGN_COLORS.accentBright,
  ok: DESIGN_COLORS.ok,
  info: DESIGN_COLORS.info,
  warn: DESIGN_COLORS.warn,
  danger: DESIGN_COLORS.danger,
} as const;
