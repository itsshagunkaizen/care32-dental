import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  changePassword,
  createPasswordReset,
  revokePasswordResets,
  completePasswordReset,
} from '../controllers/account.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireSuperAdmin } from '../middleware/requireRole.js'
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js'

const router = Router()

const limiter = rateLimit({
  store: new MongoRateLimitStore('account.routes-limiter'),
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many attempts. Please try again later.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Referrer-Policy', 'no-referrer')
  next()
})

router.use(requireTrustedOrigin)

router.post(
  '/change-password',
  requireAdmin,
  limiter,
  changePassword
)

router.post(
  '/reset/:id/create',
  requireAdmin,
  requireSuperAdmin,
  limiter,
  createPasswordReset
)

router.patch(
  '/reset/:id/revoke',
  requireAdmin,
  requireSuperAdmin,
  limiter,
  revokePasswordResets
)

router.post(
  '/reset/complete',
  limiter,
  completePasswordReset
)

export default router
