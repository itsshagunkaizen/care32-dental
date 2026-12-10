import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import {
  Search,
  RefreshCw,
  Eye,
  Check,
  X,
  CheckCircle2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'

import DashboardLayout from '../../components/admin/DashboardLayout'
import AppointmentStatusBadge from '../../components/admin/AppointmentStatusBadge'
import AppointmentCalendar from '../../components/admin/AppointmentCalendar'
import AppointmentDetailsDialog from '../../components/admin/AppointmentDetailsDialog'
import AppointmentActionDialog from '../../components/admin/AppointmentActionDialog'

import {
  listAppointments,
  updateAppointmentStatus,
  getAppointmentManagementError,
} from '../../services/appointmentManagement.service'

import type {
  AppointmentRecord,
  AppointmentStatus,
} from '../../services/appointmentManagement.service'

type TargetStatus = Exclude<AppointmentStatus, 'pending'>

interface PendingAction {
  appointment: AppointmentRecord
  status: TargetStatus
}

const statuses = [
  'all',
  'pending',
  'confirmed',
  'completed',
  'cancelled',
] as const

export default function AdminAppointments() {
  const { admin } = useAuth()
  const [params, setParams] = useSearchParams()

  const selectedDate = params.get('date') || ''

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([])
  const [status, setStatus] = useState<AppointmentStatus | 'all'>('all')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [revision, setRevision] = useState(0)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const [pending, setPending] = useState<PendingAction | null>(null)

  const lock = useRef(false)

  const canComplete =
    admin?.role === 'admin' || admin?.role === 'doctor'

  useEffect(() => {
    let active = true

    listAppointments({
      status,
      date: selectedDate || undefined,
      search,
      page,
      limit: 20,
    })
      .then((result) => {
        if (!active) return

        setAppointments(result.data)
        setTotal(result.pagination.total)
        setTotalPages(Math.max(result.pagination.totalPages, 1))
        setError('')
      })
      .catch((error) => {
        if (!active) return

        setAppointments([])
        setTotal(0)
        setError(getAppointmentManagementError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [status, selectedDate, search, page, revision])

  function refresh() {
    setLoading(true)
    setError('')
    setRevision((value) => value + 1)
  }

  function selectDate(date: string) {
    if (date === selectedDate) return

    setLoading(true)
    setPage(1)

    setParams((current) => {
      const next = new URLSearchParams(current)

      if (date) next.set('date', date)
      else next.delete('date')

      return next
    })
  }

  async function performAction(reason: string) {
    if (!pending || lock.current) return

    lock.current = true
    setBusy(true)
    setError('')
    setNotice('')

    try {
      const updated = await updateAppointmentStatus(
        pending.appointment.id,
        pending.status,
        reason
      )

      setNotice(
        `${updated.patientName}: appointment ${updated.status} successfully.`
      )

      setPending(null)
      setPage(1)
      refresh()
    } catch (error) {
      setPending(null)
      setError(getAppointmentManagementError(error))
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  const actionClass =
    'inline-flex items-center gap-1 rounded-lg border border-primary/15 px-3 py-2 text-xs font-semibold text-primary hover:bg-ivory disabled:opacity-50'

  return (
    <DashboardLayout>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="font-heading text-4xl text-primary">
            Appointments
          </h1>

          <p className="mt-3 text-sm text-ink/60">
            Manage patient requests and clinic schedules.
          </p>

        </div>

        <button
          onClick={refresh}
          disabled={loading || busy}
          className="flex items-center gap-2 rounded-xl border border-primary/10 bg-white px-5 py-3 text-sm font-semibold text-primary disabled:opacity-50"
        >
          <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>

      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {notice && (
        <p role="status" className="mt-5 rounded-xl bg-mint/30 p-4 text-sm text-primary">
          {notice}
        </p>
      )}

      <div className="mt-8 grid items-start gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">

        <div>

          <AppointmentCalendar
            selectedDate={selectedDate}
            onSelectDate={selectDate}
          />

          <div className="mt-5 rounded-2xl bg-primary p-5 text-white">

            <CalendarDays size={24} className="text-mint" />

            <p className="mt-4 text-xs text-white/60">
              Matching Appointments
            </p>

            <p className="mt-2 font-heading text-4xl">
              {loading ? '-' : total}
            </p>

            <p className="mt-2 text-xs text-white/60">
              Based on selected filters
            </p>

          </div>

        </div>

        <div className="min-w-0">

          <form
            onSubmit={(event) => {
              event.preventDefault()

              setLoading(true)
              setPage(1)
              setSearch(searchInput.trim())
              setRevision((value) => value + 1)
            }}
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/10 bg-white p-4"
          >

            <Search size={20} className="text-primary/50" />

            <input
              aria-label="Search appointments"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search patient, phone or treatment..."
              maxLength={100}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />

            <button
              type="submit"
              disabled={busy}
              className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white"
            >
              Search
            </button>

            {search && (
              <button
                type="button"
                onClick={() => {
                  setLoading(true)
                  setSearch('')
                  setSearchInput('')
                  setPage(1)
                }}
                className="text-xs text-primary"
              >
                Clear
              </button>
            )}

          </form>

          <div className="mt-5 flex flex-wrap gap-2">

            {statuses.map((value) => (
              <button
                key={value}
                aria-pressed={status === value}
                onClick={() => {
                  if (status === value) return

                  setLoading(true)
                  setPage(1)
                  setStatus(value)
                }}
                className={`rounded-xl px-4 py-3 text-xs font-semibold capitalize ${
                  status === value
                    ? 'bg-primary text-white'
                    : 'border border-primary/10 bg-white text-primary'
                }`}
              >
                {value === 'all' ? 'All Appointments' : value}
              </button>
            ))}

          </div>

          <div className="mt-5 overflow-x-auto rounded-3xl border border-primary/10 bg-white shadow-sm">

            <table className="w-full min-w-[760px] text-left text-sm">

              <thead className="bg-primary text-white">

                <tr>

                  {['Patient', 'Treatment', 'Schedule', 'Status', 'Actions'].map((label) => (
                    <th
                      key={label}
                      className="p-4 text-xs font-semibold"
                    >
                      {label}
                    </th>
                  ))}

                </tr>

              </thead>

              <tbody className="divide-y divide-primary/10">

                {!loading && appointments.map((appointment) => (
                  <tr
                    key={appointment.id}
                    className="align-top transition hover:bg-ivory"
                  >

                    <td className="p-4">

                      <p className="font-semibold text-primary">
                        {appointment.patientName}
                      </p>

                      <p className="mt-1 text-xs text-ink/60">
                        {appointment.phone}
                      </p>

                    </td>

                    <td className="p-4 text-xs text-ink/70">
                      {appointment.treatment}
                    </td>

                    <td className="p-4">

                      <p className="text-xs font-semibold text-primary">
                        {appointment.date}
                      </p>

                      <p className="mt-1 text-xs text-ink/60">
                        {appointment.time}
                      </p>

                    </td>

                    <td className="p-4">
                      <AppointmentStatusBadge status={appointment.status} />
                    </td>

                    <td className="p-4">

                      <div className="flex max-w-[210px] flex-wrap gap-2">

                        <button
                          onClick={() => setDetailsId(appointment.id)}
                          className={actionClass}
                        >
                          <Eye size={14} />
                          Details
                        </button>

                        {appointment.status === 'pending' && (
                          <button
                            disabled={busy}
                            onClick={() => setPending({
                              appointment,
                              status: 'confirmed',
                            })}
                            className={actionClass}
                          >
                            <Check size={14} />
                            Confirm
                          </button>
                        )}

                        {appointment.status === 'confirmed' && canComplete && (
                          <button
                            disabled={busy}
                            onClick={() => setPending({
                              appointment,
                              status: 'completed',
                            })}
                            className={actionClass}
                          >
                            <CheckCircle2 size={14} />
                            Complete
                          </button>
                        )}

                        {['pending', 'confirmed'].includes(appointment.status) && (
                          <button
                            disabled={busy}
                            onClick={() => setPending({
                              appointment,
                              status: 'cancelled',
                            })}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            <X size={14} />
                            Cancel
                          </button>
                        )}

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {loading && (
              <div className="p-12 text-center text-sm text-ink/50">
                Loading appointments...
              </div>
            )}

            {!loading && !error && appointments.length === 0 && (
              <div className="p-12 text-center text-sm text-ink/60">
                No appointments match the selected filters.
              </div>
            )}

          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

            <p className="text-xs text-ink/60">
              {total} matching records
            </p>

            <div className="flex items-center gap-3">

              <button
                aria-label="Previous page"
                disabled={page <= 1 || loading || busy}
                onClick={() => {
                  setLoading(true)
                  setPage((value) => value - 1)
                }}
                className="rounded-xl border border-primary/10 bg-white p-3 text-primary disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-xs text-primary">
                Page {page} of {totalPages}
              </span>

              <button
                aria-label="Next page"
                disabled={page >= totalPages || loading || busy}
                onClick={() => {
                  setLoading(true)
                  setPage((value) => value + 1)
                }}
                className="rounded-xl border border-primary/10 bg-white p-3 text-primary disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>

            </div>

          </div>

        </div>

      </div>

      {detailsId && (
        <AppointmentDetailsDialog
          key={detailsId}
          appointmentId={detailsId}
          onClose={() => setDetailsId(null)}
        />
      )}

      {pending && (
        <AppointmentActionDialog
          key={`${pending.appointment.id}-${pending.status}`}
          appointment={pending.appointment}
          status={pending.status}
          busy={busy}
          onCancel={() => {
            if (!busy) setPending(null)
          }}
          onConfirm={(reason) => void performAction(reason)}
        />
      )}

    </DashboardLayout>
  )
}
