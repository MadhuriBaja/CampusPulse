export type IssueStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED"

export type IssuePriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"

export type IssueCategory =
  | "ELECTRICAL"
  | "PLUMBING"
  | "IT_NETWORK"
  | "FURNITURE"
  | "CLEANLINESS"
  | "SAFETY"
  | "INFRASTRUCTURE"
  | "OTHER"

export type UserRole = "STUDENT" | "ADMIN"

export interface IssueComment {
  id: string
  author: string
  role: UserRole
  message: string
  createdAt: string
}

export interface StatusHistoryEntry {
  id: string
  status: IssueStatus
  note: string
  actor: string
  createdAt: string
}

export interface Issue {
  id: string
  ticketNo: string
  title: string
  description: string
  category: IssueCategory
  priority: IssuePriority
  status: IssueStatus
  building: string
  location: string
  reporterName: string
  reporterEmail: string
  isAnonymous: boolean
  imageUrl: string | null
  assignedTo: string | null
  upvotes: number
  createdAt: string
  updatedAt: string
  comments: IssueComment[]
  history: StatusHistoryEntry[]
}

export type IssueSort = "NEWEST" | "OLDEST" | "UPVOTES" | "PRIORITY"

export interface IssueFilter {
  search?: string
  status?: IssueStatus | "ALL"
  category?: IssueCategory | "ALL"
  priority?: IssuePriority | "ALL"
  building?: string | "ALL"
  sort?: IssueSort
}

export interface CreateIssueInput {
  title: string
  description: string
  category: IssueCategory
  priority: IssuePriority
  building: string
  location: string
  reporterName: string
  reporterEmail: string
  isAnonymous: boolean
  imageUrl: string | null
}

export interface UpdateStatusInput {
  issueId: string
  status: IssueStatus
  note: string
  actor: string
}

export interface AddCommentInput {
  issueId: string
  author: string
  role: UserRole
  message: string
}

export interface DashboardStats {
  total: number
  open: number
  inProgress: number
  resolved: number
  closed: number
  avgResolutionHours: number
  byCategory: { category: IssueCategory; count: number }[]
  byBuilding: { building: string; open: number; total: number }[]
}

export type IssueEventType =
  | "ISSUE_CREATED"
  | "STATUS_CHANGED"
  | "ISSUE_ASSIGNED"
  | "COMMENT_ADDED"
  | "ISSUE_UPVOTED"

export interface IssueEvent {
  id: string
  type: IssueEventType
  issueId: string
  ticketNo: string
  title: string
  message: string
  createdAt: string
}
