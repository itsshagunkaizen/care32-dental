import { CalendarClock as SchedulingIcon } from 'lucide-react'
import { Settings } from 'lucide-react'
import { ChartNoAxesColumn } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  UserPlus,
  Globe,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'

interface Props {
  children: ReactNode
}

export default function DashboardLayout({ children }: Props) {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')

  const links = [
    {
      label: 'Settings',
      to: '/admin/settings',
      icon: Settings,
    },
    {
      label: 'Overview',
      to: '/admin/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Appointments',
      to: '/admin/appointments',
      icon: CalendarDays,
    },
    {
      label: 'Patients',
      to: '/admin/patients',
      icon: Users,
    },
    ...(admin?.role === 'admin' || admin?.role === 'doctor'
      ? [
          {
            label: 'Clinic Scheduling',
            to: '/admin/scheduling',
            icon: SchedulingIcon,
          },
        ]
      : []),
    ...(admin?.role === 'admin' || admin?.role === 'doctor'
      ? [
          {
            label: 'Analytics',
            to: '/admin/analytics',
            icon: ChartNoAxesColumn,
          },
        ]
      : []),
    ...(admin?.role === 'admin'
      ? [
          {
            label: 'Staff Accounts',
            to: '/admin/staff',
            icon: Users,
          },
          {
            label: 'Invitations',
            to: '/admin/invitations',
            icon: UserPlus,
          },
        ]
      : []),
  ]

  const roleLabel =
    admin?.role === 'admin'
      ? 'Super Admin'
      : admin?.role === 'doctor'
        ? 'Doctor'
        : 'Receptionist'

  const initials = admin?.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)
    setError('')

    try {
      await logout()
      navigate('/admin/login', { replace: true })
    } catch {
      setError('Unable to sign out. Please try again.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory">

      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col overflow-y-auto bg-primary text-white transition-all duration-300
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
        `}
      >

        <div className="flex h-24 shrink-0 items-center gap-3 border-b border-white/10 px-5">

          <ShieldCheck size={32} className="shrink-0 text-mint" />

          <div className={collapsed ? 'lg:hidden' : ''}>
            <h2 className="font-heading text-2xl"><span className="inline-flex max-w-full items-center justify-center rounded-xl bg-ivory px-3 py-2">
  <img
    src="/logo/care32-logo.png"
    alt="Care 32 Dental Clinic"
    className="h-12 w-auto max-w-full object-contain"
    decoding="async"
  />
</span></h2>
            <p className="mt-1 text-[10px] tracking-widest text-mint">
              CLINIC WORKSPACE
            </p>
          </div>

          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="ml-auto lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        <nav className="flex-1 space-y-2 p-3">

          <p className={`px-3 py-4 text-[10px] tracking-widest text-white/40 ${collapsed ? 'lg:hidden' : ''}`}>
            WORKSPACE
          </p>

          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={item.label}
              aria-label={item.label}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-4 text-sm transition
                ${isActive
                  ? 'bg-white/15 text-mint'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'}
                ${collapsed ? 'lg:justify-center lg:px-2' : ''}`
              }
            >
              <item.icon size={21} className="shrink-0" />

              <span className={collapsed ? 'lg:hidden' : ''}>
                {item.label}
              </span>
            </NavLink>
          ))}

        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">

          <Link
            to="/"
            title="Visit website"
            aria-label="Visit website"
            className="flex items-center gap-3 rounded-xl px-4 py-4 text-sm text-white/70 hover:bg-white/10"
          >
            <Globe size={20} className="shrink-0" />

            <span className={collapsed ? 'lg:hidden' : ''}>
              Visit Website
            </span>
          </Link>

          <button
            title="Sign out"
            aria-label="Sign out"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-4 text-sm text-white/70 hover:bg-white/10 disabled:opacity-50"
          >
            <LogOut size={20} className="shrink-0" />

            <span className={collapsed ? 'lg:hidden' : ''}>
              {loggingOut ? 'Signing out...' : 'Sign Out'}
            </span>
          </button>

        </div>

      </aside>

      <div className={`min-h-screen transition-all duration-300 ${collapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>

        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-primary/10 bg-white/95 px-5 backdrop-blur-lg lg:px-8">

          <div className="flex items-center gap-3">

            <button
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl p-2 text-primary hover:bg-ivory lg:hidden"
            >
              <Menu size={24} />
            </button>

            <button
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed(!collapsed)}
              className="hidden rounded-xl p-2 text-primary hover:bg-ivory lg:block"
            >
              {collapsed
                ? <PanelLeftOpen size={22} />
                : <PanelLeftClose size={22} />}
            </button>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-primary">
                Clinic Management
              </p>
              <p className="text-xs text-ink/50">
                Care 32 Dental Clinic
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-primary">
                {admin?.name}
              </p>

              <p className="text-xs text-ink/50">
                {roleLabel}
              </p>
            </div>

            <div
              title={`${admin?.name} - ${roleLabel}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mint/50 text-sm font-semibold text-primary"
            >
              {initials}
            </div>

          </div>

        </header>

        {error && (
          <p role="alert" className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <main className="mx-auto max-w-[1600px] p-5 lg:p-8">
          {children}
        </main>

      </div>

    </div>
  )
}



