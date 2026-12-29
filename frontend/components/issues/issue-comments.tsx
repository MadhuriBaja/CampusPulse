"use client"

import { useState, type FormEvent, type KeyboardEvent } from "react"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"
import { useSession } from "@/components/providers/app-providers"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { refreshAllIssueData } from "@/hooks/use-issues"
import { addComment } from "@/lib/api/issue-service"
import { initials, timeAgo } from "@/lib/format"
import type { Issue } from "@/lib/types"
import { cn } from "@/lib/utils"

export function IssueComments({ issue }: { issue: Issue }) {
  const { user, role } = useSession()
  const [message, setMessage] = useState("")
  const [isSending, setIsSending] = useState(false)

  const submit = async () => {
    const text = message.trim()
    if (text.length < 2 || isSending) return
    setIsSending(true)
    try {
      await addComment({ issueId: issue.id, author: user.name, role, message: text })
      await refreshAllIssueData()
      setMessage("")
    } catch {
      toast.error("Could not post your comment.")
    } finally {
      setIsSending(false)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <section aria-labelledby="comments-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <h2 id="comments-title" className="text-lg font-semibold">
        Discussion <span className="text-muted-foreground">({issue.comments.length})</span>
      </h2>
      {issue.comments.length === 0 ? (
        <p className="text-sm text-muted-foreground">No comments yet. Add more details or ask for an update.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {issue.comments.map((comment) => (
            <li key={comment.id} className="flex gap-3">
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  comment.role === "ADMIN" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
                )}
                aria-hidden="true"
              >
                {initials(comment.author)}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold">{comment.author}</span>
                  {comment.role === "ADMIN" && (
                    <span className="rounded bg-accent px-1.5 py-0.5 text-xs font-medium text-accent-foreground">Staff</span>
                  )}
                  <span className="text-xs text-muted-foreground">{timeAgo(comment.createdAt)}</span>
                </p>
                <p className="text-sm leading-relaxed text-pretty">{comment.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 border-t pt-4">
        <label htmlFor="comment" className="sr-only">
          Add a comment
        </label>
        <Textarea
          id="comment"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write a comment... (Enter to send, Shift+Enter for new line)"
          rows={2}
          maxLength={500}
        />
        <Button type="submit" size="sm" className="self-end" disabled={isSending || message.trim().length < 2}>
          {isSending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          Post comment
        </Button>
      </form>
    </section>
  )
}
