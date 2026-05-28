import { AnalyticsWideMockup } from '~/components/mockups/features/AnalyticsWideMockup'
import { FeatureWideMockupSection } from '~/components/sections/FeatureWideMockupSection'

interface AnalyticsWideMockupSectionProps {
  label: string
  title: string
  description: string
}

export const AnalyticsWideMockupSection = (props: AnalyticsWideMockupSectionProps) => {
  return <FeatureWideMockupSection {...props} asset={AnalyticsWideMockup} />
}
