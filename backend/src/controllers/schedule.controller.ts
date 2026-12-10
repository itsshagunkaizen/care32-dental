import mongoose from 'mongoose'
import { Appointment } from '../models/appointment.model.js'
import { getIndiaClock, parseSlot } from '../services/schedule.service.js'
import { timeToMinutes } from '../validators/schedule.validator.js'
import type { Request, Response } from 'express'
import { Schedule } from '../models/schedule.model.js'

import {
  getSchedule,
  getAvailableSlots,
} from '../services/schedule.service.js'

import {
  scheduleSchema,
  availabilityQuerySchema,
} from '../validators/schedule.validator.js'

export async function readSchedule(
  _req: Request,
  res: Response
) {
  const schedule = await getSchedule()

  res.json({
    success: true,
    data: schedule,
  })
}

export async function updateSchedule(
  req: Request,
  res: Response
) {
  const parsed = scheduleSchema.safeParse(req.body)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid scheduling configuration.',
      errors: parsed.error.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  await getSchedule()

  const session = await mongoose.startSession()

  try {
    const result = await session.withTransaction(async () => {
      const current = await Schedule.findOneAndUpdate(
        { key: 'clinic' },
        { $inc: { revision: 1 }, $currentDate: { updatedAt: true } },
        {
          session,
          new: true,
          timestamps: false,
        }
      )

      if (!current) {
        throw new Error('Schedule configuration not found.')
      }

      const appointments = await Appointment.find({
        date: { $gte: getIndiaClock().date },
        status: { $in: ['pending', 'confirmed'] },
      })
        .select('date time durationMinutes')
        .session(session)
        .lean()

      const conflictingAppointments = appointments.filter(appointment => {
        const proposed = parsed.data

        if (proposed.blockedDates.some(
          item => item.date === appointment.date
        )) return true

        const weekday = new Date(
          `${appointment.date}T00:00:00Z`
        ).getUTCDay()

        const day = proposed.workingDays.find(
          item => item.day === weekday
        )

        if (!day?.enabled) return true

        const start = parseSlot(appointment.time)

        if (start === null) return true

        const end = start + (appointment.durationMinutes ?? 60)

        return !day.shifts.some(shift =>
          start >= timeToMinutes(shift.start) &&
          end <= timeToMinutes(shift.end)
        )
      })

      if (conflictingAppointments.length) {
        return {
          conflicts: conflictingAppointments.length,
          schedule: null,
        }
      }

      const schedule = await Schedule.findOneAndUpdate(
        { key: 'clinic' },
        {
          $set: {
            ...parsed.data,
            updatedBy: res.locals.admin.id,
          },
        },
        {
          session,
          new: true,
          runValidators: true,
        }
      )

      return {
        conflicts: 0,
        schedule,
      }
    })

    if (result.conflicts) {
      res.status(409).json({
        success: false,
        message: `Schedule conflicts with ${result.conflicts} existing appointment(s). Resolve those appointments before changing clinic hours or blocked dates.`,
      })
      return
    }

    res.json({
      success: true,
      data: result.schedule,
      message: 'Clinic schedule updated.',
    })
  } finally {
    await session.endSession()
  }
}

export async function readAvailability(
  req: Request,
  res: Response
) {
  const parsed = availabilityQuerySchema.safeParse(req.query)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'A valid appointment date is required.',
    })
    return
  }

  const data = await getAvailableSlots(parsed.data.date)

  res.json({
    success: true,
    data,
  })
}

export async function readBookingWindow(
  _req: Request,
  res: Response
) {
  const schedule = await getSchedule()

  res.json({
    success: true,
    data: {
      bookingEnabled: schedule.bookingEnabled,
      advanceBookingDays: schedule.advanceBookingDays,
      slotDuration: schedule.slotDuration,
    },
  })
}


