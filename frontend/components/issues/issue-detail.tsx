"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowBigUp, ArrowLeft, Building2, Calendar, MapPin, User, Wrench } from "lucide-react"
import { toast } from "sonner"
import { CategoryTag, PriorityBadge, StatusBadge } from "@/components/issues/issue-badges"
import { IssueAdminControls } from "@/components/issues/issue-admin-controls"
import { IssueComments } from "@/components/issues/issue-comments"
import { StatusTimeline } from "@/components/issues/status-timeline"
import { useSession } from "@/components/providers/app-providers"
import { Button } from "@/components/ui/button"
import { refreshAllIssueData, useIssue } from "@/hooks/use-issues"
import { upvoteIssue } from "@/lib/api/issue-service"
import { formatDateTime } from "@/lib/format"

export function IssueDetail({ id }: { id: string }) {
  const { data: issue, isLoading } = useIssue(id)
  const { role } = useSession()
  const [hasUpvoted, setHasUpvoted] = useState(false)

  if (isLoading) {
    return <div className="h-96 animate-pulse rounded-xl bg-muted" aria-label="Loading issue" />
  }

  if (!issue) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-12 text-center">
        <h1 className="text-2xl font-bold">Issue not found</h1>
        <p className="text-muted-foreground">It may have been removed or the link is incorrect.</p>
        <Button nativeButton={false} render={<Link href="/issues" />}>Back to all issues</Button>
      </div>
    )
  }

  const handleUpvote = async () => {
    if (hasUpvoted) return
    setHasUpvoted(true)
    try {
      await upvoteIssue(issue.id)
      await refreshAllIssueData()
      toast.success("Thanks! Upvotes help staff prioritise.")
    } catch {
      setHasUpvoted(false)
      toast.error("Could not upvote.")
    }
  }

  const details = [
    { icon: Building2, label: "Building", value: issue.building },
    { icon: MapPin, label: "Location", value: issue.location },
    { icon: User, label: "Reported by", value: issue.isAnonymous ? "Anonymous" : issue.reporterName },
    { icon: Calendar, label: "Reported on", value: formatDateTime(issue.createdAt) },
    { icon: Wrench, label: "Assigned to", value: issue.assignedTo ?? "Not assigned yet" },
  ]

  return (
    <div className="flex flex-col gap-6">
      <Link href="/issues" className="flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All issues
      </Link>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <article className="flex flex-col gap-5 rounded-xl border bg-card p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm text-muted-foreground">{issue.ticketNo}</span>
              <StatusBadge status={issue.status} />
              <CategoryTag category={issue.category} />
              <PriorityBadge priority={issue.priority} />
            </div>
            <h1 className="text-2xl leading-tight font-bold text-balance md:text-3xl">{issue.title}</h1>
            <p className="leading-relaxed whitespace-pre-line text-pretty">{issue.description}</p>
            {issue.imageUrl && (
              <img
                src={issue.imageUrl}
                alt={`Photo attached to issue: ${issue.title}`}
                className="max-h-96 w-full rounded-lg border object-cover"
              />
            )}
            <div className="flex items-center gap-3 border-t pt-5">
              <Button variant={hasUpvoted ? "default" : "outline"} onClick={handleUpvote} aria-pressed={hasUpvoted}>
                <ArrowBigUp aria-hidden="true" />
                {hasUpvoted ? "Upvoted" : "This affects me too"}
              </Button>
              <span className="text-sm text-muted-foreground">
                {issue.upvotes} {issue.upvotes === 1 ? "person" : "people"} affected
              </span>
            </div>
          </article>
          <IssueComments issue={issue} />
        </div>
        <aside className="flex flex-col gap-6">
          {role === "ADMIN" && <IssueAdminControls key={`${issue.id}-${issue.status}`} issue={issue} />}
          <section aria-labelledby="details-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
            <h2 id="details-title" className="text-lg font-semibold">
              Details
            </h2>
            <dl className="flex flex-col gap-3">
              {details.map((detail) => (
                <div key={detail.label} className="flex gap-3">
                  <detail.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div className="flex flex-col">
                    <dt className="text-xs text-muted-foreground">{detail.label}</dt>
                    <dd className="text-sm font-medium">{detail.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>
          <StatusTimeline history={issue.history} />
        </aside>
      </div>
    </div>
  )
}
