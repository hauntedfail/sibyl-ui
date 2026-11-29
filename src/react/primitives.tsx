import * as React from "react";
import { cn } from "../utils/cn.js";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-lg border border-line bg-surface", className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 border-b border-line bg-rail px-4 py-3",
        className,
      )}
      {...props}
    />
  );
}

export function CardBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight text-ink">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-ink-secondary">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}

export function SectionHeading({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "text-xs font-semibold uppercase tracking-wider text-ink-muted",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export type StatCardTone = "default" | "accent" | "warn" | "danger";

export function StatCard({
  label,
  value,
  sub,
  icon,
  href,
  linkComponent,
  accent = "default",
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  linkComponent?: React.ComponentType<{
    href: string;
    className?: string;
    children: React.ReactNode;
  }>;
  accent?: StatCardTone;
}) {
  const valueClass =
    accent === "warn"
      ? "text-warn"
      : accent === "danger"
        ? "text-danger"
        : accent === "accent"
          ? "text-accent-bright"
          : "text-ink";

  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink-muted">{label}</span>
        {icon && <span className="text-ink-muted">{icon}</span>}
      </div>
      <div
        className={cn(
          "mt-2 truncate font-mono text-2xl font-semibold tracking-tight tabular-nums",
          valueClass,
        )}
      >
        {value}
      </div>
      {sub && <div className="mt-1.5 truncate text-xs text-ink-muted">{sub}</div>}
    </>
  );

  if (href) {
    const linkClass =
      "block rounded-lg border border-line bg-surface p-4 transition-colors duration-150 hover:border-line-strong hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright";
    if (linkComponent) {
      const LinkComp = linkComponent;
      return (
        <LinkComp href={href} className={linkClass}>
          {body}
        </LinkComp>
      );
    }
    return (
      <a href={href} className={linkClass}>
        {body}
      </a>
    );
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-4">{body}</div>
  );
}

export const INPUT_CLASS =
  "h-9 w-full rounded-md border border-line bg-input px-3 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-50";

export const TEXTAREA_CLASS =
  "w-full rounded-md border border-line bg-input px-3 py-2 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-50";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(INPUT_CLASS, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(TEXTAREA_CLASS, className)} {...props} />;
}

export function Field({
  id,
  label,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-ink-secondary">
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
      </label>
      {children}
      {hint && <span className="text-xs text-ink-muted">{hint}</span>}
    </div>
  );
}

export function FilterChip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
        active
          ? "border-accent-line bg-accent-soft text-ink"
          : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:bg-elevated hover:text-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function InlineNotice({
  tone = "neutral",
  children,
  className,
}: {
  tone?: "neutral" | "ok" | "info" | "warn" | "danger" | "err";
  children: React.ReactNode;
  className?: string;
}) {
  const toneCls =
    tone === "ok"
      ? "border-ok-line bg-ok-soft text-ok"
      : tone === "warn"
        ? "border-warn-line bg-warn-soft text-warn"
        : tone === "danger" || tone === "err"
          ? "border-danger-line bg-danger-soft text-danger"
          : tone === "info"
            ? "border-info-line bg-info-soft text-info"
            : "border-line bg-rail text-ink-secondary";

  return (
    <div
      role={tone === "danger" || tone === "err" ? "alert" : "status"}
      className={cn("rounded-lg border px-4 py-2.5 text-sm", toneCls, className)}
    >
      {children}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-4 py-10 text-center", className)}>
      <p className="text-sm font-medium text-ink-secondary">{title}</p>
      {description && (
        <p className="mx-auto mt-1 max-w-md text-xs text-ink-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}
