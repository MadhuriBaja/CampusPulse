import { StatusBadge } from "@/components/issues/issue-badges"
import { formatDateTime } from "@/lib/format"
import type { StatusHistoryEntry } from "@/lib/types"

export function StatusTimeline({ history }: { history: StatusHistoryEntry[] }) {
  const entries = [...history].reverse()

  return (
    <section aria-labelledby="timeline-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <h2 id="timeline-title" className="text-lg font-semibold">
        Progress timeline
      </h2>
      <ol className="flex flex-col">
        {entries.map((entry, index) => (
          <li key={entry.id} className="relative flex gap-4 pb-6 last:pb-0">
            {index < entries.length - 1 && (
              <span className="absolute top-4 left-1.5 h-full w-px bg-border" aria-hidden="true" />
            )}
            <span
              className={`relative mt-1 size-3 shrink-0 rounded-full border-2 border-card ${index === 0 ? "bg-primary" : "bg-muted-foreground/40"}`}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={entry.status} />
                <time dateTime={entry.createdAt} className="text-xs text-muted-foreground">
                  {formatDateTime(entry.createdAt)}
                </time>
              </div>
              {entry.note && <p className="text-sm leading-relaxed">{entry.note}</p>}
              <p className="text-xs text-muted-foreground">by {entry.actor}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
