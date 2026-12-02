"use client";

import * as React from "react";
import { DESIGN_COLORS } from "../tokens/colors.js";
import { cn } from "../utils/cn.js";
import {
  buildYAxisTicks,
  chartColor,
  chartSeriesColor,
  niceMax,
  pickXAxisLabelIndices,
  type ChartTone,
} from "./chart-palette.js";
import { EmptyState } from "./primitives.js";

export interface TimeSeriesSegment {
  key: string;
  label: string;
  value: number;
  color?: string;
}

export interface TimeSeriesPoint {
  key: string;
  label: string;
  value: number;
  detail?: string;
  errorValue?: number;
  segments?: TimeSeriesSegment[];
}

export interface TimeSeriesLegendItem {
  key: string;
  label: string;
  color?: string;
}

const VB_W = 640;
const PAD_L = 56;
const PAD_R = 14;
const PAD_T = 14;
const PAD_B = 28;

function defaultFormat(v: number): string {
  if (!Number.isFinite(v) || v === 0) return "0";
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}k`;
  return Number.isInteger(v) ? String(v) : v.toFixed(2);
}

export const TimeSeriesChart = React.memo(function TimeSeriesChart({
  points,
  variant = "bar",
  tone = "accent",
  height = 196,
  formatValue = defaultFormat,
  formatTick,
  ariaLabel,
  summaryLabel,
  summaryValue,
  seriesLegend,
  emptyTitle = "No activity in this window",
  emptyDescription = "Data points will appear here once events are recorded.",
  className,
}: {
  points: TimeSeriesPoint[];
  variant?: "bar" | "area";
  tone?: ChartTone;
  height?: number;
  formatValue?: (v: number) => string;
  formatTick?: (v: number) => string;
  ariaLabel: string;
  summaryLabel?: string;
  summaryValue?: string;
  seriesLegend?: TimeSeriesLegendItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);
  const gradientId = React.useId().replace(/:/g, "");

  const geom = React.useMemo(() => {
    const plotW = VB_W - PAD_L - PAD_R;
    const plotH = Math.max(80, height - PAD_T - PAD_B);
    const hasPositive = points.some((p) => p.value > 0);
    if (points.length === 0 || !hasPositive) return null;
    const rawMax = Math.max(...points.map((p) => p.value), 0);
    const ceiling = niceMax(rawMax);
    const yTicks = buildYAxisTicks(ceiling, 3);
    const xLabelIdx = pickXAxisLabelIndices(points.length, 7);
    const slotW = plotW / points.length;
    const barW = Math.max(4, Math.min(34, slotW * 0.66));
    const areaCoords = points.map((p, i) => ({
      x:
        points.length === 1
          ? PAD_L + plotW / 2
          : PAD_L + (i / (points.length - 1)) * plotW,
      y: PAD_T + plotH - (Math.max(0, p.value) / ceiling) * plotH,
    }));
    const linePath = areaCoords
      .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(" ");
    const fillPath =
      areaCoords.length > 1
        ? `${linePath} L${areaCoords[areaCoords.length - 1].x.toFixed(1)},${(PAD_T + plotH).toFixed(1)} L${areaCoords[0].x.toFixed(1)},${(PAD_T + plotH).toFixed(1)} Z`
        : "";
    return { plotW, plotH, rawMax, ceiling, yTicks, xLabelIdx, slotW, barW, areaCoords, linePath, fillPath };
  }, [points, height]);

  if (!geom) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={cn("py-8", className)}
      />
    );
  }

  const { plotW, plotH, rawMax, ceiling, yTicks, xLabelIdx, slotW, barW, areaCoords, linePath, fillPath } = geom;
  const primaryFill = chartColor(tone);
  const tickFmt = formatTick ?? formatValue;
  const activePoint =
    activeIdx !== null && activeIdx >= 0 && activeIdx < points.length
      ? points[activeIdx]
      : null;

  return (
    <div className={cn("space-y-2.5", className)} onMouseLeave={() => setActiveIdx(null)}>
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono tabular-nums">
          {activePoint ? (
            <>
              <span className="font-medium text-ink">{activePoint.label}</span>
              <span className="font-semibold text-accent-bright">
                {formatValue(activePoint.value)}
              </span>
              {activePoint.detail && <span className="text-ink-muted">{activePoint.detail}</span>}
              {activePoint.segments && activePoint.segments.length > 0 && (
                <span className="text-ink-secondary">
                  {activePoint.segments
                    .filter((s) => s.value > 0)
                    .slice(0, 3)
                    .map((s) => `${s.label} ${formatValue(s.value)}`)
                    .join(" · ")}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="text-ink-muted">{summaryLabel ?? "Peak"}</span>
              <span className="font-semibold text-ink">
                {summaryValue ?? formatValue(rawMax)}
              </span>
            </>
          )}
        </div>

        {seriesLegend && seriesLegend.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {seriesLegend.slice(0, 5).map((item, idx) => (
              <span key={item.key} className="inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{ backgroundColor: item.color ?? chartSeriesColor(idx) }}
                />
                <span className="max-w-[110px] truncate">{item.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <svg
        role="img"
        aria-label={ariaLabel}
        viewBox={`0 0 ${VB_W} ${height}`}
        className="block h-auto w-full select-none overflow-visible"
      >
        {variant === "area" && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={primaryFill} stopOpacity={0.28} />
              <stop offset="100%" stopColor={primaryFill} stopOpacity={0.02} />
            </linearGradient>
          </defs>
        )}

        {yTicks.map((tick, idx) => {
          const y = PAD_T + plotH - (tick / ceiling) * plotH;
          return (
            <g key={idx}>
              <line
                x1={PAD_L} x2={VB_W - PAD_R} y1={y} y2={y}
                stroke={idx === 0 ? DESIGN_COLORS.lineStrong : DESIGN_COLORS.line}
                strokeWidth={1}
                strokeDasharray={idx === 0 ? undefined : "2 3"}
              />
              <text
                x={PAD_L - 8} y={y + 4} textAnchor="end"
                fill={DESIGN_COLORS.inkMuted} fontSize={12} fontFamily="var(--font-mono)"
              >
                {tickFmt(tick)}
              </text>
            </g>
          );
        })}

        {variant === "bar" &&
          points.map((p, i) => {
            const slotX = PAD_L + i * slotW;
            const x = slotX + (slotW - barW) / 2;
            const totalH = (Math.max(0, p.value) / ceiling) * plotH;
            const topY = PAD_T + plotH - totalH;
            const isActive = activeIdx === i;
            const segs = p.segments?.filter((s) => s.value > 0) ?? [];
            let cursorY = PAD_T + plotH;

            return (
              <g key={p.key}>
                {isActive && (
                  <rect x={slotX} y={PAD_T} width={slotW} height={plotH} fill={DESIGN_COLORS.surfaceHover} opacity={0.75} rx={4} />
                )}
                {segs.length > 0 ? (
                  segs.map((s, si) => {
                    const segH = (s.value / ceiling) * plotH;
                    cursorY -= segH;
                    return (
                      <rect
                        key={s.key} x={x} y={Math.max(PAD_T, cursorY)} width={barW}
                        height={Math.max(1, segH)} rx={si === segs.length - 1 ? 2 : 0}
                        fill={s.color ?? chartSeriesColor(si)}
                        opacity={activeIdx !== null && !isActive ? 0.45 : 1}
                      />
                    );
                  })
                ) : p.value > 0 ? (
                  <rect
                    x={x} y={topY} width={barW} height={Math.max(2, totalH)} rx={2}
                    fill={isActive ? DESIGN_COLORS.accentBright : primaryFill}
                    opacity={activeIdx !== null && !isActive ? 0.45 : 1}
                  />
                ) : null}
                {p.errorValue && p.errorValue > 0 ? (
                  <circle cx={x + barW / 2} cy={Math.max(PAD_T + 3, topY - 5)} r={2.5} fill={DESIGN_COLORS.danger} />
                ) : null}
                <rect
                  x={slotX} y={PAD_T} width={slotW} height={plotH} fill="transparent"
                  tabIndex={0} aria-label={`${p.label}: ${formatValue(p.value)}`}
                  onMouseEnter={() => setActiveIdx(i)} onFocus={() => setActiveIdx(i)}
                />
              </g>
            );
          })}

        {variant === "area" && (
          <>
            {fillPath && <path d={fillPath} fill={`url(#${gradientId})`} />}
            {areaCoords.length > 1 && (
              <path d={linePath} fill="none" stroke={primaryFill} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            )}
            {areaCoords.map((pt, i) => {
              const p = points[i];
              const isActive = activeIdx === i;
              const hitW = points.length > 1 ? plotW / points.length : plotW;
              return (
                <g key={p.key}>
                  {isActive && (
                    <line x1={pt.x} x2={pt.x} y1={PAD_T} y2={PAD_T + plotH} stroke={DESIGN_COLORS.lineStrong} strokeWidth={1} />
                  )}
                  {(isActive || points.length <= 12) && p.value > 0 && (
                    <circle
                      cx={pt.x} cy={pt.y} r={isActive ? 4.5 : 2.5}
                      fill={isActive ? DESIGN_COLORS.accentBright : primaryFill}
                      stroke={DESIGN_COLORS.surface} strokeWidth={1.5}
                    />
                  )}
                  <rect
                    x={Math.max(PAD_L, pt.x - hitW / 2)} y={PAD_T} width={hitW} height={plotH}
                    fill="transparent" tabIndex={0} aria-label={`${p.label}: ${formatValue(p.value)}`}
                    onMouseEnter={() => setActiveIdx(i)} onFocus={() => setActiveIdx(i)}
                  />
                </g>
              );
            })}
          </>
        )}

        {points.map((p, i) => {
          if (!xLabelIdx.has(i)) return null;
          const x = variant === "area" ? areaCoords[i].x : PAD_L + i * slotW + slotW / 2;
          const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
          return (
            <text
              key={`x-${p.key}`} x={x} y={height - 6} textAnchor={anchor}
              fill={activeIdx === i ? DESIGN_COLORS.ink : DESIGN_COLORS.inkMuted}
              fontSize={12} fontFamily="var(--font-mono)"
            >
              {p.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
});
