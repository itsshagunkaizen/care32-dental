import { Link } from 'react-router-dom'
import { ShieldCheck as PortalShield, ArrowUpRight as PortalArrow } from 'lucide-react'
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Camera,
  Globe,
} from 'lucide-react'

import { clinic } from '../../data/clinic'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Doctor', href: '#doctor' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Clinic', href: '#clinic' },
]

const patientLinks = [
  { label: 'Request Appointment', href: '#appointment' },
  { label: 'Frequently Asked Questions', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A2D31] text-white">

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-10 lg:pt-20">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">

          {/* Brand */}

          <div>

            <a
              href="#home"
              aria-label="Care 32 Dental Clinic home"
              className="inline-block"
            >
              <div className="inline-flex rounded-2xl bg-ivory p-4">
                <img
                  src="/logo/care32-logo.png"
                  alt="Care 32 Dental Clinic"
                  loading="lazy"
                  className="h-20 w-auto max-w-full object-contain"
                />
              </div>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
              {clinic.tagline}
              {' '}A thoughtful approach to dental care
              and your oral health journey.
            </p>

            <p className="mt-5 text-sm font-semibold text-mint">
              {clinic.doctor.name}
            </p>

            <p className="mt-1 text-xs text-white/60">
              {clinic.doctor.qualifications.join(' · ')}
            </p>

            <div className="mt-6 flex gap-3">

              {clinic.socialLinks.instagram && (
                <a
                  href={clinic.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full bg-white/10 p-3 transition-colors hover:bg-white/20"
                >
                  <Camera size={19} />
                </a>
              )}

              {clinic.socialLinks.facebook && (
                <a
                  href={clinic.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full bg-white/10 p-3 transition-colors hover:bg-white/20"
                >
                  <Globe size={19} />
                </a>
              )}

            </div>

          </div>

          {/* Quick links */}

          <div>

            <h3 className="mb-6 text-sm font-bold tracking-wide">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Patient resources */}

          <div>

            <h3 className="mb-6 text-sm font-bold tracking-wide">
              Patient Resources
            </h3>

            <ul className="space-y-4">

              {patientLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact details */}

          <div>

            <h3 className="mb-6 text-sm font-bold tracking-wide">
              Visit Us
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-mint"
                />

                <address className="text-sm not-italic leading-7 text-white/65">
                  {clinic.contact.address}
                </address>

              </div>

              {clinic.contact.phone && (
                <a
                  href={`tel:${clinic.contact.phone}`}
                  className="flex items-center gap-3 text-sm text-white/65 hover:text-mint"
                >
                  <Phone size={18} className="text-mint" />
                  {clinic.contact.phone}
                </a>
              )}

              {clinic.contact.email && (
                <a
                  href={`mailto:${clinic.contact.email}`}
                  className="flex items-center gap-3 break-all text-sm text-white/65 hover:text-mint"
                >
                  <Mail
                    size={18}
                    className="shrink-0 text-mint"
                  />
                  {clinic.contact.email}
                </a>
              )}

            </div>

            <a
              href="#appointment"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-bold text-primary"
            >
              Plan Your Visit
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <h3 className="mb-4 font-semibold text-mint">Clinic Hours</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {clinic.timings.map((timing) => (
              <div key={timing.day}>
                <p className="text-sm font-semibold">{timing.day}</p>
                <p className="mt-1 text-sm text-white/65">{timing.hours}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/65">
          <Link to="/privacy" className="hover:text-mint">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-mint">Appointment Terms</Link>
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJRTfEnE_bDTkRXGOEw-U8Mlk"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-mint"
          >
            Share Your Feedback
          </a>
        </div>

        {/* Medical information notice */}

        <div className="mt-12 rounded-xl border border-white/10 p-5">

          <p className="text-xs leading-6 text-white/55">
            Information provided on this website is for
            general educational purposes and does not
            replace professional dental examination,
            diagnosis or treatment. Appointment requests
            are subject to clinic confirmation.
          </p>

        </div>

        {/* Copyright */}

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row">

          <p>
            © {year} {clinic.name}. All rights reserved.
          </p>

          <p>
            Designed with care. Built for better smiles.
          </p>

        </div>

      </div>
          <div className="border-t border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl justify-center sm:justify-end">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-2 rounded-full border border-mint/30 px-5 py-2.5 text-xs font-semibold tracking-wide text-mint transition hover:bg-mint hover:text-primary"
          >
            <PortalShield size={16} />
            Staff Portal
            <PortalArrow size={14} />
          </Link>
        </div>
      </div>
</footer>
  )
}


