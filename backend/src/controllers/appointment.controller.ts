import { getIndiaClock } from '../services/schedule.service.js'
import type { Request, Response } from 'express'
import mongoose from 'mongoose'

import { Appointment } from '../models/appointment.model.js'
import { Schedule } from '../models/schedule.model.js'
import { SlotReservation } from '../models/slotReservation.model.js'

import { appointmentSchema } from '../validators/appointment.validator.js'

import {
  getSchedule,
  getAvailableSlots,
  parseSlot,
} from '../services/schedule.service.js'

class BookingError extends Error {
  constructor(
    message: string,
    public status = 409
  ) {
    super(message)
  }
}

export async function createAppointment(
  req: Request,
  res: Response
) {
  const parsed = appointmentSchema.safeParse(req.body)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid appointment details.',
      errors: parsed.error.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  const input = parsed.data

  await getSchedule()

  await Promise.all([
    Appointment.init(),
    SlotReservation.init(),
    Schedule.init(),
  ])

  const session = await mongoose.startSession()

  try {
    const result = await session.withTransaction(async () => {

      // Serialize booking operations with schedule updates.
      const schedule = await Schedule.findOneAndUpdate(
        { key: 'clinic' },
        { $inc: { revision: 1 }, $currentDate: { updatedAt: true } },
        {
          session,
          new: true,
          timestamps: false,
        }
      )

      if (!schedule?.bookingEnabled) {
        throw new BookingError(
          'Online scheduling is currently closed.'
        )
      }

      const activeRequests = await Appointment.countDocuments({
        phone: input.phone,
        status: 'pending',
        date: { $gte: getIndiaClock().date },
      }).session(session)

      if (activeRequests >= 3) {
        throw new BookingError(
          'Too many pending appointment requests for this mobile number. Please contact the clinic.',
          429
        )
      }

      const duplicateRequest = await Appointment.exists({
        phone: input.phone,
        patientName: input.patientName,
        date: input.date,
        treatment: input.treatment,
        status: { $in: ['pending', 'confirmed'] },
      }).session(session)

      if (duplicateRequest) {
        throw new BookingError(
          'An active appointment request already exists for these details.'
        )
      }

      const availability = await getAvailableSlots(
        input.date,
        session
      )

      if (!availability.slots.includes(input.time)) {
        throw new BookingError(
          'This appointment slot is no longer available. Please choose another time.'
        )
      }

      const startMinute = parseSlot(input.time)

      if (startMinute === null) {
        throw new BookingError(
          'Invalid appointment time.',
          400
        )
      }

      const duration = schedule.slotDuration
      const appointmentId = new mongoose.Types.ObjectId()

      const reservations = Array.from(
        { length: duration },
        (_, index) => ({
          date: input.date,
          minute: startMinute + index,
          appointmentId,
        })
      )

      await SlotReservation.insertMany(
        reservations,
        { session, ordered: true }
      )

      const [appointment] = await Appointment.create(
        [{
          _id: appointmentId,
          ...input,
          durationMinutes: duration,
          status: 'pending',
        }],
        { session }
      )

      return {
        id: appointment.id,
        treatment: appointment.treatment,
        date: appointment.date,
        time: appointment.time,
        status: appointment.status,
        durationMinutes: appointment.durationMinutes,
        createdAt: appointment.createdAt,
      }
    })

    res.status(201).json({
      success: true,
      message: 'Appointment request submitted successfully.',
      data: result,
    })
  } catch (error) {
    if (error instanceof BookingError) {
      res.status(error.status).json({
        success: false,
        message: error.message,
      })
      return
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: 'This slot has just been reserved. Please choose another time.',
      })
      return
    }

    throw error
  } finally {
    await session.endSession()
  }
}


