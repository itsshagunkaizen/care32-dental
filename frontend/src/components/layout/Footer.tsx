import { Link } from 'react-router-dom'
import { Phone, MapPin } from 'lucide-react'
import { clinic } from '../../data/clinic'

export default function Footer() {
  return (
    <footer className="bg-[#0A153D] px-6 py-14 text-white">

      <div className="mx-auto max-w-6xl">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <a href="#home" className="inline-block rounded-xl bg-white p-3">
              <img
                src="/logo/care32-logo.png"
                alt="Care 32 Dental Clinic"
                className="h-20 w-auto object-contain"
              />
            </a>

            <p className="mt-5 text-sm text-white/70">
              Your Smile, Our Care
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xl">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              <a href="#home">Home</a>
              <a href="#doctor">Meet Your Dentist</a>
              <a href="#treatments">Treatments</a>
              <a href="#clinic">Our Clinic</a>
              <a href="#appointment">Book Appointment</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl">
              Visit Our Clinic
            </h3>

            <div className="mt-5 flex items-start gap-3 text-sm leading-7 text-white/75">
              <MapPin size={18} className="mt-1 shrink-0" />
              {clinic.contact.address}
            </div>

            <a
              href="tel:+919350402378"
              className="mt-5 flex items-center gap-3 text-sm text-white/80"
            >
              <Phone size={17} />
              +91 93504 02378
            </a>
          </div>

        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-white/65">
          Website information is for general educational purposes
          and does not replace professional dental examination,
          diagnosis or treatment.
        </p>

        <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65">

          <p>
            Copyright {new Date().getFullYear()} Care 32 Dental Clinic.
            All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Appointment Terms</Link>
          </div>

        </div>

      </div>

    </footer>
  )
}