import { useEffect, useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

import {
  CalendarDays,
  Users,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from 'lucide-react'

import DashboardLayout from '../../components/admin/DashboardLayout'

import { getClinicAnalytics } from '../../services/analytics.service'
import type { ClinicAnalytics } from '../../services/analytics.service'

import {
  getAppointmentManagementError,
} from '../../services/appointmentManagement.service'

const COLORS = [
  '#C4A574',
  '#60A5FA',
  '#1C6268',
  '#E57373',
]

function monthLabel(value: string) {
  return new Date(`${value}-01T00:00:00Z`)
    .toLocaleDateString('en-IN', {
      month: 'short',
      year: '2-digit',
      timeZone: 'UTC',
    })
}

export default function AdminAnalytics() {
  const [months, setMonths] = useState(6)
  const [revision, setRevision] = useState(0)
  const [data, setData] = useState<ClinicAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getClinicAnalytics(months)
      .then((result) => {
        if (!active) return
        setData(result)
        setError('')
      })
      .catch((error) => {
        if (!active) return
        setData(null)
        setError(getAppointmentManagementError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [months, revision])

  const cards = [
    {
      label: 'Total Appointments',
      value: data?.total,
      icon: CalendarDays,
    },
    {
      label: 'Unique Contacts',
      value: data?.uniqueContacts,
      icon: Users,
    },
    {
      label: 'Completion Rate',
      value: data ? `${data.completionRate}%` : undefined,
      icon: CheckCircle2,
    },
    {
      label: 'Cancellation Rate',
      value: data ? `${data.cancellationRate}%` : undefined,
      icon: XCircle,
    },
  ]

  const distribution = data
    ? Object.entries(data.statuses).map(([name, value], index) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value,
        color: COLORS[index],
      }))
    : []

  const maximumTreatmentCount = Math.max(
    1,
    ...(data?.treatments.map((item) => item.count) || [])
  )

  return (
    <DashboardLayout>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="font-heading text-4xl text-primary">
            Clinic Analytics
          </h1>

          <p className="mt-3 text-sm text-ink/60">
            Understand appointment activity and treatment demand.
          </p>
        </div>

        <div className="flex gap-3">

          <select
            aria-label="Analytics period"
            value={months}
            onChange={(event) => {
              setLoading(true)
              setMonths(Number(event.target.value))
            }}
            className="rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm text-primary"
          >
            <option value={1}>Current Month</option>
            <option value={3}>Last 3 Months</option>
            <option value={6}>Last 6 Months</option>
            <option value={12}>Last 12 Months</option>
          </select>

          <button
            aria-label="Refresh analytics"
            disabled={loading}
            onClick={() => {
              setLoading(true)
              setRevision((value) => value + 1)
            }}
            className="rounded-xl bg-white p-3 text-primary disabled:opacity-50"
          >
            <RefreshCw
              size={20}
              className={loading ? 'animate-spin' : ''}
            />
          </button>

        </div>

      </div>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">

        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint/40 text-primary">
              <card.icon size={23} />
            </div>

            <p className="mt-4 text-xs text-ink/60">
              {card.label}
            </p>

            <p className="mt-2 font-heading text-3xl text-primary">
              {loading ? '-' : card.value ?? '-'}
            </p>

          </article>
        ))}

      </div>

      {loading && (
        <p className="py-12 text-center text-sm text-ink/50">
          Loading clinic analytics...
        </p>
      )}

      {!loading && data && (
        <>

          <p className="mt-5 text-xs text-ink/50">
            Scheduled dates from {data.period.startDate} to before {data.period.endDateExclusive}.
            Includes all appointment statuses.
          </p>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">

            <section className="min-w-0 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

              <h2 className="font-heading text-2xl text-primary">
                Monthly Trends
              </h2>

              <p className="mt-2 text-xs text-ink/50">
                Scheduled appointments and completed visits
              </p>

              <div className="mt-6 h-72 min-w-0">

                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.monthly}>

                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

                    <XAxis
                      dataKey="month"
                      tickFormatter={monthLabel}
                      tick={{ fontSize: 11 }}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip labelFormatter={(value) => monthLabel(String(value))} />

                    <Legend />

                    <Area
                      type="monotone"
                      dataKey="total"
                      name="Appointments"
                      stroke="#103E43"
                      fill="#B7DED3"
                      fillOpacity={0.5}
                    />

                    <Area
                      type="monotone"
                      dataKey="completed"
                      name="Completed"
                      stroke="#C4A574"
                      fill="#C4A574"
                      fillOpacity={0.2}
                    />

                  </AreaChart>
                </ResponsiveContainer>

              </div>

            </section>

            <section className="min-w-0 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

              <h2 className="font-heading text-2xl text-primary">
                Appointment Distribution
              </h2>

              {data.total === 0 ? (
                <p className="py-20 text-center text-sm text-ink/50">
                  No appointment data for this period.
                </p>
              ) : (
                <div className="mt-6 h-72">

                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>

                      <Pie
                        data={distribution}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={95}
                        paddingAngle={3}
                      >
                        {distribution.map((item) => (
                          <Cell
                            key={item.name}
                            fill={item.color}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend />

                    </PieChart>
                  </ResponsiveContainer>

                </div>
              )}

            </section>

          </div>

          <section className="mt-6 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

            <h2 className="font-heading text-2xl text-primary">
              Treatment Demand
            </h2>

            <p className="mt-2 text-xs text-ink/50">
              Most requested treatments by appointment count.
            </p>

            <div className="mt-7 space-y-5">

              {data.treatments.map((item) => (
                <div key={item.name}>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-primary">{item.name}</span>
                    <span className="font-semibold text-primary">
                      {item.count}
                    </span>
                  </div>

                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-ivory">

                    <div
                      className="h-full rounded-full bg-primary-light transition-all"
                      style={{
                        width: `${item.count / maximumTreatmentCount * 100}%`,
                      }}
                    />

                  </div>

                </div>
              ))}

              {data.treatments.length === 0 && (
                <p className="py-6 text-sm text-ink/50">
                  No treatment requests for this period.
                </p>
              )}

            </div>

          </section>

          <p className="mt-6 text-xs leading-6 text-ink/50">
            Completion and cancellation rates are calculated using
            all appointments in the selected period, including
            pending and confirmed requests. Unique contacts are
            based on phone numbers, not unique clinical patients.
          </p>

        </>
      )}

    </DashboardLayout>
  )
}
