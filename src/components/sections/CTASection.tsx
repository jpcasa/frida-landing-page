import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Button } from '@/components/base/buttons/button'

interface CTASectionProps {
  lang: Lang
}

export const CTASection = ({ lang }: CTASectionProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="overflow-hidden rounded-2xl bg-brand-section px-6 py-14 text-center md:px-16 md:py-20">
          <h2 className="text-display-sm font-semibold text-white md:text-display-md">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-tertiary md:mt-5 md:text-xl">
            {t.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-10">
            <Button size="xl" color="secondary">
              {t.cta.cta_primary}
            </Button>
            <Button size="xl" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              {t.cta.cta_secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
