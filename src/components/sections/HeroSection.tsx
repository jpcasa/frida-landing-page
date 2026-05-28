import { PlayCircle } from '@untitledui/icons'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Badge } from '@/components/base/badges/badges'
import { Button } from '@/components/base/buttons/button'

import { DashboardMockup } from '../mockups/home/DashboardMockup'

interface HeroSectionProps {
  lang: Lang
}

export const HeroSection = ({ lang }: HeroSectionProps) => {
  const t = getTranslations(lang)

  return (
    <section aria-label={t.hero.headline} className="relative overflow-hidden bg-primary">
      <div className="mx-auto max-w-container px-4 pt-16 pb-16 md:px-8 md:pt-24 md:pb-24 lg:pt-28 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="flex flex-col items-start">
            <Badge size="lg" type="pill-color" color="brand">
              {t.hero.badge}
            </Badge>

            <h1 className="mt-4 text-display-md font-semibold text-primary md:text-display-lg lg:text-display-xl">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-lg text-tertiary md:mt-6 md:text-xl">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
              <Button size="xl">{t.hero.cta_primary}</Button>
              <Button color="secondary" size="xl" iconLeading={PlayCircle}>
                {t.hero.cta_secondary}
              </Button>
            </div>
          </div>

          {/* App mockup */}
          <div className="relative">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-xl">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </div>

      {/* Background dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
    </section>
  )
}
