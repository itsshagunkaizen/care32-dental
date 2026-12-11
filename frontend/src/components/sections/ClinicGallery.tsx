
import { useEffect, useRef, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Camera,
  Image as ImageIcon,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'

import { gallery } from '../../data/gallery'

export default function ClinicGallery() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduceMotion = useReducedMotion()

  const isOpen = activeIndex !== null

  const activeImage =
    activeIndex !== null ? gallery[activeIndex] : null

  function nextImage() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % gallery.length
    )
  }

  function previousImage() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + gallery.length) % gallery.length
    )
  }

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && dialog && !dialog.open) {
      dialog.showModal()
    }

    if (!isOpen && dialog?.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyboard(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') {
        event.preventDefault()

        setActiveIndex((current) =>
          current === null
            ? null
            : (current + 1) % gallery.length
        )
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()

        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + gallery.length) %
              gallery.length
        )
      }
    }

    window.addEventListener('keydown', handleKeyboard)

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyboard
      )
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <section
      id="clinic"
      className="scroll-mt-24 overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section heading */}

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-mint/30 px-4 py-2 text-xs font-bold tracking-wider text-primary">
              <Camera size={15} />
              EXPLORE OUR CLINIC
            </div>

            <h2 className="mt-6 font-heading text-4xl leading-tight text-primary md:text-6xl">
              Step inside
              <span className="block italic text-primary-light">
                Care 32.
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-ink/65">
              Get to know the space where your dental
              care journey begins.
            </p>

          </div>

          <div className="flex items-center gap-3 text-sm font-medium text-primary">
            <MapPin size={20} />
            Model Town, Panipat
          </div>

        </div>

        {/* Bento gallery */}

        <div className="grid auto-rows-[240px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {gallery.map((image, index) => (

            <motion.button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${image.title}`}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              className={`group relative isolate overflow-hidden rounded-[2rem] bg-primary text-left ${
                index === 0
                  ? 'sm:col-span-2 lg:row-span-2'
                  : ''
              }`}
            >

              {/* Actual image or placeholder */}

              {image.src ? (

                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                />

              ) : (

                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary via-primary-light to-primary">

                  <div className="absolute h-40 w-40 rounded-full border border-white/10" />

                  <div className="absolute h-56 w-56 rounded-full border border-white/10" />

                  <ImageIcon
                    size={index === 0 ? 90 : 45}
                    strokeWidth={0.8}
                    className="relative text-mint/50"
                  />

                </div>

              )}

              {/* Dark gradient overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              {/* Expand icon */}

              <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-primary">

                <Maximize2 size={18} />

              </div>

              {/* Image caption */}

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">

                <p className="mb-2 text-xs font-semibold tracking-widest text-mint">
                  CARE 32 / 0{index + 1}
                </p>

                <h3 className={`font-heading ${
                  index === 0 ? 'text-3xl' : 'text-xl'
                }`}>
                  {image.title}
                </h3>

              </div>

            </motion.button>

          ))}

        </div>

        {/* Gallery CTA */}

        <div className="mt-10 flex justify-center">

          <button
            onClick={() => setActiveIndex(0)}
            className="inline-flex items-center gap-3 rounded-full border border-primary/20 px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Explore Full Gallery
            <ArrowUpRight size={18} />
          </button>

        </div>

      </div>

      {/* Full-screen gallery lightbox */}

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-title"
        onClose={() => setActiveIndex(null)}
        className="fixed inset-0 m-auto h-[90dvh] max-h-none w-[95vw] max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#101D59] p-0 text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md"
      >

        {activeImage && (

          <div className="relative flex h-full flex-col">

            {/* Lightbox header */}

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">

              <div>
                <p className="text-xs tracking-widest text-mint">
                  CARE 32 DENTAL CLINIC
                </p>

                <p className="mt-1 text-sm text-white/60">
                  {(activeIndex ?? 0) + 1} / {gallery.length}
                </p>
              </div>

              <button
                autoFocus
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery"
                className="rounded-full bg-white/10 p-3 transition-colors hover:bg-white/20"
              >
                <X size={23} />
              </button>

            </div>

            {/* Active photograph */}

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">

              <AnimatePresence mode="wait">

                <motion.div
                  key={activeImage.id}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                  }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: reduceMotion ? 1 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                  }}
                  className="absolute inset-0 flex items-center justify-center p-6 sm:p-12"
                >

                  {activeImage.src ? (

                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="h-full w-full object-contain"
                    />

                  ) : (

                    <div className="flex flex-col items-center gap-5 text-mint/50">

                      <ImageIcon
                        size={100}
                        strokeWidth={0.7}
                      />

                      <p className="text-center text-sm">
                        Photograph coming soon
                      </p>

                    </div>

                  )}

                </motion.div>

              </AnimatePresence>

              {/* Previous button */}

              <button
                onClick={previousImage}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 rounded-full bg-white/10 p-3 backdrop-blur-lg transition-colors hover:bg-white/25 sm:left-6 sm:p-4"
              >
                <ChevronLeft size={25} />
              </button>

              {/* Next button */}

              <button
                onClick={nextImage}
                aria-label="Next photograph"
                className="absolute right-3 z-10 rounded-full bg-white/10 p-3 backdrop-blur-lg transition-colors hover:bg-white/25 sm:right-6 sm:p-4"
              >
                <ChevronRight size={25} />
              </button>

            </div>

            {/* Photograph details */}

            <div
              aria-live="polite"
              className="border-t border-white/10 px-5 py-5 text-center"
            >

              <h3
                id="gallery-title"
                className="font-heading text-2xl sm:text-3xl"
              >
                {activeImage.title}
              </h3>

              <p className="mt-2 text-sm text-white/60">
                {activeImage.description}
              </p>

              {/* Navigation dots */}

              <div className="mt-4 flex justify-center gap-3">

                {gallery.map((image, index) => (

                  <button
                    key={image.id}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View ${image.title}`}
                    aria-pressed={activeIndex === index}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      activeIndex === index
                        ? 'bg-mint'
                        : 'bg-white/25 hover:bg-white/50'
                    }`}
                  />

                ))}

              </div>

            </div>

          </div>

        )}

      </dialog>

    </section>
  )
}
