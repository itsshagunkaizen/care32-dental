import axios from 'axios'
import LiveAppointmentSlots from '../ui/LiveAppointmentSlots'
import { submitAppointment, getAppointmentError } from '../../services/appointment.service'
import type { AppointmentReceipt } from '../../services/appointment.service'

import { useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import {
  CalendarDays,
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react'

import {
  appointmentSteps,
  appointmentTreatments,
  initialAppointment,
} from '../../data/appointments'

import { clinic } from '../../data/clinic'
import type { AppointmentFormData } from '../../types/appointment'

function todayInIndia() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export default function Appointment() {
  const [step, setStep] = useState(0)
  const [form, setForm] =
    useState<AppointmentFormData>(initialAppointment)

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState<AppointmentReceipt | null>(null)
  const bookingLock = useRef(false)
  const reduceMotion = useReducedMotion()

  function updateField<K extends keyof AppointmentFormData>(
    field: K,
    value: AppointmentFormData[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
      ...(field === 'date' ? { time: '' } : {}),
    }))

    setError('')
  }

  function validateStep() {
    if (step === 0 && !form.treatment) {
      return 'Please select a consultation type.'
    }

    if (step === 1) {
      if (!form.date || form.date < todayInIndia()) {
        return 'Please select a valid appointment date.'
      }

      if (!form.time) {
        return 'Please select your preferred time.'
      }
    }

    if (step === 2) {
      if (form.patientName.trim().length < 2) {
        return 'Please enter a valid patient name.'
      }

      if (!/^[6-9]\d{9}$/.test(form.phone)) {
        return 'Please enter a valid 10-digit Indian mobile number.'
      }
    }

    return ''
  }

  function nextStep() {
    const message = validateStep()

    if (message) {
      setError(message)
      return
    }

    setError('')
    setStep((previous) => Math.min(previous + 1, 3))
  }

  function previousStep() {
    setError('')
    setStep((previous) => Math.max(previous - 1, 0))
  }

  function bookViaWhatsApp() {
    if (!form.consent) {
      setError('Please provide consent before continuing.')
      return
    }

    const number = clinic.contact.whatsapp.replace(/\D/g, '')

    if (!/^[1-9]\d{7,14}$/.test(number)) {
      setError('WhatsApp booking is not configured yet.')
      return
    }

    const message = [
      'Hello Care 32 Dental Clinic,',
      '',
      'I would like to request an appointment.',
      '',
      `Patient: ${form.patientName.trim()}`,
      `Consultation: ${form.treatment}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      `Contact: ${form.phone}`,
      '',
      'Please confirm availability.',
    ].join('\n')

    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  async function bookViaWebsite() {
    if (bookingLock.current || receipt) return

    if (!form.consent) {
      setError('Please provide consent before continuing.')
      return
    }

    if (!form.treatment || !form.date || !form.time) {
      setError('Please select your consultation and schedule.')
      return
    }

    if (
      form.patientName.trim().length < 2 ||
      !/^[6-9]\d{9}$/.test(form.phone)
    ) {
      setStep(2)
      setError('Please check your patient details.')
      return
    }

    bookingLock.current = true
    setSubmitting(true)
    setError('')

    try {
      const result = await submitAppointment({
        ...form,
        patientName: form.patientName.trim(),
      })

      setReceipt(result)
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 409
      ) {
        setForm(previous => ({ ...previous, time: '' }))
        setStep(1)
      }

      setError(getAppointmentError(error))
    } finally {
      bookingLock.current = false
      setSubmitting(false)
    }
  }

  function resetBooking() {
    setReceipt(null)
    setForm({ ...initialAppointment })
    setStep(0)
    setError('')
  }

  const inputClass =
    'w-full rounded-xl border border-primary/15 bg-ivory px-4 py-4 text-ink outline-none focus:border-primary'

  return (
    <section
      id="appointment"
      className="scroll-mt-24 bg-primary py-20 text-white lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">

        {/* Appointment introduction */}

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-mint">
            <CalendarDays size={16} />
            PLAN YOUR VISIT
          </div>

          <h2 className="mt-7 font-heading text-5xl leading-tight md:text-6xl">
            Your healthier smile
            <span className="block italic text-mint">
              starts here.
            </span>
          </h2>

          <p className="mt-6 max-w-md leading-8 text-white/70">
            Request a consultation with Dr. Ruchi S Jangra
            in a few simple steps.
          </p>

          <div className="mt-10 space-y-6">
            {[
              {
                icon: CalendarDays,
                title: 'Convenient Scheduling',
                text: 'Choose your preferred date.',
              },
              {
                icon: Clock,
                title: 'Flexible Preferences',
                text: 'Select a suitable time for your visit.',
              },
              {
                icon: ShieldCheck,
                title: 'Privacy-Conscious Process',
                text: 'Only essential booking details are requested.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

                <div className="rounded-2xl border border-primary/15 bg-mint/40 p-6 text-primary">
          <h3 className="text-lg font-bold">
            Prefer to Book by Phone?
          </h3>
          <p className="mt-3 text-sm leading-7">
            Monday, Wednesday and Friday mornings, and Sundays
            are available by phone appointment only.
          </p>
          <a
            href={`tel:${clinic.contact.phone}`}
            className="mt-4 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
          >
            Call to Book: +91 93504 02378
          </a>
        </div>
{/* Booking wizard */}

        <div className="rounded-[2rem] bg-white p-5 text-ink shadow-2xl sm:p-9">

          {receipt ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint/40 text-primary">
                <Check size={40} />
              </div>

              <h3 className="mt-6 font-heading text-3xl text-primary">
                Appointment Requested
              </h3>

              <p className="mt-3 text-sm leading-6 text-ink/60">
                Your request has been received. Please wait for confirmation from the clinic.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl bg-ivory p-5 text-left text-sm">
                <p><strong>Reference:</strong> {receipt.id}</p>
                <p><strong>Consultation:</strong> {receipt.treatment}</p>
                <p><strong>Date:</strong> {receipt.date}</p>
                <p><strong>Time:</strong> {receipt.time}</p>
                <p><strong>Status:</strong> Pending confirmation</p>
              </div>

              <button
                type="button"
                onClick={resetBooking}
                className="mt-6 w-full rounded-full bg-primary py-4 text-sm font-semibold text-white"
              >
                Request Another Appointment
              </button>
            </div>
          ) : (
          <>
          <h3 className="font-heading text-3xl text-primary">
            Request an Appointment
          </h3>

          <p className="mt-2 text-sm text-ink/60">
            Step {step + 1} of {appointmentSteps.length}
          </p>

          {/* Progress indicator */}

          <div className="my-7 h-2 overflow-hidden rounded-full bg-mint/30">
            <motion.div
              animate={{
                width: `${((step + 1) / 4) * 100}%`,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
              }}
              className="h-full rounded-full bg-primary"
            />
          </div>

          <div className="mb-8 grid grid-cols-4 gap-1">
            {appointmentSteps.map((label, index) => (
              <div
                key={label}
                aria-current={step === index ? 'step' : undefined}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                  index <= step
                    ? 'bg-primary text-white'
                    : 'bg-ivory text-ink/50'
                }`}>
                  {index < step
                    ? <Check size={17} />
                    : index + 1}
                </div>

                <span className="text-[10px] font-semibold text-primary sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="min-h-[300px]"
            >

              {/* Step 1: Consultation */}

              {step === 0 && (
                <div>
                  <h4 className="mb-5 text-xl font-bold text-primary">
                    What brings you in today?
                  </h4>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {appointmentTreatments.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={form.treatment === item}
                        onClick={() => updateField('treatment', item)}
                        className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                          form.treatment === item
                            ? 'border-primary bg-primary text-white'
                            : 'border-primary/10 bg-ivory text-primary hover:border-primary/40'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Preferred schedule */}

              {step === 1 && (
                <div>
                  <h4 className="mb-5 text-xl font-bold text-primary">
                    Choose your preferred schedule
                  </h4>

                  <label htmlFor="appointment-date" className="mb-2 block text-sm font-semibold">
                    Preferred date
                  </label>

                  <input
                    id="appointment-date"
                    type="date"
                    min={todayInIndia()}
                    value={form.date}
                    onChange={(event) =>
                      updateField('date', event.target.value)
                    }
                    className={inputClass}
                  />

                  <div className="mt-6">
                    <LiveAppointmentSlots
                      date={form.date}
                      selectedTime={form.time}
                      onSelect={time => updateField('time', time)}
                      disabled={submitting}
                    />
                  </div>
                </div>
              )}

{/* Step 3: Patient details */}

              {step === 2 && (
                <div className="space-y-5">
                  <h4 className="text-xl font-bold text-primary">
                    Tell us a little about yourself
                  </h4>

                  <div>
                    <label htmlFor="patient-name" className="mb-2 block text-sm font-semibold">
                      Patient name
                    </label>

                    <input
                      id="patient-name"
                      autoComplete="name"
                      maxLength={80}
                      value={form.patientName}
                      onChange={(event) =>
                        updateField('patientName', event.target.value)
                      }
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="patient-phone" className="mb-2 block text-sm font-semibold">
                      Mobile number
                    </label>

                    <input
                      id="patient-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={form.phone}
                      onChange={(event) =>
                        updateField(
                          'phone',
                          event.target.value.replace(/\D/g, '')
                        )
                      }
                      placeholder="10-digit mobile number"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Review */}

              {step === 3 && (
                <div>
                  <h4 className="mb-5 text-xl font-bold text-primary">
                    Review your request
                  </h4>

                  <div className="space-y-4 rounded-2xl bg-ivory p-5">
                    {[
                      ['Doctor', clinic.doctor.name],
                      ['Consultation', form.treatment],
                      ['Date', form.date],
                      ['Time', form.time],
                      ['Patient', form.patientName],
                      ['Mobile', form.phone],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex flex-wrap justify-between gap-2 border-b border-primary/10 pb-3 text-sm last:border-0"
                      >
                        <span className="text-ink/60">
                          {label}
                        </span>

                        <span className="break-all font-semibold text-primary">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <label className="mt-5 flex items-start gap-3 text-xs leading-6 text-ink/70">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      disabled={submitting}
                      onChange={(event) =>
                        updateField('consent', event.target.checked)
                      }
                      className="mt-1 h-4 w-4 shrink-0 accent-primary"
                    />

                    I agree to share these details with Care 32 Dental
                    Clinic for appointment coordination. WhatsApp booking
                    shares these details through WhatsApp.
                    Please read our{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline"
                    >
                      Privacy Policy
                    </a>
                    {' '}and{' '}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline"
                    >
                      Appointment Terms
                    </a>.
                  </label>

                  <p className="mt-4 text-xs text-ink/60">
                    This is an appointment request, not a confirmed booking.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* Navigation controls */}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-6">

            {step > 0 && (
              <button
                onClick={previousStep}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-5 py-3 text-sm font-semibold text-primary"
              >
                <ArrowLeft size={17} />
                Back
              </button>
            )}

            {step < 3 ? (
              <button
                onClick={nextStep}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
              >
                Continue
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                onClick={bookViaWhatsApp}
                disabled={!form.consent || submitting}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MessageCircle size={18} />
                Request via WhatsApp
              </button>
            )}

          </div>

          {step === 3 && (
            <button
              type="button"
              onClick={() => void bookViaWebsite()}
              disabled={!form.consent || submitting}
              className="mt-4 w-full rounded-full border border-primary bg-primary py-4 text-sm font-semibold text-white disabled:opacity-40"
            >
              {submitting ? 'Submitting request...' : 'Book Appointment Online'}
            </button>
          )}          </>
          )}

        </div>
      </div>
    </section>
  )
}


