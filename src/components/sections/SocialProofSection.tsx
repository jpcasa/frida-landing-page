import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

interface SocialProofSectionProps {
  lang: Lang
}

export const SocialProofSection = ({ lang }: SocialProofSectionProps) => {
  const t = getTranslations(lang)

  return (
    <section className="bg-primary py-12 md:py-16">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="rounded-2xl bg-secondary px-6 py-10 md:px-12 md:py-14">
          <p className="text-center text-md font-semibold text-tertiary md:text-lg">
            {t.socialProof.title}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3 md:mt-10">
            {t.socialProof.stats.map(stat => (
              <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
                <span className="text-display-md font-semibold text-primary md:text-display-lg">
                  {stat.value}
                </span>
                <span className="text-md text-tertiary md:text-lg">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
