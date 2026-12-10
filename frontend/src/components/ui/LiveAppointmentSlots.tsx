import { useEffect, useState } from 'react'
import {
  Clock,
  RefreshCw,
  CalendarX,
  AlertCircle,
} from 'lucide-react'

import { getAvailableSlots } from '../../services/schedule.service'
import type { SlotAvailability } from '../../services/schedule.service'

interface Props {
  date: string
  selectedTime: string
  onSelect: (time: string) => void
  disabled?: boolean
}

export default function LiveAppointmentSlots({
  date,
  selectedTime,
  onSelect,
  disabled = false,
}: Props) {
  const [revision, setRevision] = useState(0)

  const [result, setResult] = useState<{
    date: string
    revision: number
    data: SlotAvailability | null
    error: string
  } | null>(null)

  useEffect(() => {
    if (!date) return

    let active = true

    getAvailableSlots(date)
      .then(data => {
        if (!active) return

        setResult({
          date,
          revision,
          data,
          error: '',
        })
      })
      .catch(() => {
        if (!active) return

        setResult({
          date,
          revision,
          data: null,
          error: 'Unable to check availability. Please try again.',
        })
      })

    return () => {
      active = false
    }
  }, [date, revision])

  const current =
    result?.date === date &&
    result.revision === revision
      ? result
      : null

  const loading = Boolean(date && !current)

  if (!date) {
    return (
      <div className="rounded-xl bg-ivory p-5 text-sm text-ink/60">
        Select an appointment date to view available times.
      </div>
    )
  }

  return (
    <section className="space-y-4">

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Clock size={18} />
          Available Appointment Times
        </div>

        <button
          type="button"
          disabled={disabled || loading}
          aria-label="Refresh appointment availability"
          onClick={() => {
            onSelect('')
            setRevision(value => value + 1)
          }}
          className="rounded-lg bg-ivory p-3 text-primary disabled:opacity-40"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
        </button>

      </div>

      {loading && (
        <div role="status" className="rounded-xl bg-ivory p-5 text-sm text-ink/60">
          Checking available appointment slots...
        </div>
      )}

      {current?.error && (
        <div role="alert" className="flex gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="shrink-0" />
          {current.error}
        </div>
      )}

      {current?.data && !current.data.available && (
        <div className="flex gap-3 rounded-xl bg-ivory p-5 text-sm text-ink/70">
          <CalendarX size={21} className="shrink-0 text-primary" />
          {current.data.reason}
        </div>
      )}

      {current?.data?.available && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

          {current.data.slots.map(slot => (
            <button
              type="button"
              key={slot}
              disabled={disabled}
              aria-pressed={selectedTime === slot}
              onClick={() => onSelect(slot)}
              className={`rounded-xl border px-3 py-4 text-sm font-medium transition-all disabled:opacity-40 ${
                selectedTime === slot
                  ? 'border-primary bg-primary text-white shadow-md'
                  : 'border-primary/15 bg-white text-primary hover:border-primary'
              }`}
            >
              {slot}
            </button>
          ))}

        </div>
      )}

      <p className="text-xs leading-5 text-ink/50">
        All times are in Indian Standard Time. Availability may change
        before submission. Appointments require clinic confirmation.
      </p>

    </section>
  )
}
