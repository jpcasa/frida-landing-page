import { Share03 } from '@untitledui/icons'
import { MarketingShowcase1 } from '~/components/mockups/features/MarketingShowcase1'
import { MarketingShowcase2 } from '~/components/mockups/features/MarketingShowcase2'
import { MarketingShowcase3 } from '~/components/mockups/features/MarketingShowcase3'
import { FeatureShowcaseSection } from '~/components/sections/FeatureShowcaseSection'

const showcaseAssets = [MarketingShowcase1, MarketingShowcase2, MarketingShowcase3]

interface MarketingShowcaseSectionProps {
  items: readonly { label: string; title: string; description: string }[]
}

export const MarketingShowcaseSection = ({ items }: MarketingShowcaseSectionProps) => {
  const itemsWithAssets = items.map((item, i) => ({ ...item, asset: showcaseAssets[i] }))
  return <FeatureShowcaseSection items={itemsWithAssets} icon={Share03} />
}
