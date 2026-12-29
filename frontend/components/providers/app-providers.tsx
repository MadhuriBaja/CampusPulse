"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { Toaster } from "@/components/ui/sonner"
import { refreshAllIssueData } from "@/hooks/use-issues"
import { subscribeToIssueEvents } from "@/lib/api/issue-service"
import { DEMO_USERS } from "@/lib/constants"
import type { UserRole } from "@/lib/types"

interface SessionContextValue {
  role: UserRole
  setRole: (role: UserRole) => void
  user: { name: string; email: string; subtitle: string }
  liveStatus: "connecting" | "live" | "offline"
}

const SessionContext = createContext<SessionContextValue | null>(null)

// Demo session: the real backend would issue a JWT after login and the role
// would come from the token instead of this toggle.
export function AppProviders({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("STUDENT")
  const [liveStatus, setLiveStatus] = useState<SessionContextValue["liveStatus"]>("connecting")

  useEffect(() => {
    const unsubscribe = subscribeToIssueEvents(
      () => {
        setLiveStatus("live")
        refreshAllIssueData()
      },
      () => setLiveStatus("offline"),
    )
    setLiveStatus("live")
    return unsubscribe
  }, [])

  const value = useMemo(
    () => ({ role, setRole, user: DEMO_USERS[role], liveStatus }),
    [role, liveStatus],
  )

  return (
    <SessionContext.Provider value={value}>
      {children}
      <Toaster position="bottom-right" theme="light" richColors={false} />
    </SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) throw new Error("useSession must be used inside AppProviders")
  return context
}
