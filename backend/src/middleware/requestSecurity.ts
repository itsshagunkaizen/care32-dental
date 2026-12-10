import type { Request, Response, NextFunction } from 'express'
import { randomUUID } from 'node:crypto'

export function requestSecurity(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  const requestId = randomUUID()

  res.locals.requestId = requestId

  res.setHeader('X-Request-ID', requestId)
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Cache-Control', 'no-store')

  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  )

  next()
}

export function requireJson(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (
    ['POST', 'PUT', 'PATCH'].includes(req.method) &&
    (
      Number(req.headers['content-length'] || 0) > 0 ||
      Boolean(req.headers['transfer-encoding'])
    ) &&
    !req.is('application/json')
  ) {
    res.status(415).json({
      success: false,
      message: 'Unsupported content type.',
    })
    return
  }

  next()
}
