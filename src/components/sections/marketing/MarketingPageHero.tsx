import { Share03 } from '@untitledui/icons'
import { MarketingHeroMockup } from '~/components/mockups/features/MarketingHeroMockup'
import { FeaturePageHero } from '~/components/sections/FeaturePageHero'

interface MarketingPageHeroProps {
  label: string
  title: string
  subtitle: string
  highlights: readonly { title: string; description: string }[]
}

export const MarketingPageHero = (props: MarketingPageHeroProps) => {
  return <FeaturePageHero {...props} icon={Share03} asset={MarketingHeroMockup} />
}
