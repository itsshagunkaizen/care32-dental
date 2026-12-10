import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteSEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const isAdmin =
      pathname === '/admin' ||
      pathname.startsWith('/admin/')

    const robots = document.querySelector(
      'meta[name="robots"]'
    )

    robots?.setAttribute(
      'content',
      isAdmin ? 'noindex, nofollow' : 'index, follow'
    )

    if (isAdmin) {
      document.title = 'Staff Portal | Care 32 Dental Clinic'
    } else if (pathname === '/privacy') {
      document.title = 'Privacy Policy | Care 32 Dental Clinic'
    } else if (pathname === '/terms') {
      document.title = 'Appointment Terms | Care 32 Dental Clinic'
    } else {
      document.title =
        'Care 32 Dental Clinic | Dr. Ruchi S Jangra | Dentist in Panipat'
    }
  }, [pathname])

  return null
}
