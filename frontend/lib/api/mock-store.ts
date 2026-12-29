// In-memory demo backend. It mirrors the GraphQL operations so it can be
// swapped for the real FastAPI backend by setting NEXT_PUBLIC_USE_MOCK_API=false.
// Data resets when the page is reloaded.

import { MAINTENANCE_STAFF, PRIORITY_RANK, STATUS_LABELS } from "@/lib/constants"
import type {
  AddCommentInput,
  CreateIssueInput,
  DashboardStats,
  Issue,
  IssueCategory,
  IssueEvent,
  IssueEventType,
  IssueFilter,
  IssuePriority,
  IssueStatus,
  UpdateStatusInput,
} from "@/lib/types"

const HOUR = 60 * 60 * 1000
const hoursAgo = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString()
const makeId = () => Math.random().toString(36).slice(2, 10)

interface Seed {
  title: string
  description: string
  category: IssueCategory
  priority: IssuePriority
  status: IssueStatus
  building: string
  location: string
  reporterName: string
  ageHours: number
  upvotes: number
  assignedTo?: string
}

const SEEDS: Seed[] = [
  {
    title: "Projector not displaying in CSE Lab 3",
    description:
      "The ceiling projector turns on but shows 'No Signal' for every HDMI laptop. Two practical sessions were affected today.",
    category: "IT_NETWORK",
    priority: "HIGH",
    status: "IN_PROGRESS",
    building: "CSE Block",
    location: "Lab 3, 2nd floor",
    reporterName: "Rohit Verma",
    ageHours: 5,
    upvotes: 12,
    assignedTo: MAINTENANCE_STAFF[0],
  },
  {
    title: "Water leaking from ceiling in reading hall",
    description:
      "Water is dripping near the window-side tables. Books on the rack below are at risk. A bucket has been placed temporarily.",
    category: "PLUMBING",
    priority: "HIGH",
    status: "OPEN",
    building: "Library",
    location: "Ground floor reading hall",
    reporterName: "Sneha Kulkarni",
    ageHours: 3,
    upvotes: 18,
  },
  {
    title: "Wi-Fi keeps disconnecting in hostel Block B",
    description:
      "Campus Wi-Fi drops every 10–15 minutes on all floors of Block B since Monday, making online submissions very difficult.",
    category: "IT_NETWORK",
    priority: "CRITICAL",
    status: "IN_PROGRESS",
    building: "Boys Hostel H1",
    location: "Block B, all floors",
    reporterName: "Karthik Reddy",
    ageHours: 26,
    upvotes: 41,
    assignedTo: MAINTENANCE_STAFF[0],
  },
  {
    title: "Broken benches in classroom A-204",
    description: "Three benches in the last row have loose planks and one has a sharp exposed nail.",
    category: "FURNITURE",
    priority: "MEDIUM",
    status: "OPEN",
    building: "Main Block",
    location: "Room A-204",
    reporterName: "Priya Menon",
    ageHours: 50,
    upvotes: 7,
  },
  {
    title: "Street lights off near north gate parking",
    description: "The entire stretch of lights near the north gate parking is off after 7 PM. It feels unsafe walking back.",
    category: "SAFETY",
    priority: "HIGH",
    status: "RESOLVED",
    building: "Parking Area",
    location: "North gate parking",
    reporterName: "Aisha Khan",
    ageHours: 96,
    upvotes: 22,
    assignedTo: MAINTENANCE_STAFF[1],
  },
  {
    title: "Cafeteria wash area needs cleaning",
    description: "Wash basins are clogged and the floor stays wet and slippery during lunch hours.",
    category: "CLEANLINESS",
    priority: "MEDIUM",
    status: "RESOLVED",
    building: "Cafeteria",
    location: "Hand-wash area",
    reporterName: "Vikram Joshi",
    ageHours: 72,
    upvotes: 15,
    assignedTo: MAINTENANCE_STAFF[2],
  },
  {
    title: "Ceiling fan making loud noise in seminar hall",
    description: "Fan number 4 wobbles and makes a grinding sound at high speed. It is distracting during talks.",
    category: "ELECTRICAL",
    priority: "LOW",
    status: "OPEN",
    building: "ECE Block",
    location: "Seminar Hall",
    reporterName: "Neha Gupta",
    ageHours: 8,
    upvotes: 4,
  },
  {
    title: "Lift stops between floors in Admin Block",
    description: "The lift got stuck between the 1st and 2nd floor twice this week. Staff had to manually open the door.",
    category: "INFRASTRUCTURE",
    priority: "CRITICAL",
    status: "IN_PROGRESS",
    building: "Admin Block",
    location: "Main lift",
    reporterName: "Rahul Desai",
    ageHours: 30,
    upvotes: 27,
    assignedTo: MAINTENANCE_STAFF[4],
  },
  {
    title: "Drinking water cooler not cooling",
    description: "The water cooler outside the workshop gives warm water. Students are buying bottled water instead.",
    category: "ELECTRICAL",
    priority: "MEDIUM",
    status: "OPEN",
    building: "Mechanical Block",
    location: "Workshop corridor",
    reporterName: "Aditya Rao",
    ageHours: 14,
    upvotes: 9,
  },
  {
    title: "Washroom tap broken on 2nd floor",
    description: "The tap handle came off and water flows continuously.",
    category: "PLUMBING",
    priority: "MEDIUM",
    status: "CLOSED",
    building: "Girls Hostel H2",
    location: "2nd floor washroom",
    reporterName: "Divya Pillai",
    ageHours: 200,
    upvotes: 6,
    assignedTo: MAINTENANCE_STAFF[3],
  },
  {
    title: "Cracks on basketball court surface",
    description: "Large cracks near the free-throw line have caused two players to twist their ankles.",
    category: "INFRASTRUCTURE",
    priority: "LOW",
    status: "OPEN",
    building: "Sports Complex",
    location: "Outdoor basketball court",
    reporterName: "Sameer Ali",
    ageHours: 120,
    upvotes: 11,
  },
  {
    title: "MATLAB missing on lab computers",
    description: "Systems 15–30 in the DSP lab do not have MATLAB installed, which is needed for this week's lab.",
    category: "IT_NETWORK",
    priority: "MEDIUM",
    status: "RESOLVED",
    building: "ECE Block",
    location: "DSP Lab",
    reporterName: "Pooja Bhat",
    ageHours: 150,
    upvotes: 13,
    assignedTo: MAINTENANCE_STAFF[0],
  },
  {
    title: "Auditorium speakers crackling",
    description: "The left speaker crackles loudly whenever the mic volume is raised. Fest rehearsals start this week.",
    category: "ELECTRICAL",
    priority: "HIGH",
    status: "OPEN",
    building: "Auditorium",
    location: "Main stage",
    reporterName: "Tanvi Shah",
    ageHours: 2,
    upvotes: 5,
  },
  {
    title: "Stray dogs near hostel gate at night",
    description: "A group of stray dogs chase students near the hostel gate after 9 PM.",
    category: "SAFETY",
    priority: "HIGH",
    status: "IN_PROGRESS",
    building: "Boys Hostel H1",
    location: "Main gate",
    reporterName: "Nikhil Jain",
    ageHours: 40,
    upvotes: 19,
    assignedTo: MAINTENANCE_STAFF[5],
  },
]

