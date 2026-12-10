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
              <span className="block font-heading text-4xl">
                Care <span className="text-mint">32</span>
              </span>

              <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-mint">
                DENTAL CLINIC
              </span>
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
              {clinic.doctor.qualifications.join(' Â· ')}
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
            Â© {year} {clinic.name}. All rights reserved.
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


