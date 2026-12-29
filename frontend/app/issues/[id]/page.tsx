import { IssueDetail } from "@/components/issues/issue-detail"

export default async function IssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <IssueDetail id={id} />
    </div>
  )
}