let ticketCounter = 1040
const issues: Issue[] = []
let activity: IssueEvent[] = []
const listeners = new Set<(event: IssueEvent) => void>()

function buildSeedIssue(seed: Seed): Issue {
  ticketCounter += 1
  const id = makeId()
  const createdAt = hoursAgo(seed.ageHours)
  const history: Issue["history"] = [
    { id: makeId(), status: "OPEN", note: "Issue reported", actor: seed.reporterName, createdAt },
  ]
  const steps: IssueStatus[] = ["IN_PROGRESS", "RESOLVED", "CLOSED"]
  const reached = steps.slice(0, steps.indexOf(seed.status) + 1)
  reached.forEach((status, index) => {
    const notes: Record<string, string> = {
      IN_PROGRESS: `Assigned to ${seed.assignedTo ?? "maintenance team"}`,
      RESOLVED: "Work completed and verified on site",
      CLOSED: "Closed after reporter confirmation",
    }
    history.push({
      id: makeId(),
      status,
      note: notes[status],
      actor: "Facility Admin",
      createdAt: hoursAgo(seed.ageHours * (1 - (index + 1) / (reached.length + 1))),
    })
  })

  return {
    id,
    ticketNo: `CP-${ticketCounter}`,
    title: seed.title,
    description: seed.description,
    category: seed.category,
    priority: seed.priority,
    status: seed.status,
    building: seed.building,
    location: seed.location,
    reporterName: seed.reporterName,
    reporterEmail: `${seed.reporterName.toLowerCase().replace(/\s+/g, ".")}@campus.edu`,
    isAnonymous: false,
    imageUrl: null,
    assignedTo: seed.assignedTo ?? null,
    upvotes: seed.upvotes,
    createdAt,
    updatedAt: history[history.length - 1].createdAt,
    comments:
      seed.status === "IN_PROGRESS"
        ? [
            {
              id: makeId(),
              author: "Facility Admin",
              role: "ADMIN",
              message: "Technician has inspected the problem. Parts have been requested.",
              createdAt: history[history.length - 1].createdAt,
            },
          ]
        : [],
    history,
  }
}

