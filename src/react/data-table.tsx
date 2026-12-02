import * as React from "react";
import { cn } from "../utils/cn.js";

export const DataTable = React.memo(function DataTable({
  className,
  children,
  minWidthClass,
}: {
  className?: string;
  minWidthClass?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-w-0 w-full overflow-x-auto", className)}>
      <table className={cn("w-full text-left text-sm leading-relaxed", minWidthClass)}>
        {children}
      </table>
    </div>
  );
});

export function TableHead({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        "border-b border-line bg-rail text-xs font-medium tracking-wide text-ink-secondary",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody
      className={cn("divide-y divide-line", className)}
      {...props}
    />
  );
}

export function TableRow({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "transition-colors duration-150 hover:bg-surface-hover",
        className,
      )}
      {...props}
    />
  );
}

export function TableTh({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn("px-3.5 py-2 font-medium whitespace-nowrap", className)}
      {...props}
    />
  );
}

export function TableTd({
  className,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={cn("px-3.5 py-2.5 align-middle text-sm", className)}
      {...props}
    />
  );
}

export function TableDetailRow({
  colSpan,
  children,
  className,
}: {
  colSpan: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <tr className="bg-rail">
      <td colSpan={colSpan} className={cn("px-4 py-3", className)}>
        {children}
      </td>
    </tr>
  );
}
