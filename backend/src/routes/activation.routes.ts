import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  verifyInvitation,
  activateInvitation,
} from '../controllers/activation.controller.js'

import {
  requireTrustedOrigin,
} from '../middleware/requireTrustedOrigin.js'

const router = Router()

const verificationLimiter = rateLimit({
  store: new MongoRateLimitStore('activation.routes-verificationLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many verification attempts.',
  },
})

const activationLimiter = rateLimit({
  store: new MongoRateLimitStore('activation.routes-activationLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many activation attempts.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Referrer-Policy', 'no-referrer')
  next()
})

router.use(requireTrustedOrigin)

router.post(
  '/verify',
  verificationLimiter,
  verifyInvitation
)

router.post(
  '/complete',
  activationLimiter,
  activateInvitation
)

export default router
