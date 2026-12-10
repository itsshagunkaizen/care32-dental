
import type { AppointmentFormData } from '../types/appointment'

export const appointmentSteps = [
  'Treatment',
  'Schedule',
  'Patient Details',
  'Review',
] as const

export const appointmentTreatments = [
  'General Consultation',
  'Dental Pain',
  'Scaling & Polishing',
  'Root Canal Consultation',
  'Cosmetic Consultation',
  'Orthodontic Consultation',
  'Other',
]

export const preferredTimeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
]

export const initialAppointment: AppointmentFormData = {
  treatment: '',
  date: '',
  time: '',
  patientName: '',
  phone: '',
  consent: false,
}
