// GraphQL documents for the FastAPI + Strawberry backend.
// Strawberry converts snake_case Python fields to camelCase by default,
// so these field names match a typical Strawberry schema.

const ISSUE_FIELDS = /* GraphQL */ `
  fragment IssueFields on Issue {
    id
    ticketNo
    title
    description
    category
    priority
    status
    building
    location
    reporterName
    reporterEmail
    isAnonymous
    imageUrl
    assignedTo
    upvotes
    createdAt
    updatedAt
    comments {
      id
      author
      role
      message
      createdAt
    }
    history {
      id
      status
      note
      actor
      createdAt
    }
  }
`

const EVENT_FIELDS = /* GraphQL */ `
  fragment IssueEventFields on IssueEvent {
    id
    type
    issueId
    ticketNo
    title
    message
    createdAt
  }
`

// ---------- Queries ----------

export const GET_ISSUES = /* GraphQL */ `
  ${ISSUE_FIELDS}
  query GetIssues($filter: IssueFilterInput) {
    issues(filter: $filter) {
      ...IssueFields
    }
  }
`

export const GET_ISSUE = /* GraphQL */ `
  ${ISSUE_FIELDS}
  query GetIssue($id: ID!) {
    issue(id: $id) {
      ...IssueFields
    }
  }
`

// Served by Elasticsearch on the backend.
export const SEARCH_ISSUES = /* GraphQL */ `
  ${ISSUE_FIELDS}
  query SearchIssues($query: String!, $filter: IssueFilterInput) {
    searchIssues(query: $query, filter: $filter) {
      ...IssueFields
    }
  }
`

// Typically cached in Redis on the backend.
export const GET_DASHBOARD_STATS = /* GraphQL */ `
  query GetDashboardStats {
    dashboardStats {
      total
      open
      inProgress
      resolved
      closed
      avgResolutionHours
      byCategory {
        category
        count
      }
      byBuilding {
        building
        open
        total
      }
    }
  }
`

export const GET_RECENT_ACTIVITY = /* GraphQL */ `
  ${EVENT_FIELDS}
  query GetRecentActivity($limit: Int!) {
    recentActivity(limit: $limit) {
      ...IssueEventFields
    }
  }
`

// ---------- Mutations ----------

export const CREATE_ISSUE = /* GraphQL */ `
  ${ISSUE_FIELDS}
  mutation CreateIssue($input: CreateIssueInput!) {
    createIssue(input: $input) {
      ...IssueFields
    }
  }
`

export const UPDATE_ISSUE_STATUS = /* GraphQL */ `
  ${ISSUE_FIELDS}
  mutation UpdateIssueStatus($input: UpdateStatusInput!) {
    updateIssueStatus(input: $input) {
      ...IssueFields
    }
  }
`

export const ASSIGN_ISSUE = /* GraphQL */ `
  ${ISSUE_FIELDS}
  mutation AssignIssue($issueId: ID!, $assignee: String!) {
    assignIssue(issueId: $issueId, assignee: $assignee) {
      ...IssueFields
    }
  }
`

export const ADD_COMMENT = /* GraphQL */ `
  ${ISSUE_FIELDS}
  mutation AddComment($input: AddCommentInput!) {
    addComment(input: $input) {
      ...IssueFields
    }
  }
`

export const UPVOTE_ISSUE = /* GraphQL */ `
  ${ISSUE_FIELDS}
  mutation UpvoteIssue($issueId: ID!) {
    upvoteIssue(issueId: $issueId) {
      ...IssueFields
    }
  }
`

// ---------- Subscriptions ----------
// Backend flow: mutation -> Kafka topic -> consumer -> Redis Pub/Sub -> Strawberry subscription.

export const ISSUE_EVENTS_SUBSCRIPTION = /* GraphQL */ `
  ${EVENT_FIELDS}
  subscription OnIssueEvent {
    issueEvents {
      ...IssueEventFields
    }
  }
`
