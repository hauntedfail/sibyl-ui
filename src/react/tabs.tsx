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
  className,
  ariaLabel = "View sections",
}: {
  value: T;
  onChange: (next: T) => void;
  items: Array<TabOption<T>>;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-lg border border-line-strong bg-rail p-1",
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
              "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
              active
                ? "bg-elevated text-ink shadow-xs"
                : "text-ink-secondary hover:bg-surface-hover hover:text-ink",
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={cn(
                  "font-mono text-xs tabular-nums",
                  active ? "text-accent-bright" : "text-ink-muted",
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
