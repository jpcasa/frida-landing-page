import { Users01 } from '@untitledui/icons'
import { NetworkHeroMockup } from '~/components/mockups/features/NetworkHeroMockup'
import { FeaturePageHero } from '~/components/sections/FeaturePageHero'

interface NetworkPageHeroProps {
  label: string
  title: string
  subtitle: string
  highlights: readonly { title: string; description: string }[]
}

export const NetworkPageHero = (props: NetworkPageHeroProps) => {
  return <FeaturePageHero {...props} icon={Users01} asset={NetworkHeroMockup} />
}
