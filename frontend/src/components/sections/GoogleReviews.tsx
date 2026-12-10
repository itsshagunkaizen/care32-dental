import { motion, useReducedMotion } from 'motion/react'
import { Star, Heart, ExternalLink } from 'lucide-react'

const reviewUrl =
  'https://search.google.com/local/writereview?placeid=ChIJRTfEnE_bDTkRXGOEw-U8Mlk'

export default function GoogleReviews() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="reviews"
      className="bg-ivory px-6 py-16 lg:py-24"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-8 text-center shadow-sm md:p-14"
      >

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint/30 text-primary">
          <Heart size={29} />
        </div>

        <p className="mt-6 text-xs font-bold tracking-[0.2em] text-primary-light">
          YOUR EXPERIENCE MATTERS
        </p>

        <h2 className="mt-4 font-heading text-4xl text-primary md:text-5xl">
          Every smile has a story.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-ink/60 md:text-base">
          Thank you for trusting Care 32 Dental Clinic.
          Your honest feedback helps us improve our care
          and helps others make informed decisions about
          their dental health.
        </p>

        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
        >
          <Star size={19} />
          Share Your Google Review
          <ExternalLink size={15} />
        </a>

        <p className="mt-4 text-xs text-ink/50">
          Opens Google Reviews in a new tab.
        </p>

      </motion.div>
    </section>
  )
}
