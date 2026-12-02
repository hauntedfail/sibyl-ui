import * as React from "react";
import { Card, CardHeader, PageHeader } from "./primitives.js";
import { cn } from "../utils/cn.js";

/**
 * Approved Layout Template 1: Standard operator console page.
 */
export function ConsolePage({
  title,
  description,
  actions,
  notice,
  kpis,
  toolbar,
  children,
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  notice?: React.ReactNode;
  kpis?: React.ReactNode;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-sibyl-template="ConsolePage"
      className={cn("sibyl-enter min-w-0 space-y-4", className)}
    >
      <PageHeader title={title} description={description} actions={actions} />
      {notice}
      {kpis}
      {toolbar}
      {children}
    </div>
  );
}

/**
 * Approved Layout Template 2: Self-service portal surface.
 */
export function PortalPage({
  header,
  notice,
  children,
  className,
}: {
  header?: React.ReactNode;
  notice?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-sibyl-template="PortalPage"
      className={cn("sibyl-enter mx-auto w-full min-w-0 max-w-5xl space-y-4 px-4 py-5 sm:px-6", className)}
    >
      {header}
      {notice}
      {children}
    </div>
  );
}

/**
 * Approved Layout Template 3: Full-bleed interactive canvas/topology page.
 */
export function CanvasPage({
  title,
  description,
  actions,
  toolbar,
  children,
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-sibyl-template="CanvasPage" className={cn("min-w-0 space-y-4", className)}>
      <PageHeader title={title} description={description} actions={actions} />
      {toolbar}
      {children}
    </div>
  );
}

/**
 * Unified hairline-divided KPI metric rail (maximum 4 metrics per strip,
 * matching Lean 4 budget). Eliminates floating multi-card box clutter.
 */
export function KpiStrip({
  columns = 4,
  children,
  className,
}: {
  columns?: 2 | 3 | 4;
  children: React.ReactNode;
  className?: string;
}) {
  const colClass =
    columns === 2
      ? "sm:grid-cols-2 sm:divide-x sm:divide-y-0"
      : columns === 3
        ? "sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        : "sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0";
  return (
    <div
      data-sibyl-kpi-strip={columns}
      className={cn(
        "grid min-w-0 grid-cols-1 divide-y divide-line overflow-hidden rounded-md border border-line bg-surface",
        colClass,
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Lightweight borderless toolbar for search, filters, and view controls —
 * keeps controls flush instead of wrapping them in extra bordered cards.
 */
export function FilterToolbar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}>
      {children}
    </div>
  );
}

/**
 * Standardized data panel container combining Card + CardHeader + body/table slot.
 */
export function DataPanel({
  title,
  subtitle,
  meta,
  icon,
  actions,
  banner,
  children,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  banner?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("min-w-0 overflow-hidden", className)}>
      <CardHeader className="gap-x-3 gap-y-2 px-4 py-2.5">
        <div className="min-w-0 flex-[1_1_12rem] space-y-0.5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
            {icon && <span className="shrink-0 text-ink-muted">{icon}</span>}
            <h2 className="min-w-0 break-words [overflow-wrap:anywhere] text-sm font-medium tracking-tight text-ink">
              {title}
            </h2>
            {meta !== undefined && (
              <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                {meta}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="break-words [overflow-wrap:anywhere] text-xs text-ink-muted">{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </CardHeader>
      {banner}
      {children}
    </Card>
  );
}
