import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Badge } from '@/components/base/badges/badges'
import { Button } from '@/components/base/buttons/button'
import { cx } from '@/utils/cx'

const CheckIcon = ({ className }: { className?: string }) => (
  <div
    className={cx(
      'flex size-6 shrink-0 items-center justify-center rounded-full bg-success-secondary text-featured-icon-light-fg-success',
      className
    )}
  >
    <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0964 0.390037L3.93638 7.30004L2.03638 5.27004C1.68638 4.94004 1.13638 4.92004 0.736381 5.20004C0.346381 5.49004 0.236381 6.00004 0.476381 6.41004L2.72638 10.07C2.94638 10.41 3.32638 10.62 3.75638 10.62C4.16638 10.62 4.55638 10.41 4.77638 10.07C5.13638 9.60004 12.0064 1.41004 12.0064 1.41004C12.9064 0.490037 11.8164 -0.319963 11.0964 0.380037V0.390037Z"
        fill="currentColor"
      />
    </svg>
  </div>
)

const XIcon = ({ className }: { className?: string }) => (
  <div
    className={cx(
      'flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-fg-disabled',
      className
    )}
  >
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path
        d="M9 1L1 9M1 1L9 9"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
)

const PricingTierCard = (props: {
  title: string
  description: string
  contentTitle: string
  contentDescription: string
  price: string
  currency: string
  period: string
  badge?: string
  features: readonly { check: boolean; title: string }[]
  cta: string
  highlighted?: boolean
  className?: string
}) => {
  return (
    <div
      className={cx(
        'flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1',
        props.highlighted ? 'ring-brand-solid' : 'ring-secondary_alt',
        props.className
      )}
    >
      <div className="flex flex-col gap-4 px-6 pt-6 pb-8 md:px-8 md:pt-8 md:pb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold text-primary">{props.title}</h2>
          {props.badge && (
            <Badge size="md" type="pill-color" color="brand">
              {props.badge}
            </Badge>
          )}
        </div>
        <p className="text-md text-tertiary">{props.description}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-display-md font-semibold text-primary md:text-display-lg">
            ${props.price}
          </span>
          <span className="text-md font-medium text-tertiary">
            {' '}
            {props.currency}
            {props.period}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6 border-t border-secondary px-6 py-8 md:px-8 md:pt-8 md:pb-10">
        <div className="flex flex-col gap-1">
          <p className="text-md font-semibold text-primary">{props.contentTitle}</p>
          <p className="text-md text-tertiary">{props.contentDescription}</p>
        </div>
        <ul className="flex flex-col gap-4">
          {props.features.map(feat => (
            <li key={feat.title} className="flex gap-3">
              {feat.check ? <CheckIcon /> : <XIcon />}
              <span className={cx('text-md', feat.check ? 'text-tertiary' : 'text-disabled')}>
                {feat.title}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-col gap-3 border-t border-secondary px-6 pt-6 pb-8 md:p-8">
        <Button size="xl" color={props.highlighted ? 'primary' : 'secondary'}>
          {props.cta}
        </Button>
      </div>
    </div>
  )
}

interface PricingPageHeroProps {
  lang: Lang
}

export const PricingPageHero = ({ lang }: PricingPageHeroProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          <p className="text-sm font-semibold text-brand-secondary md:text-md">
            {t.pricingPage.hero.label}
          </p>
          <h1 className="mt-3 text-display-md font-semibold text-primary md:text-display-lg">
            {t.pricingPage.hero.title}
          </h1>
          <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">
            {t.pricingPage.hero.subtitle}
          </p>
        </div>

        <div className="mt-16 grid w-full grid-cols-1 gap-4 md:mt-24 md:gap-8 xl:grid-cols-3">
          {t.pricingPage.plans.map(plan => (
            <PricingTierCard
              key={plan.name}
              title={plan.name}
              description={plan.description}
              contentTitle={plan.contentTitle}
              contentDescription={plan.contentDescription}
              price={plan.price}
              currency={t.pricingPage.currency}
              period={t.pricingPage.period}
              badge={'badge' in plan ? (plan as any).badge : undefined}
              features={plan.features}
              cta={plan.cta}
              highlighted={'badge' in plan}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
