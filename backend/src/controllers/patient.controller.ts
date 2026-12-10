import type { Request, Response } from 'express'
import { z } from 'zod'
import { Appointment } from '../models/appointment.model.js'

const patientQuerySchema = z.object({
  search: z.string().trim().max(100).default(''),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function listPatients(
  req: Request,
  res: Response
) {
  const parsed = patientQuerySchema.safeParse(req.query)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid patient directory filters.',
    })
    return
  }

  const { search, page, limit } = parsed.data
  const pattern = escapeRegex(search)

  const result = await Appointment.aggregate([
    {
      $sort: {
        createdAt: -1,
        _id: -1,
      },
    },
    {
      $group: {
        _id: '$phone',
        name: { $first: '$patientName' },
        names: { $addToSet: '$patientName' },
        phone: { $first: '$phone' },
        latestTreatment: { $first: '$treatment' },
        latestStatus: { $first: '$status' },
        latestRequest: { $first: '$createdAt' },
        totalAppointments: { $sum: 1 },
        completedVisits: {
          $sum: {
            $cond: [
              { $eq: ['$status', 'completed'] },
              1,
              0,
            ],
          },
        },
      },
    },
    {
      $match: search
        ? {
            $or: [
              { names: { $regex: pattern, $options: 'i' } },
              { phone: { $regex: pattern } },
            ],
          }
        : {},
    },
    {
      $sort: {
        latestRequest: -1,
        _id: 1,
      },
    },
    {
      $facet: {
        records: [
          { $skip: (page - 1) * limit },
          { $limit: limit },
          {
            $project: {
              _id: 0,
              name: 1,
              names: 1,
              phone: 1,
              latestTreatment: 1,
              latestStatus: 1,
              latestRequest: 1,
              totalAppointments: 1,
              completedVisits: 1,
            },
          },
        ],
        metadata: [
          { $count: 'total' },
        ],
      },
    },
  ])

  const data = result[0]?.records || []
  const total = result[0]?.metadata?.[0]?.total || 0

  res.status(200).json({
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  })
}

export async function getPatientHistory(
  req: Request,
  res: Response
) {
  const phone = req.params.phone

  if (
    typeof phone !== 'string' ||
    !/^[6-9]\d{9}$/.test(phone)
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid contact number.',
    })
    return
  }

  const parsed = patientQuerySchema.safeParse(req.query)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid pagination.',
    })
    return
  }

  const { page, limit } = parsed.data

  const [appointments, total] = await Promise.all([
    Appointment.find({ phone })
      .select('patientName treatment date time status createdAt')
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Appointment.countDocuments({ phone }),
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
