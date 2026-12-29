import type { Metadata } from "next"
import { AdminConsole } from "@/components/admin/admin-console"

export const metadata: Metadata = { title: "Admin console · CampusPulse" }

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <AdminConsole />
    </div>
  )
}
