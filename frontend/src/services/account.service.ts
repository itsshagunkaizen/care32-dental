import { api } from './api'

export async function changePassword(
  currentPassword: string,
  newPassword: string
) {
  const response = await api.post(
    '/account/change-password',
    { currentPassword, newPassword }
  )

  return response.data
}

export async function createPasswordReset(id: string) {
  const response = await api.post(
    `/account/reset/${id}/create`
  )

  return response.data.data as {
    name: string
    email: string
    resetUrl: string
    expiresAt: string
  }
}

export async function revokePasswordResets(id: string) {
  const response = await api.patch(
    `/account/reset/${id}/revoke`
  )

  return response.data
}

export async function completePasswordReset(
  token: string,
  password: string
) {
  const response = await api.post(
    '/account/reset/complete',
    { token, password }
  )

  return response.data
}
