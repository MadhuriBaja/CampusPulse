"use client"

import Link from "next/link"
import { useDashboardStats } from "@/hooks/use-issues"
import { BUILDINGS } from "@/lib/constants"
import { cn } from "@/lib/utils"

function intensityClass(open: number) {
  if (open === 0) return "bg-muted text-muted-foreground"
  if (open === 1) return "bg-primary/15 text-accent-foreground"
  if (open === 2) return "bg-primary/40 text-accent-foreground"
  return "bg-primary text-primary-foreground"
}

export function CampusHeatmap() {
  const { data } = useDashboardStats()
  const byBuilding = new Map(data?.byBuilding.map((entry) => [entry.building, entry]))

  return (
    <section aria-labelledby="heatmap-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="heatmap-title" className="text-lg font-semibold">
            Campus pulse
          </h2>
          <p className="text-sm text-muted-foreground">Active issues by building. Select a building to see its issues.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground" aria-hidden="true">
          <span>Calm</span>
          <span className="size-3 rounded-sm bg-muted" />
          <span className="size-3 rounded-sm bg-primary/15" />
          <span className="size-3 rounded-sm bg-primary/40" />
          <span className="size-3 rounded-sm bg-primary" />
          <span>Busy</span>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {BUILDINGS.map((building) => {
          const entry = byBuilding.get(building)
          const open = entry?.open ?? 0
          return (
            <li key={building}>
              <Link
                href={`/issues?building=${encodeURIComponent(building)}`}
                className={cn(
                  "flex h-24 flex-col justify-between rounded-lg p-3 transition-transform hover:scale-[1.02] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  data ? intensityClass(open) : "animate-pulse bg-muted",
                )}
              >
                <span className="text-sm leading-tight font-semibold">{building}</span>
                {data && (
                  <span className="flex items-baseline gap-1">
                    <span className="font-heading text-2xl font-bold tabular-nums">{open}</span>
                    <span className="text-xs opacity-80">active · {entry?.total ?? 0} total</span>
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
