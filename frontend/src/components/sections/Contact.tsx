import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
} from 'lucide-react'

import { clinic } from '../../data/clinic'

export default function Contact() {
  const whatsappNumber = clinic.contact.whatsapp.replace(/\D/g, '')

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white px-5 py-10 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 text-center">
          <h2 className="font-heading text-3xl text-primary md:text-4xl">
            Get in Touch
          </h2>

          <p className="mt-2 text-sm leading-6 text-ink/70">
            We look forward to welcoming you to Care 32 Dental Clinic.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">

          {/* CONTACT INFORMATION */}

          <div className="rounded-2xl border border-primary/10 bg-ivory p-5 md:p-6">

            <div className="flex items-start gap-3">

              <MapPin size={22} className="mt-1 shrink-0 text-primary" />

              <div>
                <h3 className="font-semibold text-primary">
                  Visit Our Clinic
                </h3>

                <address className="mt-1 text-sm not-italic leading-6 text-ink/80">
                  {clinic.contact.address}
                </address>
              </div>

            </div>

            <div className="mt-5 flex flex-wrap gap-3">

              <a
                href={`tel:${clinic.contact.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white"
              >
                <Phone size={16} />
                +91 93504 02378
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-3 text-sm font-semibold text-primary hover:bg-mint/40"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>

            </div>

            <div className="mt-5 border-t border-primary/10 pt-4">

              <h3 className="flex items-center gap-2 font-semibold text-primary">
                <Clock size={19} />
                Clinic Timings
              </h3>

              <div className="mt-3 divide-y divide-primary/10">

                {clinic.timings.map(timing => (
                  <div
                    key={timing.day}
                    className="grid gap-1 py-2.5 text-sm leading-6 sm:grid-cols-[0.9fr_1.1fr] sm:gap-4"
                  >
                    <span className="font-semibold text-primary">
                      {timing.day}
                    </span>

                    <span className="text-ink/80">
                      {timing.hours}
                    </span>
                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* COMPACT GOOGLE MAP */}

          <div className="overflow-hidden rounded-2xl border border-primary/10">

            <iframe
              title="Care 32 Dental Clinic location"
              src={clinic.maps.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer"
              className="block h-[280px] w-full border-0 md:h-[300px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 bg-primary px-5 py-3 text-white">

              <div>
                <p className="text-sm font-semibold">
                  Find Our Clinic
                </p>

                <p className="mt-1 text-xs text-white/80">
                  Panipat, Haryana
                </p>
              </div>

              <a
                href={clinic.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-primary"
              >
                <Navigation size={16} />
                Get Directions
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}