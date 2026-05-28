import { Bell01, Calendar, ClockRefresh, Columns03, Download01, Users01 } from '@untitledui/icons'
import { FeatureIconListSection } from '~/components/sections/FeatureIconListSection'

const featureIcons = [Columns03, Users01, ClockRefresh, Bell01, Calendar, Download01]

interface CRMDetailSectionProps {
  title: string
  items: readonly { title: string; description: string }[]
}

export const CRMDetailSection = (props: CRMDetailSectionProps) => {
  return <FeatureIconListSection {...props} icons={featureIcons} />
}
