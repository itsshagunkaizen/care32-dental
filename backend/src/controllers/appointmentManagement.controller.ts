import { SlotReservation } from '../models/slotReservation.model.js'
import { getIndiaClock, parseSlot } from '../services/schedule.service.js'
import type { Request, Response } from 'express'
import mongoose from 'mongoose'

import { Appointment } from '../models/appointment.model.js'

import {
  appointmentListSchema,
  updateAppointmentStatusSchema,
} from '../validators/appointmentManagement.validator.js'

function todayInIndia(): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value

  return `${get('year')}-${get('month')}-${get('day')}`
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const publicFields =
  'patientName phone treatment date time status createdAt updatedAt confirmedAt cancelledAt completedAt cancellationReason durationMinutes'

export async function listAppointments(
  req: Request,
  res: Response
) {
  const parsed = appointmentListSchema.safeParse(req.query)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid appointment filters.',
    })
    return
  }

  const { status, date, search, page, limit } = parsed.data

  const filter: Record<string, unknown> = {}

  if (status !== 'all') {
    filter.status = status
  }

  if (date) {
    filter.date = date
  }

  if (search) {
    const pattern = escapeRegex(search)

    filter.$or = [
      { patientName: { $regex: pattern, $options: 'i' } },
      { phone: { $regex: pattern } },
      { treatment: { $regex: pattern, $options: 'i' } },
    ]
  }

  const [appointments, total] = await Promise.all([
    Appointment.find(filter)
      .select(publicFields)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Appointment.countDocuments(filter),
  ])

  res.status(200).json({
    success: true,
    data: appointments.map((appointment) => ({
      ...appointment,
      id: String(appointment._id),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  })
}

export async function getAppointmentDetails(
  req: Request,
  res: Response
) {
  const id = req.params.id

  if (typeof id !== 'string' || !mongoose.isValidObjectId(id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid appointment ID.',
    })
    return
  }

  const appointment = await Appointment.findById(id)
    .select(`${publicFields} statusHistory`)
    .populate('statusHistory.changedBy', 'name role')
    .lean()

  if (!appointment) {
    res.status(404).json({
      success: false,
      message: 'Appointment not found.',
    })
    return
  }

  res.status(200).json({
    success: true,
    data: {
      ...appointment,
      id: String(appointment._id),
    },
  })
}

export async function updateAppointmentStatus(
  req: Request,
  res: Response
) {
  const id = req.params.id

  if (typeof id !== 'string' || !mongoose.isValidObjectId(id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid appointment ID.',
    })
    return
  }

  const parsed = updateAppointmentStatusSchema.safeParse(req.body)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || 'Invalid status update.',
    })
    return
  }

  const { status, reason } = parsed.data
  const actor = res.locals.admin

  if (status === 'completed' && actor.role === 'receptionist') {
    res.status(403).json({
      success: false,
      message: 'Only a doctor or Super Admin can complete appointments.',
    })
    return
  }

  const appointment = await Appointment.findById(id)
    .select('status date time')
    .lean()

  if (!appointment) {
    res.status(404).json({
      success: false,
      message: 'Appointment not found.',
    })
    return
  }

  const transitions: Record<string, string[]> = {
    pending: ['confirmed', 'cancelled'],
    confirmed: ['completed', 'cancelled'],
    cancelled: [],
    completed: [],
  }

  if (!transitions[appointment.status]?.includes(status)) {
    res.status(409).json({
      success: false,
      message: 'This appointment status transition is not allowed.',
    })
    return
  }

  if (
    status === 'confirmed' &&
    (
      appointment.date < getIndiaClock().date ||
      (
        appointment.date === getIndiaClock().date &&
        (parseSlot(appointment.time) ?? -1) <= getIndiaClock().minutes
      )
    )
  ) {
    res.status(409).json({
      success: false,
      message: 'A past appointment cannot be confirmed.',
    })
    return
  }

  if (
    status === 'completed' &&
    appointment.date > todayInIndia()
  ) {
    res.status(409).json({
      success: false,
      message: 'A future appointment cannot be completed.',
    })
    return
  }

  const now = new Date()

  const fields: Record<string, unknown> = {
    status,
  }

  if (status === 'confirmed') {
    fields.confirmedAt = now
  }

  if (status === 'cancelled') {
    fields.cancelledAt = now
    fields.cancellationReason = reason
  }

  if (status === 'completed') {
    fields.completedAt = now
  }

  await Promise.all([
    Appointment.init(),
    SlotReservation.init(),
  ])

  const session = await mongoose.startSession()

  try {
    const updated = await session.withTransaction(async () => {
      const record = await Appointment.findOneAndUpdate(
        {
          _id: id,
          status: appointment.status,
        },
        {
          $set: fields,
          $push: {
            statusHistory: {
              from: appointment.status,
              to: status,
              changedBy: actor.id,
              changedAt: now,
              reason,
            },
          },
        },
        {
          session,
          new: true,
          runValidators: true,
        }
      ).select(publicFields)

      if (!record) return null

      if (status === 'cancelled') {
        await SlotReservation.deleteMany(
          { appointmentId: record._id },
          { session }
        )
      }

      return record
    })

    if (!updated) {
      res.status(409).json({
        success: false,
        message: 'Appointment changed. Refresh and try again.',
      })
      return
    }

    res.status(200).json({
      success: true,
      message: 'Appointment updated successfully.',
      data: {
        ...updated.toObject(),
        id: updated.id,
      },
    })
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: 'This time slot conflicts with another appointment.',
      })
      return
    }

    throw error
  } finally {
    await session.endSession()
  }
}

export async function getAppointmentStats(
  _req: Request,
  res: Response
) {
  const today = todayInIndia()

  const [
    total,
    todayTotal,
    pending,
    confirmed,
    completed,
    cancelled,
    upcoming,
  ] = await Promise.all([
    Appointment.countDocuments(),

    Appointment.countDocuments({
      date: today,
      status: { $in: ['pending', 'confirmed', 'completed'] },
    }),

    Appointment.countDocuments({ status: 'pending' }),

    Appointment.countDocuments({ status: 'confirmed' }),

    Appointment.countDocuments({ status: 'completed' }),

    Appointment.countDocuments({ status: 'cancelled' }),

    Appointment.countDocuments({
      date: { $gte: today },
      status: 'confirmed',
    }),
  ])

  res.status(200).json({
    success: true,
    data: {
      date: today,
      total,
      today: todayTotal,
      pending,
      confirmed,
      completed,
      cancelled,
      upcoming,
    },
  })
}

