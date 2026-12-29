"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { IssueCard, IssueCardSkeleton } from "@/components/issues/issue-card"
import { useIssues } from "@/hooks/use-issues"

export function TrendingIssues() {
  const { data, isLoading } = useIssues({ sort: "UPVOTES" })
  const trending = data?.filter((issue) => issue.status === "OPEN" || issue.status === "IN_PROGRESS").slice(0, 4)

  return (
    <section aria-labelledby="trending-title" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="trending-title" className="text-lg font-semibold">
          Most reported right now
        </h2>
        <Link href="/issues" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          View all
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => <IssueCardSkeleton key={index} />)
          : trending?.map((issue) => <IssueCard key={issue.id} issue={issue} />)}
      </div>
    </section>
  )
}
