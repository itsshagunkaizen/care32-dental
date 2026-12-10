import { Link } from 'react-router-dom'
import { ShieldCheck, ArrowLeft } from 'lucide-react'
import { clinic } from '../data/clinic'

const sections = [
  {
    title: 'Information We Collect',
    text: 'When you request an appointment, we collect your name, mobile number, consultation preference, preferred appointment date and time, and consent to process these details.',
  },
  {
    title: 'Purpose of Collection',
    text: 'Appointment information is used to coordinate clinic visits, manage appointment requests, contact patients regarding their appointments and maintain appointment administration records.',
  },
  {
    title: 'Access to Your Information',
    text: 'Access to appointment information is intended to be restricted to authorized clinic personnel according to their assigned responsibilities.',
  },
  {
    title: 'WhatsApp Communication',
    text: 'If you choose WhatsApp booking, your information is shared through WhatsApp and is also subject to the applicable policies of that service.',
  },
  {
    title: 'Data Security',
    text: 'We use access controls and technical safeguards designed to protect appointment information. No electronic storage or communication method can guarantee absolute security.',
  },
  {
    title: 'Retention and Privacy Requests',
    text: 'You may contact the clinic to request information about retention, correction or deletion of your personal information. Requests are subject to applicable legal and record-keeping requirements.',
  },
  {
    title: 'Medical Information',
    text: 'The online appointment form is not intended for submitting medical records, prescriptions, photographs or detailed medical histories. Please discuss clinical information directly with your dentist.',
  },
]

export default function PrivacyPolicy() {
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

        <ShieldCheck
          size={45}
          className="mt-10 text-primary"
        />

        <h1 className="mt-5 font-heading text-4xl text-primary md:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-4 leading-7 text-ink/60">
          Care 32 Dental Clinic
        </p>

        <div className="mt-10 space-y-8">

          {sections.map((section, index) => (
            <section key={section.title}>

              <h2 className="font-heading text-2xl text-primary">
                {index + 1}. {section.title}
              </h2>

              <p className="mt-3 text-sm leading-8 text-ink/70">
                {section.text}
              </p>

            </section>
          ))}

          <section className="rounded-2xl bg-ivory p-6">

            <h2 className="font-heading text-2xl text-primary">
              Contact the Clinic
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink/70">
              {clinic.name}
              <br />
              {clinic.contact.address}
            </p>

            {clinic.contact.email && (
              <a
                href={`mailto:${clinic.contact.email}`}
                className="mt-3 block text-sm text-primary underline"
              >
                {clinic.contact.email}
              </a>
            )}

          </section>

        </div>

      </article>

    </main>
  )
}
