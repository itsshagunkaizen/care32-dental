import { CheckCircle2, Copy, CalendarDays } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import type {
  AppointmentReceipt,
} from '../../services/appointment.service'

interface Props {
  appointment: AppointmentReceipt
  onReset: () => void
}

export default function AppointmentSuccess({
  appointment,
  onReset,
}: Props) {
  const [copied, setCopied] = useState(false)

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(appointment.id)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      className="rounded-3xl border border-primary/10 bg-white p-6 text-center shadow-xl md:p-10"
    >
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-mint/40">
        <CheckCircle2
          size={48}
          className="text-primary"
        />
      </div>

      <h3 className="font-heading text-3xl text-primary">
        Appointment Requested!
      </h3>

      <p className="mt-3 text-sm text-ink/70">
        Your appointment request has been received successfully.
      </p>

      <span className="mt-5 inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-800">
        Pending Confirmation
      </span>

      <div className="my-6 rounded-2xl bg-ivory p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/60">
          Appointment Reference
        </p>

        <p className="mt-3 break-all font-mono text-sm font-semibold text-primary">
          {appointment.id}
        </p>

        <button
          type="button"
          onClick={copyReference}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <Copy size={15} />
          {copied ? 'Copied!' : 'Copy Reference'}
        </button>
      </div>

      <div className="space-y-4 rounded-2xl border border-primary/10 p-5 text-left">
        <div className="flex items-center gap-3 text-primary">
          <CalendarDays size={20} />
          <span className="font-semibold">
            Appointment Details
          </span>
        </div>

        <p className="text-sm">
          Treatment: {appointment.treatment}
        </p>

        <p className="text-sm">
          Preferred date: {appointment.date}
        </p>

        <p className="text-sm">
          Preferred time: {appointment.time}
        </p>
      </div>

      <p className="my-6 text-sm leading-relaxed text-ink/70">
        Your appointment is not confirmed yet.
        Please wait for confirmation from the clinic.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="w-full rounded-full bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary-light"
      >
        Book Another Appointment
      </button>
    </motion.div>
  )
}
