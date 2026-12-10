import { randomBytes, createHash } from 'node:crypto'

export function generateInvitationToken(): string {
  return randomBytes(32).toString('hex')
}

export function hashInvitationToken(
  token: string
): string {
  return createHash('sha256')
    .update(token)
    .digest('hex')
}

export function getInvitationExpiry(
  hours: number = 24
): Date {
  return new Date(
    Date.now() + hours * 60 * 60 * 1000
  )
}
