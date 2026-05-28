import type { FC } from 'react'

import { FeaturedIcon } from '@/components/foundations/featured-icon/featured-icon'
import { cx } from '@/utils/cx'

interface ShowcaseItem {
  label: string
  title: string
  description: string
  asset?: FC
}

interface FeatureShowcaseSectionProps {
  items: readonly ShowcaseItem[]
  icon: FC<{ className?: string }>
}

export const FeatureShowcaseSection = ({ items, icon }: FeatureShowcaseSectionProps) => {
  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-container px-4 md:px-8">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={cx(
              'grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16',
              index > 0 && 'border-t border-secondary'
            )}
          >
            {/* Screenshot or mockup */}
            <div
              className={cx(
                'aspect-[4/3] w-full overflow-hidden rounded-xl border border-secondary shadow-lg',
                index % 2 !== 0 && 'lg:order-last',
                item.asset ? 'bg-primary' : 'bg-tertiary'
              )}
            >
              {item.asset ? (
                (() => {
                  const Asset = item.asset
                  return <Asset />
                })()
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3">
                  <FeaturedIcon icon={icon} size="xl" color="brand" theme="light" />
                  <p className="text-sm font-medium text-quaternary">{item.label}</p>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-brand-secondary md:text-md">
                {item.label}
              </span>
              <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
                {item.title}
              </h2>
              <p className="mt-4 text-lg text-tertiary md:mt-5">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
