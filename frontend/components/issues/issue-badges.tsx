import {
  Armchair,
  CheckCircle2,
  Circle,
  CircleDot,
  Droplets,
  Archive,
  HelpCircle,
  Building2,
  ShieldAlert,
  Sparkles,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { CATEGORY_LABELS, PRIORITY_LABELS, STATUS_LABELS } from "@/lib/constants"
import type { IssueCategory, IssuePriority, IssueStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

const STATUS_STYLES: Record<IssueStatus, { className: string; icon: LucideIcon }> = {
  OPEN: { className: "bg-signal/20 text-signal-foreground", icon: Circle },
  IN_PROGRESS: { className: "bg-accent text-accent-foreground", icon: CircleDot },
  RESOLVED: { className: "bg-primary text-primary-foreground", icon: CheckCircle2 },
  CLOSED: { className: "bg-muted text-muted-foreground", icon: Archive },
}

export function StatusBadge({ status, className }: { status: IssueStatus; className?: string }) {
  const { className: styles, icon: Icon } = STATUS_STYLES[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        styles,
        className,
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  )
}

const PRIORITY_BARS: Record<IssuePriority, number> = { LOW: 1, MEDIUM: 2, HIGH: 3, CRITICAL: 4 }

export function PriorityBadge({ priority }: { priority: IssuePriority }) {
  const level = PRIORITY_BARS[priority]
  const isCritical = priority === "CRITICAL"
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium",
        isCritical ? "text-destructive" : "text-muted-foreground",
      )}
    >
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => (
          <span
            key={bar}
            className={cn(
              "w-1 rounded-sm",
              bar <= level ? (isCritical ? "bg-destructive" : "bg-foreground/70") : "bg-border",
            )}
            style={{ height: `${4 + bar * 2}px` }}
          />
        ))}
      </span>
      {PRIORITY_LABELS[priority]}
    </span>
  )
}

export const CATEGORY_ICONS: Record<IssueCategory, LucideIcon> = {
  ELECTRICAL: Zap,
  PLUMBING: Droplets,
  IT_NETWORK: Wifi,
  FURNITURE: Armchair,
  CLEANLINESS: Sparkles,
  SAFETY: ShieldAlert,
  INFRASTRUCTURE: Building2,
  OTHER: HelpCircle,
}

export function CategoryTag({ category }: { category: IssueCategory }) {
  const Icon = CATEGORY_ICONS[category]
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
      <Icon className="size-3.5" aria-hidden="true" />
      {CATEGORY_LABELS[category]}
    </span>
  )
}
