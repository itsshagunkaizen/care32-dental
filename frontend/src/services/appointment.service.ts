import axios from 'axios'
import { api } from './api'

import type {
  AppointmentFormData,
} from '../types/appointment'

export interface AppointmentReceipt {
  id: string
  treatment: string
  date: string
  time: string
  status: 'pending'
  createdAt: string
}

interface AppointmentResponse {
  success: boolean
  message: string
  data: AppointmentReceipt
}

export async function submitAppointment(
  appointment: AppointmentFormData
): Promise<AppointmentReceipt> {
  const response = await api.post<AppointmentResponse>(
    '/appointments',
    appointment
  )

  if (!response.data.success || !response.data.data?.id) {
    throw new Error('Unable to submit appointment request')
  }

  return response.data.data
}

export function getAppointmentError(error: unknown): string {
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 409
  ) {
    return error.response.data?.message ||
      'This slot is unavailable. Please return to Schedule and choose another time.'
  }

  if (axios.isAxiosError(error)) {
    if (error.response?.status === 429) {
      return 'Too many requests. Please try again later.'
    }

    if (error.response?.status === 400) {
      return 'Please review your appointment details.'
    }

    if (!error.response) {
      return 'We could not verify whether your request was received. Please contact the clinic before submitting again.'
    }

    return 'Unable to process your request. Please contact the clinic.'
  }

  return 'Something went wrong. Please contact the clinic.'
}

