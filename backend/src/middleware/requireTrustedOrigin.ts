import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { env } from '../config/env.js'

export function requireTrustedOrigin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    next()
    return
  }

  const origin = req.get('origin')
  const trustedOrigin = new URL(env.CLIENT_URL).origin

  if (origin !== trustedOrigin) {
    res.status(403).json({
      success: false,
      message: 'Untrusted request origin',
    })
    return
  }

  next()
}
