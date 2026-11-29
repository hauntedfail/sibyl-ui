/**
 * Closed UI grammar and density budgets for @hauntedfail/sibyl-ui.
 *
 * Cross-checked against proofs/sibyl-ui/SibylUi.lean by `npm run verify:design`.
 */

export const CALM_BADGE_TONES = [
  "neutral",
  "accent",
  "warn",
  "danger",
] as const;

export type CalmBadgeTone = (typeof CALM_BADGE_TONES)[number];

export const LAYOUT_TEMPLATES = [
  "ConsolePage",
  "PortalPage",
  "CanvasPage",
] as const;

export type LayoutTemplateName = (typeof LAYOUT_TEMPLATES)[number];

export const CHROMATIC_BUDGET = {
  maxKpisPerStrip: 4,
  maxChromaticBadgesPerRow: 1,
  maxTotalPillsPerRow: 2,
  minReadableFontPx: 12,
} as const;
