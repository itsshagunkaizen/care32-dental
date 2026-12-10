import axios from 'axios'
import { api } from './api'

export type StaffRole = 'doctor' | 'receptionist'

export interface InvitationInput {
  name: string
  email: string
  role: StaffRole
  expiresInHours: 1 | 12 | 24
}

export interface Invitation {
  id: string
  name: string
  email: string
  role: StaffRole
  status: 'pending' | 'accepted' | 'revoked' | 'expired'
  expiresAt: string
  createdAt: string
}

export interface CreatedInvitation {
  id: string
  name: string
  email: string
  role: StaffRole
  expiresAt: string
  activationUrl: string
}

export interface VerifiedInvitation {
  name: string
  email: string
  role: StaffRole
  expiresAt: string
}

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export async function createInvitation(
  input: InvitationInput
): Promise<CreatedInvitation> {
  const response = await api.post<ApiResponse<CreatedInvitation>>(
    '/invitations',
    input,
    { withCredentials: true }
  )

  return response.data.data
}

export async function listInvitations(): Promise<Invitation[]> {
  const response = await api.get<ApiResponse<Invitation[]>>(
    '/invitations',
    { withCredentials: true }
  )

  return response.data.data
}

export async function revokeInvitation(id: string): Promise<void> {
  await api.patch(
    `/invitations/${id}/revoke`,
    {},
    { withCredentials: true }
  )
}

export async function verifyInvitation(
  token: string
): Promise<VerifiedInvitation> {
  const response = await api.post<ApiResponse<VerifiedInvitation>>(
    '/activation/verify',
    { token }
  )

  return response.data.data
}

export async function activateAccount(
  token: string,
  password: string
): Promise<void> {
  await api.post('/activation/complete', {
    token,
    password,
  })
}

export function getInvitationError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status

    const backendMessage = error.response?.data?.message

    if (
      typeof backendMessage === 'string' &&
      backendMessage.trim()
    ) {
      return backendMessage
    }

    if (!error.response) {
      return 'Cannot reach the backend API. Check the server and network connection.'
    }

    switch (status) {
      case 400:
        return 'Please check the entered details.'
      case 401:
        return 'Your session has expired. Please sign in again.'
      case 403:
        return 'You are not authorized to perform this action.'
      case 409:
        return 'An account or active invitation already exists.'
      case 410:
        return 'This invitation is expired, revoked, invalid or already used.'
      case 429:
        return 'Too many attempts. Please try again later.'
      default:
        return 'Unable to complete the request. Please try again.'
    }
  }

  return 'Something went wrong.'
}

