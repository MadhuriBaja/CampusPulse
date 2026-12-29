import type { IssueCategory, IssuePriority, IssueSort, IssueStatus } from "@/lib/types"

export const STATUS_LABELS: Record<IssueStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In progress",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
}

export const STATUS_ORDER: IssueStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]

export const PRIORITY_LABELS: Record<IssuePriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  CRITICAL: "Critical",
}

export const PRIORITY_RANK: Record<IssuePriority, number> = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
  CRITICAL: 4,
}

export const CATEGORY_LABELS: Record<IssueCategory, string> = {
  ELECTRICAL: "Electrical",
  PLUMBING: "Plumbing & Water",
  IT_NETWORK: "IT & Network",
  FURNITURE: "Furniture",
  CLEANLINESS: "Cleanliness",
  SAFETY: "Safety & Security",
  INFRASTRUCTURE: "Infrastructure",
  OTHER: "Other",
}

export const SORT_LABELS: Record<IssueSort, string> = {
  NEWEST: "Newest first",
  OLDEST: "Oldest first",
  UPVOTES: "Most upvoted",
  PRIORITY: "Highest priority",
}

export const BUILDINGS = [
  "Main Block",
  "CSE Block",
  "ECE Block",
  "Mechanical Block",
  "Library",
  "Admin Block",
  "Auditorium",
  "Cafeteria",
  "Boys Hostel H1",
  "Girls Hostel H2",
  "Sports Complex",
  "Parking Area",
]

export const MAINTENANCE_STAFF = [
  "Ravi Kumar · IT Services",
  "Suresh Patil · Electrical",
  "Meena Iyer · Housekeeping",
  "Arjun Singh · Plumbing",
  "Kavita Nair · Civil Works",
  "Imran Sheikh · Security",
]

export const DEMO_USERS = {
  STUDENT: {
    name: "Madhuri",
    email: "madhuri@campus.edu",
    subtitle: "B.Tech CSE · 4th Year",
  },
  ADMIN: {
    name: "Dr. Prakash Rao",
    email: "facility.admin@campus.edu",
    subtitle: "Facility Administrator",
  },
} as const

export function toOptions<T extends string>(labels: Record<T, string>) {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))
}
