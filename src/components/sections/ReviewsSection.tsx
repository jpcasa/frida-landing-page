import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

interface ReviewsSectionProps {
  lang: Lang
}

const avatarColors = ['bg-brand-solid', 'bg-success-solid', 'bg-warning-solid', 'bg-error-solid']

export const ReviewsSection = ({ lang }: ReviewsSectionProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center md:gap-5">
          <h2 className="text-display-sm font-semibold text-primary md:text-display-md">
            {t.pricingPage.reviews.title}
          </h2>
          <p className="text-lg text-tertiary md:text-xl">{t.pricingPage.reviews.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {t.pricingPage.reviews.items.map((review, index) => (
            <div
              key={review.name}
              className="flex flex-col gap-12 rounded-xl bg-primary_alt p-6 shadow-xs ring-1 ring-secondary md:min-h-64 md:justify-between md:gap-0 md:p-8"
            >
              <blockquote className="text-lg font-medium text-primary md:text-xl">
                "{review.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarColors[index]}`}
                >
                  {review.name
                    .split(' ')
                    .map(n => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{review.name}</p>
                  <p className="text-sm text-tertiary">
                    {review.role} — {review.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
