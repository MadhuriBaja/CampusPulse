import type { Metadata } from "next"
import { ReportIssueForm } from "@/components/report/report-issue-form"

export const metadata: Metadata = { title: "Report an issue · CampusPulse" }

export default function ReportPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10 md:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-balance md:text-4xl">Report a campus issue</h1>
        <p className="leading-relaxed text-muted-foreground">
          Give a few details so the right maintenance team can find and fix it quickly.
        </p>
      </div>
      <ReportIssueForm />
    </div>
  )
}