function seedStore() {
  SEEDS.forEach((seed) => issues.push(buildSeedIssue(seed)))
  activity = issues
    .flatMap((issue) =>
      issue.history.map<IssueEvent>((entry) => ({
        id: makeId(),
        type: entry.status === "OPEN" ? "ISSUE_CREATED" : "STATUS_CHANGED",
        issueId: issue.id,
        ticketNo: issue.ticketNo,
        title: issue.title,
        message:
          entry.status === "OPEN"
            ? `New issue reported at ${issue.building}`
            : `Status changed to ${STATUS_LABELS[entry.status]}`,
        createdAt: entry.createdAt,
      })),
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 30)
}

seedStore()

// ---------- helpers ----------

const clone = <T,>(value: T): T => structuredClone(value)
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

function findIssue(id: string): Issue {
  const issue = issues.find((item) => item.id === id)
  if (!issue) throw new Error("Issue not found")
  return issue
}

function emit(type: IssueEventType, issue: Issue, message: string) {
  const event: IssueEvent = {
    id: makeId(),
    type,
    issueId: issue.id,
    ticketNo: issue.ticketNo,
    title: issue.title,
    message,
    createdAt: new Date().toISOString(),
  }
  activity = [event, ...activity].slice(0, 30)
  listeners.forEach((listener) => listener(clone(event)))
}

// ---------- queries ----------

export async function listIssues(filter: IssueFilter = {}): Promise<Issue[]> {
  await delay()
  const search = filter.search?.trim().toLowerCase()
  const result = issues.filter((issue) => {
    if (filter.status && filter.status !== "ALL" && issue.status !== filter.status) return false
    if (filter.category && filter.category !== "ALL" && issue.category !== filter.category) return false
    if (filter.priority && filter.priority !== "ALL" && issue.priority !== filter.priority) return false
    if (filter.building && filter.building !== "ALL" && issue.building !== filter.building) return false
    if (search) {
      const haystack = [issue.title, issue.description, issue.location, issue.building, issue.ticketNo]
        .join(" ")
        .toLowerCase()
      if (!haystack.includes(search)) return false
    }
    return true
  })

  const sort = filter.sort ?? "NEWEST"
  result.sort((a, b) => {
    if (sort === "OLDEST") return a.createdAt.localeCompare(b.createdAt)
    if (sort === "UPVOTES") return b.upvotes - a.upvotes
    if (sort === "PRIORITY") return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
    return b.createdAt.localeCompare(a.createdAt)
  })
  return clone(result)
}

export async function getIssue(id: string): Promise<Issue | null> {
  await delay(150)
  const issue = issues.find((item) => item.id === id)
  return issue ? clone(issue) : null
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await delay(200)
  const count = (status: IssueStatus) => issues.filter((issue) => issue.status === status).length

  const resolutionHours = issues
    .map((issue) => {
      const resolved = issue.history.find((entry) => entry.status === "RESOLVED")
      if (!resolved) return null
      return (new Date(resolved.createdAt).getTime() - new Date(issue.createdAt).getTime()) / HOUR
    })
    .filter((value): value is number => value !== null)

  const categoryCounts = new Map<IssueCategory, number>()
  const buildingCounts = new Map<string, { open: number; total: number }>()
  issues.forEach((issue) => {
    categoryCounts.set(issue.category, (categoryCounts.get(issue.category) ?? 0) + 1)
    const entry = buildingCounts.get(issue.building) ?? { open: 0, total: 0 }
    entry.total += 1
    if (issue.status === "OPEN" || issue.status === "IN_PROGRESS") entry.open += 1
    buildingCounts.set(issue.building, entry)
  })

  return {
    total: issues.length,
    open: count("OPEN"),
    inProgress: count("IN_PROGRESS"),
    resolved: count("RESOLVED"),
    closed: count("CLOSED"),
    avgResolutionHours: resolutionHours.length
      ? Math.round(resolutionHours.reduce((sum, value) => sum + value, 0) / resolutionHours.length)
      : 0,
    byCategory: [...categoryCounts.entries()]
      .map(([category, value]) => ({ category, count: value }))
      .sort((a, b) => b.count - a.count),
    byBuilding: [...buildingCounts.entries()].map(([building, value]) => ({ building, ...value })),
  }
}

