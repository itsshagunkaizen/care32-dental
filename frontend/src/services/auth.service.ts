import axios from 'axios'
import { api } from './api'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: 'doctor' | 'admin' | 'receptionist'
}

interface AuthResponse {
  success: boolean
  data: AdminUser
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<AdminUser> {
  const response = await api.post<AuthResponse>(
    '/auth/login',
    { email, password },
    { withCredentials: true }
  )

  return response.data.data
}

export async function getCurrentAdmin(): Promise<AdminUser> {
  const response = await api.get<AuthResponse>(
    '/auth/me',
    { withCredentials: true }
  )

  return response.data.data
}

export async function logoutAdmin(): Promise<void> {
  await api.post(
    '/auth/logout',
    {},
    { withCredentials: true }
  )
}

export function getAuthError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    switch (error.response?.status) {
      case 400:
      case 401:
        return 'Invalid email or password.'
      case 403:
        return 'Request blocked. Please contact support.'
      case 429:
        return 'Too many attempts. Please try again later.'
      default:
        return 'Unable to connect. Please try again.'
    }
  }

  return 'Something went wrong. Please try again.'
}

