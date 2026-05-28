import { Building07 } from '@untitledui/icons'
import { PropertiesHeroMockup } from '~/components/mockups/features/PropertiesHeroMockup'
import { FeaturePageHero } from '~/components/sections/FeaturePageHero'

interface PropertiesPageHeroProps {
  label: string
  title: string
  subtitle: string
  highlights: readonly { title: string; description: string }[]
}

export const PropertiesPageHero = (props: PropertiesPageHeroProps) => {
  return <FeaturePageHero {...props} icon={Building07} asset={PropertiesHeroMockup} />
}
