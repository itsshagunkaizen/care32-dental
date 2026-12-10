import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  listAppointments,
  getAppointmentDetails,
  updateAppointmentStatus,
  getAppointmentStats,
} from '../controllers/appointmentManagement.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireAppointmentAccess } from '../middleware/requireRole.js'
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js'

const router = Router()

const updateLimiter = rateLimit({
  store: new MongoRateLimitStore('appointmentManagement.routes-updateLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many appointment updates.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireTrustedOrigin)
router.use(requireAdmin)
router.use(requireAppointmentAccess)

router.get('/stats', getAppointmentStats)

router.get('/', listAppointments)

router.get('/:id', getAppointmentDetails)

router.patch(
  '/:id/status',
  updateLimiter,
  updateAppointmentStatus
)

export default router
