import { createContext } from 'react'
import type { AdminUser } from '../services/auth.service'

export interface AuthContextValue {
  admin: AdminUser | null
  loading: boolean
  sessionError: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext =
  createContext<AuthContextValue | null>(null)
