import { z } from 'zod'

export const createInvitationSchema = z.strictObject({
  name: z.string()
    .trim()
    .min(2)
    .max(100),

  email: z.string()
    .trim()
    .toLowerCase()
    .pipe(z.email())
    .refine(
      (email) => email.endsWith('@care32.example'),
      'A valid Care32 login identity is required.'
    ),

  role: z.enum([
    'doctor',
    'receptionist',
  ]),

  expiresInHours: z.union([
    z.literal(1),
    z.literal(12),
    z.literal(24),
  ]).default(24),
})

export const invitationTokenSchema = z.string()
  .regex(/^[a-f0-9]{64}$/)

export const activateInvitationSchema = z.strictObject({
  token: invitationTokenSchema,

  password: z.string()
    .min(12)
    .refine(
      (password) =>
        Buffer.byteLength(password, 'utf8') <= 72,
      'Password exceeds the supported length.'
    ),
})
