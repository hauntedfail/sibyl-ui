"use client";

import * as React from "react";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "./button.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { cn } from "../utils/cn.js";

export interface DeleteButtonProps {
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
  confirmText?: string;
  confirmDetail?: string;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
}

export function DeleteButton({
  size = "sm",
  disabled = false,
  className,
  "aria-label": ariaLabel = "Delete item",
  confirmText = "Confirm",
  confirmDetail = "This action cannot be undone.",
  onConfirm,
  onCancel,
}: DeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    setBusy(true);
    try {
      await onConfirm?.();
      setOpen(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        setOpen(next);
        if (!next) onCancel?.();
      }}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size={size === "md" ? "md" : "icon"}
          disabled={disabled}
          aria-label={ariaLabel}
          title={ariaLabel}
          className={cn(
            "text-ink-muted hover:bg-danger-soft hover:text-danger",
            size === "md" && "h-9 w-9 p-0",
            className,
          )}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 max-w-[calc(100vw-1.5rem)] p-3">
        <div className="space-y-2.5">
          <div className="line-clamp-2 break-words [overflow-wrap:anywhere] text-xs font-semibold text-ink">
            {ariaLabel}
          </div>
          <p className="break-words [overflow-wrap:anywhere] text-xs text-ink-muted">
            {confirmDetail}
          </p>
          <div className="flex items-center justify-end gap-1.5 pt-1">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => {
                setOpen(false);
                onCancel?.();
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              disabled={busy}
              onClick={() => void handleConfirm()}
            >
              {busy ? "..." : confirmText}
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
