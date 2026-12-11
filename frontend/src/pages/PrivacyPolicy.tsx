import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-ivory px-6 py-16">
      <article className="mx-auto max-w-3xl rounded-3xl border border-primary/10 bg-white p-8 md:p-12">

        <Link to="/" className="text-sm font-semibold text-primary">
          Back to Website
        </Link>

        <h1 className="mt-8 font-heading text-4xl text-primary">
          Privacy Policy
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-8 text-ink/75">

          <p>
            Care 32 Dental Clinic provides this website for general
            information about its dental services.
          </p>

          <p>
            This website does not provide an online appointment form
            or patient account registration. Appointments are arranged
            directly by telephone or WhatsApp.
          </p>

          <p>
            Information voluntarily shared with the clinic may be used
            to coordinate appointments and respond to enquiries.
          </p>

          <p>
            WhatsApp, Google Maps and website hosting services may
            process information under their respective privacy policies.
          </p>

          <p>
            Please avoid sending sensitive medical records through
            general website enquiries.
          </p>

          <p>
            For privacy-related enquiries, contact the clinic at
            +91 93504 02378.
          </p>

        </div>
      </article>
    </main>
  )
}