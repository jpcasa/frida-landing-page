import { ArrowRight, CheckCircle } from '@untitledui/icons'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Button } from '@/components/base/buttons/button'

import { PropertyTableMockup } from '../mockups/home/PropertyTableMockup'

interface FeaturePropertiesProps {
  lang: Lang
}

export const FeatureProperties = ({ lang }: FeaturePropertiesProps) => {
  const t = getTranslations(lang)
  const featureHref = lang === 'en' ? '/en/properties' : '/propiedades'

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* App mockup */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-lg">
            <PropertyTableMockup />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-brand-secondary md:text-md">
              {t.featureProperties.label}
            </span>
            <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
              {t.featureProperties.title}
            </h2>
            <p className="mt-4 text-lg text-tertiary md:mt-5">{t.featureProperties.description}</p>

            <ul className="mt-8 flex flex-col gap-4 md:mt-10">
              {t.featureProperties.features.map(feat => (
                <li key={feat} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 size-6 shrink-0 text-fg-success-primary" />
                  <span className="text-md text-tertiary">{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 md:mt-10">
              <Button color="link-color" size="lg" href={featureHref} iconTrailing={ArrowRight}>
                {t.featureProperties.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
