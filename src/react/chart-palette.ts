import { DESIGN_COLORS } from "../tokens/colors.js";

export type ChartTone =
  | "accent"
  | "accentBright"
  | "info"
  | "ok"
  | "inkSecondary"
  | "inkMuted"
  | "warn"
  | "danger";

/**
 * Calm, obsidian-console series sequence grounded strictly in canonical
 * DESIGN_COLORS tokens (blue-green primary accent + cool neutral/status steps).
 */
export const CHART_SERIES_TONES: readonly ChartTone[] = [
  "accent",
  "info",
  "inkSecondary",
  "ok",
  "inkMuted",
  "warn",
] as const;

export function chartColor(tone: ChartTone = "accent"): string {
  return DESIGN_COLORS[tone];
}

export function chartSeriesColor(index: number): string {
  const safeIdx = Math.abs(index) % CHART_SERIES_TONES.length;
  return DESIGN_COLORS[CHART_SERIES_TONES[safeIdx]];
}

export function niceMax(rawMax: number): number {
  if (!Number.isFinite(rawMax) || rawMax <= 0) return 1;
  const exp = Math.floor(Math.log10(rawMax));
  const mag = Math.pow(10, exp);
  const norm = rawMax / mag;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const s of steps) {
    if (norm <= s) return s * mag;
  }
  return 10 * mag;
}

export function buildYAxisTicks(max: number, divisions = 3): number[] {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 1;
  const out: number[] = [];
  for (let i = 0; i <= divisions; i++) {
    out.push((safeMax * i) / divisions);
  }
  return out;
}

export function pickXAxisLabelIndices(
  count: number,
  maxLabels = 7,
): Set<number> {
  const out = new Set<number>();
  if (count <= 0) return out;
  if (count <= maxLabels) {
    for (let i = 0; i < count; i++) out.add(i);
    return out;
  }
  out.add(0);
  out.add(count - 1);
  const innerSlots = Math.max(1, maxLabels - 2);
  const step = (count - 1) / (innerSlots + 1);
  for (let k = 1; k <= innerSlots; k++) {
    out.add(Math.round(k * step));
  }
  return out;
}
