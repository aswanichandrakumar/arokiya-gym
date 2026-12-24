"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "@/data/business";

type StudioState = "morning" | "evening" | "midday" | "closed";

function computeIstState(): { state: StudioState; label: string } {
  const now = new Date();
  const istParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(istParts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(istParts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMins = hour * 60 + minute;

  // Morning floor: 5:30 AM (330) - 10:30 AM (630)
  if (totalMins >= 330 && totalMins <= 630) {
    return { state: "morning", label: "Morning Floor Live · Until 10:30 AM" };
  }
  // Evening floor: 4:00 PM (960) - 10:00 PM (1320 signage close)
  if (totalMins >= 960 && totalMins <= 1320) {
    return { state: "evening", label: "Evening Floor Live · Until 10:00 PM" };
  }
  if (totalMins > 630 && totalMins < 960) {
    return { state: "midday", label: "Evening Floor Opens 4:00 PM IST" };
  }
  return { state: "closed", label: "Opens 5:30 AM IST" };
}

export function StudioStatusBadge() {
  const [status, setStatus] = useState<{ state: StudioState; label: string } | null>(
    null
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => setStatus(computeIstState()));
    const interval = setInterval(() => setStatus(computeIstState()), 60_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  const isLive = status?.state === "morning" || status?.state === "evening";

  return (
    <span className="inline-flex items-center gap-2 border border-[#333333] bg-[#181818]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4F4F4]">
      <span
        className={`h-2 w-2 rounded-full ${
          isLive ? "bg-[#D7FF32] animate-pulse" : "bg-[#777777]"
        }`}
      />
      <span>{status ? status.label : `Daily · ${BUSINESS.hours.signageSummary}`}</span>
    </span>
  );
}
