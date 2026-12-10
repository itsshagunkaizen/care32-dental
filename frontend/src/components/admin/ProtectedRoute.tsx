import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function ProtectedRoute() {
  const { admin, loading, sessionError } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ivory">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-mint border-t-primary" />
        <p className="text-sm font-semibold text-primary">
          Verifying secure session...
        </p>
      </div>
    )
  }

  if (sessionError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ivory p-6 text-center">
        <p className="font-semibold text-primary">
          Unable to verify your session.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-full bg-primary px-6 py-3 text-white"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
