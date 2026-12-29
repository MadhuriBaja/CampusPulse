"use client"

import { useSession } from "@/components/providers/app-providers"
import { cn } from "@/lib/utils"

const LABELS = { connecting: "Connecting", live: "Live", offline: "Offline" }

export function LiveIndicator() {
  const { liveStatus } = useSession()
  const isLive = liveStatus === "live"

  return (
    <span
      className="hidden items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground sm:flex"
      role="status"
      aria-label={`Real-time updates: ${LABELS[liveStatus]}`}
    >
      <span className="relative flex size-2">
        {isLive && <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-signal" />}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            isLive ? "bg-signal" : "bg-muted-foreground",
          )}
        />
      </span>
      {LABELS[liveStatus]}
    </span>
  )
}
