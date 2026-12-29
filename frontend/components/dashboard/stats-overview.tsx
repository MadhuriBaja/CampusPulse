"use client"

import { useDashboardStats } from "@/hooks/use-issues"

export function StatsOverview() {
  const { data } = useDashboardStats()

  const stats = [
    { label: "Open", value: data?.open, hint: "Waiting for action" },
    { label: "In progress", value: data?.inProgress, hint: "Staff working on it" },
    { label: "Resolved", value: data ? data.resolved + data.closed : undefined, hint: "Fixed and verified" },
    {
      label: "Avg. resolution",
      value: data ? `${data.avgResolutionHours}h` : undefined,
      hint: "From report to fix",
    },
  ]

  return (
    <section aria-label="Issue summary" className="grid grid-cols-2 overflow-hidden rounded-xl border bg-card lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex flex-col gap-1 p-5 ${index % 2 === 1 ? "border-l" : ""} ${index >= 2 ? "border-t lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
        >
          <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
          {stat.value === undefined ? (
            <span className="h-9 w-16 animate-pulse rounded bg-muted" aria-hidden="true" />
          ) : (
            <span className="font-heading text-3xl font-bold tabular-nums">{stat.value}</span>
          )}
          <span className="text-xs text-muted-foreground">{stat.hint}</span>
        </div>
      ))}
    </section>
  )
}
