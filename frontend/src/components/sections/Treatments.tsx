
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Layers,
  Smile,
  HeartHandshake,
  Brush,
  Crown,
  WandSparkles,
  ArrowUpRight,
  X,
  CalendarDays,
} from 'lucide-react'

import {
  categories,
  treatments,
} from '../../data/treatments'

import type { Treatment } from '../../data/treatments'

const iconMap = {
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  sparkles: Sparkles,
  layers: Layers,
  smile: Smile,
  heart: HeartHandshake,
  brush: Brush,
  crown: Crown,
  wand: WandSparkles,
}

export default function Treatments() {
  const [category, setCategory] = useState<
    (typeof categories)[number]
  >('All')

  const [selected, setSelected] =
    useState<Treatment | null>(null)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduceMotion = useReducedMotion()

  const filteredTreatments =
    category === 'All'
      ? treatments
      : treatments.filter(
          (treatment) => treatment.category === category
        )

  useEffect(() => {
    const dialog = dialogRef.current

    if (selected && dialog && !dialog.open) {
      dialog.showModal()
    }

    if (!selected && dialog?.open) {
      dialog.close()
    }
  }, [selected])

  return (
    <section
      id="treatments"
      className="scroll-mt-24 bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section heading */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-xs font-bold tracking-[0.25em] text-primary-light">
            COMPREHENSIVE DENTAL CARE
          </p>

          <h2 className="mt-5 font-heading text-4xl leading-tight text-primary md:text-6xl">
            Care for
            <span className="italic text-primary-light">
              {' '}every smile.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-ink/65">
            Explore dental treatment options designed
            around different oral health needs.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-16 bg-gold" />

        </div>

        {/* Category filters */}

        <div
          className="my-12 flex flex-wrap justify-center gap-3"
          aria-label="Filter treatments"
        >

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`relative isolate rounded-full border px-5 py-3 text-sm font-semibold transition-colors duration-300 ${
                category === item
                  ? 'border-primary text-white'
                  : 'border-primary/10 bg-white text-primary hover:border-primary/40'
              }`}
            >

              {category === item && (
                <motion.span
                  layoutId="active-treatment-category"
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}

              {item}

            </button>
          ))}

        </div>

        {/* Dynamic treatment grid */}

        <motion.div
          layout={!reduceMotion}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredTreatments.map((treatment) => {

              const Icon =
                iconMap[
                  treatment.icon as keyof typeof iconMap
                ] || Stethoscope

              return (
                <motion.article
                  layout={!reduceMotion}
                  key={treatment.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-8 transition-shadow duration-300 hover:shadow-xl"
                >

                  {/* Decorative circle */}

                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-mint/20 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-mint/35 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">

                    <Icon size={30} strokeWidth={1.5} />

                  </div>

                  <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary-light">
                    {treatment.category}
                  </span>

                  <h3 className="font-heading text-2xl text-primary">
                    {treatment.name}
                  </h3>

                  <p className="mb-8 mt-4 flex-1 text-sm leading-7 text-ink/65">
                    {treatment.description}
                  </p>

                  <button
                    onClick={() => setSelected(treatment)}
                    className="flex w-full items-center justify-between border-t border-primary/10 pt-5 text-sm font-bold text-primary"
                  >
                    Explore Treatment

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory transition-colors group-hover:bg-primary group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </span>

                  </button>

                </motion.article>
              )
            })}

          </AnimatePresence>

        </motion.div>

        {/* Treatment count */}

        <p
          aria-live="polite"
          className="mt-8 text-center text-sm text-ink/50"
        >
          Showing {filteredTreatments.length} treatment options
        </p>

      </div>

      {/* Accessible treatment details modal */}

      <dialog
        ref={dialogRef}
        aria-labelledby="treatment-modal-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelected(null)
          }
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[2rem] bg-white p-0 text-ink shadow-2xl backdrop:bg-primary/60 backdrop:backdrop-blur-sm"
      >

        {selected && (

          <div className="relative p-7 sm:p-10">

            <button
              autoFocus
              onClick={() => setSelected(null)}
              aria-label="Close treatment details"
              className="absolute right-5 top-5 rounded-full bg-ivory p-3 text-primary transition-colors hover:bg-mint"
            >
              <X size={20} />
            </button>

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-mint/40 text-primary">
              <Sparkles size={30} strokeWidth={1.5} />
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-primary-light">
              {selected.category} Dentistry
            </p>

            <h3
              id="treatment-modal-title"
              className="mt-4 font-heading text-3xl text-primary md:text-4xl"
            >
              {selected.name}
            </h3>

            <div className="my-6 h-[2px] w-12 bg-gold" />

            <p className="leading-8 text-ink/70">
              {selected.details}
            </p>

            <div className="mt-7 rounded-2xl bg-ivory p-5">
              <p className="text-sm font-semibold text-primary">
                Personalized treatment planning
              </p>

              <p className="mt-2 text-sm leading-6 text-ink/65">
                A dental consultation helps determine
                whether this treatment is suitable for you.
              </p>
            </div>

            <a
              href="#appointment"
              onClick={() => setSelected(null)}
              className="mt-7 flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white"
            >
              <CalendarDays size={18} />
              Request a Consultation
            </a>

          </div>

        )}

      </dialog>

    </section>
  )
}
