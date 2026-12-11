import {
  CheckCircle2,
  Phone,
  MessageCircle,
  CalendarDays,
} from 'lucide-react'

import { treatments } from '../../data/treatments'
import { clinic } from '../../data/clinic'

export default function Treatments() {
  const whatsappNumber = clinic.contact.whatsapp.replace(/\D/g, '')

  const whatsappMessage = encodeURIComponent(
    'Hello, I would like to book a dental appointment.'
  )

  return (
    <section
      id="treatments"
      className="scroll-mt-24 bg-mint/20 px-5 py-10 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-[1.35fr_1fr]">

        {/* LEFT: DENTAL TREATMENTS */}

        <div className="rounded-2xl border border-primary/10 bg-white p-6 md:p-8">

          <p className="text-xs font-semibold uppercase tracking-widest text-primary-light">
            Our Services
          </p>

          <h2 className="mt-2 font-heading text-3xl text-primary md:text-4xl">
            Dental Treatments
          </h2>

          <p className="mt-2 text-sm leading-6 text-ink/70">
            Dental care tailored to your individual needs.
          </p>

          <div className="mt-5 grid gap-x-6 sm:grid-cols-2">

            {treatments.map(treatment => (
              <div
                key={treatment.id}
                className="flex items-center gap-3 border-b border-primary/10 py-3"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-primary"
                />

                <span className="text-sm font-medium leading-6 text-ink">
                  {treatment.name}
                </span>
              </div>
            ))}

          </div>

        </div>

        {/* RIGHT: APPOINTMENT BOOKING */}

        <div
          id="appointment"
          className="flex scroll-mt-24 flex-col justify-center rounded-2xl bg-primary p-6 text-white md:p-8"
        >

          <CalendarDays
            size={30}
            strokeWidth={1.6}
            className="mb-4"
          />

          <h2 className="font-heading text-3xl leading-tight md:text-4xl">
            Book Your Appointment
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/85">
            Connect directly with Care 32 Dental Clinic
            to arrange your dental consultation.
          </p>

          <div className="mt-6 flex flex-col gap-3">

            <a
              href={`tel:${clinic.contact.phone}`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-mint"
            >
              <Phone size={18} />
              Call +91 93504 02378
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle size={18} />
              Book via WhatsApp
            </a>

          </div>

          <p className="mt-4 text-xs leading-5 text-white/75">
            Appointments are subject to confirmation by the clinic.
          </p>

        </div>

      </div>
    </section>
  )
}