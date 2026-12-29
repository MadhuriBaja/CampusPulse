"use client"

import { Search, X } from "lucide-react"
import { OptionSelect } from "@/components/common/option-select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BUILDINGS, CATEGORY_LABELS, PRIORITY_LABELS, SORT_LABELS, STATUS_LABELS, toOptions } from "@/lib/constants"
import type { IssueFilter } from "@/lib/types"

const withAll = (label: string, options: { value: string; label: string }[]) => [
  { value: "ALL", label },
  ...options,
]

export const DEFAULT_FILTER: Required<IssueFilter> = {
  search: "",
  status: "ALL",
  category: "ALL",
  priority: "ALL",
  building: "ALL",
  sort: "NEWEST",
}

interface IssueFiltersProps {
  filter: Required<IssueFilter>
  onChange: (filter: Required<IssueFilter>) => void
}

export function IssueFilters({ filter, onChange }: IssueFiltersProps) {
  const set = (key: keyof IssueFilter, value: string) => onChange({ ...filter, [key]: value } as Required<IssueFilter>)
  const hasFilters =
    filter.search !== "" ||
    filter.status !== "ALL" ||
    filter.category !== "ALL" ||
    filter.priority !== "ALL" ||
    filter.building !== "ALL"

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={filter.search}
          onChange={(event) => set("search", event.target.value)}
          placeholder="Search by title, description, ticket or room..."
          aria-label="Search issues"
          className="h-10 pl-9"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <OptionSelect
          ariaLabel="Filter by status"
          value={filter.status}
          onChange={(value) => set("status", value)}
          options={withAll("All statuses", toOptions(STATUS_LABELS))}
        />
        <OptionSelect
          ariaLabel="Filter by category"
          value={filter.category}
          onChange={(value) => set("category", value)}
          options={withAll("All categories", toOptions(CATEGORY_LABELS))}
        />
        <OptionSelect
          ariaLabel="Filter by priority"
          value={filter.priority}
          onChange={(value) => set("priority", value)}
          options={withAll("All priorities", toOptions(PRIORITY_LABELS))}
        />
        <OptionSelect
          ariaLabel="Filter by building"
          value={filter.building}
          onChange={(value) => set("building", value)}
          options={withAll("All buildings", BUILDINGS.map((b) => ({ value: b, label: b })))}
        />
        <OptionSelect
          ariaLabel="Sort issues"
          value={filter.sort}
          onChange={(value) => set("sort", value)}
          options={toOptions(SORT_LABELS)}
          className="col-span-2 md:col-span-1"
        />
      </div>
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="w-fit"
          onClick={() => onChange({ ...DEFAULT_FILTER, sort: filter.sort })}
        >
          <X aria-hidden="true" />
          Clear filters
        </Button>
      )}
    </div>
  )
}
