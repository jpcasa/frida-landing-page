import { Building04, CheckCircle, HomeLine, Key01, Ruler, SearchLg } from '@untitledui/icons'
import { FeatureIconListSection } from '~/components/sections/FeatureIconListSection'

const featureIcons = [Building04, HomeLine, Key01, Ruler, CheckCircle, SearchLg]

interface PropertiesDetailSectionProps {
  title: string
  items: readonly { title: string; description: string }[]
}

export const PropertiesDetailSection = (props: PropertiesDetailSectionProps) => {
  return <FeatureIconListSection {...props} icons={featureIcons} />
}
