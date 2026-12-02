import * as React from "react";
import { cn } from "../utils/cn.js";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("min-w-0 rounded-md border border-line bg-surface", className)}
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
        "flex min-w-0 flex-wrap items-center justify-between gap-2.5 border-b border-line px-4 py-2.5",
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
  return <div className={cn("min-w-0 p-4", className)} {...props} />;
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
    <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-line pb-3">
      <div className="min-w-0 flex-[1_1_14rem]">
        <h1 className="break-words [overflow-wrap:anywhere] text-lg font-semibold tracking-tight text-ink">
          {title}
        </h1>
        {description && (
          <p className="mt-0.5 break-words [overflow-wrap:anywhere] text-sm leading-snug text-ink-secondary">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex max-w-full flex-wrap items-center gap-2">{actions}</div>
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

export const StatCard = React.memo(function StatCard({
  label,
  value,
  sub,
  icon,
  href,
  linkComponent,
  accent = "default",
  mono = true,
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
  mono?: boolean;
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
      <div className="flex min-w-0 items-center gap-1.5 text-ink-muted">
        {icon && <span className="shrink-0 text-ink-muted">{icon}</span>}
        <span className="min-w-0 truncate text-[13px] font-medium">{label}</span>
      </div>
      <div
        data-sibyl-stat-value="true"
        className={cn(
          "mt-1 break-words [overflow-wrap:anywhere] text-base font-semibold leading-snug tracking-tight sm:text-lg",
          mono && "font-mono tabular-nums",
          valueClass,
        )}
      >
        {value}
      </div>
      {sub && (
        <div className="mt-0.5 break-words [overflow-wrap:anywhere] text-xs leading-snug text-ink-muted">
          {sub}
        </div>
      )}
    </>
  );

  if (href) {
    const linkClass =
      "block min-w-0 overflow-hidden px-3.5 py-2.5 transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-bright";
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

  return <div className="min-w-0 overflow-hidden px-3.5 py-2.5">{body}</div>;
});

export const INPUT_CLASS =
  "h-8 w-full rounded border border-line-strong bg-input px-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink-muted focus:border-accent-bright focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:bg-rail disabled:text-ink-muted disabled:border-line";

export const TEXTAREA_CLASS =
  "w-full rounded border border-line-strong bg-input px-2.5 py-2 text-sm leading-relaxed text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-ink-muted focus:border-accent-bright focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:bg-rail disabled:text-ink-muted disabled:border-line";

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
        "inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright",
        active
          ? "border-line-strong bg-elevated text-ink"
          : "border-transparent bg-transparent text-ink-secondary hover:bg-surface-hover hover:text-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}

export const InlineNotice = React.memo(function InlineNotice({
  tone = "neutral",
  children,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
}: {
  tone?: "neutral" | "ok" | "info" | "warn" | "danger" | "err";
  children: React.ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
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
      className={cn(
        "min-w-0 break-words [overflow-wrap:anywhere] rounded-lg border px-4 py-2.5 text-sm",
        onDismiss && "flex items-center justify-between gap-3",
        toneCls,
        className,
      )}
    >
      {onDismiss ? <span className="min-w-0 flex-1">{children}</span> : children}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex h-7 shrink-0 cursor-pointer items-center rounded-md px-2 text-xs font-medium text-current transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
        >
          {dismissLabel}
        </button>
      )}
    </div>
  );
});

export const EmptyState = React.memo(function EmptyState({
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
    <div className={cn("min-w-0 px-4 py-10 text-center", className)}>
      <p className="break-words [overflow-wrap:anywhere] text-sm font-medium text-ink-secondary">
        {title}
      </p>
      {description && (
        <p className="mx-auto mt-1 max-w-md break-words [overflow-wrap:anywhere] text-xs text-ink-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-4 flex flex-wrap justify-center">{action}</div>}
    </div>
  );
});
