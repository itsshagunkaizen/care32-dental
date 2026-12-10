import { env } from './env.js'

export function validateProductionEnvironment() {
  if (env.NODE_ENV !== 'production') return

  const clientUrl = new URL(env.CLIENT_URL)

  if (clientUrl.protocol !== 'https:') {
    throw new Error('Production CLIENT_URL must use HTTPS.')
  }

  if (
    clientUrl.pathname !== '/' ||
    clientUrl.search ||
    clientUrl.hash ||
    clientUrl.username ||
    clientUrl.password
  ) {
    throw new Error('CLIENT_URL must contain only the website origin.')
  }

  const jwtSecret = process.env.JWT_SECRET || ''

  if (jwtSecret.length < 64) {
    throw new Error('Production JWT_SECRET is insufficient.')
  }

  if (
    /change.me|placeholder|example|your.secret/i.test(jwtSecret)
  ) {
    throw new Error('Placeholder JWT secret is not permitted.')
  }

  if (!process.env.MONGODB_URI?.startsWith('mongodb+srv://')) {
    throw new Error('Production MongoDB Atlas URI is required.')
  }

  console.log('Production environment validation passed.')
}
