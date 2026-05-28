import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Button } from '@/components/base/buttons/button'

interface PricingCTASectionProps {
  lang: Lang
}

export const PricingCTASection = ({ lang }: PricingCTASectionProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-brand-section py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="flex flex-col justify-center text-center">
          <h2 className="text-display-sm font-semibold text-primary_on-brand md:text-display-md">
            {t.pricingPage.cta.title}
          </h2>
          <p className="mt-4 text-lg text-tertiary_on-brand md:mt-5 md:text-xl">
            {t.pricingPage.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col-reverse gap-3 self-stretch md:flex-row md:self-center">
            <Button color="secondary" size="xl">
              {t.pricingPage.cta.cta_secondary}
            </Button>
            <Button size="xl">{t.pricingPage.cta.cta_primary}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
