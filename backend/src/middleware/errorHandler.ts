import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { env } from '../config/env.js'

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) {
    next(error)
    return
  }

  const candidate = error as {
    status?: number
    statusCode?: number
  } | null

  const rawStatus =
    candidate?.status ?? candidate?.statusCode

  const status =
    typeof rawStatus === 'number' &&
    Number.isInteger(rawStatus) &&
    rawStatus >= 400 &&
    rawStatus <= 599
      ? rawStatus
      : 500

  const message =
    error instanceof Error
      ? error.message
      : 'Unexpected error'

  console.error('Request failed:', status)

  res.status(status).json({
    success: false,
    message:
      env.NODE_ENV === 'production'
        ? status >= 500
          ? 'Internal server error'
          : 'Request could not be processed'
        : message,
  })
}
