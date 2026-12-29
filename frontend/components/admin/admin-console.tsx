"use client"

import { ShieldCheck } from "lucide-react"
import { AdminIssueTable } from "@/components/admin/admin-issue-table"
import { CategoryBreakdown } from "@/components/dashboard/category-breakdown"
import { LiveActivityFeed } from "@/components/dashboard/live-activity-feed"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { useSession } from "@/components/providers/app-providers"
import { Button } from "@/components/ui/button"

export function AdminConsole() {
  const { role, setRole } = useSession()

  if (role !== "ADMIN") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-12 text-center">
        <ShieldCheck className="size-10 text-primary" aria-hidden="true" />
        <h1 className="text-2xl font-bold">Admin access required</h1>
        <p className="max-w-md text-muted-foreground">
          This console is for facility administrators. In the demo you can switch roles to explore it.
        </p>
        <Button onClick={() => setRole("ADMIN")}>Switch to admin demo</Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold md:text-4xl">Admin console</h1>
        <p className="leading-relaxed text-muted-foreground">
          Triage incoming reports, assign staff and update progress. Sorted by priority.
        </p>
      </div>
      <StatsOverview />
      <AdminIssueTable />
      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryBreakdown />
        <LiveActivityFeed />
      </div>
    </div>
  )
}
