import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  createInvitation,
  listInvitations,
  revokeInvitation,
} from '../controllers/invitation.controller.js'

import {
  requireAdmin,
} from '../middleware/requireAdmin.js'

import {
  requireSuperAdmin,
} from '../middleware/requireRole.js'

import {
  requireTrustedOrigin,
} from '../middleware/requireTrustedOrigin.js'

const router = Router()

const invitationLimiter = rateLimit({
  store: new MongoRateLimitStore('invitation.routes-invitationLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many invitation requests.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireTrustedOrigin)
router.use(requireAdmin)
router.use(requireSuperAdmin)

router.get('/', listInvitations)

router.post(
  '/',
  invitationLimiter,
  createInvitation
)

router.patch(
  '/:id/revoke',
  invitationLimiter,
  revokeInvitation
)

export default router
