import { Users01 } from '@untitledui/icons'
import { NetworkShowcase1 } from '~/components/mockups/features/NetworkShowcase1'
import { NetworkShowcase2 } from '~/components/mockups/features/NetworkShowcase2'
import { NetworkShowcase3 } from '~/components/mockups/features/NetworkShowcase3'
import { FeatureShowcaseSection } from '~/components/sections/FeatureShowcaseSection'

const showcaseAssets = [NetworkShowcase1, NetworkShowcase2, NetworkShowcase3]

interface NetworkShowcaseSectionProps {
  items: readonly { label: string; title: string; description: string }[]
}

export const NetworkShowcaseSection = ({ items }: NetworkShowcaseSectionProps) => {
  const itemsWithAssets = items.map((item, i) => ({ ...item, asset: showcaseAssets[i] }))
  return <FeatureShowcaseSection items={itemsWithAssets} icon={Users01} />
}
