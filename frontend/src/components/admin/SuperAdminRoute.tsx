import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function SuperAdminRoute() {
  const { admin } = useAuth()

  if (!admin || admin.role !== 'admin') {
    return <Navigate to="/admin/dashboard" replace />
  }

  return <Outlet />
}
