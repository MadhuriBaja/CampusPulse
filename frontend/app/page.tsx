import { CampusHeatmap } from "@/components/dashboard/campus-heatmap"
import { CategoryBreakdown } from "@/components/dashboard/category-breakdown"
import { DashboardHero } from "@/components/dashboard/dashboard-hero"
import { LiveActivityFeed } from "@/components/dashboard/live-activity-feed"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { TrendingIssues } from "@/components/dashboard/trending-issues"

export default function DashboardPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:px-6">
      <DashboardHero />
      <StatsOverview />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CampusHeatmap />
        </div>
        <LiveActivityFeed />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendingIssues />
        </div>
        <CategoryBreakdown />
      </div>
    </div>
  )
}
