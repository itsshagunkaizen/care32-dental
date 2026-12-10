export const ADMIN_ROLES = [
  'admin',
  'doctor',
  'receptionist',
] as const

export type AdminRole = typeof ADMIN_ROLES[number]

export const ROLE_LABELS: Record<AdminRole, string> = {
  admin: 'Super Admin',
  doctor: 'Doctor',
  receptionist: 'Receptionist',
}

export const INVITABLE_ROLES = [
  'doctor',
  'receptionist',
] as const

export type InvitableRole = typeof INVITABLE_ROLES[number]
