"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"
import type { TaskFilters } from "@/lib/api"

interface TaskFiltersProps {
  filters: TaskFilters
  onChange: (filters: TaskFilters) => void
}

export function TaskFiltersBar({ filters, onChange }: TaskFiltersProps) {
  const hasActiveFilters = filters.status || filters.priority || filters.assignee

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <Select
        value={filters.status ?? "all"}
        onValueChange={(v) => onChange({ ...filters, status: v === "all" ? undefined : v })}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="in-progress">In Progress</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.priority ?? "all"}
        onValueChange={(v) => onChange({ ...filters, priority: v === "all" ? undefined : v })}
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>

      <Input
        placeholder="Filter by assignee..."
        value={filters.assignee ?? ""}
        onChange={(e) => onChange({ ...filters, assignee: e.target.value || undefined })}
        className="w-[180px]"
      />

      <Select
        value={`${filters.sortBy ?? "createdAt"}-${filters.sortOrder ?? "desc"}`}
        onValueChange={(v) => {
          const [sortBy, sortOrder] = v.split("-")
          onChange({ ...filters, sortBy, sortOrder })
        }}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="createdAt-desc">Newest first</SelectItem>
          <SelectItem value="createdAt-asc">Oldest first</SelectItem>
          <SelectItem value="dueDate-asc">Due date ↑</SelectItem>
          <SelectItem value="dueDate-desc">Due date ↓</SelectItem>
          <SelectItem value="priority-desc">Priority ↓</SelectItem>
          <SelectItem value="priority-asc">Priority ↑</SelectItem>
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={() => onChange({ sortBy: "createdAt", sortOrder: "desc" })}>
          <X className="h-4 w-4 mr-1" /> Clear
        </Button>
      )}
    </div>
  )
}
