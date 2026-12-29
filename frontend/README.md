# CampusPulse – Smart Campus Issue Reporting and Management System

Frontend for a B.Tech final-year project. Built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui and SWR.

The intended backend is **Python FastAPI + Strawberry GraphQL**, with PostgreSQL, Redis, Elasticsearch and Apache Kafka behind it. The browser only talks to the GraphQL API and never connects to Redis, Elasticsearch or Kafka directly.

## Features

- **Dashboard** – live stats, campus heatmap by building, category breakdown, trending issues and a live activity feed
- **Report issue** – validated form with category, priority, building, location, optional photo and anonymous reporting
- **All issues** – search, filter (status, category, priority, building) and sort, with upvotes
- **Issue detail** – description, photo, progress timeline, discussion comments and upvoting
- **Admin console** – work queue with inline staff assignment and status updates
- **Role switcher** – switch between Student and Admin views for demos

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_NAME` | Display name |
| `NEXT_PUBLIC_GRAPHQL_HTTP_URL` | GraphQL endpoint for queries and mutations |
| `NEXT_PUBLIC_GRAPHQL_WS_URL` | GraphQL WebSocket endpoint for subscriptions |
| `NEXT_PUBLIC_USE_MOCK_API` | `true` uses demo data, `false` calls the real backend |

## Project structure

```
app/                  Routes: /, /report, /issues, /issues/[id], /admin
components/
  admin/              Admin console and work queue table
  common/             Shared form controls
  dashboard/          Dashboard widgets
  issues/             Issue cards, filters, detail, comments, timeline
  layout/             Header, footer, role switcher, live indicator
  providers/          Session (role) provider and toaster
  report/             Report issue form
  ui/                 shadcn/ui components
hooks/use-issues.ts   SWR hooks for reading data
lib/
  api/issue-service.ts  Single API layer used by every component
  api/mock-store.ts     In-memory demo data and simulated live events
  graphql/operations.ts GraphQL queries, mutations and subscriptions
  graphql/client.ts     Minimal fetch-based GraphQL client
  config.ts             Reads environment variables
  constants.ts          Labels, buildings, staff lists
  types.ts              Shared TypeScript types
```

## Connecting the real backend

1. Run the FastAPI + Strawberry server and expose `/graphql`.
2. Set `NEXT_PUBLIC_USE_MOCK_API=false` and point the URLs at your server.
3. Make sure the schema matches the operations in `lib/graphql/operations.ts`.

Every component calls functions in `lib/api/issue-service.ts`, so no UI code needs to change. Each service function checks `config.useMockApi` and calls either the mock store or the GraphQL client.

### Backend operations

- **Queries:** `issues`, `issue`, `dashboardStats`, `searchIssues` (Elasticsearch on the server)
- **Mutations:** `createIssue`, `updateIssueStatus`, `assignIssue`, `addComment`, `upvoteIssue`
- **Subscriptions:** `issueEvents` (the server consumes Kafka events and pushes them over WebSocket)

Redis (caching, rate limiting) and Kafka (event streaming) stay on the server only.
