import { api } from './api'
import type {
  AppointmentRecord,
  AppointmentStatus,
} from './appointmentManagement.service'

export interface PatientContact {
  name: string
  names: string[]
  phone: string
  latestTreatment: string
  latestStatus: AppointmentStatus
  latestRequest: string
  totalAppointments: number
  completedVisits: number
}

interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function listPatients(
  search = '',
  page = 1
): Promise<PaginatedResponse<PatientContact>> {
  const response = await api.get('/admin/patients', {
    params: {
      search,
      page,
      limit: 20,
    },
  })

  return response.data
}

export async function getPatientHistory(
  phone: string,
  page = 1
): Promise<PaginatedResponse<AppointmentRecord>> {
  const response = await api.get(
    `/admin/patients/${encodeURIComponent(phone)}/history`,
    {
      params: {
        page,
        limit: 20,
      },
    }
  )

  return response.data
}
