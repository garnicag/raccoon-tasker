import type { Request, Response, NextFunction } from 'express'
import { taskService } from '../services/task.service'
import { createTaskSchema, updateTaskSchema, taskFiltersSchema } from '../schemas/task.schema'
import { ZodError } from 'zod'

function handleError(err: unknown, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: 'Validation error', details: err.errors })
  }
  next(err)
}

export const taskController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const filters = taskFiltersSchema.parse(req.query)
      const tasks = await taskService.listTasks(filters)
      res.json({ data: tasks, count: tasks.length })
    } catch (err) {
      handleError(err, res, next)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await taskService.getTask(req.params.id)
      res.json({ data: task })
    } catch (err) {
      next(err)
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createTaskSchema.parse(req.body)
      const task = await taskService.createTask(data)
      res.status(201).json({ data: task })
    } catch (err) {
      handleError(err, res, next)
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const data = updateTaskSchema.parse(req.body)
      const task = await taskService.updateTask(req.params.id, data)
      res.json({ data: task })
    } catch (err) {
      handleError(err, res, next)
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await taskService.deleteTask(req.params.id)
      res.status(204).send()
    } catch (err) {
      next(err)
    }
  },

  async stats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await taskService.getStats()
      res.json({ data: stats })
    } catch (err) {
      next(err)
    }
  },
}
