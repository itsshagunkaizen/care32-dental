import { api } from './api'

export interface WorkingShift {
  start: string
  end: string
}

export interface WorkingDay {
  day: number
  enabled: boolean
  shifts: WorkingShift[]
}

export interface BlockedDate {
  date: string
  reason: string
}

export interface ClinicSchedule {
  bookingEnabled: boolean
  slotDuration: 15 | 20 | 30 | 45 | 60
  advanceBookingDays: number
  workingDays: WorkingDay[]
  blockedDates: BlockedDate[]
}

export interface SlotAvailability {
  date: string
  available: boolean
  reason: string
  slots: string[]
}

export async function getClinicSchedule(): Promise<ClinicSchedule> {
  const response = await api.get('/schedule/settings')
  return response.data.data
}

export async function saveClinicSchedule(
  schedule: ClinicSchedule
): Promise<ClinicSchedule> {
  const response = await api.put('/schedule/settings', {
    bookingEnabled: schedule.bookingEnabled,
    slotDuration: schedule.slotDuration,
    advanceBookingDays: schedule.advanceBookingDays,
    workingDays: schedule.workingDays.map(day => ({
      day: day.day,
      enabled: day.enabled,
      shifts: day.shifts.map(shift => ({
        start: shift.start,
        end: shift.end,
      })),
    })),
    blockedDates: schedule.blockedDates.map(item => ({
      date: item.date,
      reason: item.reason,
    })),
  })

  return response.data.data
}

export async function getAvailableSlots(
  date: string
): Promise<SlotAvailability> {
  const response = await api.get('/schedule/availability', {
    params: { date },
  })

  return response.data.data
}

export async function getBookingWindow() {
  const response = await api.get('/schedule/booking-window')

  return response.data.data as {
    bookingEnabled: boolean
    advanceBookingDays: number
    slotDuration: number
  }
}
