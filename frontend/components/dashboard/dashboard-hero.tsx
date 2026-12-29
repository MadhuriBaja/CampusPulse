"use client"

import Link from "next/link"
import { ArrowRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSession } from "@/components/providers/app-providers"

export function DashboardHero() {
  const { user, role } = useSession()
  const firstName = user.name.replace(/^Dr\.\s*/, "").split(" ")[0]

  return (
    <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="text-sm font-medium text-primary">Welcome back, {firstName}</p>
        <h1 className="text-4xl leading-tight font-bold text-balance md:text-5xl">
          See a problem on campus? Report it in under a minute.
        </h1>
        <p className="leading-relaxed text-pretty text-muted-foreground">
          {role === "ADMIN"
            ? "Monitor every open issue across campus, assign maintenance staff and keep students informed as work progresses."
            : "Broken projector, leaking tap or patchy Wi-Fi — CampusPulse routes it to the right team and keeps you updated until it is fixed."}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" className="h-11 px-5" nativeButton={false} render={<Link href="/report" />}>
          <Plus aria-hidden="true" />
          Report an issue
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-11 bg-card px-5"
          nativeButton={false} render={<Link href={role === "ADMIN" ? "/admin" : "/issues"} />}
        >
          {role === "ADMIN" ? "Open admin console" : "Browse issues"}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