export async function getRecentActivity(limit = 10): Promise<IssueEvent[]> {
  await delay(150)
  return clone(activity.slice(0, limit))
}

// ---------- mutations ----------

export async function createIssue(input: CreateIssueInput): Promise<Issue> {
  await delay(500)
  ticketCounter += 1
  const now = new Date().toISOString()
  const reporter = input.isAnonymous ? "Anonymous" : input.reporterName
  const issue: Issue = {
    ...input,
    id: makeId(),
    ticketNo: `CP-${ticketCounter}`,
    status: "OPEN",
    assignedTo: null,
    upvotes: 0,
    createdAt: now,
    updatedAt: now,
    comments: [],
    history: [{ id: makeId(), status: "OPEN", note: "Issue reported", actor: reporter, createdAt: now }],
  }
  issues.unshift(issue)
  emit("ISSUE_CREATED", issue, `New issue reported at ${issue.building}`)
  return clone(issue)
}

export async function updateIssueStatus(input: UpdateStatusInput): Promise<Issue> {
  await delay(300)
  const issue = findIssue(input.issueId)
  const now = new Date().toISOString()
  issue.status = input.status
  issue.updatedAt = now
  issue.history.push({
    id: makeId(),
    status: input.status,
    note: input.note || `Marked as ${STATUS_LABELS[input.status]}`,
    actor: input.actor,
    createdAt: now,
  })
  emit("STATUS_CHANGED", issue, `Status changed to ${STATUS_LABELS[input.status]}`)
  return clone(issue)
}

export async function assignIssue(issueId: string, assignee: string): Promise<Issue> {
  await delay(300)
  const issue = findIssue(issueId)
  issue.assignedTo = assignee
  issue.updatedAt = new Date().toISOString()
  emit("ISSUE_ASSIGNED", issue, `Assigned to ${assignee}`)
  return clone(issue)
}

export async function addComment(input: AddCommentInput): Promise<Issue> {
  await delay(250)
  const issue = findIssue(input.issueId)
  const now = new Date().toISOString()
  issue.comments.push({ id: makeId(), author: input.author, role: input.role, message: input.message, createdAt: now })
  issue.updatedAt = now
  emit("COMMENT_ADDED", issue, `${input.author} added a comment`)
  return clone(issue)
}

export async function upvoteIssue(issueId: string): Promise<Issue> {
  await delay(150)
  const issue = findIssue(issueId)
  issue.upvotes += 1
  emit("ISSUE_UPVOTED", issue, `Upvoted · ${issue.upvotes} students affected`)
  return clone(issue)
}

// ---------- subscriptions ----------

let simulationTimer: ReturnType<typeof setInterval> | null = null

// Simulates other students and staff acting on the platform so the
// real-time features are visible during a demo.
function simulateCampusActivity() {
  const active = issues.filter((issue) => issue.status === "OPEN" || issue.status === "IN_PROGRESS")
  if (!active.length) return
  const issue = active[Math.floor(Math.random() * active.length)]

  if (issue.status === "OPEN" && Math.random() < 0.3) {
    const staff = MAINTENANCE_STAFF[Math.floor(Math.random() * MAINTENANCE_STAFF.length)]
    issue.assignedTo = staff
    issue.status = "IN_PROGRESS"
    issue.updatedAt = new Date().toISOString()
    issue.history.push({
      id: makeId(),
      status: "IN_PROGRESS",
      note: `Assigned to ${staff}`,
      actor: "Facility Admin",
      createdAt: issue.updatedAt,
    })
    emit("STATUS_CHANGED", issue, "Status changed to In progress")
    return
  }

  issue.upvotes += 1
  emit("ISSUE_UPVOTED", issue, `Upvoted · ${issue.upvotes} students affected`)
}

export function subscribeToIssueEvents(listener: (event: IssueEvent) => void): () => void {
  listeners.add(listener)
  if (!simulationTimer) {
    simulationTimer = setInterval(simulateCampusActivity, 20000)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && simulationTimer) {
      clearInterval(simulationTimer)
      simulationTimer = null
    }
  }
}
