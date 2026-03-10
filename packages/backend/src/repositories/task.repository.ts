import { prisma } from '../lib/prisma'
import type { CreateTaskInput, UpdateTaskInput, TaskFilters } from '../schemas/task.schema'

const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 }

export const taskRepository = {
  async findAll(filters: TaskFilters) {
    const where: Record<string, unknown> = {}
    if (filters.status) where.status = filters.status
    if (filters.priority) where.priority = filters.priority
    if (filters.assignee) where.assignee = { contains: filters.assignee }

    const tasks = await prisma.task.findMany({
      where,
      orderBy: filters.sortBy === 'priority'
        ? { createdAt: 'desc' }
        : { [filters.sortBy]: filters.sortOrder },
    })

    if (filters.sortBy === 'priority') {
      return tasks.sort((a, b) => {
        const aVal = PRIORITY_ORDER[a.priority as keyof typeof PRIORITY_ORDER] ?? 0
        const bVal = PRIORITY_ORDER[b.priority as keyof typeof PRIORITY_ORDER] ?? 0
        return filters.sortOrder === 'desc' ? bVal - aVal : aVal - bVal
      })
    }

    return tasks
  },

  async findById(id: string) {
    return prisma.task.findUnique({ where: { id } })
  },

  async create(data: CreateTaskInput) {
    return prisma.task.create({
      data: {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      },
    })
  },

  async update(id: string, data: UpdateTaskInput) {
    return prisma.task.update({
      where: { id },
      data: {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      },
    })
  },

  async delete(id: string) {
    return prisma.task.delete({ where: { id } })
  },

  async getStats() {
    const [statusStats, priorityStats] = await Promise.all([
      prisma.task.groupBy({ by: ['status'], _count: { status: true } }),
      prisma.task.groupBy({ by: ['priority'], _count: { priority: true } }),
    ])

    return {
      byStatus: {
        pending: statusStats.find(s => s.status === 'pending')?._count.status ?? 0,
        'in-progress': statusStats.find(s => s.status === 'in-progress')?._count.status ?? 0,
        completed: statusStats.find(s => s.status === 'completed')?._count.status ?? 0,
      },
      byPriority: {
        low: priorityStats.find(p => p.priority === 'low')?._count.priority ?? 0,
        medium: priorityStats.find(p => p.priority === 'medium')?._count.priority ?? 0,
        high: priorityStats.find(p => p.priority === 'high')?._count.priority ?? 0,
      },
      total: await prisma.task.count(),
    }
  },
}
