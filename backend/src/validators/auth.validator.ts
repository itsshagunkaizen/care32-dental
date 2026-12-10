import { z } from 'zod'

export const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email()),

  password: z.string().min(1).max(72).refine(
    (value) => Buffer.byteLength(value, 'utf8') <= 72,
    'Invalid password length'
  ),
})
