import { Star, ExternalLink, UserRound } from 'lucide-react'
import { clinic } from '../../data/clinic'

const reviewUrl =
  'https://search.google.com/local/writereview?placeid=ChIJRTfEnE_bDTkRXGOEw-U8Mlk'

interface PatientReview {
  name: string
  rating: number
  text: string
  date?: string
}

const reviews: PatientReview[] = [
  // Add verified Google patient reviews here.
]

export default function GoogleReviews() {
  return (
    <section
      id="reviews"
      className="bg-ivory px-5 py-5 lg:px-10"
    >
      <div className="mx-auto max-w-7xl rounded-2xl border border-primary/10 bg-white p-5">

        {/* COMPACT GOOGLE HEADER */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-3">

            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/10 bg-white text-3xl font-bold text-[#4285F4]"
            >
              G
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary">
                Google Reviews
              </h2>

              <p className="mt-1 text-sm leading-6 text-ink/70">
                Your experience matters. Your honest feedback helps us grow.
              </p>
            </div>

          </div>

          <div className="flex shrink-0 flex-wrap gap-2">

            <a
              href={clinic.socialLinks.googleBusiness}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary hover:bg-mint/40"
            >
              View All Reviews
              <ExternalLink size={14} />
            </a>

            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-light"
            >
              <Star size={16} />
              Write a Review
            </a>

          </div>

        </div>

        {/* PATIENT REVIEW CARDS */}

        {reviews.length > 0 && (
          <div
            aria-label="Patient reviews"
            className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
          >

            {reviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="w-[85%] shrink-0 snap-start rounded-xl border border-primary/10 bg-mint/10 p-4 sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-24px)/3)]"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                    <UserRound size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-primary">
                      {review.name}
                    </h3>

                    <p className="text-xs text-ink/65">
                      {review.date || 'Google review'}
                    </p>
                  </div>

                </div>

                <div
                  aria-label={`${review.rating} out of 5 stars`}
                  className="mt-3 flex gap-1"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      aria-hidden="true"
                      className={
                        i < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }
                    />
                  ))}
                </div>

                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-ink/80">
                  {review.text}
                </p>

                <p className="mt-3 text-xs font-medium text-[#4285F4]">
                  Review on Google
                </p>

              </article>
            ))}

          </div>
        )}

      </div>
    </section>
  )
}