import 'dotenv/config'
import { z } from 'zod'

const schema = z.object({
  JWT_SECRET: z.string().min(64),
})

const result = schema.safeParse(process.env)

if (!result.success) {
  throw new Error('Invalid authentication configuration')
}

export const authConfig = {
  jwtSecret: result.data.JWT_SECRET,
  cookieName: 'care32_admin_session',
  sessionDuration: 2 * 60 * 60 * 1000,
  issuer: 'care32-dental',
  audience: 'care32-admin',
} as const
