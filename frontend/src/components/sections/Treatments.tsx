import { CheckCircle2 } from 'lucide-react'
import { treatments } from '../../data/treatments'

export default function Treatments() {
  return (
    <section id="treatments" className="bg-mint/30 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Our Services
          </p>

          <h2 className="mt-4 font-heading text-4xl text-primary md:text-5xl">
            Dental Treatments
          </h2>

          <p className="mt-4 text-sm leading-7 text-ink/70">
            Dental care tailored to your individual needs.
          </p>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-2 rounded-3xl border border-primary/10 bg-white p-7 md:grid-cols-2 md:p-12">
          {treatments.map(treatment => (
            <div
              key={treatment.id}
              className="flex items-center gap-4 border-b border-primary/10 py-5"
            >
              <CheckCircle2
                size={21}
                className="shrink-0 text-primary"
              />

              <span className="font-medium text-ink">
                {treatment.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}