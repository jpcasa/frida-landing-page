import { NetworkWideMockup } from '~/components/mockups/features/NetworkWideMockup'
import { FeatureWideMockupSection } from '~/components/sections/FeatureWideMockupSection'

interface NetworkWideMockupSectionProps {
  label: string
  title: string
  description: string
}

export const NetworkWideMockupSection = (props: NetworkWideMockupSectionProps) => {
  return <FeatureWideMockupSection {...props} asset={NetworkWideMockup} />
}
