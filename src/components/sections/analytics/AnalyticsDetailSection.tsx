import {
  ArrowsRight,
  Calendar,
  ChartBreakoutSquare,
  Download01,
  FilterLines,
  Map01,
} from '@untitledui/icons'
import { FeatureIconListSection } from '~/components/sections/FeatureIconListSection'

const featureIcons = [ChartBreakoutSquare, Map01, FilterLines, Calendar, ArrowsRight, Download01]

interface AnalyticsDetailSectionProps {
  title: string
  items: readonly { title: string; description: string }[]
}

export const AnalyticsDetailSection = (props: AnalyticsDetailSectionProps) => {
  return <FeatureIconListSection {...props} icons={featureIcons} />
}
