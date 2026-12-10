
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
  'Root Canal Treatment',
  'Tooth Extraction',
  'Cosmetic Fillings',
  'Gum Disease Treatment',
  'Ceramic Crowns',
  'Dental Implants',
  'Teeth Whitening',
  'Smile Makeover',
  'Dental Braces',
  'Dental X-Ray',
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
