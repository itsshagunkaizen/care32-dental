import { Router } from 'express'

import {
  readSchedule,
  updateSchedule,
  readAvailability,
  readBookingWindow,
} from '../controllers/schedule.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireDoctorAccess } from '../middleware/requireRole.js'
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js'

const router = Router()

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.get('/availability', readAvailability)
router.get('/booking-window', readBookingWindow)

router.get(
  '/settings',
  requireAdmin,
  requireDoctorAccess,
  readSchedule
)

router.put(
  '/settings',
  requireTrustedOrigin,
  requireAdmin,
  requireDoctorAccess,
  updateSchedule
)

export default router
