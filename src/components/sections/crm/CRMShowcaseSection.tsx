import { Users01 } from '@untitledui/icons'
import { CRMShowcase1 } from '~/components/mockups/features/CRMShowcase1'
import { CRMShowcase2 } from '~/components/mockups/features/CRMShowcase2'
import { CRMShowcase3 } from '~/components/mockups/features/CRMShowcase3'
import { FeatureShowcaseSection } from '~/components/sections/FeatureShowcaseSection'

const showcaseAssets = [CRMShowcase1, CRMShowcase2, CRMShowcase3]

interface CRMShowcaseSectionProps {
  items: readonly { label: string; title: string; description: string }[]
}

export const CRMShowcaseSection = ({ items }: CRMShowcaseSectionProps) => {
  const itemsWithAssets = items.map((item, i) => ({ ...item, asset: showcaseAssets[i] }))
  return <FeatureShowcaseSection items={itemsWithAssets} icon={Users01} />
}
