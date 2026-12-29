"use client"

import { CATEGORY_ICONS } from "@/components/issues/issue-badges"
import { useDashboardStats } from "@/hooks/use-issues"
import { CATEGORY_LABELS } from "@/lib/constants"

export function CategoryBreakdown() {
  const { data } = useDashboardStats()
  const max = Math.max(1, ...(data?.byCategory.map((item) => item.count) ?? [1]))

  return (
    <section aria-labelledby="category-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <h2 id="category-title" className="text-lg font-semibold">
        Issues by category
      </h2>
      <ul className="flex flex-col gap-3">
        {(data?.byCategory ?? []).map((item) => {
          const Icon = CATEGORY_ICONS[item.category]
          return (
            <li key={item.category} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium">
                  <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  {CATEGORY_LABELS[item.category]}
                </span>
                <span className="tabular-nums text-muted-foreground">{item.count}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${(item.count / max) * 100}%` }}
                />
              </div>
            </li>
          )
        })}
        {!data &&
          Array.from({ length: 5 }).map((_, index) => (
            <li key={index} className="h-8 animate-pulse rounded bg-muted" aria-hidden="true" />
          ))}
      </ul>
    </section>
  )
}
