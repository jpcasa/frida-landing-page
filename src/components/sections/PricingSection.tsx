import { CheckCircle, XCircle } from '@untitledui/icons'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Badge } from '@/components/base/badges/badges'
import { Button } from '@/components/base/buttons/button'
import { cx } from '@/utils/cx'

interface PricingSectionProps {
  lang: Lang
}

export const PricingSection = ({ lang }: PricingSectionProps) => {
  const t = getTranslations(lang)

  return (
    <section id={lang === 'en' ? 'pricing' : 'precios'} className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-sm font-semibold text-brand-secondary md:text-md">
            {t.pricing.label}
          </span>
          <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">{t.pricing.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 lg:grid-cols-3">
          {t.pricing.plans.map(plan => (
            <div
              key={plan.name}
              className={cx(
                'flex flex-col overflow-hidden rounded-2xl border bg-primary shadow-xs',
                plan.highlighted ? 'border-brand-solid ring-1 ring-brand-solid' : 'border-secondary'
              )}
            >
              {/* Header */}
              <div className="flex flex-col gap-4 px-6 pt-6 pb-8 md:px-8 md:pt-8">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-semibold text-primary">{plan.name}</h3>
                  {'badge' in plan && plan.badge && (
                    <Badge size="md" type="pill-color" color="brand">
                      {plan.badge}
                    </Badge>
                  )}
                </div>
                <p className="text-md text-tertiary">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-display-md font-semibold text-primary md:text-display-lg">
                    ${plan.price}
                  </span>
                  <span className="text-md font-medium text-tertiary">
                    {' '}
                    {t.pricing.currency}
                    {t.pricing.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-1 flex-col gap-4 border-t border-secondary px-6 py-8 md:px-8">
                {plan.features.map(feat => (
                  <div key={feat.title} className="flex items-start gap-3">
                    {feat.check ? (
                      <CheckCircle className="mt-0.5 size-5 shrink-0 text-fg-success-primary" />
                    ) : (
                      <XCircle className="mt-0.5 size-5 shrink-0 text-fg-disabled" />
                    )}
                    <span
                      className={cx(
                        'text-sm md:text-md',
                        feat.check ? 'text-tertiary' : 'text-disabled'
                      )}
                    >
                      {feat.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="px-6 pb-8 md:px-8">
                <Button
                  size="xl"
                  color={plan.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
