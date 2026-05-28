import type { FC } from 'react'

import { FeaturedIcon } from '@/components/foundations/featured-icon/featured-icon'

interface FeatureIconListItem {
  title: string
  description: string
}

interface FeatureIconListSectionProps {
  title: string
  items: readonly FeatureIconListItem[]
  icons: readonly FC<{ className?: string }>[]
}

export const FeatureIconListSection = ({ title, items, icons }: FeatureIconListSectionProps) => {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <h2 className="text-center text-display-xs font-semibold text-primary md:text-display-sm">
          {title}
        </h2>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {items.map((item, index) => (
            <div key={item.title} className="flex gap-4">
              <FeaturedIcon
                icon={icons[index % icons.length]}
                size="md"
                color="brand"
                theme="modern"
              />
              <div className="flex flex-col gap-1 pt-0.5">
                <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                <p className="text-md text-tertiary">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
