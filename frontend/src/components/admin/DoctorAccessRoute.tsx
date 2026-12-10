import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function DoctorAccessRoute() {
  const { admin } = useAuth()

  if (
    admin?.role !== 'admin' &&
    admin?.role !== 'doctor'
  ) {
    return <Navigate to="/admin/dashboard" replace />
  }

  return <Outlet />
}
