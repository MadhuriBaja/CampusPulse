// Single entry point the UI uses for data. Each function either calls the
// in-memory demo store or the real GraphQL backend, based on NEXT_PUBLIC_USE_MOCK_API.

import { appConfig } from "@/lib/config"
import { graphqlRequest, graphqlSubscribe } from "@/lib/graphql/client"
import * as ops from "@/lib/graphql/operations"
import * as mock from "@/lib/api/mock-store"
import type {
  AddCommentInput,
  CreateIssueInput,
  DashboardStats,
  Issue,
  IssueEvent,
  IssueFilter,
  UpdateStatusInput,
} from "@/lib/types"

const useMock = appConfig.useMockApi

function toGraphQLFilter(filter: IssueFilter) {
  const clean = (value?: string) => (value && value !== "ALL" ? value : undefined)
  return {
    status: clean(filter.status),
    category: clean(filter.category),
    priority: clean(filter.priority),
    building: clean(filter.building),
    sort: filter.sort ?? "NEWEST",
  }
}

export async function getIssues(filter: IssueFilter = {}): Promise<Issue[]> {
  if (useMock) return mock.listIssues(filter)

  const search = filter.search?.trim()
  if (search) {
    const data = await graphqlRequest<{ searchIssues: Issue[] }>(ops.SEARCH_ISSUES, {
      query: search,
      filter: toGraphQLFilter(filter),
    })
    return data.searchIssues
  }
  const data = await graphqlRequest<{ issues: Issue[] }>(ops.GET_ISSUES, {
    filter: toGraphQLFilter(filter),
  })
  return data.issues
}

export async function getIssue(id: string): Promise<Issue | null> {
  if (useMock) return mock.getIssue(id)
  const data = await graphqlRequest<{ issue: Issue | null }>(ops.GET_ISSUE, { id })
  return data.issue
}

export async function getDashboardStats(): Promise<DashboardStats> {
  if (useMock) return mock.getDashboardStats()
  const data = await graphqlRequest<{ dashboardStats: DashboardStats }>(ops.GET_DASHBOARD_STATS)
  return data.dashboardStats
}

export async function getRecentActivity(limit = 10): Promise<IssueEvent[]> {
  if (useMock) return mock.getRecentActivity(limit)
  const data = await graphqlRequest<{ recentActivity: IssueEvent[] }>(ops.GET_RECENT_ACTIVITY, { limit })
  return data.recentActivity
}

export async function createIssue(input: CreateIssueInput): Promise<Issue> {
  if (useMock) return mock.createIssue(input)
  const data = await graphqlRequest<{ createIssue: Issue }>(ops.CREATE_ISSUE, { input })
  return data.createIssue
}

export async function updateIssueStatus(input: UpdateStatusInput): Promise<Issue> {
  if (useMock) return mock.updateIssueStatus(input)
  const data = await graphqlRequest<{ updateIssueStatus: Issue }>(ops.UPDATE_ISSUE_STATUS, { input })
  return data.updateIssueStatus
}

export async function assignIssue(issueId: string, assignee: string): Promise<Issue> {
  if (useMock) return mock.assignIssue(issueId, assignee)
  const data = await graphqlRequest<{ assignIssue: Issue }>(ops.ASSIGN_ISSUE, { issueId, assignee })
  return data.assignIssue
}

export async function addComment(input: AddCommentInput): Promise<Issue> {
  if (useMock) return mock.addComment(input)
  const data = await graphqlRequest<{ addComment: Issue }>(ops.ADD_COMMENT, { input })
  return data.addComment
}

export async function upvoteIssue(issueId: string): Promise<Issue> {
  if (useMock) return mock.upvoteIssue(issueId)
  const data = await graphqlRequest<{ upvoteIssue: Issue }>(ops.UPVOTE_ISSUE, { issueId })
  return data.upvoteIssue
}

export function subscribeToIssueEvents(
  onEvent: (event: IssueEvent) => void,
  onError?: (error: Error) => void,
): () => void {
  if (useMock) return mock.subscribeToIssueEvents(onEvent)
  return graphqlSubscribe<{ issueEvents: IssueEvent }>(
    ops.ISSUE_EVENTS_SUBSCRIPTION,
    (data) => onEvent(data.issueEvents),
    onError,
  )
}
