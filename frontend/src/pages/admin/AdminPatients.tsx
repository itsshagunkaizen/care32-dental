import { useEffect, useState } from 'react'
import {
  Search,
  Users,
  Phone,
  MessageCircle,
  History,
  RefreshCw,
  X,
} from 'lucide-react'

import DashboardLayout from '../../components/admin/DashboardLayout'
import AppointmentStatusBadge from '../../components/admin/AppointmentStatusBadge'

import {
  listPatients,
  getPatientHistory,
} from '../../services/patient.service'

import type { PatientContact } from '../../services/patient.service'

import type {
  AppointmentRecord,
} from '../../services/appointmentManagement.service'

import {
  getAppointmentManagementError,
} from '../../services/appointmentManagement.service'

function PatientHistory({
  patient,
  onClose,
}: {
  patient: PatientContact
  onClose: () => void
}) {
  const [records, setRecords] = useState<AppointmentRecord[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getPatientHistory(patient.phone, page)
      .then((result) => {
        if (!active) return
        setRecords(result.data)
        setTotalPages(Math.max(result.pagination.totalPages, 1))
        setError('')
      })
      .catch((error) => {
        if (active) setError(getAppointmentManagementError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [patient.phone, page])

  return (
    <section className="mt-6 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">

      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl text-primary">
            Contact Appointment History
          </h2>
          <p className="mt-2 text-sm text-ink/60">
            +91 {patient.phone}
          </p>
        </div>

        <button
          aria-label="Close appointment history"
          onClick={onClose}
          className="rounded-xl bg-ivory p-3 text-primary"
        >
          <X size={20} />
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading && (
        <p className="py-8 text-center text-sm text-ink/50">
          Loading history...
        </p>
      )}

      <div className="mt-5 space-y-3">
        {!loading && !error && records.map((record) => (
          <article
            key={record.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/10 p-4"
          >
            <div>
              <p className="font-semibold text-primary">
                {record.patientName}
              </p>
              <p className="mt-1 text-sm text-ink/70">
                {record.treatment}
              </p>
              <p className="mt-1 text-xs text-ink/50">
                {record.date} | {record.time}
              </p>
            </div>

            <AppointmentStatusBadge status={record.status} />
          </article>
        ))}

        {!loading && !error && records.length === 0 && (
          <p className="py-6 text-sm text-ink/50">
            No appointment history found.
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-end gap-3 text-xs">
        <button
          disabled={page <= 1 || loading}
          onClick={() => {
            setLoading(true)
            setPage(page - 1)
          }}
          className="rounded-lg border border-primary/20 px-3 py-2 disabled:opacity-40"
        >
          Previous
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => {
            setLoading(true)
            setPage(page + 1)
          }}
          className="rounded-lg border border-primary/20 px-3 py-2 disabled:opacity-40"
        >
          Next
        </button>
      </div>

    </section>
  )
}

export default function AdminPatients() {
  const [patients, setPatients] = useState<PatientContact[]>([])
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [revision, setRevision] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState<PatientContact | null>(null)

  useEffect(() => {
    let active = true

    listPatients(search, page)
      .then((result) => {
        if (!active) return

        setPatients(result.data)
        setTotal(result.pagination.total)
        setTotalPages(Math.max(result.pagination.totalPages, 1))
        setError('')
      })
      .catch((error) => {
        if (!active) return
        setPatients([])
        setTotal(0)
        setError(getAppointmentManagementError(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [search, page, revision])

  return (
    <DashboardLayout>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="font-heading text-4xl text-primary">
            Patient Directory
          </h1>
          <p className="mt-3 text-sm text-ink/60">
            Contact groups and appointment histories.
          </p>
        </div>

        <button
          disabled={loading}
          onClick={() => {
            setLoading(true)
            setRevision((value) => value + 1)
          }}
          className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>

      </div>

      <div className="mt-6 rounded-2xl bg-primary p-6 text-white">

        <Users size={26} className="text-mint" />

        <p className="mt-4 text-sm text-white/60">
          Matching Contact Groups
        </p>

        <p className="mt-2 font-heading text-4xl">
          {loading ? '-' : total}
        </p>

        <p className="mt-2 text-xs text-white/60">
          Family members may share the same phone number.
        </p>

      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          setLoading(true)
          setPage(1)
          setSearch(input.trim())
          setSelected(null)
          setRevision((value) => value + 1)
        }}
        className="mt-6 flex items-center gap-3 rounded-2xl border border-primary/10 bg-white p-4"
      >

        <Search size={20} className="text-primary/50" />

        <input
          aria-label="Search patient contacts"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Search name or phone number..."
          maxLength={100}
          className="min-w-0 flex-1 text-sm outline-none"
        />

        <button
          type="submit"
          className="rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-white"
        >
          Search
        </button>

      </form>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {selected && (
        <PatientHistory
          key={selected.phone}
          patient={selected}
          onClose={() => setSelected(null)}
        />
      )}

      <div className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">

        {!loading && patients.map((patient) => (
          <article
            key={patient.phone}
            className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint/40 font-semibold text-primary">
                {patient.name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">

                <h2 className="break-words font-semibold text-primary">
                  {patient.name}
                </h2>

                <p className="mt-1 text-xs text-ink/60">
                  +91 {patient.phone}
                </p>

              </div>

              <AppointmentStatusBadge status={patient.latestStatus} />

            </div>

            {patient.names.length > 1 && (
              <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                Shared contact: {patient.names.join(', ')}
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-ivory p-4">
                <p className="text-xs text-ink/50">Appointments</p>
                <p className="mt-2 font-heading text-2xl text-primary">
                  {patient.totalAppointments}
                </p>
              </div>

              <div className="rounded-xl bg-ivory p-4">
                <p className="text-xs text-ink/50">Completed Visits</p>
                <p className="mt-2 font-heading text-2xl text-primary">
                  {patient.completedVisits}
                </p>
              </div>

            </div>

            <p className="mt-4 text-xs text-ink/60">
              Latest treatment: {patient.latestTreatment}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">

              <button
                onClick={() => setSelected(patient)}
                className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-semibold text-white"
              >
                <History size={15} />
                History
              </button>

              <a
                href={`tel:+91${patient.phone}`}
                className="flex items-center gap-2 rounded-xl border border-primary/20 px-4 py-3 text-xs text-primary"
              >
                <Phone size={15} />
                Call
              </a>

              <a
                href={`https://wa.me/91${patient.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-primary/20 px-4 py-3 text-xs text-primary"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>

            </div>

          </article>
        ))}

      </div>

      {loading && (
        <p className="py-12 text-center text-sm text-ink/50">
          Loading patient contacts...
        </p>
      )}

      {!loading && !error && patients.length === 0 && (
        <p className="py-12 text-center text-sm text-ink/50">
          No matching contacts found.
        </p>
      )}

      <div className="mt-6 flex items-center justify-end gap-4 text-sm">

        <button
          disabled={page <= 1 || loading}
          onClick={() => {
            setLoading(true)
            setPage(page - 1)
          }}
          className="rounded-xl bg-white px-4 py-3 disabled:opacity-40"
        >
          Previous
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => {
            setLoading(true)
            setPage(page + 1)
          }}
          className="rounded-xl bg-white px-4 py-3 disabled:opacity-40"
        >
          Next
        </button>

      </div>

    </DashboardLayout>
  )
}
