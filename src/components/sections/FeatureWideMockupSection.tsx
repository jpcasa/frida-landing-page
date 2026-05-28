import type { FC } from 'react'

interface FeatureWideMockupSectionProps {
  label: string
  title: string
  description: string
  asset: FC
}

export const FeatureWideMockupSection = ({
  label,
  title,
  description,
  asset: Asset,
}: FeatureWideMockupSectionProps) => {
  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-sm font-semibold text-brand-secondary md:text-md">{label}</span>
          <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
            {title}
          </h2>
          <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">{description}</p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl md:mt-16">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-secondary bg-primary shadow-xl">
            <Asset />
          </div>
        </div>
      </div>
    </section>
  )
}
