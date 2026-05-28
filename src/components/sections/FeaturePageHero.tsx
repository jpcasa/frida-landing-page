import type { FC } from 'react'

import { FeaturedIcon } from '@/components/foundations/featured-icon/featured-icon'

interface FeaturePageHeroProps {
  label: string
  title: string
  subtitle: string
  icon: FC<{ className?: string }>
  highlights: readonly { title: string; description: string }[]
  highlightIcons?: readonly FC<{ className?: string }>[]
  asset?: FC
}

export const FeaturePageHero = ({
  label,
  title,
  subtitle,
  icon,
  highlights,
  highlightIcons,
  asset: Asset,
}: FeaturePageHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-primary pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        {/* Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start">
            <span className="text-sm font-semibold text-brand-secondary md:text-md">{label}</span>
            <h1 className="mt-3 text-display-md font-semibold text-primary md:text-display-lg">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-tertiary md:mt-6 md:text-xl">{subtitle}</p>
          </div>

          {/* App mockup or placeholder */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-xl">
            {Asset ? (
              <Asset />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3 bg-tertiary">
                <FeaturedIcon icon={icon} size="xl" color="brand" theme="modern" />
                <p className="text-sm font-medium text-quaternary">{label}</p>
              </div>
            )}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:mt-20 md:grid-cols-3 md:gap-6">
          {highlights.map((item, index) => (
            <div key={item.title} className="flex flex-col gap-4">
              {highlightIcons ? (
                <FeaturedIcon icon={highlightIcons[index]} size="md" color="brand" theme="light" />
              ) : (
                <div className="flex size-10 items-center justify-center rounded-full bg-brand-primary text-featured-icon-light-fg-brand">
                  <span className="text-lg font-semibold">{index + 1}</span>
                </div>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                <p className="text-md text-tertiary">{item.description}</p>
              </div>
            </div>
          ))}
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
