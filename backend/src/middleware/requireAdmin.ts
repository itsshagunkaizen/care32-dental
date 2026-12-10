import type {
  Request,
  Response,
  NextFunction,
} from 'express'

import { Admin } from '../models/admin.model.js'
import { authConfig } from '../config/auth.js'
import { verifyAdminToken } from '../utils/token.js'

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.[authConfig.cookieName]

  if (typeof token !== 'string') {
    res.status(401).json({
      success: false,
      message: 'Authentication required',
    })
    return
  }

  let payload

  try {
    payload = verifyAdminToken(token)
  } catch {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired session',
    })
    return
  }

  try {
    const admin = await Admin.findById(payload.adminId)

    if (
      !admin ||
      !admin.isActive ||
      admin.tokenVersion !== payload.tokenVersion ||
      !['admin', 'doctor', 'receptionist'].includes(admin.role)
    ) {
      res.status(401).json({
        success: false,
        message: 'Session is no longer valid',
      })
      return
    }

    res.locals.admin = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    }

    next()
  } catch (error) {
    next(error)
  }
}

