"use client"

import Link from "next/link"
import { ArrowBigUp, CircleDot, MessageSquare, Plus, UserCheck, type LucideIcon } from "lucide-react"
import { useRecentActivity } from "@/hooks/use-issues"
import { timeAgo } from "@/lib/format"
import type { IssueEventType } from "@/lib/types"

const EVENT_ICONS: Record<IssueEventType, LucideIcon> = {
  ISSUE_CREATED: Plus,
  STATUS_CHANGED: CircleDot,
  ISSUE_ASSIGNED: UserCheck,
  COMMENT_ADDED: MessageSquare,
  ISSUE_UPVOTED: ArrowBigUp,
}

export function LiveActivityFeed() {
  const { data, isLoading } = useRecentActivity(8)

  return (
    <section aria-labelledby="activity-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 id="activity-title" className="text-lg font-semibold">
          Live activity
        </h2>
        <span className="text-xs text-muted-foreground">Updates in real time</span>
      </div>
      {isLoading ? (
        <div className="flex flex-col gap-3" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-10 animate-pulse rounded-md bg-muted" />
          ))}
        </div>
      ) : (
        <ol className="flex flex-col" aria-live="polite">
          {data?.map((event) => {
            const Icon = EVENT_ICONS[event.type]
            return (
              <li key={event.id} className="animate-in fade-in slide-in-from-top-1 border-b last:border-b-0">
                <Link href={`/issues/${event.issueId}`} className="flex gap-3 py-3 hover:bg-muted/50">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-sm font-medium">{event.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {event.ticketNo} · {event.message} · {timeAgo(event.createdAt)}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
