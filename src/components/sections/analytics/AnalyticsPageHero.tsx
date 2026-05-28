import { ChartBreakoutSquare } from '@untitledui/icons'
import { AnalyticsHeroMockup } from '~/components/mockups/features/AnalyticsHeroMockup'
import { FeaturePageHero } from '~/components/sections/FeaturePageHero'

interface AnalyticsPageHeroProps {
  label: string
  title: string
  subtitle: string
  highlights: readonly { title: string; description: string }[]
}

export const AnalyticsPageHero = (props: AnalyticsPageHeroProps) => {
  return <FeaturePageHero {...props} icon={ChartBreakoutSquare} asset={AnalyticsHeroMockup} />
}
