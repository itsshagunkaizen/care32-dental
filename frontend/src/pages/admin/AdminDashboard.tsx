import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Users,
  ArrowRight,
  RefreshCw,
  Calendar,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'
import DashboardLayout from '../../components/admin/DashboardLayout'
import AppointmentStatusBadge from '../../components/admin/AppointmentStatusBadge'

import {
  getAppointmentStats,
  listAppointments,
  getAppointmentManagementError,
} from '../../services/appointmentManagement.service'

import type {
  AppointmentStats,
  AppointmentRecord,
} from '../../services/appointmentManagement.service'

function formatDate(value: string) {
  return new Date(`${value}T00:00:00+05:30`).toLocaleDateString(
    'en-IN',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    }
  )
}

function timeValue(time: string) {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)

  if (!match) return 9999

  return (
    (Number(match[1]) % 12) * 60 +
    Number(match[2]) +
    (match[3].toUpperCase() === 'PM' ? 720 : 0)
  )
}

export default function AdminDashboard() {
  const { admin } = useAuth()

  const [stats, setStats] = useState<AppointmentStats | null>(null)
  const [today, setToday] = useState<AppointmentRecord[]>([])
  const [todayTotal, setTodayTotal] = useState(0)
  const [recent, setRecent] = useState<AppointmentRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const requestVersion = useRef(0)

  const loadDashboard = useCallback(async () => {
    const version = ++requestVersion.current

    setLoading(true)
    setError('')

    try {
      const [statistics, recentResult] = await Promise.all([
        getAppointmentStats(),
        listAppointments({ limit: 5 }),
      ])

      const todayResult = await listAppointments({
        date: statistics.date,
        limit: 100,
      })

      if (version !== requestVersion.current) return

      setStats(statistics)
      setRecent(recentResult.data)
      setTodayTotal(todayResult.pagination.total)

      setToday(
        [...todayResult.data].sort(
          (a, b) => timeValue(a.time) - timeValue(b.time)
        )
      )

      setLastUpdated(new Date())
    } catch (error) {
      if (version === requestVersion.current) {
        setError(getAppointmentManagementError(error))
      }
    } finally {
      if (version === requestVersion.current) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDashboard()
    }, 0)

    return () => {
      window.clearTimeout(timer)
      requestVersion.current += 1
    }
  }, [loadDashboard])

  const cards = [
    {
      label: "Today's Appointments",
      value: stats?.today,
      icon: CalendarDays,
      color: 'bg-mint/40 text-primary',
    },
    {
      label: 'Pending Requests',
      value: stats?.pending,
      icon: Clock,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Confirmed',
      value: stats?.confirmed,
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Completed',
      value: stats?.completed,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Cancelled',
      value: stats?.cancelled,
      icon: XCircle,
      color: 'bg-red-50 text-red-600',
    },
    {
      label: 'Total Appointments',
      value: stats?.total,
      icon: Users,
      color: 'bg-ivory text-primary',
    },
  ]

  return (
    <DashboardLayout>

      <section className="relative overflow-hidden rounded-3xl bg-primary p-7 text-white lg:p-10">

        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">

          <div>

            <p className="text-xs font-semibold tracking-[0.2em] text-mint">
              CLINIC OVERVIEW
            </p>

            <h1 className="mt-4 font-heading text-3xl lg:text-4xl">
              Welcome, {admin?.name}
            </h1>

            <p className="mt-3 text-sm text-white/65">
              Manage appointments and keep your clinic running smoothly.
            </p>

          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">

            <Calendar size={24} className="text-mint" />

            <div>
              <p className="text-xs text-white/60">Clinic Date</p>
              <p className="mt-1 text-sm font-semibold">
                {stats ? formatDate(stats.date) : 'Loading...'}
              </p>
            </div>

          </div>

        </div>

      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="font-heading text-2xl text-primary">
            Clinic at a Glance
          </h2>

          <p className="mt-1 text-xs text-ink/50">
            {lastUpdated
              ? `Last updated: ${lastUpdated.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`
              : 'Appointment statistics'}
          </p>
        </div>

        <button
          disabled={loading}
          onClick={() => void loadDashboard()}
          className="flex items-center gap-2 rounded-xl border border-primary/10 bg-white px-4 py-3 text-xs font-semibold text-primary disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>

      </div>

      {error && (
        <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
          {lastUpdated && ' Previously loaded data may be outdated.'}
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-6">

        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >

            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}>
              <card.icon size={22} />
            </div>

            <p className="mt-5 text-xs text-ink/60">
              {card.label}
            </p>

            <p className="mt-2 font-heading text-3xl text-primary">
              {card.value ?? '-'}
            </p>

          </article>
        ))}

      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">

        <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between gap-3">

            <div>
              <h2 className="font-heading text-2xl text-primary">
                Today's Schedule
              </h2>

              <p className="mt-1 text-xs text-ink/50">
                Appointments ordered by time
              </p>
            </div>

            <CalendarDays size={24} className="text-primary-light" />

          </div>

          <div className="mt-6 space-y-3">

            {today.slice(0, 8).map((appointment) => (
              <article
                key={appointment.id}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-primary/10 p-4"
              >

                <div className="rounded-xl bg-ivory px-3 py-3 text-xs font-semibold text-primary">
                  {appointment.time}
                </div>

                <div className="min-w-0 flex-1">

                  <p className="break-words text-sm font-semibold text-primary">
                    {appointment.patientName}
                  </p>

                  <p className="mt-1 text-xs text-ink/60">
                    {appointment.treatment}
                  </p>

                </div>

                <AppointmentStatusBadge status={appointment.status} />

              </article>
            ))}

            {loading && today.length === 0 && (
              <p className="py-8 text-center text-sm text-ink/50">
                Loading schedule...
              </p>
            )}

            {!loading && !error && today.length === 0 && (
              <p className="rounded-xl bg-ivory py-10 text-center text-sm text-ink/60">
                No appointments scheduled today.
              </p>
            )}

          </div>

          <Link
            to={`/admin/appointments${stats ? `?date=${stats.date}` : ''}`}
            className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View full schedule
            {todayTotal > 8 && ` (${todayTotal})`}
            <ArrowRight size={17} />
          </Link>

        </section>

        <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

          <h2 className="font-heading text-2xl text-primary">
            Recent Appointments
          </h2>

          <p className="mt-1 text-xs text-ink/50">
            Latest requests received by the clinic
          </p>

          <div className="mt-6 divide-y divide-primary/10">

            {recent.map((appointment) => (
              <article
                key={appointment.id}
                className="flex flex-wrap items-center gap-3 py-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint/30 text-sm font-semibold text-primary">
                  {appointment.patientName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">

                  <p className="break-words text-sm font-semibold text-primary">
                    {appointment.patientName}
                  </p>

                  <p className="mt-1 text-xs text-ink/60">
                    {appointment.treatment}
                  </p>

                  <p className="mt-1 text-xs text-ink/50">
                    {formatDate(appointment.date)} | {appointment.time}
                  </p>

                </div>

                <AppointmentStatusBadge status={appointment.status} />

              </article>
            ))}

            {loading && recent.length === 0 && (
              <p className="py-8 text-center text-sm text-ink/50">
                Loading appointments...
              </p>
            )}

            {!loading && !error && recent.length === 0 && (
              <p className="py-10 text-center text-sm text-ink/60">
                No appointment requests yet.
              </p>
            )}

          </div>

          <Link
            to="/admin/appointments"
            className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Manage all appointments
            <ArrowRight size={17} />
          </Link>

        </section>

      </div>

      <footer className="mt-10 text-center text-xs text-ink/40">
        Care 32 Dental Clinic | Authorized Staff Workspace
      </footer>

    </DashboardLayout>
  )
}

