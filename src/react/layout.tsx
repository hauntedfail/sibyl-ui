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
    <div data-sibyl-template="ConsolePage" className={cn("space-y-6", className)}>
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
      className={cn("mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6", className)}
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
    <div data-sibyl-template="CanvasPage" className={cn("space-y-4", className)}>
      <PageHeader title={title} description={description} actions={actions} />
      {toolbar}
      {children}
    </div>
  );
}

/**
 * Bounded KPI metric strip (maximum 4 cards per strip, matching Lean 4 budget).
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
      ? "sm:grid-cols-2"
      : columns === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";
  return (
    <div data-sibyl-kpi-strip={columns} className={cn("grid gap-4", colClass, className)}>
      {children}
    </div>
  );
}

/**
 * Standardized data panel container combining Card + CardHeader + body/table slot.
 */
export function DataPanel({
  title,
  meta,
  icon,
  actions,
  banner,
  children,
  className,
}: {
  title: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  banner?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <div className="flex min-w-0 items-center gap-2">
          {icon && <span className="shrink-0 text-ink-muted">{icon}</span>}
          <h2 className="truncate text-sm font-semibold text-ink">{title}</h2>
          {meta !== undefined && (
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              {meta}
            </span>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </CardHeader>
      {banner}
      {children}
    </Card>
  );
}
