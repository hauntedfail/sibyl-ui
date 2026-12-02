"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../utils/cn.js";
import { Button } from "./button.js";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog.js";

export interface SplitDetailLayoutProps {
  children: React.ReactNode;
  inspector?: React.ReactNode;
  className?: string;
}

export const SplitDetailLayout = React.memo(function SplitDetailLayout({
  children,
  inspector,
  className,
}: SplitDetailLayoutProps) {
  return (
    <div className={cn("flex min-w-0 items-start lg:gap-6", className)}>
      <div className="min-w-0 flex-1">{children}</div>
      {inspector}
    </div>
  );
});

export interface DetailInspectorProps {
  open: boolean;
  mobileOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  closeLabel?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  subtitleMono?: boolean;
  subtitleCapitalize?: boolean;
  mobileTitle?: React.ReactNode;
  mobileDescription?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  footerClassName?: string;
}

export const DetailInspector = React.memo(function DetailInspector({
  open,
  mobileOpen,
  onClose,
  ariaLabel,
  closeLabel = "Close inspector",
  title,
  subtitle,
  subtitleMono = false,
  subtitleCapitalize = false,
  mobileTitle,
  mobileDescription,
  children,
  footer,
  footerClassName,
}: DetailInspectorProps) {
  if (!open) return null;

  return (
    <>
      <aside
        aria-label={ariaLabel}
        className="hidden lg:sticky lg:top-6 lg:flex lg:max-h-[calc(100vh-3rem)] lg:w-[380px] xl:w-[400px] lg:shrink-0 lg:flex-col lg:overflow-hidden lg:rounded-lg lg:border lg:border-line lg:bg-surface"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="line-clamp-2 break-words [overflow-wrap:anywhere] text-sm font-semibold text-ink">
              {title}
            </div>
            {subtitle && (
              <div
                className={cn(
                  "truncate text-xs text-ink-muted",
                  subtitleMono && "font-mono",
                  subtitleCapitalize && "capitalize",
                )}
              >
                {subtitle}
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-4">{children}</div>
        {footer && (
          <div className="shrink-0 border-t border-line bg-rail px-4 py-3">{footer}</div>
        )}
      </aside>

      <div className="lg:hidden">
        <Dialog open={mobileOpen} onOpenChange={(next) => !next && onClose()}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="line-clamp-2 leading-snug">
                {mobileTitle ?? title}
              </DialogTitle>
              {(mobileDescription ?? subtitle) && (
                <DialogDescription className="truncate">
                  {mobileDescription ?? subtitle}
                </DialogDescription>
              )}
            </DialogHeader>
            <DialogBody>{children}</DialogBody>
            {footer && (
              <DialogFooter className={footerClassName}>{footer}</DialogFooter>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
});
