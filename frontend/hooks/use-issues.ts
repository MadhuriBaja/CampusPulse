"use client"

import useSWR, { mutate } from "swr"
import * as issueService from "@/lib/api/issue-service"
import type { IssueFilter } from "@/lib/types"

export function useIssues(filter: IssueFilter = {}) {
  return useSWR(["issues", filter], () => issueService.getIssues(filter), {
    keepPreviousData: true,
  })
}

export function useIssue(id: string | undefined) {
  return useSWR(id ? ["issue", id] : null, () => issueService.getIssue(id as string))
}

export function useDashboardStats() {
  return useSWR(["dashboard-stats"], () => issueService.getDashboardStats())
}

export function useRecentActivity(limit = 8) {
  return useSWR(["recent-activity", limit], () => issueService.getRecentActivity(limit))
}

// After any mutation or live event, refetch every cached query.
export function refreshAllIssueData() {
  return mutate(() => true)
}
