import { Phone, MessageCircle, CalendarDays } from 'lucide-react'

export default function Appointment() {
  return (
    <section id="appointment" className="px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-primary px-7 py-14 text-center text-white md:px-16 md:py-20">

        <CalendarDays size={35} className="mx-auto" />

        <h2 className="mt-6 font-heading text-4xl md:text-5xl">
          Book Your Appointment
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
          Contact Care 32 Dental Clinic directly to arrange
          your dental consultation at a suitable time.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <a
            href="tel:+919350402378"
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-primary"
          >
            <Phone size={18} />
            Call +91 93504 02378
          </a>

          <a
            href="https://wa.me/919350402378?text=Hello%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <MessageCircle size={18} />
            Book via WhatsApp
          </a>

        </div>

        <p className="mt-7 text-xs leading-6 text-white/70">
          Appointments are subject to confirmation by the clinic.
        </p>

      </div>
    </section>
  )
}