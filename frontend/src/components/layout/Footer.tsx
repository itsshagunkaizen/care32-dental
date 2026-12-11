import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { clinic } from '../../data/clinic'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Our Clinic', href: '#clinic' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white">

      <div className="mx-auto max-w-7xl px-5 py-5 lg:px-10">

        {/* MAIN FOOTER ROW */}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <a
            href="#home"
            aria-label="Care 32 Dental Clinic Home"
            className="inline-flex items-center gap-3"
          >
            <div className="rounded-lg bg-white p-2">
              <img
                src="/logo/care32-logo.png"
                alt="Care 32 Dental Clinic"
                className="h-12 w-auto object-contain"
              />
            </div>

            <span className="text-sm italic text-white/80">
              {clinic.tagline}
            </span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/85 transition hover:text-white hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${clinic.contact.phone}`}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white"
          >
            <Phone size={16} />
            +91 93504 02378
          </a>

        </div>

        {/* COMPACT LEGAL ROW */}

        <div className="mt-4 flex flex-col gap-2 border-t border-white/15 pt-3 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-5 text-white/75">
            &copy; {year} Care 32 Dental Clinic. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/75">

            <Link
              to="/privacy"
              className="hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-white hover:underline"
            >
              Appointment Terms
            </Link>

          </div>

        </div>

        <p className="mt-2 text-xs leading-5 text-white/65">
          Website information is for general awareness and does not replace professional dental consultation.
        </p>

      </div>

    </footer>
  )
}