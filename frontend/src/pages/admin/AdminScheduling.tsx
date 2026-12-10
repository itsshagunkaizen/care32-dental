import { useEffect, useRef, useState } from 'react'
import axios from 'axios'

import {
  CalendarClock,
  CalendarDays,
  Clock,
  Plus,
  Trash2,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

import DashboardLayout from '../../components/admin/DashboardLayout'

import {
  getClinicSchedule,
  saveClinicSchedule,
  getAvailableSlots,
} from '../../services/schedule.service'

import type {
  ClinicSchedule,
  WorkingDay,
  WorkingShift,
  SlotAvailability,
} from '../../services/schedule.service'

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]

const DURATIONS = [15, 20, 30, 45, 60] as const

function todayInIndia() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())

  const get = (type: string) =>
    parts.find(part => part.type === type)?.value || ''

  return `${get('year')}-${get('month')}-${get('day')}`
}

function getError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data

    if (Array.isArray(data?.errors) && data.errors.length) {
      return data.errors
        .map((item: { message: string }) => item.message)
        .join(' ')
    }

    return data?.message || 'Unable to connect to the server.'
  }

  return 'Something went wrong. Please try again.'
}

export default function AdminScheduling() {
  const [schedule, setSchedule] = useState<ClinicSchedule | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [revision, setRevision] = useState(0)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [holidayDate, setHolidayDate] = useState('')
  const [holidayReason, setHolidayReason] = useState('')

  const [previewDate, setPreviewDate] = useState(todayInIndia)
  const [preview, setPreview] = useState<SlotAvailability | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)

  const saveLock = useRef(false)

  useEffect(() => {
    let active = true

    getClinicSchedule()
      .then(data => {
        if (!active) return
        setSchedule(data)
        setDirty(false)
        setError('')
      })
      .catch(error => {
        if (active) setError(getError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [revision])

  function update(patch: Partial<ClinicSchedule>) {
    setSchedule(previous =>
      previous ? { ...previous, ...patch } : previous
    )

    setDirty(true)
    setMessage('')
    setPreview(null)
  }

  function updateDay(
    dayNumber: number,
    patch: Partial<WorkingDay>
  ) {
    if (!schedule) return

    update({
      workingDays: schedule.workingDays.map(day =>
        day.day === dayNumber
          ? { ...day, ...patch }
          : day
      ),
    })
  }

  function updateShift(
    day: WorkingDay,
    index: number,
    patch: Partial<WorkingShift>
  ) {
    updateDay(day.day, {
      shifts: day.shifts.map((shift, i) =>
        i === index ? { ...shift, ...patch } : shift
      ),
    })
  }

  function addHoliday() {
    if (!schedule || !holidayDate) return

    if (schedule.blockedDates.some(
      item => item.date === holidayDate
    )) {
      setError('This date is already blocked.')
      return
    }

    update({
      blockedDates: [
        ...schedule.blockedDates,
        {
          date: holidayDate,
          reason: holidayReason.trim(),
        },
      ].sort((a, b) => a.date.localeCompare(b.date)),
    })

    setHolidayDate('')
    setHolidayReason('')
    setError('')
  }

  async function save() {
    if (!schedule || saveLock.current) return

    if (!window.confirm(
      'Save clinic scheduling changes? Existing appointments will not be automatically cancelled.'
    )) return

    saveLock.current = true
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const result = await saveClinicSchedule(schedule)

      setSchedule(result)
      setDirty(false)
      setPreview(null)
      setMessage('Clinic scheduling settings saved successfully.')
    } catch (error) {
      setError(getError(error))
    } finally {
      saveLock.current = false
      setSaving(false)
    }
  }

  async function checkAvailability() {
    if (!previewDate || dirty || previewLoading) return

    setPreviewLoading(true)
    setPreview(null)
    setError('')

    try {
      setPreview(await getAvailableSlots(previewDate))
    } catch (error) {
      setError(getError(error))
    } finally {
      setPreviewLoading(false)
    }
  }

  return (
    <DashboardLayout>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-4xl text-primary">
            Clinic Scheduling
          </h1>
          <p className="mt-3 text-sm text-ink/60">
            Manage working hours, holidays and appointment availability.
          </p>
        </div>

        <button
          disabled={loading || saving || previewLoading}
          onClick={() => {
            if (dirty && !window.confirm('Discard unsaved changes?')) return
            setLoading(true)
            setPreview(null)
            setRevision(value => value + 1)
          }}
          className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm text-primary disabled:opacity-40"
        >
          <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {error && (
        <div role="alert" className="mt-5 flex gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} className="shrink-0" />
          {error}
        </div>
      )}

      {message && (
        <div role="status" className="mt-5 flex gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 size={20} />
          {message}
        </div>
      )}

      {loading && (
        <p className="py-12 text-center text-sm text-ink/60">
          Loading clinic scheduling settings...
        </p>
      )}

      {!loading && schedule && (
        <fieldset disabled={saving || previewLoading} className="mt-7 min-w-0 space-y-6">

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between gap-4">
              <div>
                <CalendarClock size={28} className="text-primary" />
                <h2 className="mt-4 font-heading text-2xl text-primary">
                  Online Scheduling
                </h2>
                <p className="mt-2 text-sm text-ink/60">
                  {schedule.bookingEnabled
                    ? 'Online scheduling enabled in configuration.'
                    : 'Online scheduling is paused.'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-label="Enable online scheduling"
                aria-checked={schedule.bookingEnabled}
                onClick={() => update({
                  bookingEnabled: !schedule.bookingEnabled,
                })}
                className={`flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors ${
                  schedule.bookingEnabled ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  schedule.bookingEnabled ? 'translate-x-6' : ''
                }`} />
              </button>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">

              <label className="block">
                <span className="text-sm font-semibold text-primary">
                  Appointment Duration
                </span>

                <select
                  value={schedule.slotDuration}
                  onChange={event => update({
                    slotDuration: Number(event.target.value) as ClinicSchedule['slotDuration'],
                  })}
                  className="mt-2 w-full rounded-xl border border-primary/20 p-4 text-sm"
                >
                  {DURATIONS.map(duration => (
                    <option key={duration} value={duration}>
                      {duration} minutes
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-primary">
                  Advance Booking Window
                </span>

                <select
                  value={schedule.advanceBookingDays}
                  onChange={event => update({
                    advanceBookingDays: Number(event.target.value),
                  })}
                  className="mt-2 w-full rounded-xl border border-primary/20 p-4 text-sm"
                >
                  {Array.from({ length: 90 }, (_, i) => i + 1).map(days => (
                    <option key={days} value={days}>
                      {days} days
                    </option>
                  ))}
                </select>
              </label>

            </div>

          </section>

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <Clock size={27} className="text-primary" />

            <h2 className="mt-4 font-heading text-2xl text-primary">
              Weekly Working Hours
            </h2>

            <p className="mt-2 text-sm text-ink/60">
              Configure up to four separate shifts for each working day.
            </p>

            <div className="mt-6 space-y-4">

              {DAY_ORDER.map(dayNumber => {
                const day = schedule.workingDays.find(
                  item => item.day === dayNumber
                )

                if (!day) return null

                return (
                  <article key={day.day} className="rounded-2xl border border-primary/10 p-4">

                    <div className="flex items-center justify-between gap-4">

                      <div>
                        <h3 className="font-semibold text-primary">
                          {DAYS[day.day]}
                        </h3>
                        <p className="mt-1 text-xs text-ink/50">
                          {day.enabled ? 'Working day' : 'Closed'}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        aria-label={`Enable ${DAYS[day.day]}`}
                        checked={day.enabled}
                        onChange={event => updateDay(day.day, {
                          enabled: event.target.checked,
                        })}
                        className="h-5 w-5 accent-primary"
                      />

                    </div>

                    {day.enabled && (
                      <div className="mt-4 space-y-3">

                        {day.shifts.map((shift, index) => (
                          <div key={index} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">

                            <label className="min-w-0">
                              <span className="text-xs text-ink/60">Opening</span>
                              <input
                                type="time"
                                value={shift.start}
                                onChange={event => updateShift(day, index, {
                                  start: event.target.value,
                                })}
                                className="mt-1 w-full rounded-lg border border-primary/20 p-2 text-sm"
                              />
                            </label>

                            <label className="min-w-0">
                              <span className="text-xs text-ink/60">Closing</span>
                              <input
                                type="time"
                                value={shift.end}
                                onChange={event => updateShift(day, index, {
                                  end: event.target.value,
                                })}
                                className="mt-1 w-full rounded-lg border border-primary/20 p-2 text-sm"
                              />
                            </label>

                            <button
                              type="button"
                              aria-label="Remove shift"
                              onClick={() => updateDay(day.day, {
                                shifts: day.shifts.filter((_, i) => i !== index),
                              })}
                              className="rounded-lg bg-red-50 p-3 text-red-600"
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>
                        ))}

                        <button
                          type="button"
                          disabled={day.shifts.length >= 4}
                          onClick={() => updateDay(day.day, {
                            shifts: [
                              ...day.shifts,
                              { start: '10:00', end: '13:00' },
                            ],
                          })}
                          className="flex items-center gap-2 rounded-lg bg-ivory px-4 py-3 text-xs font-semibold text-primary disabled:opacity-40"
                        >
                          <Plus size={15} />
                          Add Shift
                        </button>

                      </div>
                    )}

                  </article>
                )
              })}

            </div>

          </section>

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <CalendarDays size={28} className="text-primary" />

            <h2 className="mt-4 font-heading text-2xl text-primary">
              Holidays and Blocked Dates
            </h2>

            <div className="mt-5 grid gap-3 md:grid-cols-[1fr_2fr_auto]">

              <input
                aria-label="Holiday date"
                type="date"
                min={todayInIndia()}
                value={holidayDate}
                onChange={event => setHolidayDate(event.target.value)}
                className="rounded-xl border border-primary/20 p-3 text-sm"
              />

              <input
                aria-label="Reason for closure"
                value={holidayReason}
                maxLength={150}
                onChange={event => setHolidayReason(event.target.value)}
                placeholder="Reason for closure (optional)"
                className="rounded-xl border border-primary/20 p-3 text-sm"
              />

              <button
                type="button"
                disabled={!holidayDate}
                onClick={addHoliday}
                className="rounded-xl bg-primary px-5 py-3 text-sm text-white disabled:opacity-40"
              >
                Block Date
              </button>

            </div>

            <div className="mt-5 space-y-3">

              {schedule.blockedDates.map(item => (
                <div key={item.date} className="flex items-center justify-between gap-3 rounded-xl bg-ivory p-4">

                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {item.date}
                    </p>
                    <p className="mt-1 text-xs text-ink/60">
                      {item.reason || 'Clinic unavailable'}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Unblock ${item.date}`}
                    onClick={() => update({
                      blockedDates: schedule.blockedDates.filter(
                        date => date.date !== item.date
                      ),
                    })}
                    className="rounded-lg bg-white p-3 text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              ))}

              {!schedule.blockedDates.length && (
                <p className="py-4 text-sm text-ink/50">
                  No blocked dates configured.
                </p>
              )}

            </div>

          </section>

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <h2 className="font-heading text-2xl text-primary">
              Live Availability Preview
            </h2>

            <p className="mt-2 text-sm text-ink/60">
              Check available slots using saved clinic settings and existing appointments.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">

              <input
                type="date"
                aria-label="Availability preview date"
                min={todayInIndia()}
                value={previewDate}
                onChange={event => {
                  setPreviewDate(event.target.value)
                  setPreview(null)
                }}
                className="rounded-xl border border-primary/20 p-3 text-sm"
              />

              <button
                type="button"
                disabled={dirty || previewLoading || !previewDate}
                onClick={() => void checkAvailability()}
                className="rounded-xl bg-primary px-5 py-3 text-sm text-white disabled:opacity-40"
              >
                {previewLoading ? 'Checking...' : 'Check Availability'}
              </button>

            </div>

            {dirty && (
              <p className="mt-4 text-xs text-amber-700">
                Save your changes before checking availability.
              </p>
            )}

            {preview && (
              <div className="mt-5">

                {!preview.available ? (
                  <p className="rounded-xl bg-ivory p-4 text-sm text-ink/70">
                    {preview.reason}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">

                    {preview.slots.map(slot => (
                      <span
                        key={slot}
                        className="rounded-xl bg-mint/40 px-4 py-3 text-sm font-medium text-primary"
                      >
                        {slot}
                      </span>
                    ))}

                  </div>
                )}

              </div>
            )}

          </section>

          <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-white p-4 shadow-xl">

            <p className="text-sm text-ink/60">
              {dirty ? 'Unsaved changes' : 'All changes saved'}
            </p>

            <button
              type="button"
              disabled={!dirty || saving}
              onClick={() => void save()}
              className="flex items-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white disabled:opacity-40"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Schedule'}
            </button>

          </div>

        </fieldset>
      )}

    </DashboardLayout>
  )
}
