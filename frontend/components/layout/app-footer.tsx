import { appConfig } from "@/lib/config"

export function AppFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
        <p>CampusPulse · Smart Campus Issue Reporting and Management System</p>
        <p>
          Data source:{" "}
          <span className="font-medium text-foreground">
            {appConfig.useMockApi ? "Demo data (mock API)" : "GraphQL backend"}
          </span>
        </p>
      </div>
    </footer>
  )
}
