"use client"

import { useDeferredValue, useState } from "react"
import Link from "next/link"
import { SearchX } from "lucide-react"
import { IssueCard, IssueCardSkeleton } from "@/components/issues/issue-card"
import { DEFAULT_FILTER, IssueFilters } from "@/components/issues/issue-filters"
import { Button } from "@/components/ui/button"
import { useIssues } from "@/hooks/use-issues"
import type { IssueFilter } from "@/lib/types"

export function IssuesBrowser({ initialBuilding }: { initialBuilding?: string }) {
  const [filter, setFilter] = useState<Required<IssueFilter>>({
    ...DEFAULT_FILTER,
    building: initialBuilding ?? "ALL",
  })
  const deferredFilter = useDeferredValue(filter)
  const { data, isLoading, error } = useIssues(deferredFilter)

  return (
    <div className="flex flex-col gap-6">
      <IssueFilters filter={filter} onChange={setFilter} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {data ? `${data.length} issue${data.length === 1 ? "" : "s"} found` : "Loading issues..."}
      </p>
      {error ? (
        <p className="rounded-xl border bg-card p-8 text-center text-destructive">Could not load issues. Please try again.</p>
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <IssueCardSkeleton key={index} />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
          <h2 className="text-lg font-semibold">No issues match these filters</h2>
          <p className="text-sm text-muted-foreground">Try a different search, or report the issue yourself.</p>
          <Button nativeButton={false} render={<Link href="/report" />}>Report an issue</Button>
        </div>
      )}
    </div>
  )
}
