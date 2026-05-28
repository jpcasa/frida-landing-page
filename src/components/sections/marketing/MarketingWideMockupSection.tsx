import { MarketingWideMockup } from '~/components/mockups/features/MarketingWideMockup'
import { FeatureWideMockupSection } from '~/components/sections/FeatureWideMockupSection'

interface MarketingWideMockupSectionProps {
  label: string
  title: string
  description: string
}

export const MarketingWideMockupSection = (props: MarketingWideMockupSectionProps) => {
  return <FeatureWideMockupSection {...props} asset={MarketingWideMockup} />
}
