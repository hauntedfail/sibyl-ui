"use client";

import * as React from "react";
import { AlertTriangle, Clock, Loader2, ServerOff, WifiOff } from "lucide-react";
import { Card, EmptyState, InlineNotice } from "./primitives.js";

export type FreshnessStatus =
  | "fresh"
  | "syncing"
  | "stale"
  | "error"
  | "offline"
  | "unavailable";

const STATUS_COPY: Record<
  Exclude<FreshnessStatus, "fresh">,
  {
    title: string;
    description: string;
    tone: "warn" | "danger" | "info";
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  syncing: {
    title: "Synchronizing live data",
    description:
      "Data values are withheld until the latest server snapshot is verified.",
    tone: "info",
    icon: Loader2,
  },
  stale: {
    title: "Live data withheld (stale)",
    description:
      "Freshness window elapsed without confirmation from the server. Reconnecting automatically.",
    tone: "warn",
    icon: Clock,
  },
  offline: {
    title: "Connection offline",
    description:
      "Live data is withheld while offline to prevent displaying stale values.",
    tone: "warn",
    icon: WifiOff,
  },
  unavailable: {
    title: "Live source unavailable",
    description:
      "Upstream telemetry source is unavailable. Unverified values are withheld.",
    tone: "warn",
    icon: ServerOff,
  },
  error: {
    title: "Live sync interrupted",
    description:
      "Unable to verify current state from the server. Stale values are withheld until sync recovers.",
    tone: "danger",
    icon: AlertTriangle,
  },
};

export interface LiveDataGateProps {
  status: FreshnessStatus;
  reason?: string | null;
  subject?: string;
}

export const LiveDataGate = React.memo(function LiveDataGate({
  status,
  reason,
  subject,
}: LiveDataGateProps) {
  if (status === "fresh") return null;
  const meta = STATUS_COPY[status];
  const Icon = meta.icon;

  return (
    <div data-live-gate={status} className="space-y-3">
      {reason && <InlineNotice tone={meta.tone}>{reason}</InlineNotice>}
      <Card>
        <div className="flex flex-col items-center gap-2 py-8">
          <Icon
            className={
              status === "syncing"
                ? "h-5 w-5 animate-spin text-ink-muted"
                : "h-5 w-5 text-ink-muted"
            }
          />
          <EmptyState
            title={subject ? `${subject}: ${meta.title}` : meta.title}
            description={meta.description}
            className="py-2"
          />
        </div>
      </Card>
    </div>
  );
});
