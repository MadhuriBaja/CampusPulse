"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { OptionSelect } from "@/components/common/option-select"
import { useSession } from "@/components/providers/app-providers"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { refreshAllIssueData } from "@/hooks/use-issues"
import { assignIssue, updateIssueStatus } from "@/lib/api/issue-service"
import { MAINTENANCE_STAFF, STATUS_LABELS, toOptions } from "@/lib/constants"
import type { Issue, IssueStatus } from "@/lib/types"

export function IssueAdminControls({ issue }: { issue: Issue }) {
  const { user } = useSession()
  const [status, setStatus] = useState<IssueStatus>(issue.status)
  const [note, setNote] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  const handleAssign = async (assignee: string) => {
    try {
      await assignIssue(issue.id, assignee)
      await refreshAllIssueData()
      toast.success(`Assigned to ${assignee.split(" · ")[0]}`)
    } catch {
      toast.error("Could not assign the issue.")
    }
  }

  const handleStatusUpdate = async () => {
    if (status === issue.status) return toast.info("Choose a different status first.")
    setIsSaving(true)
    try {
      await updateIssueStatus({ issueId: issue.id, status, note: note.trim(), actor: user.name })
      await refreshAllIssueData()
      setNote("")
      toast.success(`Status changed to ${STATUS_LABELS[status]}`)
    } catch {
      toast.error("Could not update status.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section aria-labelledby="admin-controls-title" className="flex flex-col gap-4 rounded-xl border border-primary/30 bg-card p-5">
      <h2 id="admin-controls-title" className="text-sm font-semibold text-primary">
        Admin actions
      </h2>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`assign-${issue.id}`}>Assigned staff</Label>
        <OptionSelect
          id={`assign-${issue.id}`}
          value={issue.assignedTo ?? ""}
          onChange={handleAssign}
          options={MAINTENANCE_STAFF.map((staff) => ({ value: staff, label: staff }))}
          placeholder="Not assigned"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`status-${issue.id}`}>Status</Label>
        <OptionSelect
          id={`status-${issue.id}`}
          value={status}
          onChange={(value) => setStatus(value as IssueStatus)}
          options={toOptions(STATUS_LABELS)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`note-${issue.id}`}>Update note (optional)</Label>
        <Textarea
          id={`note-${issue.id}`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="e.g. Electrician visited, part ordered."
          rows={2}
          maxLength={300}
        />
      </div>
      <Button onClick={handleStatusUpdate} disabled={isSaving}>
        {isSaving && <Loader2 className="animate-spin" aria-hidden="true" />}
        Update status
      </Button>
    </section>
  )
}
