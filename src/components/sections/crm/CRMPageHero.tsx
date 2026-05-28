import { Users01 } from '@untitledui/icons'
import { CRMHeroMockup } from '~/components/mockups/features/CRMHeroMockup'
import { FeaturePageHero } from '~/components/sections/FeaturePageHero'

interface CRMPageHeroProps {
  label: string
  title: string
  subtitle: string
  highlights: readonly { title: string; description: string }[]
}

export const CRMPageHero = (props: CRMPageHeroProps) => {
  return <FeaturePageHero {...props} icon={Users01} asset={CRMHeroMockup} />
}
