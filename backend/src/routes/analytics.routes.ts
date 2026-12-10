import { Router } from 'express'
import { getClinicAnalytics } from '../controllers/analytics.controller.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireDoctorAccess } from '../middleware/requireRole.js'

const router = Router()

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireAdmin)
router.use(requireDoctorAccess)

router.get('/', getClinicAnalytics)

export default router
