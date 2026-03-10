import { taskRepository } from '../repositories/task.repository'
import type { CreateTaskInput, UpdateTaskInput, TaskFilters } from '../schemas/task.schema'

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NotFoundError'
  }
}

export const taskService = {
  async listTasks(filters: TaskFilters) {
    return taskRepository.findAll(filters)
  },

  async getTask(id: string) {
    const task = await taskRepository.findById(id)
    if (!task) throw new NotFoundError(`Task with id "${id}" not found`)
    return task
  },

  async createTask(data: CreateTaskInput) {
    return taskRepository.create(data)
  },

  async updateTask(id: string, data: UpdateTaskInput) {
    await taskService.getTask(id)
    return taskRepository.update(id, data)
  },

  async deleteTask(id: string) {
    await taskService.getTask(id)
    return taskRepository.delete(id)
  },

  async getStats() {
    return taskRepository.getStats()
  },
}
