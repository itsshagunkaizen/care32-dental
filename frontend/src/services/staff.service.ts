import axios from 'axios'
import { api } from './api'

export interface StaffAccount {
  id: string
  name: string
  email: string
  role: 'admin' | 'doctor' | 'receptionist'
  isActive: boolean
  lastLogin: string | null
  createdAt: string
  suspendedAt: string | null
}

export interface AuditIdentity {
  _id: string
  name: string
  email: string
}

export interface StaffAudit {
  _id: string
  performedBy: AuditIdentity | null
  targetAccount: AuditIdentity | null
  action: 'suspended' | 'restored' | 'sessions_revoked' | 'deleted'
  createdAt: string
}

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export async function listStaff(): Promise<StaffAccount[]> {
  const response = await api.get<ApiResponse<StaffAccount[]>>('/staff')
  return response.data.data
}

export async function suspendStaff(id: string): Promise<void> {
  await api.patch(`/staff/${id}/suspend`, {})
}

export async function restoreStaff(id: string): Promise<void> {
  await api.patch(`/staff/${id}/restore`, {})
}

export async function revokeStaffSessions(id: string): Promise<void> {
  await api.patch(`/staff/${id}/revoke-sessions`, {})
}

export async function deleteStaff(id: string): Promise<void> {
  await api.delete(`/staff/${id}`)
}

export async function listStaffAudit(): Promise<StaffAudit[]> {
  const response = await api.get<ApiResponse<StaffAudit[]>>('/staff/audit')
  return response.data.data
}

export function getStaffError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401) {
      return 'Session expired. Please sign in again.'
    }

    if (status === 403) {
      return 'You are not authorized to perform this action.'
    }

    if (status === 429) {
      return 'Too many requests. Please try again later.'
    }

    if (!error.response) {
      return 'Unable to reach the server. Refresh before retrying an action.'
    }

    if (status && status >= 500) {
      return 'Server error. Please refresh and try again.'
    }

    const message = error.response?.data?.message

    if (typeof message === 'string') {
      return message
    }
  }

  return 'Unable to complete the requested action.'
}
