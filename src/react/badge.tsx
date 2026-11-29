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
  "inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-xs font-medium leading-4 whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "border-line-strong bg-elevated text-ink-secondary",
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

export type StatusDotTone = "neutral" | "ok" | "accent" | "warn" | "danger";

const DOT_COLOR: Record<StatusDotTone, string> = {
  neutral: "bg-ink-muted",
  ok: "bg-ok",
  accent: "bg-accent-bright",
  warn: "bg-warn",
  danger: "bg-danger",
};

const DOT_TEXT: Record<StatusDotTone, string> = {
  neutral: "text-ink-muted",
  ok: "text-ink-secondary",
  accent: "text-ink",
  warn: "text-warn",
  danger: "text-danger",
};

/**
 * Restrained inline status indicator (6px dot + plain text) preferred over
 * filled rainbow pills in dense tables and metadata rows.
 */
export function StatusDot({
  tone = "neutral",
  label,
  className,
}: {
  tone?: StatusDotTone;
  label?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm whitespace-nowrap",
        DOT_TEXT[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-2 w-2 shrink-0 rounded-full", DOT_COLOR[tone])}
      />
      {label !== undefined && <span>{label}</span>}
    </span>
  );
}

/**
 * Maps operational status strings to the calm 4-tone badge grammar.
 * Healthy/routine states stay `neutral` (use `StatusDot` for live health);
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
