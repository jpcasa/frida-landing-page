import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { MapAnalyticsMockup } from '../mockups/home/MapAnalyticsMockup'

interface FeatureAnalyticsProps {
  lang: Lang
}

export const FeatureAnalytics = ({ lang }: FeatureAnalyticsProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-sm font-semibold text-brand-secondary md:text-md">
            {t.featureAnalytics.label}
          </span>
          <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
            {t.featureAnalytics.title}
          </h2>
          <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">
            {t.featureAnalytics.description}
          </p>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3 md:mt-12">
          {t.featureAnalytics.stats.map(stat => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 rounded-xl border border-secondary bg-primary p-6 text-center shadow-xs"
            >
              <span className="text-display-xs font-semibold text-brand-secondary md:text-display-sm">
                {stat.value}
              </span>
              <span className="text-sm text-tertiary md:text-md">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Map mockup */}
        <div className="mx-auto mt-12 max-w-5xl md:mt-16">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-xl">
            <MapAnalyticsMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
