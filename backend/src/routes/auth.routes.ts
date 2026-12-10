import { MongoRateLimitStore } from '../services/rateLimitStore.js'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'

import {
  login,
  logout,
  getCurrentAdmin,
} from '../controllers/auth.controller.js'

import { requireAdmin } from '../middleware/requireAdmin.js'
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js'

const router = Router()

const loginLimiter = rateLimit({
  store: new MongoRateLimitStore('auth.routes-loginLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: false,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Try again later.',
  },
})

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

router.use(requireTrustedOrigin)

router.post('/login', loginLimiter, login)

router.get('/me', requireAdmin, getCurrentAdmin)

router.post('/logout', requireAdmin, logout)

export default router
