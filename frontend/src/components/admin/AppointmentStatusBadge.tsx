import type { AppointmentStatus } from '../../services/appointmentManagement.service'

const styles: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-blue-50 text-blue-700',
  completed: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-red-50 text-red-700',
}

export default function AppointmentStatusBadge({
  status,
}: {
  status: AppointmentStatus
}) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  )
}
