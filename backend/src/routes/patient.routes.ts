import { Router } from 'express'
import {
  listPatients,
  getPatientHistory,
} from '../controllers/patient.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireAppointmentAccess } from '../middleware/requireRole.js'

const router = Router()

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireAdmin)
router.use(requireAppointmentAccess)

router.get('/', listPatients)
router.get('/:phone/history', getPatientHistory)

export default router
