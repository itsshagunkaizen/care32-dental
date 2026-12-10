
import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Plus,
  Minus,
  MessageCircle,
  ArrowUpRight,
  CircleHelp,
} from 'lucide-react'

import { faqs } from '../../data/faqs'

export default function FAQ() {
  const [activeId, setActiveId] =
    useState<number | null>(1)

  const reduceMotion = useReducedMotion()

  function toggleFAQ(id: number) {
    setActiveId((previous) =>
      previous === id ? null : id
    )
  }

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Left introduction */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
            className="lg:sticky lg:top-32"
          >

            <span className="inline-flex items-center gap-2 rounded-full bg-mint/40 px-4 py-2 text-xs font-bold tracking-wider text-primary">
              <CircleHelp size={16} />
              WE'RE HERE TO HELP
            </span>

            <h2 className="mt-6 font-heading text-4xl leading-tight text-primary md:text-6xl">
              Questions?
              <span className="block italic text-primary-light">
                We have answers.
              </span>
            </h2>

            <p className="mt-6 max-w-md leading-8 text-ink/65">
              Find helpful answers to common questions
              about dental care, appointments and your
              upcoming visit.
            </p>

            <div className="mt-7 h-[2px] w-16 bg-gold" />

            {/* Contact card */}

            <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-primary p-8 text-white">

              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" />

              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-mint">
                  <MessageCircle size={27} />
                </div>

                <h3 className="font-heading text-2xl">
                  Still have questions?
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  Speak with our clinic about your
                  individual dental care needs.
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-mint"
                >
                  Get in Touch
                  <ArrowUpRight size={17} />
                </a>

              </div>

            </div>

          </motion.div>

          {/* FAQ accordion */}

          <div className="space-y-4">

            {faqs.map((faq, index) => {

              const isActive = activeId === faq.id

              return (
                <motion.article
                  key={faq.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 15 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isActive
                      ? 'border-primary/30 shadow-sm'
                      : 'border-primary/10'
                  }`}
                >

                  <h3>
                    <button
                      id={`faq-button-${faq.id}`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => toggleFAQ(faq.id)}
                      className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                    >

                      <span className="text-sm font-semibold leading-6 text-primary sm:text-base">
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? 'bg-primary text-white'
                            : 'bg-mint/30 text-primary'
                        }`}
                      >
                        {isActive
                          ? <Minus size={18} />
                          : <Plus size={18} />
                        }
                      </span>

                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-labelledby={`faq-button-${faq.id}`}
                    aria-hidden={!isActive}
                  >
                    <AnimatePresence initial={false}>

                      {isActive && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.25,
                          }}
                          className="overflow-hidden"
                        >

                          <div className="px-5 pb-6 sm:px-6">

                            <div className="mb-4 h-px bg-primary/10" />

                            <p className="text-sm leading-7 text-ink/70">
                              {faq.answer}
                            </p>

                          </div>

                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>

                </motion.article>
              )
            })}

          </div>

        </div>
      </div>
    </section>
  )
}
