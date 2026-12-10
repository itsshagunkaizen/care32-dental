import { clinic } from '../../data/clinic'

import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Sparkles,
  MapPin,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ivory"
    >
      {/* Decorative background */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-mint/30 blur-[100px]" />

      <div className="relative mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">

        {/* Left content */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-mint/30 px-4 py-2 text-xs font-semibold tracking-wider text-primary">
            <Sparkles size={15} />
            PERSONALIZED DENTAL CARE
          </div>

          <h1 className="font-heading text-5xl leading-[1.12] text-primary sm:text-6xl xl:text-7xl">
            Healthy smiles.
            <span className="mt-2 block italic text-primary-light">
              Confident lives.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-ink/70 md:text-lg">
            Discover thoughtful, personalized dental care
            at Care 32 Dental Clinic, where your comfort
            and oral health come first.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <motion.a
              href="#appointment"
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-semibold text-white shadow-lg shadow-primary/15"
            >
              Book Appointment
              <ArrowUpRight size={19} />
            </motion.a>

            <a
              href="#doctor"
              className="inline-flex items-center rounded-full border border-primary/20 px-7 py-4 font-semibold text-primary transition-colors hover:bg-mint/30"
            >
              Meet Your Dentist
            </a>

          </div>

          <div className="mt-10 flex items-center gap-2 text-sm text-ink/60">
            <MapPin size={18} className="text-primary" />
            Model Town, Panipat, Haryana
          </div>

        </motion.div>

        {/* Right visual */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
          className="relative"
        >

          <div className="relative h-[460px] overflow-hidden rounded-[2.5rem] bg-mint/30 sm:h-[560px] lg:h-[620px]">
            <img
              src={clinic.doctor.image}
              alt={clinic.doctor.name}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
          </div>


          {/* Doctor information card */}

          <div className="relative mx-4 -mt-12 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-xl sm:mx-8">

            <p className="text-xs font-semibold uppercase tracking-widest text-primary-light">
              Meet your dentist
            </p>

            <h2 className="mt-2 font-heading text-2xl text-primary">
              Dr. Ruchi S Jangra
            </h2>

            <p className="mt-1 text-sm text-ink/60">
              BDS, MIDA
            </p>

          </div>

        </motion.div>

      </div>

      {/* Brand values */}

      <div className="border-y border-primary/10 bg-white/50">

        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-7 sm:grid-cols-3">

          {[
            { icon: HeartHandshake, text: 'Patient-Centered Care' },
            { icon: ShieldCheck, text: 'Comfort & Safety' },
            { icon: Sparkles, text: 'Personalized Treatment' },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center justify-center gap-3 text-sm font-semibold text-primary"
            >
              <Icon size={23} strokeWidth={1.5} />
              {text}
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}
