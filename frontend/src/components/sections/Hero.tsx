import { motion } from 'motion/react'
import {
  Phone,
  MessageCircle,
  MapPin,
  Award,
  Sparkles,
} from 'lucide-react'
import { clinic } from '../../data/clinic'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-ivory to-mint/40 px-5 py-10 lg:px-10 lg:py-14"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

        {/* LEFT: CLINIC INTRODUCTION */}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-4 py-2 text-[11px] font-semibold tracking-widest text-primary">
            <Sparkles size={14} />
            YOUR SMILE, OUR CARE
          </div>

          <h1 className="mt-5 font-heading text-5xl leading-[1.12] text-primary md:text-6xl">
            Healthy smiles.
            <br />
            Confident lives.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-ink/70">
            Personalized dental care at Care 32 Dental Clinic,
            where your comfort and oral health come first.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <a
              href="tel:+919350402378"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              <Phone size={17} />
              Call to Book
            </a>

            <a
              href="https://wa.me/919350402378?text=Hello%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-mint"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>

          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-sm text-ink/60"
          >
            <MapPin size={17} />
            Model Town, Panipat, Haryana
          </a>

        </motion.div>

        {/* RIGHT: MEET YOUR DENTIST */}

        <motion.div
          id="doctor"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="scroll-mt-28 rounded-[1.75rem] border border-primary/10 bg-white p-5 shadow-sm md:p-6"
        >

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Meet Your Dentist
          </p>

          <div className="mt-5 grid items-start gap-5 sm:grid-cols-[0.85fr_1.15fr]">

            <img
              src={clinic.doctor.image}
              alt="Dr. Ruchi S Jangra"
              className="aspect-[4/5] w-full max-w-[260px] rounded-2xl object-cover object-top"
            />

            <div>

              <h2 className="font-heading text-3xl leading-tight text-primary">
                {clinic.doctor.name}
              </h2>

              <p className="mt-2 text-sm font-semibold text-primary">
                BDS, MIDA
              </p>

              <p className="mt-1 text-xs leading-5 text-ink/65">
                Government Dental College (GDC),
                PGI Rohtak
              </p>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-mint/50 px-3 py-3 text-sm font-semibold text-primary">
                <Award size={20} className="shrink-0" />
                9-10 Years of Experience
              </div>

              <p className="mt-4 text-sm leading-6 text-ink/70">
                {clinic.doctor.biography}
              </p>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}