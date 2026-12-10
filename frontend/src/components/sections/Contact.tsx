
import { motion, useReducedMotion } from 'motion/react'

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react'

import { clinic } from '../../data/clinic'

export default function Contact() {
  const reduceMotion = useReducedMotion()

  const whatsappNumber =
    clinic.contact.whatsapp.replace(/\D/g, '')

  const whatsappUrl =
    /^[1-9]\d{7,14}$/.test(whatsappNumber)
      ? `https://wa.me/${whatsappNumber}`
      : ''

  const directionsUrl =
    clinic.maps.directionsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      clinic.name + ', ' + clinic.contact.address
    )}`

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <p className="text-xs font-bold tracking-[0.25em] text-primary-light">
            WE LOOK FORWARD TO SEEING YOU
          </p>

          <h2 className="mt-5 font-heading text-4xl leading-tight text-primary md:text-6xl">
            Your smile.
            <span className="italic text-primary-light">
              {' '}Our priority.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-ink/65">
            Get in touch with Care 32 Dental Clinic
            and take the next step towards better oral health.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-16 bg-gold" />

        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Contact information */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -20 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
            className="rounded-[2rem] border border-primary/10 bg-ivory p-6 sm:p-9"
          >

            <h3 className="mb-8 font-heading text-3xl text-primary">
              Get in Touch
            </h3>

            <div className="space-y-7">

              {/* Address */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint/40 text-primary">
                  <MapPin size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-primary">
                    Visit Our Clinic
                  </h4>

                  <address className="mt-2 text-sm not-italic leading-7 text-ink/70">
                    {clinic.contact.address}
                  </address>
                </div>

              </div>

              {/* Phone */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint/40 text-primary">
                  <Phone size={23} />
                </div>

                <div>
                  <h4 className="font-bold text-primary">
                    Call Us
                  </h4>

                  {clinic.contact.phone ? (
                    <a
                      href={`tel:${clinic.contact.phone}`}
                      className="mt-2 block text-sm text-primary-light hover:underline"
                    >
                      {clinic.contact.phone}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-ink/60">
                      Contact number coming soon.
                    </p>
                  )}
                </div>

              </div>

              {/* Email */}
{clinic.contact.email && (

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint/40 text-primary">
                  <Mail size={23} />
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold text-primary">
                    Email Us
                  </h4>

                  {clinic.contact.email ? (
                    <a
                      href={`mailto:${clinic.contact.email}`}
                      className="mt-2 block break-all text-sm text-primary-light hover:underline"
                    >
                      {clinic.contact.email}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-ink/60">
                      Email address coming soon.
                    </p>
                  )}
                </div>

              </div>

              )}
{/* Clinic timings */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint/40 text-primary">
                  <Clock size={23} />
                </div>

                <div className="flex-1">

                  <h4 className="font-bold text-primary">
                    Opening Hours
                  </h4>

                  {clinic.timings.length > 0 ? (

                    <div className="mt-3 space-y-3">

                      {clinic.timings.map((timing) => (
                        <div
                          key={timing.day}
                          className="flex flex-wrap justify-between gap-2 text-sm"
                        >
                          <span className="text-ink/60">
                            {timing.day}
                          </span>

                          <span className="font-medium text-primary">
                            {timing.hours}
                          </span>
                        </div>
                      ))}

                    </div>

                  ) : (

                    <p className="mt-2 text-sm text-ink/60">
                      Clinic timings will be updated shortly.
                    </p>

                  )}

                </div>

              </div>

            </div>

            {/* Contact actions */}

            <div className="mt-9 flex flex-wrap gap-3 border-t border-primary/10 pt-7">

              <a
                href="#appointment"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
              >
                Request Appointment
                <ArrowUpRight size={17} />
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-6 py-3 text-sm font-semibold text-primary"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              )}

            </div>

          </motion.div>

          {/* Google Maps and clinic exterior */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 20 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
            className="flex min-h-[450px] flex-col overflow-hidden rounded-[2rem] border border-primary/10 bg-ivory"
          >

            <figure className="relative h-64 overflow-hidden">
              <img
                src="/images/clinic-exterior.webp"
                alt="Care 32 Dental Clinic entrance"
                loading="lazy"
                className="h-full w-full object-contain bg-ivory"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-primary/85 px-5 py-3 text-sm text-white">
                Our clinic entrance
              </figcaption>
            </figure>

            <div className="relative flex min-h-[350px] flex-1 items-center justify-center overflow-hidden">

              {clinic.maps.embedUrl ? (

                <iframe
                  title="Care 32 Dental Clinic location"
                  src={clinic.maps.embedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full border-0"
                />

              ) : (

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-mint/40 to-ivory p-8 text-center">

                  <div className="absolute h-48 w-48 rounded-full border border-primary/10" />

                  <div className="absolute h-64 w-64 rounded-full border border-primary/10" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white shadow-xl">
                    <MapPin size={45} strokeWidth={1.5} />
                  </div>

                  <h3 className="relative mt-6 font-heading text-2xl text-primary">
                    Care 32 Dental Clinic
                  </h3>

                  <p className="relative mt-2 text-sm text-ink/60">
                    Model Town, Panipat, Haryana
                  </p>

                  <p className="relative mt-3 text-xs text-ink/50">
                    Interactive map coming soon.
                  </p>

                </div>

              )}

            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 bg-primary p-6 text-white">

              <div>
                <p className="font-semibold">
                  Find Our Clinic
                </p>

                <p className="mt-1 text-xs text-white/60">
                  Panipat, Haryana
                </p>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-mint"
              >
                <Navigation size={17} />
                Get Directions
              </a>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
