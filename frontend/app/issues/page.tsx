import type { Metadata } from "next"
import { IssuesBrowser } from "@/components/issues/issues-browser"
import { BUILDINGS } from "@/lib/constants"

export const metadata: Metadata = { title: "All issues · CampusPulse" }

export default async function IssuesPage({ searchParams }: { searchParams: Promise<{ building?: string }> }) {
  const { building } = await searchParams
  const initialBuilding = building && BUILDINGS.includes(building) ? building : undefined

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold md:text-4xl">Campus issues</h1>
        <p className="leading-relaxed text-muted-foreground">
          Search and filter everything reported across campus. Upvote issues that affect you too.
        </p>
      </div>
      <IssuesBrowser key={initialBuilding ?? "all"} initialBuilding={initialBuilding} />
    </div>
  )
}
