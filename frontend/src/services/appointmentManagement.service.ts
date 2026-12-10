import axios from 'axios'
import { api } from './api'

export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'

export interface AppointmentRecord {
  id: string
  patientName: string
  phone: string
  treatment: string
  date: string
  time: string
  status: AppointmentStatus
  createdAt: string
  updatedAt: string
  cancellationReason?: string
}

export interface AppointmentStats {
  date: string
  total: number
  today: number
  pending: number
  confirmed: number
  completed: number
  cancelled: number
  upcoming: number
}

export interface AppointmentFilters {
  status?: AppointmentStatus | 'all'
  date?: string
  search?: string
  page?: number
  limit?: number
}

export interface AppointmentListResponse {
  success: boolean
  data: AppointmentRecord[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function getAppointmentStats(): Promise<AppointmentStats> {
  const response = await api.get('/admin/appointments/stats')
  return response.data.data
}

export async function listAppointments(
  filters: AppointmentFilters = {}
): Promise<AppointmentListResponse> {
  const response = await api.get('/admin/appointments', {
    params: filters,
  })

  return response.data
}

export async function getAppointmentDetails(id: string) {
  const response = await api.get(`/admin/appointments/${id}`)
  return response.data.data
}

export async function updateAppointmentStatus(
  id: string,
  status: Exclude<AppointmentStatus, 'pending'>,
  reason = ''
): Promise<AppointmentRecord> {
  const response = await api.patch(
    `/admin/appointments/${id}/status`,
    { status, reason }
  )

  return response.data.data
}

export function getAppointmentManagementError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      return 'Session expired. Please sign in again.'
    }

    if (error.response?.status === 403) {
      return 'You do not have permission for this action.'
    }

    if (error.response?.status === 429) {
      return 'Too many requests. Please try again later.'
    }

    if (!error.response) {
      return 'Unable to connect to the clinic server.'
    }

    if (error.response.status < 500) {
      const message = error.response.data?.message

      if (typeof message === 'string') return message
    }
  }

  return 'Unable to complete the request. Please try again.'
}
