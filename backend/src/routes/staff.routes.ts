import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  listStaff,
  suspendStaff,
  restoreStaff,
  revokeStaffSessions,
  deleteStaff,
  listStaffAudit,
} from '../controllers/staff.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireSuperAdmin } from '../middleware/requireRole.js'
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js'

const router = Router()

const actionLimiter = rateLimit({
  store: new MongoRateLimitStore('staff.routes-actionLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many administrative actions.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireTrustedOrigin)
router.use(requireAdmin)
router.use(requireSuperAdmin)

router.get('/', listStaff)

router.get('/audit', listStaffAudit)

router.patch(
  '/:id/suspend',
  actionLimiter,
  suspendStaff
)

router.patch(
  '/:id/restore',
  actionLimiter,
  restoreStaff
)

router.patch(
  '/:id/revoke-sessions',
  actionLimiter,
  revokeStaffSessions
)

router.delete(
  '/:id',
  actionLimiter,
  deleteStaff
)

export default router
