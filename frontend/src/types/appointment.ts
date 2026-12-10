
export interface AppointmentFormData {
  treatment: string
  date: string
  time: string
  patientName: string
  phone: string
  consent: boolean
}

export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'

export interface Appointment
  extends AppointmentFormData {
  id: string
  status: AppointmentStatus
  createdAt: string
}
