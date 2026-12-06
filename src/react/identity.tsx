"use client";

import * as React from "react";
import { Cpu, Orbit, ShieldCheck, Terminal, User } from "lucide-react";
import { StatusLabel, type StatusLabelTone } from "./badge.js";
import { cn } from "../utils/cn.js";

export type IdentityKind =
  | "owner"
  | "agent_sibyl"
  | "agent_sister"
  | "portal_user"
  | "system";

export interface IdentityInfo {
  subject: string;
  label: string;
  kind: IdentityKind;
  subtitle?: string;
  roleLabel?: string;
}

export type SeverityLevel =
  | "fleet_critical"
  | "agent_live"
  | "human_device"
  | "user_scoped";

/**
 * Calm monochrome identity display — replaces rainbow colored principal pills.
 */
export function IdentityLabel({
  identity,
  compact = false,
  className,
}: {
  identity: IdentityInfo;
  compact?: boolean;
  className?: string;
}) {
  const iconCls = "h-3.5 w-3.5 shrink-0 text-ink-muted";
  const tooltip = `${identity.label} (${identity.subject})${identity.subtitle ? ` — ${identity.subtitle}` : ""}`;

  return (
    <span
      title={tooltip}
      className={cn(
        "inline-flex min-w-0 max-w-full items-center gap-1.5 text-xs leading-4 whitespace-nowrap text-ink",
        className,
      )}
    >
      {identity.kind === "owner" && <ShieldCheck className={iconCls} />}
      {identity.kind === "agent_sibyl" && <Cpu className={iconCls} />}
      {identity.kind === "agent_sister" && <Orbit className={iconCls} />}
      {identity.kind === "portal_user" && <User className={iconCls} />}
      {identity.kind === "system" && <Terminal className={iconCls} />}
      <span className="min-w-0 truncate font-mono font-medium">{identity.label}</span>
      {!compact && identity.roleLabel && (
        <span className="shrink-0 text-ink-muted">· {identity.roleLabel}</span>
      )}
    </span>
  );
}

/**
 * Displays custodian + admin authority cleanly in plain monochrome typography.
 */
export function OwnershipPair({
  custodian,
  owner,
  className,
}: {
  custodian: IdentityInfo;
  owner: IdentityInfo;
  className?: string;
}) {
  const same =
    custodian.subject.trim().toLowerCase() ===
    owner.subject.trim().toLowerCase();

  if (same) {
    return (
      <div className={cn("flex min-w-0 items-center", className)}>
        <IdentityLabel identity={owner} compact />
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 flex-col gap-0.5", className)}>
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="w-10 shrink-0 text-xs text-ink-muted">Held</span>
        <IdentityLabel identity={custodian} compact />
      </div>
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="w-10 shrink-0 text-xs text-ink-muted">Admin</span>
        <IdentityLabel identity={owner} compact />
      </div>
    </div>
  );
}

const SEVERITY_CONFIG: Record<
  SeverityLevel,
  { label: string; tone: StatusLabelTone }
> = {
  fleet_critical: { label: "Fleet critical", tone: "danger" },
  agent_live: { label: "Agent live", tone: "warn" },
  human_device: { label: "Owner device", tone: "neutral" },
  user_scoped: { label: "User scoped", tone: "neutral" },
};

/**
 * Restrained severity indicator — plain semantic typography instead of loud filled pills.
 */
export function SeverityLabel({
  level,
  className,
}: {
  level: SeverityLevel;
  className?: string;
}) {
  const item = SEVERITY_CONFIG[level] ?? SEVERITY_CONFIG.user_scoped;
  return <StatusLabel tone={item.tone} label={item.label} className={className} />;
}
