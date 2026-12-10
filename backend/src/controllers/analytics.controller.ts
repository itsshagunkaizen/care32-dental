import type { Request, Response } from 'express'
import { z } from 'zod'
import { Appointment } from '../models/appointment.model.js'

const analyticsSchema = z.object({
  months: z.coerce.number().int().min(1).max(12).default(6),
})

function monthKey(year: number, month: number) {
  const date = new Date(Date.UTC(year, month, 1))

  return `${date.getUTCFullYear()}-${String(
    date.getUTCMonth() + 1
  ).padStart(2, '0')}`
}

export async function getClinicAnalytics(
  req: Request,
  res: Response
) {
  const parsed = analyticsSchema.safeParse(req.query)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid analytics period.',
    })
    return
  }

  const { months } = parsed.data

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(new Date())

  const year = Number(
    parts.find((p) => p.type === 'year')?.value
  )

  const month = Number(
    parts.find((p) => p.type === 'month')?.value
  ) - 1

  const monthKeys = Array.from(
    { length: months },
    (_, index) =>
      monthKey(year, month - months + index + 1)
  )

  const startDate = `${monthKeys[0]}-01`
  const endDate = `${monthKey(year, month + 1)}-01`

  const result = await Appointment.aggregate([
    {
      $match: {
        date: {
          $gte: startDate,
          $lt: endDate,
        },
      },
    },
    {
      $facet: {
        statuses: [
          {
            $group: {
              _id: '$status',
              count: { $sum: 1 },
            },
          },
        ],

        treatments: [
          {
            $group: {
              _id: '$treatment',
              count: { $sum: 1 },
            },
          },
          { $sort: { count: -1, _id: 1 } },
          { $limit: 10 },
        ],

        monthly: [
          {
            $group: {
              _id: { $substrBytes: ['$date', 0, 7] },
              total: { $sum: 1 },
              completed: {
                $sum: {
                  $cond: [
                    { $eq: ['$status', 'completed'] },
                    1,
                    0,
                  ],
                },
              },
              cancelled: {
                $sum: {
                  $cond: [
                    { $eq: ['$status', 'cancelled'] },
                    1,
                    0,
                  ],
                },
              },
            },
          },
          { $sort: { _id: 1 } },
        ],

        contacts: [
          { $group: { _id: '$phone' } },
          { $count: 'total' },
        ],
      },
    },
  ])

  const data = result[0]

  const statusCounts: Record<string, number> = {
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  }

  for (const item of data.statuses) {
    statusCounts[item._id] = item.count
  }

  const total = Object.values(statusCounts)
    .reduce((sum, count) => sum + count, 0)

  const monthly = monthKeys.map((key) => {
    const record = data.monthly.find(
      (item: { _id: string }) => item._id === key
    )

    return {
      month: key,
      total: record?.total || 0,
      completed: record?.completed || 0,
      cancelled: record?.cancelled || 0,
    }
  })

  res.status(200).json({
    success: true,
    data: {
      period: {
        months,
        startDate,
        endDateExclusive: endDate,
      },
      total,
      uniqueContacts: data.contacts[0]?.total || 0,
      statuses: statusCounts,
      completionRate: total
        ? Number(
            ((statusCounts.completed / total) * 100).toFixed(1)
          )
        : 0,
      cancellationRate: total
        ? Number(
            ((statusCounts.cancelled / total) * 100).toFixed(1)
          )
        : 0,
      monthly,
      treatments: data.treatments.map(
        (item: { _id: string; count: number }) => ({
          name: item._id,
          count: item.count,
        })
      ),
    },
  })
}
