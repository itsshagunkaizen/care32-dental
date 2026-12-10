import { useEffect, useRef, useState } from 'react'
import {
  X,
  Phone,
  MessageCircle,
  CalendarDays,
  Clock,
  History,
  LoaderCircle,
} from 'lucide-react'

import AppointmentStatusBadge from './AppointmentStatusBadge'

import {
  getAppointmentDetails,
  getAppointmentManagementError,
} from '../../services/appointmentManagement.service'

import type {
  AppointmentRecord,
  AppointmentStatus,
} from '../../services/appointmentManagement.service'

interface HistoryEntry {
  from: AppointmentStatus
  to: AppointmentStatus
  changedAt: string
  reason?: string
  changedBy?: {
    name: string
    role: string
  } | null
}

interface Details extends AppointmentRecord {
  statusHistory?: HistoryEntry[]
}

interface Props {
  appointmentId: string
  onClose: () => void
}

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function AppointmentDetailsDialog({
  appointmentId,
  onClose,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  const [details, setDetails] = useState<Details | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const dialog = ref.current

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  useEffect(() => {
    let active = true

    getAppointmentDetails(appointmentId)
      .then((data) => {
        if (active) setDetails(data)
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
  }, [appointmentId])

  return (
    <dialog
      ref={ref}
      aria-labelledby="appointment-details-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl backdrop:bg-black/50"
    >

      <div className="flex items-center justify-between gap-3">

        <h2
          id="appointment-details-title"
          className="font-heading text-2xl text-primary"
        >
          Appointment Details
        </h2>

        <button
          autoFocus
          aria-label="Close details"
          onClick={onClose}
          className="rounded-xl p-2 text-primary hover:bg-ivory"
        >
          <X size={22} />
        </button>

      </div>

      {loading && (
        <div className="flex justify-center py-12">
          <LoaderCircle className="animate-spin text-primary" />
        </div>
      )}

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {details && (
        <>

          <div className="mt-6 rounded-2xl bg-ivory p-5">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h3 className="font-heading text-2xl text-primary">
                {details.patientName}
              </h3>

              <AppointmentStatusBadge status={details.status} />

            </div>

            <p className="mt-3 text-sm text-ink/70">
              {details.treatment}
            </p>

            <p className="mt-2 break-all text-xs text-ink/50">
              Reference: {details.id}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="flex items-center gap-2 text-sm text-primary">
                <CalendarDays size={18} />
                {details.date}
              </div>

              <div className="flex items-center gap-2 text-sm text-primary">
                <Clock size={18} />
                {details.time}
              </div>

            </div>

          </div>

          <div className="mt-5">

            <p className="text-xs text-ink/50">Contact Number</p>

            <p className="mt-1 font-semibold text-primary">
              +91 {details.phone}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">

              <a
                href={`tel:+91${details.phone}`}
                className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-semibold text-white"
              >
                <Phone size={16} />
                Call Patient
              </a>

              <a
                href={`https://wa.me/91${details.phone}?text=${encodeURIComponent('Hello, this is Care 32 Dental Clinic. We are contacting you regarding your appointment.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-semibold text-white"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>

            </div>

          </div>

          {details.cancellationReason && (
            <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              Cancellation reason: {details.cancellationReason}
            </div>
          )}

          <div className="mt-8 flex items-center gap-2 text-primary">
            <History size={21} />
            <h3 className="font-heading text-xl">Appointment History</h3>
          </div>

          <div className="mt-5 space-y-3">

            <article className="rounded-xl border border-primary/10 p-4">

              <p className="text-sm font-semibold text-primary">
                Appointment request received
              </p>

              <p className="mt-1 text-xs text-ink/50">
                {formatDate(details.createdAt)} IST
              </p>

            </article>

            {(details.statusHistory || []).map((entry, index) => (
              <article
                key={index}
                className="rounded-xl border border-primary/10 p-4"
              >

                <div className="flex flex-wrap items-center gap-2">

                  <AppointmentStatusBadge status={entry.from} />

                  <span className="text-xs text-ink/50">to</span>

                  <AppointmentStatusBadge status={entry.to} />

                </div>

                <p className="mt-3 text-xs text-ink/70">
                  Updated by: {entry.changedBy?.name || 'Staff'}
                </p>

                <p className="mt-1 text-xs text-ink/50">
                  {formatDate(entry.changedAt)} IST
                </p>

                {entry.reason && (
                  <p className="mt-2 text-xs text-ink/70">
                    Reason: {entry.reason}
                  </p>
                )}

              </article>
            ))}

          </div>

        </>
      )}

    </dialog>
  )
}
