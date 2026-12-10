import { api } from './api'

export interface ClinicAnalytics {
  period: {
    months: number
    startDate: string
    endDateExclusive: string
  }
  total: number
  uniqueContacts: number
  statuses: {
    pending: number
    confirmed: number
    completed: number
    cancelled: number
  }
  completionRate: number
  cancellationRate: number
  monthly: {
    month: string
    total: number
    completed: number
    cancelled: number
  }[]
  treatments: {
    name: string
    count: number
  }[]
}

export async function getClinicAnalytics(
  months = 6
): Promise<ClinicAnalytics> {
  const response = await api.get('/admin/analytics', {
    params: { months },
  })

  return response.data.data
}
