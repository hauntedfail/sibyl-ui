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
  seriesIndex?: number;
}

export interface RankedBarItem {
  key: string;
  label: string;
  sublabel?: string;
  value: number;
  valueText: string;
  sharePct?: number;
  tone?: ChartTone;
  seriesIndex?: number;
  segments?: RankedBarSegment[];
}

export const RankedBarChart = React.memo(function RankedBarChart({
  items,
  maxItems = 8,
  scaleMode = "relative",
  monoLabel = false,
  ariaLabel,
  emptyTitle = "No breakdown data",
  emptyDescription,
  onItemClick,
  className,
}: {
  items: RankedBarItem[];
  maxItems?: number;
  scaleMode?: "relative" | "percent";
  monoLabel?: boolean;
  ariaLabel: string;
  emptyTitle?: string;
  emptyDescription?: string;
  onItemClick?: (item: RankedBarItem) => void;
  className?: string;
}) {
  const { visible, maxVal } = React.useMemo(() => {
    const pos = items.filter((item) => item.value > 0).slice(0, maxItems);
    return { visible: pos, maxVal: Math.max(...pos.map((it) => it.value), 1) };
  }, [items, maxItems]);
  if (visible.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} className={cn("py-8", className)} />;
  }

  return (
    <div role="list" aria-label={ariaLabel} className={cn("space-y-3", className)}>
      {visible.map((item) => {
        const barPct =
          scaleMode === "percent" && typeof item.sharePct === "number"
            ? Math.max(0, Math.min(100, item.sharePct))
            : Math.max(2, Math.min(100, (item.value / maxVal) * 100));
        const seriesColor =
          item.seriesIndex !== undefined ? chartSeriesColor(item.seriesIndex) : undefined;
        // Never arbitrarily color rank #1 green/accent; color must encode real semantic identity.
        const fill =
          seriesColor ??
          (item.tone ? chartColor(item.tone) : chartColor("inkSecondary"));
        const segs = item.segments?.filter((s) => s.value > 0) ?? [];
        const segSum = segs.reduce((acc, s) => acc + s.value, 0);

        return (
          <div
            key={item.key}
            role="listitem"
            onClick={onItemClick ? () => onItemClick(item) : undefined}
            className={cn(
              "space-y-1.5 rounded-md px-2 py-1.5 transition-colors duration-150 hover:bg-surface-hover",
              onItemClick && "cursor-pointer",
            )}
          >
            <div className="flex min-w-0 items-baseline justify-between gap-3 text-xs">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {seriesColor && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-xs"
                    style={{ backgroundColor: seriesColor }}
                  />
                )}
                <span
                  title={item.label}
                  className={cn(
                    "min-w-0 truncate text-sm font-medium text-ink",
                    monoLabel && "font-mono text-xs",
                  )}
                >
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="hidden shrink-0 truncate text-xs text-ink-muted sm:inline">
                    {item.sublabel}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-baseline gap-2.5 font-mono tabular-nums">
                <span className="text-sm font-semibold text-ink">{item.valueText}</span>
                {typeof item.sharePct === "number" && (
                  <span className="w-12 text-right text-xs text-ink-muted">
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
              className="flex h-2 w-full overflow-hidden rounded-md bg-input"
            >
              {segs.length > 0 && segSum > 0 ? (
                segs.map((seg, si) => {
                  const widthPct = (seg.value / segSum) * barPct;
                  return (
                    <div
                      key={seg.key}
                      className="h-full transition-[width] duration-300 ease-out"
                      style={{
                        width: `${widthPct.toFixed(2)}%`,
                        backgroundColor: chartSeriesColor(seg.seriesIndex ?? si),
                      }}
                    />
                  );
                })
              ) : (
                <div
                  className="h-full rounded-md transition-[width] duration-300 ease-out"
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
});

export interface DonutSlice {
  key: string;
  label: string;
  sublabel?: string;
  value: number;
  valueText: string;
  seriesIndex?: number;
}

const DONUT_SIZE = 160;
const DONUT_R = 58;
const DONUT_STROKE = 16;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_R;

export const DonutBreakdownChart = React.memo(function DonutBreakdownChart({
  slices,
  centerValue,
  centerLabel,
  ariaLabel,
  emptyTitle = "No distribution data",
  emptyDescription,
  selectedKey = null,
  onSelectKey,
  className,
}: {
  slices: DonutSlice[];
  centerValue: string;
  centerLabel: string;
  ariaLabel: string;
  emptyTitle?: string;
  emptyDescription?: string;
  selectedKey?: string | null;
  onSelectKey?: (key: string | null) => void;
  className?: string;
}) {
  const [hoveredKey, setHoveredKey] = React.useState<string | null>(null);
  const activeKey = hoveredKey ?? selectedKey;

  const { total, enriched } = React.useMemo(() => {
    const pos = slices.filter((s) => s.value > 0);
    const sum = pos.reduce((acc, s) => acc + s.value, 0);
    if (pos.length === 0 || sum <= 0) return { total: 0, enriched: [] };
    return {
      total: sum,
      enriched: pos.map((s, idx) => ({ ...s, color: chartSeriesColor(s.seriesIndex ?? idx), pct: (s.value / sum) * 100 })),
    };
  }, [slices]);

  if (enriched.length === 0 || total <= 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} className={cn("py-8", className)} />;
  }

  const activeSlice = activeKey
    ? enriched.find((s) => s.key === activeKey) ?? null
    : null;

  const toggleSelect = (key: string) => {
    if (!onSelectKey) return;
    onSelectKey(selectedKey === key ? null : key);
  };

  let offset = 0;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-6 sm:flex-row sm:items-center",
        className,
      )}
      onMouseLeave={() => setHoveredKey(null)}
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
                className={cn(
                  "transition-[stroke-width,opacity] duration-200 ease-out",
                  onSelectKey && "cursor-pointer",
                )}
                tabIndex={0}
                role={onSelectKey ? "button" : undefined}
                aria-pressed={onSelectKey ? selectedKey === s.key : undefined}
                aria-label={`${s.label}: ${s.valueText} (${s.pct.toFixed(1)}%)`}
                onMouseEnter={() => setHoveredKey(s.key)}
                onFocus={() => setHoveredKey(s.key)}
                onClick={() => toggleSelect(s.key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleSelect(s.key);
                  }
                }}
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
          const isSelected = selectedKey === s.key;
          const isActive = activeKey === s.key;
          const interactive = Boolean(onSelectKey);
          return (
            <button
              key={s.key}
              type="button"
              onMouseEnter={() => setHoveredKey(s.key)}
              onClick={() => toggleSelect(s.key)}
              aria-pressed={interactive ? isSelected : undefined}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
                interactive ? "cursor-pointer" : "cursor-default",
                isSelected
                  ? "bg-elevated ring-1 ring-line-strong"
                  : isActive
                    ? "bg-surface-hover"
                    : "hover:bg-surface-hover",
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{ backgroundColor: s.color }}
                />
                <span title={s.label} className="min-w-0 truncate font-medium text-ink">
                  {s.label}
                </span>
                {s.sublabel && (
                  <span className="hidden shrink-0 truncate text-ink-muted sm:inline">
                    {s.sublabel}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-baseline gap-2.5 font-mono tabular-nums">
                <span className="font-semibold text-ink">{s.valueText}</span>
                <span className="w-11 text-right text-ink-muted">
                  {s.pct.toFixed(1)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
