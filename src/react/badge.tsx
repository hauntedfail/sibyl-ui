import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { CalmBadgeTone } from "../tokens/grammar.js";
import { cn } from "../utils/cn.js";

/**
 * Calm monochrome-first Badge.
 *
 * Strictly closed to 4 tones (`neutral`, `accent`, `warn`, `danger`) matching
 * `CALM_BADGE_TONES` and Lean 4 theorem `SibylUi.badge_tone_grammar_calm`.
 * Default is `neutral`; semantic tint is reserved for genuine alerts/errors.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs font-medium leading-4 whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "border-line bg-rail text-ink-secondary",
        accent: "border-accent-line bg-accent-soft text-accent-bright",
        warn: "border-warn-line bg-warn-soft text-warn",
        danger: "border-danger-line bg-danger-soft text-danger",
      } satisfies Record<CalmBadgeTone, string>,
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export type BadgeTone = CalmBadgeTone;

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      data-sibyl-badge-tone={tone ?? "neutral"}
      className={cn(badgeVariants({ tone }), className)}
      {...props}
    />
  );
}

export type StatusLabelTone = "neutral" | "ok" | "accent" | "warn" | "danger";

/** @deprecated Use `StatusLabelTone` instead. */
export type StatusDotTone = StatusLabelTone;

const STATUS_TEXT: Record<StatusLabelTone, string> = {
  neutral: "text-ink-muted",
  ok: "text-ink-secondary",
  accent: "text-accent-bright",
  warn: "text-warn",
  danger: "text-danger",
};

/**
 * Restrained inline typographic status indicator — plain semantic text with
 * zero decorative circle dots or pill chrome.
 */
export function StatusLabel({
  tone = "neutral",
  label,
  className,
}: {
  tone?: StatusLabelTone;
  label?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      data-sibyl-status={tone}
      className={cn(
        "inline-flex items-center text-[13px] font-medium whitespace-nowrap",
        STATUS_TEXT[tone],
        className,
      )}
    >
      {label !== undefined && <span>{label}</span>}
    </span>
  );
}

/** @deprecated Use `StatusLabel` instead. */
export const StatusDot = StatusLabel;

/**
 * Maps operational status strings to the calm 4-tone badge grammar.
 * Healthy/routine states stay `neutral` (use `StatusLabel` for live health);
 * color is reserved strictly for caution (`warn`) and fault (`danger`).
 */
export function statusToTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (
    s === "failed" ||
    s === "error" ||
    s === "down" ||
    s === "cancelled" ||
    s === "revoked" ||
    s === "deny" ||
    s === "missing"
  ) {
    return "danger";
  }
  if (
    s === "unconfirmed" ||
    s === "ordered" ||
    s === "in_transit" ||
    s === "queued" ||
    s === "running" ||
    s === "claimed" ||
    s === "degraded" ||
    s === "suspended" ||
    s === "pending"
  ) {
    return "warn";
  }
  if (s === "wanted") {
    return "accent";
  }
  return "neutral";
}

export function statusToDotTone(status: string): StatusDotTone {
  const s = status.toLowerCase();
  if (
    s === "active" ||
    s === "enabled" ||
    s === "done" ||
    s === "ok" ||
    s === "up" ||
    s === "purchased" ||
    s === "delivered" ||
    s === "digital" ||
    s === "allow"
  ) {
    return "ok";
  }
  if (
    s === "failed" ||
    s === "error" ||
    s === "down" ||
    s === "cancelled" ||
    s === "revoked" ||
    s === "deny" ||
    s === "missing"
  ) {
    return "danger";
  }
  if (
    s === "unconfirmed" ||
    s === "ordered" ||
    s === "in_transit" ||
    s === "queued" ||
    s === "running" ||
    s === "claimed" ||
    s === "degraded" ||
    s === "suspended" ||
    s === "pending"
  ) {
    return "warn";
  }
  if (s === "watching" || s === "wanted" || s === "prepaid") {
    return "accent";
  }
  return "neutral";
}
