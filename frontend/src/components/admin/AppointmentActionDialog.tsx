import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, LoaderCircle } from 'lucide-react'

import type {
  AppointmentRecord,
  AppointmentStatus,
} from '../../services/appointmentManagement.service'

type TargetStatus = Exclude<AppointmentStatus, 'pending'>

interface Props {
  appointment: AppointmentRecord
  status: TargetStatus
  busy: boolean
  onCancel: () => void
  onConfirm: (reason: string) => void
}

const labels = {
  confirmed: 'Confirm Appointment',
  cancelled: 'Cancel Appointment',
  completed: 'Complete Appointment',
}

export default function AppointmentActionDialog({
  appointment,
  status,
  busy,
  onCancel,
  onConfirm,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [reason, setReason] = useState('')

  useEffect(() => {
    const dialog = ref.current

    if (dialog && !dialog.open) dialog.showModal()

    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="appointment-action-title"
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) onCancel()
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-white p-7 shadow-2xl backdrop:bg-black/50"
    >

      <CalendarCheck size={30} className="text-primary" />

      <h2
        id="appointment-action-title"
        className="mt-4 font-heading text-2xl text-primary"
      >
        {labels[status]}
      </h2>

      <div className="mt-5 rounded-xl bg-ivory p-4">

        <p className="font-semibold text-primary">
          {appointment.patientName}
        </p>

        <p className="mt-2 text-xs text-ink/60">
          {appointment.treatment}
        </p>

        <p className="mt-1 text-xs text-ink/60">
          {appointment.date} | {appointment.time}
        </p>

      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()

          if (busy) return

          if (status === 'cancelled' && !reason.trim()) return

          onConfirm(reason.trim())
        }}
      >

        <label
          htmlFor="appointment-reason"
          className="mt-5 block text-sm font-semibold text-primary"
        >
          {status === 'cancelled'
            ? 'Cancellation reason (required)'
            : 'Administrative note (optional)'}
        </label>

        <textarea
          id="appointment-reason"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          required={status === 'cancelled'}
          maxLength={300}
          disabled={busy}
          rows={3}
          placeholder="Enter reason or note..."
          className="mt-2 w-full rounded-xl border border-primary/20 p-3 text-sm outline-none focus:border-primary"
        />

        <p className="mt-1 text-right text-xs text-ink/50">
          {reason.length}/300
        </p>

        <p className="mt-4 text-xs leading-5 text-ink/60">
          This updates the clinic record. The patient will not receive an automatic notification.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-3">

          <button
            autoFocus
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="rounded-xl border border-primary/20 px-4 py-3 text-sm text-primary"
          >
            Go Back
          </button>

          <button
            type="submit"
            disabled={
              busy ||
              (status === 'cancelled' && !reason.trim())
            }
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50 ${
              status === 'cancelled' ? 'bg-red-600' : 'bg-primary'
            }`}
          >
            {busy && <LoaderCircle size={16} className="animate-spin" />}

            {busy ? 'Updating...' : labels[status]}
          </button>

        </div>

      </form>

    </dialog>
  )
}
