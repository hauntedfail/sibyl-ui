import * as React from "react";
import { cn } from "../utils/cn.js";

export type MeterTone = "neutral" | "accent" | "warn" | "danger";

export function quotaTone(
  usedPct: number | null | undefined,
  hasError = false,
): MeterTone {
  if (hasError) return "danger";
  if (usedPct == null || !Number.isFinite(usedPct)) return "neutral";
  if (usedPct >= 95) return "danger";
  if (usedPct >= 80) return "warn";
  return "neutral";
}

const FILL_BY_TONE: Record<MeterTone, string> = {
  neutral: "bg-ink-muted",
  accent: "bg-accent",
  warn: "bg-warn",
  danger: "bg-danger",
};

const TEXT_BY_TONE: Record<MeterTone, string> = {
  neutral: "text-ink-secondary",
  accent: "text-ink",
  warn: "text-warn",
  danger: "text-danger",
};

export function UsageMeter({
  value,
  tone = "neutral",
  size = "sm",
  label,
  className,
}: {
  value: number;
  tone?: MeterTone;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}) {
  const clamped = Number.isFinite(value)
    ? Math.max(0, Math.min(100, Math.round(value * 10) / 10))
    : 0;

  return (
    <div
      role="progressbar"
      aria-label={label ?? "Usage percentage"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn(
        "w-full overflow-hidden rounded-md border border-line bg-input",
        size === "md" ? "h-2.5" : "h-2",
        className,
      )}
    >
      <div
        className={cn(
          "h-full transition-[width] duration-300 ease-out",
          FILL_BY_TONE[tone],
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function InlineMeter({
  value,
  valueText,
  tone = "neutral",
  label,
  barClassName,
  valueClassName,
  className,
}: {
  value: number;
  valueText?: string;
  tone?: MeterTone;
  label?: string;
  barClassName?: string;
  valueClassName?: string;
  className?: string;
}) {
  const clamped = Number.isFinite(value)
    ? Math.max(0, Math.min(100, Math.round(value * 10) / 10))
    : 0;
  const formatted = valueText ?? `${clamped.toFixed(1)}%`;

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <UsageMeter
        value={clamped}
        tone={tone}
        label={label}
        className={cn("w-20 shrink-0", barClassName)}
      />
      <span
        className={cn(
          "w-12 shrink-0 text-right font-mono text-xs tabular-nums",
          TEXT_BY_TONE[tone],
          valueClassName,
        )}
      >
        {formatted}
      </span>
    </div>
  );
}
