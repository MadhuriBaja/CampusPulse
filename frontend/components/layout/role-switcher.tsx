"use client"

import { useSession } from "@/components/providers/app-providers"
import { initials } from "@/lib/format"
import type { UserRole } from "@/lib/types"
import { cn } from "@/lib/utils"

const ROLES: { value: UserRole; label: string }[] = [
  { value: "STUDENT", label: "Student" },
  { value: "ADMIN", label: "Admin" },
]

export function RoleSwitcher() {
  const { role, setRole, user } = useSession()

  return (
    <div className="flex items-center gap-3">
      <div role="group" aria-label="Demo role" className="flex rounded-lg bg-muted p-0.5">
        {ROLES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setRole(item.value)}
            aria-pressed={role === item.value}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors",
              role === item.value && "bg-card text-foreground shadow-sm",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="hidden items-center gap-2 lg:flex">
        <span
          className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground"
          aria-hidden="true"
        >
          {initials(user.name)}
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-medium">{user.name}</span>
          <span className="text-xs text-muted-foreground">{user.subtitle}</span>
        </div>
      </div>
    </div>
  )
}
