import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

interface TestimonialsSectionProps {
  lang: Lang
}

const avatarColors = ['bg-brand-solid', 'bg-success-solid', 'bg-warning-solid']

export const TestimonialsSection = ({ lang }: TestimonialsSectionProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-sm font-semibold text-brand-secondary md:text-md">
            {t.testimonials.label}
          </span>
          <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
            {t.testimonials.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3">
          {t.testimonials.items.map((item, index) => (
            <div
              key={item.name}
              className="flex flex-col gap-6 rounded-2xl border border-secondary bg-primary p-6 shadow-xs md:p-8"
            >
              <p className="flex-1 text-lg text-primary">"{item.quote}"</p>
              <div className="flex items-center gap-3">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarColors[index]}`}
                >
                  {item.name
                    .split(' ')
                    .map(n => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{item.name}</p>
                  <p className="text-sm text-tertiary">
                    {item.role} — {item.city}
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
