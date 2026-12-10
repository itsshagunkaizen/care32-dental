import { z } from 'zod'

export const appointmentListSchema = z.object({
  status: z.enum([
    'all',
    'pending',
    'confirmed',
    'cancelled',
    'completed',
  ]).default('all'),

  date: z.iso.date().optional(),

  search: z.string().trim().max(100).default(''),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(20),
})

export const updateAppointmentStatusSchema = z.strictObject({
  status: z.enum([
    'confirmed',
    'cancelled',
    'completed',
  ]),

  reason: z.string().trim().max(300).default(''),
}).superRefine((data, context) => {
  if (data.status === 'cancelled' && !data.reason) {
    context.addIssue({
      code: 'custom',
      path: ['reason'],
      message: 'Cancellation reason is required.',
    })
  }
})
