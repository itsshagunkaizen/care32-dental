import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'

import {
  createAppointment,
} from '../controllers/appointment.controller.js'

const router = Router()

const bookingLimiter = rateLimit({
  store: new MongoRateLimitStore('appointment.routes-bookingLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many appointment requests. Please try again later.',
  },
})

router.post('/', bookingLimiter, createAppointment)

export default router
