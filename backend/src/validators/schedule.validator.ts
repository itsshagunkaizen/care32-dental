import { z } from 'zod'

const timeSchema = z.string().regex(
  /^([01]\d|2[0-3]):[0-5]\d$/
)

export function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

const shiftSchema = z.strictObject({
  start: timeSchema,
  end: timeSchema,
}).refine(
  shift => timeToMinutes(shift.end) > timeToMinutes(shift.start),
  'Shift end must be after its start.'
)

const workingDaySchema = z.strictObject({
  day: z.number().int().min(0).max(6),
  enabled: z.boolean(),
  shifts: z.array(shiftSchema).max(4),
}).superRefine((day, ctx) => {
  if (day.enabled && day.shifts.length === 0) {
    ctx.addIssue({
      code: 'custom',
      message: 'An enabled day requires at least one shift.',
    })
  }

  const sorted = [...day.shifts].sort(
    (a, b) => a.start.localeCompare(b.start)
  )

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].start < sorted[i - 1].end) {
      ctx.addIssue({
        code: 'custom',
        message: 'Working shifts cannot overlap.',
      })
    }
  }
})

export const scheduleSchema = z.strictObject({
  bookingEnabled: z.boolean(),

  slotDuration: z.union([
    z.literal(15),
    z.literal(20),
    z.literal(30),
    z.literal(45),
    z.literal(60),
  ]),

  advanceBookingDays: z.number().int().min(1).max(90),

  workingDays: z.array(workingDaySchema).length(7),

  blockedDates: z.array(
    z.strictObject({
      date: z.iso.date(),
      reason: z.string().trim().max(150),
    })
  ).max(365),
}).superRefine((schedule, ctx) => {
  const days = new Set(
    schedule.workingDays.map(day => day.day)
  )

  if (days.size !== 7) {
    ctx.addIssue({
      code: 'custom',
      message: 'Each weekday must appear exactly once.',
    })
  }

  const dates = new Set(
    schedule.blockedDates.map(item => item.date)
  )

  if (dates.size !== schedule.blockedDates.length) {
    ctx.addIssue({
      code: 'custom',
      message: 'Duplicate blocked dates are not allowed.',
    })
  }

  const hasValidShift = schedule.workingDays.some(
    day => day.enabled && day.shifts.some(
      shift =>
        timeToMinutes(shift.end) -
        timeToMinutes(shift.start) >= schedule.slotDuration
    )
  )

  if (schedule.bookingEnabled && !hasValidShift) {
    ctx.addIssue({
      code: 'custom',
      message: 'Enable at least one valid working shift.',
    })
  }
})

export const availabilityQuerySchema = z.object({
  date: z.iso.date(),
})
