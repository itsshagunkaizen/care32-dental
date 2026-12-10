
import { useState } from 'react'
import { Menu, X, CalendarDays } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import Logo from '../ui/Logo'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Doctor', href: '#doctor' },
  { name: 'Treatments', href: '#treatments' },
  { name: 'Our Clinic', href: '#clinic' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-primary/5 bg-ivory/90 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">

        <Logo />

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-sm font-semibold text-ink/75 transition-colors hover:text-primary"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <motion.a
          href="#appointment"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="hidden items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white lg:flex"
        >
          <CalendarDays size={17} />
          Book Appointment
        </motion.a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2 text-primary lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-primary/10 bg-ivory lg:hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-6">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-medium text-primary"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#appointment"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-white"
              >
                <CalendarDays size={18} />
                Book Appointment
              </a>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}
