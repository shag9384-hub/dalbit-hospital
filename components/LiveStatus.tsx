"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, parseCompact, type OpenStatus } from "@/lib/hours";

type Props = {
  schedule: string;
  suspended?: boolean;
  hoursKnown?: boolean;
  size?: "sm" | "md";
  className?: string;
};

const STYLES: Record<OpenStatus["state"], string> = {
  open: "bg-mint-100 text-mint-600",
  before: "bg-amber-100 text-amber-700",
  closed: "bg-ink-100 text-ink-500",
  suspended: "bg-red-100 text-red-700",
};

const DOT: Record<OpenStatus["state"], string> = {
  open: "bg-mint-500",
  before: "bg-amber-500",
  closed: "bg-ink-300",
  suspended: "bg-red-500",
};

export default function LiveStatus({ schedule, suspended = false, hoursKnown = true, size = "md", className = "" }: Props) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const hours = parseCompact(schedule);
    const tick = () => setStatus(getOpenStatus(hours, new Date(), suspended, hoursKnown));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [schedule, suspended, hoursKnown]);

  const isSmall = size === "sm";

  if (!status) {
    return (
      <span
        className={`chip bg-ink-100 text-ink-500 ${isSmall ? "text-[11px]" : ""} ${className}`}
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
        진료 여부
      </span>
    );
  }

  return (
    <span
      className={`chip ${STYLES[status.state]} ${isSmall ? "text-[11px] px-2 py-0.5" : ""} ${className}`}
      title={`${status.label} · ${status.detail}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[status.state]} ${status.state === "open" ? "animate-pulse" : ""}`} />
      <span className="font-bold">{status.label}</span>
      <span className="font-medium opacity-80">{status.detail}</span>
    </span>
  );
}
