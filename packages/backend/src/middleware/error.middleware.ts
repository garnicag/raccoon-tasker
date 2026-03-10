import type { Request, Response, NextFunction } from 'express'
import { NotFoundError } from '../services/task.service'

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err)

  if (err instanceof NotFoundError) {
    return res.status(404).json({ error: err.message })
  }

  res.status(500).json({ error: 'Internal server error' })
}
