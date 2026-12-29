import Link from "next/link"
import { ArrowBigUp, MapPin, MessageSquare } from "lucide-react"
import { CategoryTag, PriorityBadge, StatusBadge } from "@/components/issues/issue-badges"
import { timeAgo } from "@/lib/format"
import type { Issue } from "@/lib/types"

export function IssueCard({ issue }: { issue: Issue }) {
  return (
    <Link
      href={`/issues/${issue.id}`}
      className="group flex flex-col gap-4 rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted-foreground">{issue.ticketNo}</span>
        <StatusBadge status={issue.status} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-base leading-snug font-semibold text-pretty group-hover:text-primary">
          {issue.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{issue.description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <CategoryTag category={issue.category} />
        <PriorityBadge priority={issue.priority} />
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{issue.building}</span>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <span className="flex items-center gap-0.5" aria-label={`${issue.upvotes} upvotes`}>
            <ArrowBigUp className="size-4" aria-hidden="true" />
            {issue.upvotes}
          </span>
          <span className="flex items-center gap-1" aria-label={`${issue.comments.length} comments`}>
            <MessageSquare className="size-3.5" aria-hidden="true" />
            {issue.comments.length}
          </span>
          <span>{timeAgo(issue.createdAt)}</span>
        </span>
      </div>
    </Link>
  )
}

export function IssueCardSkeleton() {
  return (
    <div className="flex h-56 flex-col gap-4 rounded-xl border bg-card p-5" aria-hidden="true">
      <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
      <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
      <div className="h-4 w-full animate-pulse rounded bg-muted" />
      <div className="mt-auto h-4 w-1/2 animate-pulse rounded bg-muted" />
    </div>
  )
}
