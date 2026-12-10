
import { useEffect, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  ArrowUp,
  MessageCircle,
} from 'lucide-react'

import { clinic } from '../../data/clinic'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const reduceMotion = useReducedMotion()

  const whatsappNumber =
    clinic.contact.whatsapp.replace(/\D/g, '')

  const whatsappConfigured =
    /^[1-9]\d{7,14}$/.test(whatsappNumber)

  useEffect(() => {

    function handleScroll() {
      setShowTop(window.scrollY > 600)
    }

    handleScroll()

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    )

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      )
    }

  }, [])

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">

      <AnimatePresence>

        {showTop && (
          <motion.button
            key="back-to-top"
            type="button"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={
              reduceMotion
                ? undefined
                : { scale: 1.08 }
            }
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-primary text-white shadow-lg"
          >
            <ArrowUp size={23} />
          </motion.button>
        )}

      </AnimatePresence>

      {whatsappConfigured && (

        <motion.a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Care 32 Dental Clinic on WhatsApp"
          title="Chat on WhatsApp"
          whileHover={
            reduceMotion
              ? undefined
              : { scale: 1.08 }
          }
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.95 }
          }
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
        >
          <MessageCircle size={29} />
        </motion.a>

      )}

    </div>
  )
}
