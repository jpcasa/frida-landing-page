import { PropertiesWideMockup } from '~/components/mockups/features/PropertiesWideMockup'
import { FeatureWideMockupSection } from '~/components/sections/FeatureWideMockupSection'

interface PropertiesWideMockupSectionProps {
  label: string
  title: string
  description: string
}

export const PropertiesWideMockupSection = (props: PropertiesWideMockupSectionProps) => {
  return <FeatureWideMockupSection {...props} asset={PropertiesWideMockup} />
}
