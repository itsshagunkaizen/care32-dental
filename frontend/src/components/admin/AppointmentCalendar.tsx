import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from 'lucide-react'

interface Props {
  selectedDate: string
  onSelectDate: (date: string) => void
}

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function todayInIndia() {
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

export default function AppointmentCalendar({
  selectedDate,
  onSelectDate,
}: Props) {
  const today = todayInIndia()

  const [month, setMonth] = useState(() => {
    const [year, month] = (selectedDate || today)
      .split('-')
      .map(Number)

    return new Date(year, month - 1, 1)
  })

  const year = month.getFullYear()
  const monthIndex = month.getMonth()

  const firstDay = new Date(year, monthIndex, 1).getDay()
  const offset = (firstDay + 6) % 7

  const days = new Date(year, monthIndex + 1, 0).getDate()

  const cells = Array.from(
    { length: Math.ceil((offset + days) / 7) * 7 },
    (_, index) => index - offset + 1
  )

  function changeMonth(amount: number) {
    setMonth(new Date(year, monthIndex + amount, 1))
  }

  function selectToday() {
    const [y, m] = today.split('-').map(Number)
    setMonth(new Date(y, m - 1, 1))
    onSelectDate(today)
  }

  return (
    <section className="rounded-3xl border border-primary/10 bg-white p-5 shadow-sm">

      <div className="flex items-center gap-2 text-primary">
        <CalendarDays size={21} />
        <h2 className="font-heading text-xl">Appointment Calendar</h2>
      </div>

      <div className="mt-6 flex items-center justify-between">

        <button
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
          className="rounded-xl p-2 text-primary hover:bg-ivory"
        >
          <ChevronLeft size={21} />
        </button>

        <p className="text-sm font-semibold text-primary">
          {month.toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric',
          })}
        </p>

        <button
          aria-label="Next month"
          onClick={() => changeMonth(1)}
          className="rounded-xl p-2 text-primary hover:bg-ivory"
        >
          <ChevronRight size={21} />
        </button>

      </div>

      <div className="mt-5 grid grid-cols-7 gap-1">

        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
          <div
            key={index}
            className="py-2 text-center text-xs font-semibold text-ink/50"
          >
            {day}
          </div>
        ))}

        {cells.map((day, index) => {
          if (day < 1 || day > days) {
            return <div key={`empty-${index}`} />
          }

          const value = dateKey(year, monthIndex, day)
          const selected = value === selectedDate
          const isToday = value === today

          return (
            <button
              key={value}
              aria-label={value}
              aria-pressed={selected}
              onClick={() => onSelectDate(value)}
              className={`relative aspect-square rounded-xl text-xs font-semibold transition
                ${selected
                  ? 'bg-primary text-white'
                  : 'text-primary hover:bg-mint/30'}
                ${isToday && !selected
                  ? 'ring-1 ring-primary'
                  : ''}
              `}
            >
              {day}
            </button>
          )
        })}

      </div>

      <div className="mt-5 flex gap-2">

        <button
          onClick={selectToday}
          className="flex-1 rounded-xl bg-primary px-3 py-3 text-xs font-semibold text-white"
        >
          Today
        </button>

        <button
          onClick={() => onSelectDate('')}
          className="flex-1 rounded-xl border border-primary/20 px-3 py-3 text-xs font-semibold text-primary"
        >
          All Dates
        </button>

      </div>

      <p className="mt-4 text-xs text-ink/50">
        {selectedDate
          ? `Selected date: ${selectedDate}`
          : 'Showing appointments across all dates'}
      </p>

    </section>
  )
}
