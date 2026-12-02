"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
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

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  detail,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "danger",
  busy = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  detail?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "warn" | "primary";
  busy?: boolean;
  onConfirm: () => void | Promise<void>;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-start gap-2">
            {tone !== "primary" && (
              <AlertTriangle
                className={
                  tone === "danger"
                    ? "mt-0.5 h-4 w-4 shrink-0 text-danger"
                    : "mt-0.5 h-4 w-4 shrink-0 text-warn"
                }
              />
            )}
            <span className="min-w-0 line-clamp-3 break-words [overflow-wrap:anywhere]">
              {title}
            </span>
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {detail && <DialogBody>{detail}</DialogBody>}
        <DialogFooter>
          <Button
            variant="secondary"
            size="sm"
            disabled={busy}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={tone === "primary" ? "primary" : "danger"}
            size="sm"
            disabled={busy}
            onClick={() => void onConfirm()}
          >
            {busy ? "Working..." : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
