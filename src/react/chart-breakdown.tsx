"use client";

import * as React from "react";
import { DESIGN_COLORS } from "../tokens/colors.js";
import { cn } from "../utils/cn.js";
import {
  chartColor,
  chartSeriesColor,
  type ChartTone,
} from "./chart-palette.js";
import { EmptyState } from "./primitives.js";

export interface RankedBarSegment {
  key: string;
  label: string;
  value: number;
  color?: string;
}

export interface RankedBarItem {
  key: string;
  label: string;
  sublabel?: string;
  value: number;
  valueText: string;
  sharePct?: number;
  tone?: ChartTone;
  color?: string;
  segments?: RankedBarSegment[];
}

export function RankedBarChart({
  items,
  maxItems = 8,
  scaleMode = "relative",
  monoLabel = false,
  ariaLabel,
  emptyTitle = "No breakdown data",
  emptyDescription = "Entries will appear here once usage or spend is recorded.",
  className,
}: {
  items: RankedBarItem[];
  maxItems?: number;
  scaleMode?: "relative" | "percent";
  monoLabel?: boolean;
  ariaLabel: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  const positive = items.filter((item) => item.value > 0);
  if (positive.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={cn("py-8", className)}
      />
    );
  }

  const visible = positive.slice(0, maxItems);
  const maxVal = Math.max(...visible.map((it) => it.value), 1);

  return (
    <div
      role="list"
      aria-label={ariaLabel}
      className={cn("space-y-3", className)}
    >
      {visible.map((item, idx) => {
        const barPct =
          scaleMode === "percent" && typeof item.sharePct === "number"
            ? Math.max(0, Math.min(100, item.sharePct))
            : Math.max(2, Math.min(100, (item.value / maxVal) * 100));
        const fill =
          item.color ??
          (item.tone ? chartColor(item.tone) : idx === 0 ? chartColor("accent") : chartColor("inkSecondary"));
        const segs = item.segments?.filter((s) => s.value > 0) ?? [];
        const segSum = segs.reduce((acc, s) => acc + s.value, 0);

        return (
          <div
            key={item.key}
            role="listitem"
            className="space-y-1.5 rounded-md px-1.5 py-1 transition-colors duration-150 hover:bg-surface-hover"
          >
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <div className="flex min-w-0 items-baseline gap-2">
                <span
                  className={cn(
                    "truncate font-medium text-ink",
                    monoLabel && "font-mono",
                  )}
                >
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="truncate text-ink-muted">{item.sublabel}</span>
                )}
              </div>
              <div className="flex shrink-0 items-baseline gap-2.5 font-mono tabular-nums">
                <span className="font-semibold text-ink">{item.valueText}</span>
                {typeof item.sharePct === "number" && (
                  <span className="w-12 text-right text-ink-muted">
                    {item.sharePct.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>

            <div
              role="progressbar"
              aria-label={`${item.label}: ${item.valueText}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(barPct)}
              className="flex h-2 w-full overflow-hidden rounded-md border border-line bg-input"
            >
              {segs.length > 0 && segSum > 0 ? (
                segs.map((seg, si) => {
                  const widthPct = (seg.value / segSum) * barPct;
                  return (
                    <div
                      key={seg.key}
                      className="h-full transition-[width] duration-150"
                      style={{
                        width: `${widthPct.toFixed(2)}%`,
                        backgroundColor: seg.color ?? chartSeriesColor(si),
                      }}
                    />
                  );
                })
              ) : (
                <div
                  className="h-full rounded-md transition-[width] duration-150"
                  style={{
                    width: `${barPct.toFixed(2)}%`,
                    backgroundColor: fill,
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface DonutSlice {
  key: string;
  label: string;
  sublabel?: string;
  value: number;
  valueText: string;
  color?: string;
}

const DONUT_SIZE = 160;
const DONUT_R = 58;
const DONUT_STROKE = 16;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_R;

export function DonutBreakdownChart({
  slices,
  centerValue,
  centerLabel,
  ariaLabel,
  emptyTitle = "No distribution data",
  emptyDescription = "Proportional share will appear here once values are recorded.",
  className,
}: {
  slices: DonutSlice[];
  centerValue: string;
  centerLabel: string;
  ariaLabel: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  const [activeKey, setActiveKey] = React.useState<string | null>(null);

  const positive = slices.filter((s) => s.value > 0);
  const total = positive.reduce((acc, s) => acc + s.value, 0);

  if (positive.length === 0 || total <= 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={cn("py-8", className)}
      />
    );
  }

  const enriched = positive.map((s, idx) => ({
    ...s,
    color: s.color ?? chartSeriesColor(idx),
    pct: (s.value / total) * 100,
  }));

  const activeSlice = activeKey
    ? enriched.find((s) => s.key === activeKey) ?? null
    : null;

  let offset = 0;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 sm:flex-row sm:items-center",
        className,
      )}
      onMouseLeave={() => setActiveKey(null)}
    >
      <div className="relative h-40 w-40 shrink-0">
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${DONUT_SIZE} ${DONUT_SIZE}`}
          className="h-full w-full select-none"
        >
          <circle
            cx={DONUT_SIZE / 2}
            cy={DONUT_SIZE / 2}
            r={DONUT_R}
            fill="none"
            stroke={DESIGN_COLORS.elevated}
            strokeWidth={DONUT_STROKE}
          />
          {enriched.map((s) => {
            const rawLen = (s.value / total) * DONUT_CIRCUMFERENCE;
            const gap = enriched.length > 1 ? Math.min(2, rawLen * 0.2) : 0;
            const dashLen = Math.max(1, rawLen - gap);
            const dashOffset = -offset;
            offset += rawLen;
            const isDimmed = activeKey !== null && activeKey !== s.key;
            const isActive = activeKey === s.key;
            return (
              <circle
                key={s.key}
                cx={DONUT_SIZE / 2}
                cy={DONUT_SIZE / 2}
                r={DONUT_R}
                fill="none"
                stroke={s.color}
                strokeWidth={isActive ? DONUT_STROKE + 2 : DONUT_STROKE}
                strokeDasharray={`${dashLen.toFixed(2)} ${DONUT_CIRCUMFERENCE.toFixed(2)}`}
                strokeDashoffset={dashOffset.toFixed(2)}
                transform={`rotate(-90 ${DONUT_SIZE / 2} ${DONUT_SIZE / 2})`}
                opacity={isDimmed ? 0.32 : 1}
                tabIndex={0}
                aria-label={`${s.label}: ${s.valueText} (${s.pct.toFixed(1)}%)`}
                onMouseEnter={() => setActiveKey(s.key)}
                onFocus={() => setActiveKey(s.key)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
          <span className="max-w-full truncate font-mono text-sm font-semibold text-ink tabular-nums">
            {activeSlice ? activeSlice.valueText : centerValue}
          </span>
          <span className="mt-0.5 max-w-full truncate text-xs text-ink-muted">
            {activeSlice ? `${activeSlice.pct.toFixed(1)}%` : centerLabel}
          </span>
        </div>
      </div>

      <div className="w-full min-w-0 flex-1 space-y-1.5">
        {enriched.map((s) => {
          const isActive = activeKey === s.key;
          return (
            <div
              key={s.key}
              onMouseEnter={() => setActiveKey(s.key)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition-colors duration-150",
                isActive ? "bg-surface-hover" : "hover:bg-surface-hover",
              )}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <span className="truncate font-medium text-ink">{s.label}</span>
                {s.sublabel && (
                  <span className="truncate text-ink-muted">{s.sublabel}</span>
                )}
              </div>
              <div className="flex shrink-0 items-baseline gap-2.5 font-mono tabular-nums">
                <span className="font-semibold text-ink">{s.valueText}</span>
                <span className="w-11 text-right text-ink-muted">
                  {s.pct.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
