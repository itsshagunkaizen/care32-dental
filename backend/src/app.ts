import { MongoRateLimitStore } from './services/rateLimitStore.js'
import { validateProductionEnvironment } from './config/production.js'
import { mountFrontend } from './config/frontend.js'
import { productionSecurity } from './config/security.js'
import { requestSecurity, requireJson } from './middleware/requestSecurity.js'
import { rejectUnsafeInput } from './middleware/rejectUnsafeInput.js'
import scheduleRoutes from './routes/schedule.routes.js'
import accountRoutes from './routes/account.routes.js'
import analyticsRoutes from './routes/analytics.routes.js'
import patientRoutes from './routes/patient.routes.js'
import appointmentManagementRoutes from './routes/appointmentManagement.routes.js'
import staffRoutes from './routes/staff.routes.js'
import activationRoutes from './routes/activation.routes.js'
import invitationRoutes from './routes/invitation.routes.js'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import appointmentRoutes from './routes/appointment.routes.js'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'

import { env } from './config/env.js'
import healthRoutes from './routes/health.routes.js'
import { notFound } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

app.disable('x-powered-by')

validateProductionEnvironment()

if (env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

app.use(
  env.NODE_ENV === 'production'
    ? productionSecurity
    : helmet()
)

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
    ],
  })
)

const apiLimiter = rateLimit({
  store: new MongoRateLimitStore('app-apiLimiter'),
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
})

app.use('/api', apiLimiter)

app.use(cookieParser())
app.use(requestSecurity)
app.use('/api', requireJson)
app.use(express.json({ limit: '16kb' }))
app.use('/api', rejectUnsafeInput)

app.use(
  express.urlencoded({
    extended: false,
    limit: '16kb',
  })
)

app.get('/api', (_req, res) => {
  res.status(200).json({
    success: true,
    name: 'Care 32 Dental Clinic API',
    version: '1.0.0',
  })
})

app.use('/api/health', healthRoutes)

app.use('/api/appointments', appointmentRoutes)

app.use('/api/auth', authRoutes)

app.use('/api/invitations', invitationRoutes)

app.use('/api/activation', activationRoutes)

app.use('/api/staff', staffRoutes)

app.use('/api/admin/appointments', appointmentManagementRoutes)

app.use('/api/admin/patients', patientRoutes)

app.use('/api/admin/analytics', analyticsRoutes)

app.use('/api/account', accountRoutes)

app.use('/api/schedule', scheduleRoutes)

if (env.NODE_ENV === 'production' && process.env.SERVERLESS_MODE !== 'true') {
  mountFrontend(app)
}

app.use(notFound)
app.use(errorHandler)

export default app














