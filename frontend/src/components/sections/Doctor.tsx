
import { motion, useReducedMotion } from 'motion/react'
import {
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  ArrowUpRight,
  UserRound,
  Award,
} from 'lucide-react'

import { clinic } from '../../data/clinic'

const values = [
  {
    icon: GraduationCap,
    title: 'Professional Expertise',
    description: 'A foundation in dental education and professional knowledge.',
  },
  {
    icon: HeartHandshake,
    title: 'Compassionate Care',
    description: 'An approach centered around individual patient needs.',
  },
  {
    icon: ShieldCheck,
    title: 'Patient Comfort',
    description: 'Prioritizing comfort, communication and informed decisions.',
  },
]

export default function Doctor() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="doctor"
      className="scroll-mt-24 overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section heading */}

        <div className="mb-14 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-primary-light">
            THE EXPERT BEHIND YOUR SMILE
          </p>

          <h2 className="mt-4 font-heading text-4xl text-primary md:text-5xl">
            Meet Your Dentist
          </h2>

          <div className="mx-auto mt-5 h-[2px] w-16 bg-gold" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Doctor portrait */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
            className="relative"
          >
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-mint/50 to-ivory">

              {clinic.doctor.image ? (
                <img
                  src={clinic.doctor.image}
                  alt={clinic.doctor.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <UserRound
                  size={150}
                  strokeWidth={0.8}
                  className="text-primary/25"
                  aria-hidden="true"
                />
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-8 pt-24 text-white">
                <h3 className="font-heading text-3xl">
                  {clinic.doctor.name}
                </h3>

                <p className="mt-2 text-sm text-white/80">
                  {clinic.doctor.qualifications.join(' · ')}
                </p>
              </div>
            </div>

            <div className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-primary/5 bg-white p-4 shadow-xl sm:-right-6">
              <Award size={30} className="text-gold" />

              <div>
                <p className="text-sm font-bold text-primary">
                  BDS · MIDA
                </p>
                <p className="text-xs text-ink/60">
                  Professional Credentials
                </p>
              </div>
            </div>
          </motion.div>

          {/* Professional introduction */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <span className="inline-flex rounded-full bg-mint/30 px-4 py-2 text-xs font-semibold tracking-wider text-primary">
              PERSONALIZED DENTISTRY
            </span>

            <h3 className="mt-6 font-heading text-4xl leading-tight text-primary md:text-5xl">
              Expertise meets
              <span className="block italic text-primary-light">
                compassion.
              </span>
            </h3>

            <h4 className="mt-7 text-2xl font-bold text-primary">
              {clinic.doctor.name}
            </h4>

            <p className="mt-2 font-semibold text-primary-light">
              {clinic.doctor.qualifications.join(' · ')}
            </p>

                        <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-primary/10 bg-mint/40 px-5 py-4">
              <Award size={28} className="text-primary" />
              <div>
                <p className="text-xl font-bold text-primary">
                  {clinic.doctor.experience}
                </p>
                <p className="text-xs font-semibold text-primary-light">
                  Professional Dental Experience
                </p>
              </div>
            </div>
<p className="mt-6 text-base leading-8 text-ink/70">
              {clinic.doctor.biography ||
                'At Care 32 Dental Clinic, our focus is on personalized dental care, clear communication and a comfortable experience for every patient.'}
            </p>

            <div className="mt-8 rounded-2xl border border-primary/10 bg-ivory p-6">
              <div className="flex items-start gap-4">
                <GraduationCap
                  size={28}
                  className="shrink-0 text-primary"
                />

                <div>
                  <p className="font-bold text-primary">
                    Professional Credentials
                  </p>

                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {clinic.doctor.qualifications.join(', ')}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {clinic.doctor.institution}
                  </p>
                </div>
              </div>
            </div>

            <motion.a
              href="#appointment"
              whileHover={reduceMotion ? undefined : { scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white"
            >
              Schedule a Consultation
              <ArrowUpRight size={18} />
            </motion.a>

          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mt-16 grid overflow-hidden rounded-[2rem] border border-primary/10 bg-ivory lg:grid-cols-2"
        >
          <div className="relative min-h-[320px] overflow-hidden">
            <img
              src="/images/doctor-at-work.webp"
              alt="Dr. Ruchi S Jangra providing dental care"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 lg:p-12">
            <p className="text-xs font-bold tracking-[0.2em] text-primary-light">
              CARE IN ACTION
            </p>

            <h3 className="mt-4 font-heading text-3xl text-primary md:text-4xl">
              Personalised care.
              <span className="block italic text-primary-light">
                Every smile matters.
              </span>
            </h3>

            <p className="mt-5 leading-8 text-ink/70">
              Our approach focuses on understanding your dental
              concerns, discussing suitable treatment options
              and supporting informed decisions about your oral health.
            </p>

            <a
              href="#appointment"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-primary"
            >
              Plan Your Consultation
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Professional values */}

        <div className="mt-20 grid gap-6 md:grid-cols-3">

          {values.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.12,
              }}
              className="group rounded-3xl border border-primary/10 bg-ivory p-8 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/40 text-primary">
                <Icon size={27} strokeWidth={1.5} />
              </div>

              <h4 className="text-lg font-bold text-primary">
                {title}
              </h4>

              <p className="mt-3 text-sm leading-7 text-ink/65">
                {description}
              </p>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  )
}
