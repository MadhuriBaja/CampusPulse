"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { OptionSelect } from "@/components/common/option-select"
import { CategoryTag, PriorityBadge } from "@/components/issues/issue-badges"
import { useSession } from "@/components/providers/app-providers"
import { refreshAllIssueData, useIssues } from "@/hooks/use-issues"
import { assignIssue, updateIssueStatus } from "@/lib/api/issue-service"
import { MAINTENANCE_STAFF, STATUS_LABELS, toOptions } from "@/lib/constants"
import { timeAgo } from "@/lib/format"
import type { IssueStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

const TABS: { value: IssueStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  ...toOptions(STATUS_LABELS),
]

const STAFF_OPTIONS = MAINTENANCE_STAFF.map((staff) => ({ value: staff, label: staff.split(" · ")[0] }))

export function AdminIssueTable() {
  const { user } = useSession()
  const [tab, setTab] = useState<IssueStatus | "ALL">("OPEN")
  const { data, isLoading } = useIssues({ status: tab, sort: "PRIORITY" })

  const changeStatus = async (issueId: string, status: string) => {
    try {
      await updateIssueStatus({ issueId, status: status as IssueStatus, note: "", actor: user.name })
      await refreshAllIssueData()
      toast.success(`Moved to ${STATUS_LABELS[status as IssueStatus]}`)
    } catch {
      toast.error("Could not update status.")
    }
  }

  const changeAssignee = async (issueId: string, assignee: string) => {
    try {
      await assignIssue(issueId, assignee)
      await refreshAllIssueData()
      toast.success(`Assigned to ${assignee.split(" · ")[0]}`)
    } catch {
      toast.error("Could not assign.")
    }
  }

  return (
    <section aria-labelledby="queue-title" className="flex flex-col gap-4 rounded-xl border bg-card">
      <div className="flex flex-col gap-3 p-5 pb-0 md:flex-row md:items-center md:justify-between">
        <h2 id="queue-title" className="text-lg font-semibold">
          Work queue
        </h2>
        <div role="tablist" aria-label="Filter queue by status" className="flex gap-1 overflow-x-auto rounded-lg bg-muted p-1">
          {TABS.map((item) => (
            <button
              key={item.value}
              role="tab"
              type="button"
              aria-selected={tab === item.value}
              onClick={() => setTab(item.value)}
              className={cn(
                "shrink-0 rounded-md px-3 py-1 text-sm font-medium text-muted-foreground",
                tab === item.value && "bg-card text-foreground shadow-sm",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-y bg-muted/50 text-left text-xs text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-medium">Issue</th>
              <th scope="col" className="px-3 py-3 font-medium">Priority</th>
              <th scope="col" className="px-3 py-3 font-medium">Location</th>
              <th scope="col" className="px-3 py-3 font-medium">Assignee</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <tr key={index} className="border-b">
                  <td colSpan={5} className="px-5 py-4">
                    <div className="h-8 animate-pulse rounded bg-muted" />
                  </td>
                </tr>
              ))}
            {data?.map((issue) => (
              <tr key={issue.id} className="border-b last:border-b-0 hover:bg-muted/30">
                <td className="px-5 py-3">
                  <Link href={`/issues/${issue.id}`} className="flex flex-col gap-1 hover:text-primary">
                    <span className="font-medium">{issue.title}</span>
                    <span className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-mono">{issue.ticketNo}</span>
                      <CategoryTag category={issue.category} />
                      <span>{timeAgo(issue.createdAt)}</span>
                    </span>
                  </Link>
                </td>
                <td className="px-3 py-3">
                  <PriorityBadge priority={issue.priority} />
                </td>
                <td className="px-3 py-3 text-muted-foreground">
                  <span className="block font-medium text-foreground">{issue.building}</span>
                  {issue.location}
                </td>
                <td className="w-44 px-3 py-3">
                  <OptionSelect
                    ariaLabel={`Assignee for ${issue.ticketNo}`}
                    value={issue.assignedTo ?? ""}
                    onChange={(value) => changeAssignee(issue.id, value)}
                    options={STAFF_OPTIONS}
                    placeholder="Unassigned"
                    className="h-9"
                  />
                </td>
                <td className="w-40 px-5 py-3">
                  <OptionSelect
                    ariaLabel={`Status for ${issue.ticketNo}`}
                    value={issue.status}
                    onChange={(value) => changeStatus(issue.id, value)}
                    options={toOptions(STATUS_LABELS)}
                    className="h-9"
                  />
                </td>
              </tr>
            ))}
            {data?.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                  Nothing here. The queue is clear.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
