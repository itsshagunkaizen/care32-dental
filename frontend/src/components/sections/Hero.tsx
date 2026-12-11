import { motion } from 'motion/react'
import { Phone, MessageCircle, MapPin, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-ivory to-mint/40 px-6 py-24 text-center md:py-36"
    >
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-5 py-2 text-xs font-semibold tracking-widest text-primary">
            <Sparkles size={15} />
            YOUR SMILE, OUR CARE
          </div>

          <h1 className="mt-8 font-heading text-5xl leading-tight text-primary sm:text-6xl lg:text-7xl">
            Healthy smiles.
            <br />
            Confident lives.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-ink/70 md:text-lg">
            Personalized dental care at Care 32 Dental Clinic,
            where your comfort and oral health come first.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919350402378"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              <Phone size={18} />
              Call to Book
            </a>

            <a
              href="https://wa.me/919350402378?text=Hello%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-7 py-4 text-sm font-semibold text-primary transition hover:bg-mint"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          <a
            href="#doctor"
            className="mt-7 inline-block text-sm font-semibold text-primary underline underline-offset-4"
          >
            Meet Your Dentist
          </a>

          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-ink/60">
            <MapPin size={16} />
            Model Town, Panipat, Haryana
          </div>
        </motion.div>
      </div>
    </section>
  )
}