import {
  BarChart01,
  ClockCheck,
  File02,
  Mail01,
  MessageSmileSquare,
  Send01,
} from '@untitledui/icons'
import { FeatureIconListSection } from '~/components/sections/FeatureIconListSection'

const featureIcons = [Send01, Mail01, MessageSmileSquare, File02, BarChart01, ClockCheck]

interface MarketingDetailSectionProps {
  title: string
  items: readonly { title: string; description: string }[]
}

export const MarketingDetailSection = (props: MarketingDetailSectionProps) => {
  return <FeatureIconListSection {...props} icons={featureIcons} />
}
