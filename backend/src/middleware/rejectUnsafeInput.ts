import type { Request, Response, NextFunction } from 'express'

function containsUnsafeKeys(
  value: unknown,
  depth = 0
): boolean {
  if (depth > 15) return true

  if (value === null || typeof value !== 'object') {
    return false
  }

  if (Array.isArray(value)) {
    return value.some(item =>
      containsUnsafeKeys(item, depth + 1)
    )
  }

  return Object.entries(value).some(([key, item]) => {
    if (
      key.startsWith('$') ||
      key.includes('.') ||
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype'
    ) {
      return true
    }

    return containsUnsafeKeys(item, depth + 1)
  })
}

export function rejectUnsafeInput(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (
    containsUnsafeKeys(req.body) ||
    containsUnsafeKeys(req.query)
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid request structure.',
    })
    return
  }

  next()
}
