import { CRMWideMockup } from '~/components/mockups/features/CRMWideMockup'
import { FeatureWideMockupSection } from '~/components/sections/FeatureWideMockupSection'

interface CRMWideMockupSectionProps {
  label: string
  title: string
  description: string
}

export const CRMWideMockupSection = (props: CRMWideMockupSectionProps) => {
  return <FeatureWideMockupSection {...props} asset={CRMWideMockup} />
}
