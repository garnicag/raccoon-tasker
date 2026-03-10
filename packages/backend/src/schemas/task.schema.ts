import { z } from 'zod'

export const TaskStatus = z.enum(['pending', 'in-progress', 'completed'])
export const TaskPriority = z.enum(['low', 'medium', 'high'])

export const createTaskSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title must be at most 100 characters'),
  description: z.string().max(500, 'Description must be at most 500 characters').optional(),
  status: TaskStatus.default('pending'),
  priority: TaskPriority.default('medium'),
  dueDate: z.string().datetime({ offset: true }).optional().or(z.string().date().optional()),
  assignee: z.string().optional(),
})

export const updateTaskSchema = createTaskSchema.partial()

export const taskFiltersSchema = z.object({
  status: TaskStatus.optional(),
  priority: TaskPriority.optional(),
  assignee: z.string().optional(),
  sortBy: z.enum(['dueDate', 'priority', 'createdAt']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type TaskFilters = z.infer<typeof taskFiltersSchema>
