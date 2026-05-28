import { Building07 } from '@untitledui/icons'
import { PropertiesShowcase1 } from '~/components/mockups/features/PropertiesShowcase1'
import { PropertiesShowcase2 } from '~/components/mockups/features/PropertiesShowcase2'
import { PropertiesShowcase3 } from '~/components/mockups/features/PropertiesShowcase3'
import { FeatureShowcaseSection } from '~/components/sections/FeatureShowcaseSection'

const showcaseAssets = [PropertiesShowcase1, PropertiesShowcase2, PropertiesShowcase3]

interface PropertiesShowcaseSectionProps {
  items: readonly { label: string; title: string; description: string }[]
}

export const PropertiesShowcaseSection = ({ items }: PropertiesShowcaseSectionProps) => {
  const itemsWithAssets = items.map((item, i) => ({ ...item, asset: showcaseAssets[i] }))
  return <FeatureShowcaseSection items={itemsWithAssets} icon={Building07} />
}
