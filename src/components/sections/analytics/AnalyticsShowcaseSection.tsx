import { ChartBreakoutSquare } from '@untitledui/icons'
import { AnalyticsShowcase1 } from '~/components/mockups/features/AnalyticsShowcase1'
import { AnalyticsShowcase2 } from '~/components/mockups/features/AnalyticsShowcase2'
import { AnalyticsShowcase3 } from '~/components/mockups/features/AnalyticsShowcase3'
import { FeatureShowcaseSection } from '~/components/sections/FeatureShowcaseSection'

const showcaseAssets = [AnalyticsShowcase1, AnalyticsShowcase2, AnalyticsShowcase3]

interface AnalyticsShowcaseSectionProps {
  items: readonly { label: string; title: string; description: string }[]
}

export const AnalyticsShowcaseSection = ({ items }: AnalyticsShowcaseSectionProps) => {
  const itemsWithAssets = items.map((item, i) => ({ ...item, asset: showcaseAssets[i] }))
  return <FeatureShowcaseSection items={itemsWithAssets} icon={ChartBreakoutSquare} />
}
