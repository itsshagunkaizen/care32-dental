import RouteSEO from './components/ui/RouteSEO'
import { lazy, Suspense } from 'react'
import PrivacyPolicy from './pages/PrivacyPolicy'
import AppointmentTerms from './pages/AppointmentTerms'





import DoctorAccessRoute from './components/admin/DoctorAccessRoute'


import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import Home from './pages/Home'




import AuthProvider from './context/AuthProvider'
import ProtectedRoute from './components/admin/ProtectedRoute'
import SuperAdminRoute from './components/admin/SuperAdminRoute'

function AdminLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}

const AdminScheduling = lazy(() => import('./pages/admin/AdminScheduling'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminResetPassword = lazy(() => import('./pages/admin/AdminResetPassword'))
const AdminPatients = lazy(() => import('./pages/admin/AdminPatients'))
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminAppointments = lazy(() => import('./pages/admin/AdminAppointments'))
const AdminStaff = lazy(() => import('./pages/admin/AdminStaff'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminInvitations = lazy(() => import('./pages/admin/AdminInvitations'))
const AdminActivate = lazy(() => import('./pages/admin/AdminActivate'))

export default function App() {
  return (
    <BrowserRouter>
      <RouteSEO />
      <Suspense fallback={
        <div
          role="status"
          className="flex min-h-screen items-center justify-center bg-ivory"
        >
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-mint border-t-primary" />
            <p className="mt-4 text-sm text-primary">
              Loading Care 32...
            </p>
          </div>
        </div>
      }>
      <Routes>
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<AppointmentTerms />} /><Route path="/admin/reset-password" element={<AdminResetPassword />} />

        <Route path="/" element={<Home />} />

        <Route
          path="/admin/activate"
          element={<AdminActivate />}
        />

        <Route path="/admin" element={<AdminLayout />}>

          <Route
            index
            element={<Navigate to="/admin/dashboard" replace />}
          />

          <Route path="login" element={<AdminLogin />} />

          <Route element={<ProtectedRoute />}>
<Route path="settings" element={<AdminSettings />} />

            <Route
              path="patients"
              element={<AdminPatients />}
            />

            <Route element={<DoctorAccessRoute />}>

              <Route
                path="scheduling"
                element={<AdminScheduling />}
              />
              <Route
                path="analytics"
                element={<AdminAnalytics />}
              />
            </Route>

            <Route
              path="appointments"
              element={<AdminAppointments />}
            />

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route element={<SuperAdminRoute />}>

              <Route
                path="staff"
                element={<AdminStaff />}
              />

              <Route
                path="invitations"
                element={<AdminInvitations />}
              />

            </Route>

          </Route>

        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
      </Suspense>
    </BrowserRouter>
  )
}








