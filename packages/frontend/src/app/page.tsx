"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { TaskCard } from "@/components/tasks/task-card"
import { TaskForm } from "@/components/tasks/task-form"
import { TaskFiltersBar } from "@/components/tasks/task-filters"
import { StatsCards } from "@/components/tasks/stats-cards"
import { api, type Task, type TaskStats, type TaskFilters } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [stats, setStats] = useState<TaskStats | null>(null)
  const [filters, setFilters] = useState<TaskFilters>({ sortBy: "createdAt", sortOrder: "desc" })
  const [isLoading, setIsLoading] = useState(true)
  const [isStatsLoading, setIsStatsLoading] = useState(true)
  const [createOpen, setCreateOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const { toast } = useToast()

  const loadTasks = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await api.tasks.list(filters)
      setTasks(res.data)
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Failed to load tasks" })
    } finally {
      setIsLoading(false)
    }
  }, [filters, toast])

  const loadStats = useCallback(async () => {
    setIsStatsLoading(true)
    try {
      const res = await api.tasks.stats()
      setStats(res.data)
    } catch {
      // stats failure is non-critical
    } finally {
      setIsStatsLoading(false)
    }
  }, [])

  useEffect(() => { loadTasks() }, [loadTasks])
  useEffect(() => { loadStats() }, [loadStats])

  function refresh() {
    loadTasks()
    loadStats()
  }

  async function handleCreate(values: Partial<Task>) {
    setIsCreating(true)
    try {
      await api.tasks.create(values)
      toast({ title: "Task created" })
      setCreateOpen(false)
      refresh()
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: err instanceof Error ? err.message : "Failed to create task" })
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="container mx-auto py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Raccoon Tasker</h1>
            <p className="text-sm text-muted-foreground">Little paws, big tasks</p>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" /> New Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Task</DialogTitle>
              </DialogHeader>
              <TaskForm onSubmit={handleCreate} isLoading={isCreating} />
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="container mx-auto py-6 space-y-6">
        <section>
          <h2 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Overview</h2>
          <StatsCards stats={stats} isLoading={isStatsLoading} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tasks</h2>
            {!isLoading && <span className="text-sm text-muted-foreground">{tasks.length} task{tasks.length !== 1 ? "s" : ""}</span>}
          </div>

          <TaskFiltersBar filters={filters} onChange={(f) => setFilters(f)} />

          {isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-lg" />)}
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg font-medium">No tasks found</p>
              <p className="text-sm mt-1">Create a new task or adjust your filters.</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((task) => <TaskCard key={task.id} task={task} onUpdate={refresh} />)}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
