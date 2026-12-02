"use client";

import * as React from "react";
import { cn } from "../utils/cn.js";

export interface TabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export function TabsBar<T extends string>({
  value,
  onChange,
  items,
  variant = "underline",
  className,
  ariaLabel = "View sections",
}: {
  value: T;
  onChange: (next: T) => void;
  items: Array<TabOption<T>>;
  variant?: "underline" | "segmented";
  className?: string;
  ariaLabel?: string;
}) {
  if (variant === "segmented") {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded border border-line bg-rail p-0.5",
          className,
        )}
      >
        {items.map((item) => {
          const active = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(item.value)}
              className={cn(
                "inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xs px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
                active
                  ? "bg-elevated text-ink"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === "number" && (
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex max-w-full items-center gap-1 overflow-x-auto border-b border-line",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "-mb-px inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
              active
                ? "border-accent-bright text-ink"
                : "border-transparent text-ink-muted hover:border-line-strong hover:text-ink-secondary",
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={cn(
                  "font-mono text-xs tabular-nums",
                  active ? "text-ink-secondary" : "text-ink-muted",
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
