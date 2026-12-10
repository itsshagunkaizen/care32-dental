import { z } from 'zod'
import { getIndiaClock } from '../services/schedule.service.js'

export const appointmentSchema = z.strictObject({
  treatment: z.enum([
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
    'Scaling & Polishing',
    'Root Canal Consultation',
    'Cosmetic Consultation',
    'Orthodontic Consultation',
  ]),

  date: z.iso.date().refine(
    date => date >= getIndiaClock().date,
    'Appointment date cannot be in the past.'
  ),

  time: z.string().regex(
    /^(0[1-9]|1[0-2]):[0-5]\d (AM|PM)$/,
    'Invalid appointment time.'
  ),

  patientName: z.string().trim().min(2).max(80),

  phone: z.string().regex(/^[6-9]\d{9}$/),

  consent: z.literal(true),
})
