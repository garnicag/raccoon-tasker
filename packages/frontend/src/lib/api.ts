const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export interface Task {
  id: string
  title: string
  description?: string | null
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  dueDate?: string | null
  assignee?: string | null
  createdAt: string
  updatedAt: string
}

export interface TaskStats {
  byStatus: { pending: number; 'in-progress': number; completed: number }
  byPriority: { low: number; medium: number; high: number }
  total: number
}

export interface TaskFilters {
  status?: string
  priority?: string
  assignee?: string
  sortBy?: string
  sortOrder?: string
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error ?? `Request failed: ${res.status}`)
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

export const api = {
  tasks: {
    list: (filters: TaskFilters = {}) => {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
      const qs = params.toString()
      return request<{ data: Task[]; count: number }>(`/api/tasks${qs ? `?${qs}` : ''}`)
    },
    get: (id: string) => request<{ data: Task }>(`/api/tasks/${id}`),
    create: (body: Partial<Task>) => request<{ data: Task }>('/api/tasks', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: Partial<Task>) => request<{ data: Task }>(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    delete: (id: string) => request<void>(`/api/tasks/${id}`, { method: 'DELETE' }),
    stats: () => request<{ data: TaskStats }>('/api/tasks/stats'),
  },
}
