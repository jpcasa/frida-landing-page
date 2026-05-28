import { Button } from '@/components/base/buttons/button'

interface FeaturePageCTAProps {
  title: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
}

export const FeaturePageCTA = ({
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
}: FeaturePageCTAProps) => {
  return (
    <section className="bg-brand-section py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="flex flex-col justify-center text-center">
          <h2 className="text-display-sm font-semibold text-primary_on-brand md:text-display-md">
            {title}
          </h2>
          <p className="mt-4 text-lg text-tertiary_on-brand md:mt-5 md:text-xl">{subtitle}</p>
          <div className="mt-8 flex flex-col-reverse gap-3 self-stretch md:flex-row md:self-center">
            <Button color="secondary" size="xl">
              {ctaSecondary}
            </Button>
            <Button size="xl">{ctaPrimary}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
