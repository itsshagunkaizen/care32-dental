import jwt from 'jsonwebtoken'
import { authConfig } from '../config/auth.js'

export interface AdminToken {
  adminId: string
  tokenVersion: number
}

export function createAdminToken(
  payload: AdminToken
): string {
  return jwt.sign(payload, authConfig.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: '2h',
    issuer: authConfig.issuer,
    audience: authConfig.audience,
  })
}

export function verifyAdminToken(
  token: string
): AdminToken {
  const decoded = jwt.verify(
    token,
    authConfig.jwtSecret,
    {
      algorithms: ['HS256'],
      issuer: authConfig.issuer,
      audience: authConfig.audience,
    }
  )

  if (
    typeof decoded === 'string' ||
    typeof decoded.adminId !== 'string' ||
    !/^[a-f0-9]{24}$/i.test(decoded.adminId) ||
    !Number.isInteger(decoded.tokenVersion)
  ) {
    throw new Error('Invalid authentication token')
  }

  return {
    adminId: decoded.adminId,
    tokenVersion: decoded.tokenVersion,
  }
}
