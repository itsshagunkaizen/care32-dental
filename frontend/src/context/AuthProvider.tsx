import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import axios from 'axios'

import { AuthContext } from './auth.context'

import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
} from '../services/auth.service'

import type {
  AdminUser,
} from '../services/auth.service'

export default function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState(false)

  useEffect(() => {
    let active = true

    async function restoreSession() {
      try {
        const user = await getCurrentAdmin()

        if (active) setAdmin(user)
      } catch (error) {
        if (active) {
          setAdmin(null)

          if (
            !axios.isAxiosError(error) ||
            error.response?.status !== 401
          ) {
            setSessionError(true)
          }
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void restoreSession()

    return () => {
      active = false
    }
  }, [])

  async function login(email: string, password: string) {
    const user = await loginAdmin(email, password)
    setAdmin(user)
    setSessionError(false)
  }

  async function logout() {
    try {
      await logoutAdmin()
    } catch (error) {
      if (
        !axios.isAxiosError(error) ||
        error.response?.status !== 401
      ) {
        throw error
      }
    }

    setAdmin(null)
  }

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        sessionError,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
