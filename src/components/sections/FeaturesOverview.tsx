import { Building07, ChartBreakoutSquare, Share03, Users01 } from '@untitledui/icons'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { FeaturedIcon } from '@/components/foundations/featured-icon/featured-icon'

const icons = [Building07, Users01, Share03, ChartBreakoutSquare]

interface FeaturesOverviewProps {
  lang: Lang
}

export const FeaturesOverview = ({ lang }: FeaturesOverviewProps) => {
  const t = getTranslations(lang)

  return (
    <section
      id={lang === 'en' ? 'features' : 'funcionalidades'}
      className="bg-primary py-16 md:py-24"
    >
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-sm font-semibold text-brand-secondary md:text-md">
            {t.featuresOverview.label}
          </span>
          <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
            {t.featuresOverview.title}
          </h2>
          <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">
            {t.featuresOverview.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {t.featuresOverview.items.map((item, index) => (
            <div key={item.title} className="flex flex-col items-center gap-5 text-center">
              <FeaturedIcon icon={icons[index]} size="lg" color="brand" theme="light" />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-primary md:text-xl">{item.title}</h3>
                <p className="text-md text-tertiary">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
