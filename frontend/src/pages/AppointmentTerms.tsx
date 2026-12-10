import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'

const terms = [
  {
    title: 'Appointment Requests',
    text: 'Submitting an appointment request does not guarantee a confirmed appointment. The clinic must confirm your appointment.',
  },
  {
    title: 'Availability',
    text: 'Appointment availability may change due to clinical requirements, emergencies or changes in clinic operating hours.',
  },
  {
    title: 'Cancellation and Rescheduling',
    text: 'Please contact the clinic if you need to cancel or reschedule an appointment.',
  },
  {
    title: 'Medical Emergencies',
    text: 'This website is not an emergency medical service. For urgent medical emergencies, seek immediate professional medical assistance.',
  },
  {
    title: 'Website Information',
    text: 'Website content is provided for general information and is not a substitute for professional dental examination, diagnosis or treatment.',
  },
  {
    title: 'Treatment and Charges',
    text: 'Treatment recommendations and applicable charges will be discussed directly with the patient by the clinic.',
  },
]

export default function AppointmentTerms() {
  return (
    <main className="min-h-screen bg-ivory px-5 py-12">

      <article className="mx-auto max-w-4xl rounded-3xl bg-white p-7 shadow-sm md:p-12">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={17} />
          Back to Website
        </Link>

        <FileText size={45} className="mt-10 text-primary" />

        <h1 className="mt-5 font-heading text-4xl text-primary">
          Appointment Terms
        </h1>

        <p className="mt-4 text-sm text-ink/60">
          Care 32 Dental Clinic
        </p>

        <div className="mt-10 space-y-8">

          {terms.map((term, index) => (
            <section key={term.title}>
              <h2 className="font-heading text-2xl text-primary">
                {index + 1}. {term.title}
              </h2>

              <p className="mt-3 text-sm leading-8 text-ink/70">
                {term.text}
              </p>
            </section>
          ))}

        </div>

      </article>

    </main>
  )
}
