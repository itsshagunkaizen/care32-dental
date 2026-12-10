import type { RequestHandler } from 'express'
import type { AdminRole } from '../types/admin.types.js'

export function requireRole(
  ...allowedRoles: AdminRole[]
): RequestHandler {
  return (_req, res, next) => {
    const admin = res.locals.admin

    if (!admin) {
      res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
      return
    }

    if (!allowedRoles.includes(admin.role)) {
      res.status(403).json({
        success: false,
        message: 'You do not have permission to perform this action.',
      })
      return
    }

    next()
  }
}

export const requireSuperAdmin = requireRole('admin')

export const requireDoctorAccess = requireRole(
  'admin',
  'doctor'
)

export const requireAppointmentAccess = requireRole(
  'admin',
  'doctor',
  'receptionist'
)
