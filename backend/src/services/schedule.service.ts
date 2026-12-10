import type { ClientSession } from 'mongoose'
import { Schedule } from '../models/schedule.model.js'
import { Appointment } from '../models/appointment.model.js'
import { timeToMinutes } from '../validators/schedule.validator.js'

export function getIndiaClock() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())

  const get = (type: string) =>
    parts.find(part => part.type === type)?.value || ''

  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

function addDays(date: string, days: number) {
  const value = new Date(`${date}T00:00:00Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

function formatSlot(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const minute = String(minutes % 60).padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'

  return `${String(hours % 12 || 12).padStart(2, '0')}:${minute} ${period}`
}

export function parseSlot(value: string) {
  const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(value)

  if (!match) return null

  return (
    (Number(match[1]) % 12 +
      (match[3] === 'PM' ? 12 : 0)) * 60 +
    Number(match[2])
  )
}

export async function getSchedule() {
  return Schedule.findOneAndUpdate(
    { key: 'clinic' },
    {
      $setOnInsert: {
        bookingEnabled: false,
        slotDuration: 30,
        advanceBookingDays: 30,
        workingDays: Array.from(
          { length: 7 },
          (_, day) => ({
            day,
            enabled: false,
            shifts: [],
          })
        ),
        blockedDates: [],
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  )
}

export async function getAvailableSlots(date: string, session?: ClientSession) {
  const schedule = session ? await Schedule.findOne({ key: 'clinic' }).session(session).orFail() : await getSchedule()
  const clock = getIndiaClock()

  const unavailable = (reason: string) => ({
    date,
    available: false,
    reason,
    slots: [] as string[],
  })

  if (!schedule.bookingEnabled) {
    return unavailable('Online scheduling is currently closed.')
  }

  if (
    date < clock.date ||
    date > addDays(clock.date, schedule.advanceBookingDays)
  ) {
    return unavailable('Date is outside the booking window.')
  }

  if (schedule.blockedDates.some(item => item.date === date)) {
    return unavailable('Clinic is unavailable on this date.')
  }

  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay()

  const day = schedule.workingDays.find(
    item => item.day === weekday
  )

  if (!day?.enabled) {
    return unavailable('Clinic is closed on this day.')
  }

  const appointments = await Appointment.find({
    date,
    status: {
      $in: ['pending', 'confirmed', 'completed'],
    },
  }).select('time durationMinutes').session(session ?? null).lean()

  const occupied = appointments.flatMap(item => {
    const start = parseSlot(item.time)

    if (start === null) return []

    return [{
      start,
      duration: item.durationMinutes ?? 60,
    }]
  })

  const duration = schedule.slotDuration
  const slots: string[] = []

  for (const shift of day.shifts) {
    const start = timeToMinutes(shift.start)
    const end = timeToMinutes(shift.end)

    for (
      let minute = start;
      minute + duration <= end;
      minute += duration
    ) {
      if (
        date === clock.date &&
        minute <= clock.minutes
      ) continue

      const overlaps = occupied.some(
        booked =>
          minute < booked.start + booked.duration &&
          minute + duration > booked.start
      )

      if (!overlaps) {
        slots.push(formatSlot(minute))
      }
    }
  }

  return {
    date,
    available: slots.length > 0,
    reason: slots.length
      ? ''
      : 'No appointment slots available.',
    slots: [...new Set(slots)],
  }
}

