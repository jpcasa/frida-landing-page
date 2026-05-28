import { Mail01, MessageSmileSquare, Send01 } from '@untitledui/icons'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { FeaturedIcon } from '@/components/foundations/featured-icon/featured-icon'

import { CampaignEditorMockup } from '../mockups/home/CampaignEditorMockup'

const icons = [Send01, MessageSmileSquare, Mail01]

interface FeatureMarketingProps {
  lang: Lang
}

export const FeatureMarketing = ({ lang }: FeatureMarketingProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-brand-secondary md:text-md">
              {t.featureMarketing.label}
            </span>
            <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
              {t.featureMarketing.title}
            </h2>
            <p className="mt-4 text-lg text-tertiary md:mt-5">{t.featureMarketing.description}</p>

            <div className="mt-8 flex flex-col gap-8 md:mt-10">
              {t.featureMarketing.items.map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <FeaturedIcon icon={icons[index]} size="md" color="brand" theme="modern" />
                  <div className="flex flex-col gap-1 pt-0.5">
                    <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                    <p className="text-md text-tertiary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* App mockup */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-lg lg:order-last">
            <CampaignEditorMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
